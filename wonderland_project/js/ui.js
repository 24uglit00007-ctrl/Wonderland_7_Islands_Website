/* =========================================================
   WONDERLAND — Shared UI Components, Floating Sky &
   Full-Screen Magical Treasure Chest Reward Celebration
   ========================================================= */

const WONDER_UI = {
  initSharedLayout(activePage = "home", basePath = "") {
    this.injectSkyCanvas();
    this.renderNavbar(activePage, basePath);
    this.renderFooter(basePath);
    this.injectRewardModal(basePath);
  },

  injectSkyCanvas() {
    if (document.querySelector(".sky-canvas")) return;
    const sky = document.createElement("div");
    sky.className = "sky-canvas";
    sky.innerHTML = `
      <div class="cloud cloud-1"></div>
      <div class="cloud cloud-2"></div>
      <div class="cloud cloud-3"></div>
    `;
    for (let i = 0; i < 28; i++) {
      const p = document.createElement("span");
      p.className = "magic-particle";
      const size = Math.random() * 6 + 3;
      p.style.width = `${size}px`;
      p.style.height = `${size}px`;
      p.style.top = `${Math.random() * 96}%`;
      p.style.left = `${Math.random() * 98}%`;
      p.style.animationDuration = `${Math.random() * 3.5 + 2.5}s`;
      p.style.animationDelay = `${Math.random() * 3}s`;
      sky.appendChild(p);
    }
    document.body.prepend(sky);
  },

  async renderNavbar(activePage, basePath) {
    const header = document.getElementById("wonderland-navbar");
    if (!header) return;
    const user = await WONDER_DB.getCurrentUser();

    header.innerHTML = `
      <nav class="navbar">
        <a href="${basePath}index.html" class="nav-brand">
          <div class="nav-logo-badge">🏰</div>
          <div class="nav-brand-text">
            <h1>Wonderland</h1>
            <span>7 Islands, Endless Adventures</span>
          </div>
        </a>

        <div class="nav-links">
          <a href="${basePath}index.html" class="${activePage === 'home' ? 'active' : ''}">🏠 Home</a>
          <a href="${basePath}pages/explore.html" class="${activePage === 'explore' ? 'active' : ''}">🗺️ Explore Islands</a>
          <a href="${basePath}pages/dashboard.html" class="${activePage === 'dashboard' ? 'active' : ''}">✨ Dashboard</a>
          <a href="${basePath}pages/passport.html" class="${activePage === 'passport' ? 'active' : ''}">🛂 Wonder Passport</a>
          <a href="${basePath}pages/achievements.html" class="${activePage === 'achievements' ? 'active' : ''}">🏆 Achievements</a>
          <a href="${basePath}pages/about.html" class="${activePage === 'about' ? 'active' : ''}">🌟 About</a>
          <a href="${basePath}pages/contact.html" class="${activePage === 'contact' ? 'active' : ''}">💌 Help</a>
        </div>

        <div class="nav-auth">
          <button onclick="WONDER_UI.surpriseMe('${basePath}')" class="btn btn-glass" title="Teleport to a random island game!">🎲 Surprise Me</button>
          ${user && user.email !== "guest@wonderland.magic" ? `
            <a href="${basePath}pages/profile.html" class="btn btn-gold">${user.avatar || '🧙‍♂️'} ${user.name.split(' ')[0]}</a>
            <button onclick="WONDER_UI.handleLogout('${basePath}')" class="btn btn-glass">Logout</button>
          ` : `
            <a href="${basePath}pages/login.html" class="btn btn-glass">Login</a>
            <a href="${basePath}pages/signup.html" class="btn btn-gold">Sign Up</a>
          `}
        </div>
      </nav>
    `;
  },

  handleLogout(basePath) {
    WONDER_DB.logout();
    window.location.href = `${basePath}index.html`;
  },

  surpriseMe(basePath) {
    const islands = WONDERLAND_DATA.islands;
    const randIsland = islands[Math.floor(Math.random() * islands.length)];
    const randGame = randIsland.games[Math.floor(Math.random() * randIsland.games.length)];
    const randLvl = randGame.levels[Math.floor(Math.random() * randGame.levels.length)];
    window.location.href = `${basePath}pages/game.html?island=${randIsland.id}&game=${randGame.id}&level=${randLvl.level}`;
  },

  renderFooter(basePath) {
    const footer = document.getElementById("wonderland-footer");
    if (!footer) return;
    footer.innerHTML = `
      <footer class="footer">
        <div class="footer-grid">
          <div>
            <h4>🏰 Wonderland</h4>
            <p style="color:#cbd5e1; line-height:1.6;">
              <strong>7 Islands, Endless Adventures.</strong><br>
              An interactive visual fantasy realm where children, teenagers, and curious dreamers play, learn, create, and unlock 63+ magical treasures.
            </p>
          </div>
          <div>
            <h4>🗺️ The 7 Floating Islands</h4>
            <ul>
              <li><a href="${basePath}pages/island.html?id=wonder-world">1. Wonder World</a></li>
              <li><a href="${basePath}pages/island.html?id=brainstorming">2. Brainstorming Island</a></li>
              <li><a href="${basePath}pages/island.html?id=play-quest">3. Play Quest</a></li>
              <li><a href="${basePath}pages/island.html?id=createopia">4. Createopia</a></li>
            </ul>
          </div>
          <div>
            <h4>✨ More Realms</h4>
            <ul>
              <li><a href="${basePath}pages/island.html?id=curiosity-island">5. Curiosity Island</a></li>
              <li><a href="${basePath}pages/island.html?id=funfinity">6. Funfinity</a></li>
              <li><a href="${basePath}pages/island.html?id=skill-sprout">7. Skill Sprout</a></li>
              <li><a href="${basePath}pages/secret.html">🌌 Secret Wonderland</a></li>
            </ul>
          </div>
          <div>
            <h4>🧭 Explorer Links</h4>
            <ul>
              <li><a href="${basePath}pages/dashboard.html">Personal Dashboard</a></li>
              <li><a href="${basePath}pages/passport.html">My Wonderland Collection (63 Rewards)</a></li>
              <li><a href="${basePath}pages/achievements.html">Achievement Wall</a></li>
              <li><a href="${basePath}pages/contact.html">Contact & Explorer Help</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          © 2026 Wonderland — 7 Islands, Endless Adventures • Designed for Children & Teenagers
        </div>
      </footer>
    `;
  },

  injectRewardModal(basePath) {
    if (document.getElementById("wonder-reward-modal")) return;
    const modal = document.createElement("div");
    modal.id = "wonder-reward-modal";
    modal.className = "reward-overlay";
    modal.innerHTML = `
      <div class="reward-sanctuary">
        <div class="sunburst-rays"></div>
        <div class="section-pill">✨ Magical Treasure Unlocked ✨</div>
        <div class="chest-visual">
          <img src="${basePath}assets/images/reward_chest.png" alt="Opening Magical Treasure Chest">
        </div>
        <div class="reward-relic-orb" id="modal-reward-icon">👑</div>
        <h2 id="modal-reward-title" style="font-size:2rem; color:#fde047; margin-bottom:0.4rem;">Crown of Wisdom</h2>
        <p id="modal-reward-congrats" style="font-weight:800; color:#f9a8d4; font-size:1.05rem; margin-bottom:0.5rem;">
          Amazing! You discovered a brand-new magic treasure!
        </p>
        <p id="modal-reward-desc" style="color:#e2e8f0; max-width:480px; margin:0 auto 0.8rem; line-height:1.5;">
          A royal diadem worn by the Grand Scholars of Wonderland.
        </p>
        <div class="collection-fly-badge" id="modal-collection-status">
          🎒 Relic added to My Wonderland Collection & Wonder Passport Stamped!
        </div>
        <div id="modal-island-master-banner" style="display:none; background:rgba(251,191,36,0.2); border:1px solid #fde047; border-radius:20px; padding:0.8rem; margin-bottom:1rem;">
          <strong style="color:#fde047;">🌟 ISLAND MASTERED!</strong>
          <div id="modal-island-master-text" style="font-size:0.92rem; color:#fff;"></div>
        </div>
        <div style="display:flex; gap:0.85rem; justify-content:center; flex-wrap:wrap; position:relative; z-index:4;">
          <a id="modal-next-level-btn" href="#" class="btn btn-gold">🚀 Continue to Next Level</a>
          <a id="modal-return-island-btn" href="#" class="btn btn-portal">🏝️ Return to Island</a>
          <a href="${basePath}pages/passport.html" class="btn btn-glass">🎒 View Collection</a>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  },

  /* Play celebratory chime via Web Audio API */
  playVictoryFanfare() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.14, ctx.currentTime + idx * 0.11);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.11 + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.11);
        osc.stop(ctx.currentTime + idx * 0.11 + 0.45);
      });
    } catch (_) {}
  },

  showRewardCelebration({ rewardObj, islandId, nextLevelUrl, returnIslandUrl, islandMasterUnlocked }) {
    this.playVictoryFanfare();
    const modal = document.getElementById("wonder-reward-modal");
    document.getElementById("modal-reward-icon").textContent = rewardObj.icon;
    document.getElementById("modal-reward-title").textContent = rewardObj.rewardName;
    document.getElementById("modal-reward-desc").textContent = rewardObj.desc;

    const msgs = WONDERLAND_DATA.congratsMessages;
    const randomMsg = msgs[Math.floor(Math.random() * msgs.length)];
    document.getElementById("modal-reward-congrats").textContent = randomMsg;

    const masterBanner = document.getElementById("modal-island-master-banner");
    if (islandMasterUnlocked) {
      masterBanner.style.display = "block";
      document.getElementById("modal-island-master-text").textContent =
        `${islandMasterUnlocked.icon} You unlocked the ${islandMasterUnlocked.name}!`;
    } else {
      masterBanner.style.display = "none";
    }

    const nextBtn = document.getElementById("modal-next-level-btn");
    if (nextLevelUrl) {
      nextBtn.style.display = "inline-flex";
      nextBtn.href = nextLevelUrl;
    } else {
      nextBtn.style.display = "none";
    }

    document.getElementById("modal-return-island-btn").href = returnIslandUrl;
    modal.classList.add("active");
  }
};
