/* =========================================================
   WONDERLAND — Persistent Authentication & Database Engine
   Supports Python FastAPI + SQLite REST Backend AND
   Client-Side IndexedDB/LocalStorage Vault (Zero-Setup Ready!)
   ========================================================= */

const WONDER_DB = {
  API_URL: "http://127.0.0.1:8000/api",
  STORAGE_USERS_KEY: "wonderland_users_db_v1",
  STORAGE_SESSION_KEY: "wonderland_active_session_v1",

  /* SHA-256 Password Hashing via Web Crypto API */
  async hashPassword(password) {
    const encoder = new TextEncoder();
    const data = encoder.encode(password + "_wonderland_salt_2026");
    const hashBuffer = await crypto.subtle.digest("SHA-256", data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
  },

  _loadLocalUsers() {
    try {
      return JSON.parse(localStorage.getItem(this.STORAGE_USERS_KEY) || "{}");
    } catch {
      return {};
    }
  },

  _saveLocalUsers(users) {
    localStorage.setItem(this.STORAGE_USERS_KEY, JSON.stringify(users));
  },

  getCurrentSessionEmail() {
    return localStorage.getItem(this.STORAGE_SESSION_KEY);
  },

  async getCurrentUser() {
    const email = this.getCurrentSessionEmail();
    if (!email) return null;

    // Try live FastAPI backend first
    try {
      const res = await fetch(`${this.API_URL}/user/${encodeURIComponent(email)}`, { signal: AbortSignal.timeout(900) });
      if (res.ok) {
        const remoteUser = await res.json();
        const users = this._loadLocalUsers();
        users[email] = remoteUser;
        this._saveLocalUsers(users);
        return remoteUser;
      }
    } catch (_) {
      // Fallback to local database vault seamlessly
    }

    const users = this._loadLocalUsers();
    return users[email] || null;
  },

  async signUp({ name, email, password, ageGroup, avatar }) {
    email = email.trim().toLowerCase();
    if (!name || !email || !password) {
      throw new Error("Please fill in all fields to create your Wonderland account.");
    }
    if (password.length < 4) {
      throw new Error("Password must be at least 4 characters long.");
    }

    const passwordHash = await this.hashPassword(password);
    const newUser = {
      name: name.trim(),
      email,
      passwordHash,
      ageGroup: ageGroup || "children",
      avatar: avatar || "🧙‍♂️",
      accessory: "🧢",
      createdAt: new Date().toISOString().split("T")[0],
      completedLevels: {}, // { "ww-gk:small": "2026-12-08" }
      unlockedRewards: {}, // { "r_1_1_s": "2026-12-08" }
      passportStamps: {},  // { "wonder-world": "2026-12-08" }
      dailyMissionDate: null,
      points: 0
    };

    // Sync to FastAPI SQLite server if running
    try {
      const res = await fetch(`${this.API_URL}/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser),
        signal: AbortSignal.timeout(1000)
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.detail || "Account already exists.");
      }
    } catch (e) {
      if (e.message && e.message.includes("exists")) throw e;
    }

    const users = this._loadLocalUsers();
    if (users[email]) {
      throw new Error("An explorer with this email already exists. Please log in!");
    }
    users[email] = newUser;
    this._saveLocalUsers(users);
    localStorage.setItem(this.STORAGE_SESSION_KEY, email);
    return newUser;
  },

  async login(email, password) {
    email = email.trim().toLowerCase();
    const passwordHash = await this.hashPassword(password);

    // Check FastAPI backend if active
    try {
      const res = await fetch(`${this.API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, passwordHash }),
        signal: AbortSignal.timeout(1000)
      });
      if (res.ok) {
        const user = await res.json();
        const users = this._loadLocalUsers();
        users[email] = user;
        this._saveLocalUsers(users);
        localStorage.setItem(this.STORAGE_SESSION_KEY, email);
        return user;
      } else if (res.status === 401) {
        throw new Error("Invalid email or magical password.");
      }
    } catch (e) {
      if (e.message && e.message.includes("Invalid")) throw e;
    }

    const users = this._loadLocalUsers();
    const user = users[email];
    if (!user || user.passwordHash !== passwordHash) {
      throw new Error("Invalid email or magical password. Check your credentials or sign up!");
    }
    localStorage.setItem(this.STORAGE_SESSION_KEY, email);
    return user;
  },

  logout() {
    localStorage.removeItem(this.STORAGE_SESSION_KEY);
  },

  async resetPassword(email, newPassword) {
    email = email.trim().toLowerCase();
    const passwordHash = await this.hashPassword(newPassword);

    try {
      await fetch(`${this.API_URL}/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, passwordHash }),
        signal: AbortSignal.timeout(1000)
      });
    } catch (_) {}

    const users = this._loadLocalUsers();
    if (!users[email]) {
      throw new Error("No Wonderland account found with that email address.");
    }
    users[email].passwordHash = passwordHash;
    this._saveLocalUsers(users);
    return true;
  },

  async updateProfile(updates) {
    const email = this.getCurrentSessionEmail();
    if (!email) return null;
    const users = this._loadLocalUsers();
    if (!users[email]) return null;
    users[email] = { ...users[email], ...updates };
    this._saveLocalUsers(users);

    try {
      await fetch(`${this.API_URL}/user/${encodeURIComponent(email)}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(users[email]),
        signal: AbortSignal.timeout(1000)
      });
    } catch (_) {}

    return users[email];
  },

  /* Record Level Completion, Unlock Reward, Stamp Passport & Check Island Mastery */
  async recordLevelCompletion({ islandId, gameId, levelKey, rewardId, isDaily = false }) {
    const today = new Date().toISOString().split("T")[0];
    let user = await this.getCurrentUser();

    // Auto-create a Guest Explorer profile if not logged in so progress never fails, while encouraging account creation
    if (!user) {
      const guestEmail = "guest@wonderland.magic";
      const users = this._loadLocalUsers();
      if (!users[guestEmail]) {
        users[guestEmail] = {
          name: "Guest Explorer",
          email: guestEmail,
          passwordHash: "",
          ageGroup: "children",
          avatar: "🧚",
          accessory: "🧢",
          createdAt: today,
          completedLevels: {},
          unlockedRewards: {},
          passportStamps: {},
          dailyMissionDate: null,
          points: 0
        };
        this._saveLocalUsers(users);
      }
      localStorage.setItem(this.STORAGE_SESSION_KEY, guestEmail);
      user = users[guestEmail];
    }

    const levelSignature = `${gameId}:${levelKey}`;
    const alreadyDone = Boolean(user.completedLevels[levelSignature]);

    user.completedLevels[levelSignature] = user.completedLevels[levelSignature] || today;
    if (rewardId) {
      user.unlockedRewards[rewardId] = user.unlockedRewards[rewardId] || today;
    }
    if (islandId && islandId !== "secret-wonderland") {
      user.passportStamps[islandId] = user.passportStamps[islandId] || today;
    }
    if (isDaily) {
      user.dailyMissionDate = today;
    }
    if (!alreadyDone) {
      user.points = (user.points || 0) + 150;
    }

    // Check if ALL levels of the island are now complete -> unlock Island Mastery Reward!
    let islandMasterUnlocked = null;
    const islandObj = WONDERLAND_DATA.islands.find(i => i.id === islandId);
    if (islandObj) {
      const allIslandLevelsDone = islandObj.games.every(g =>
        g.levels.every(l => Boolean(user.completedLevels[`${g.id}:${l.level}`]))
      );
      if (allIslandLevelsDone && !user.unlockedRewards[islandObj.islandMasterReward.id]) {
        user.unlockedRewards[islandObj.islandMasterReward.id] = today;
        islandMasterUnlocked = islandObj.islandMasterReward;
      }
    }

    await this.updateProfile(user);
    return { user, islandMasterUnlocked };
  },

  /* Compute comprehensive progress stats for Dashboard, Passport & Secret Wonderland */
  computeStats(user) {
    if (!user) {
      return {
        completedLevelsCount: 0,
        unlockedRewardsCount: 0,
        stampsCount: 0,
        visitedIslandsCount: 0,
        masteredGamesCount: 0,
        masteredIslandsCount: 0,
        secretUnlocked: false,
        dailyCompleted: false,
        points: 0
      };
    }
    const today = new Date().toISOString().split("T")[0];
    const completedLevelsCount = Object.keys(user.completedLevels || {}).length;
    const unlockedRewardsCount = Object.keys(user.unlockedRewards || {}).length;
    const stampsCount = Object.keys(user.passportStamps || {}).length;

    let masteredGamesCount = 0;
    let masteredIslandsCount = 0;

    WONDERLAND_DATA.islands.forEach(isl => {
      let islandAllDone = true;
      isl.games.forEach(g => {
        const gDone = g.levels.every(l => Boolean(user.completedLevels[`${g.id}:${l.level}`]));
        if (gDone) masteredGamesCount++;
        else islandAllDone = false;
      });
      if (islandAllDone) masteredIslandsCount++;
    });

    return {
      completedLevelsCount,
      unlockedRewardsCount,
      stampsCount,
      visitedIslandsCount: stampsCount,
      masteredGamesCount,
      masteredIslandsCount,
      secretUnlocked: masteredIslandsCount >= 7,
      dailyCompleted: user.dailyMissionDate === today,
      points: user.points || 0
    };
  }
};
