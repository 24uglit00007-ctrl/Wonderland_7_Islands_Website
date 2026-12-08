/* =========================================================
   WONDERLAND — Interactive Playable Game Engine (All 19 Games!)
   Includes Children & Teenager tracks + Difficulty Scaling
   ========================================================= */

const GAME_ENGINE = {
  renderGame({ island, game, levelObj, container, onWin }) {
    const diffIndex = ["small", "medium", "high", "very-high"].indexOf(levelObj.level);
    const tier = diffIndex === -1 ? 0 : diffIndex;

    switch (game.type) {
      case "quiz":
      case "facts":
      case "funnyquiz":
      case "communication":
      case "dailyskills":
        this.renderQuizArena({ game, tier, container, onWin });
        break;
      case "riddles":
        this.renderRiddleArena({ tier, container, onWin });
        break;
      case "puzzle":
        this.renderSlidingPuzzle({ tier, container, onWin });
        break;
      case "memory":
        this.renderMemorySequence({ tier, container, onWin });
        break;
      case "sound":
        this.renderSoundGuess({ tier, container, onWin });
        break;
      case "music":
        this.renderMusicMatch({ tier, container, onWin });
        break;
      case "rhythm":
        this.renderRhythmChallenge({ tier, container, onWin });
        break;
      case "treasure":
        this.renderTreasureHunt({ tier, container, onWin });
        break;
      case "story":
        this.renderMoodStoryStudio({ tier, container, onWin });
        break;
      case "drawing":
        this.renderDigitalDrawingStudio({ tier, container, onWin });
        break;
      case "poster":
        this.renderDigitalPosterMaker({ tier, container, onWin });
        break;
      case "animals":
        this.renderAnimalKingdom({ tier, container, onWin });
        break;
      case "space":
        this.renderSpaceShooter({ tier, container, onWin });
        break;
      case "wordgame":
        this.renderTimedWordSprint({ tier, container, onWin });
        break;
      case "speaking":
        this.renderPublicSpeakingStage({ tier, container, onWin });
        break;
      default:
        this.renderQuizArena({ game, tier, container, onWin });
    }
  },

  /* 1. Multi-Realm Quiz Engine (GK, Amazing Facts, Funny Quiz, Communication, Daily Skills) */
  renderQuizArena({ game, tier, container, onWin }) {
    const banks = {
      quiz: [
        [
          { q: "Which planet in our solar system is famous for its sparkling rings?", opts: ["Mars", "Saturn", "Venus", "Mercury"], ans: 1 },
          { q: "How many continents are there on Earth?", opts: ["5", "6", "7", "8"], ans: 2 },
          { q: "What do bees collect from flowers to make honey?", opts: ["Nectar", "Dewdrops", "Sand", "Pebbles"], ans: 0 }
        ],
        [
          { q: "Which gas do plants absorb from the air during photosynthesis?", opts: ["Oxygen", "Carbon Dioxide", "Helium", "Neon"], ans: 1 },
          { q: "What is the largest ocean on Earth?", opts: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"], ans: 2 },
          { q: "Which instrument has 88 black and white keys?", opts: ["Violin", "Flute", "Piano", "Harp"], ans: 2 }
        ],
        [
          { q: "Who painted the world-famous 'Starry Night'?", opts: ["Vincent van Gogh", "Leonardo da Vinci", "Pablo Picasso", "Claude Monet"], ans: 0 },
          { q: "What is the speed of light approximately in vacuum?", opts: ["300,000 km/s", "3,000 km/s", "30,000 km/s", "150,000 km/s"], ans: 0 },
          { q: "Which element has the chemical symbol 'Au'?", opts: ["Silver", "Gold", "Argon", "Copper"], ans: 1 }
        ]
      ],
      facts: [
        [
          { q: "How many hearts does an octopus have?", opts: ["1", "2", "3", "5"], ans: 2 },
          { q: "Which animal sleeps standing up and can lock its legs?", opts: ["Horse", "Penguin", "Dolphin", "Frog"], ans: 0 }
        ],
        [
          { q: "What is the only mammal capable of true sustained flight?", opts: ["Flying Squirrel", "Bat", "Ostrich", "Sugar Glider"], ans: 1 },
          { q: "Hot water can sometimes freeze faster than cold water. What is this called?", opts: ["Mpemba Effect", "Doppler Effect", "Aurora Shift", "Gravity Wave"], ans: 0 }
        ],
        [
          { q: "A day on Venus is longer than which of the following?", opts: ["A year on Venus", "A decade on Earth", "A century on Mars", "A light-year"], ans: 0 },
          { q: "Which sea creature can regenerate its own brain and limbs?", opts: ["Axolotl", "Shark", "Seal", "Seagull"], ans: 0 }
        ]
      ],
      funnyquiz: [
        [
          { q: "What do you call a sleeping dinosaur?", opts: ["A Dino-snore!", "A Tyranno-nap", "A Fossil Pillow", "A Roar-laxer"], ans: 0 },
          { q: "Why did the math book look so sad?", opts: ["It lost its cover", "It had too many problems!", "It forgot how to count", "It hated pencils"], ans: 1 }
        ],
        [
          { q: "What kind of tree fits right in your hand?", opts: ["A Palm Tree!", "An Oak Sprout", "A Cloud Pine", "A Bonsai Leaf"], ans: 0 },
          { q: "Which animal is always ready for a baseball game?", opts: ["A Bat!", "A Cheetah", "A Koala", "A Hippo"], ans: 0 }
        ],
        [
          { q: "What gets wetter the more it dries?", opts: ["A Sponge", "A Towel!", "A Raincloud", "An Ice Cube"], ans: 1 },
          { q: "What has hands and a face, but cannot hold anything or smile?", opts: ["A Clock!", "A Statue", "A Robot", "A Painting"], ans: 0 }
        ]
      ],
      communication: [
        [
          { q: "A teammate shares an idea you disagree with. What is the best response?", opts: ["Interrupt immediately", "Listen fully, thank them, and share your perspective kindly", "Ignore them", "Laugh loudly"], ans: 1 },
          { q: "Which body language shows active listening?", opts: ["Looking at your phone", "Maintaining friendly eye contact and nodding", "Crossing arms and looking away", "Yawning"], ans: 1 }
        ],
        [
          { q: "When giving constructive feedback to a friend, what works best?", opts: ["Start with what they did well, then offer one helpful suggestion", "List only mistakes", "Speak as fast as possible", "Compare them to others"], ans: 0 },
          { q: "How do you clarify a misunderstanding in a group project?", opts: ["Ask open questions and summarize what you heard", "Blame someone else", "Quit the group", "Stay silent"], ans: 0 }
        ],
        [
          { q: "You are leading a diverse team with conflicting deadlines. What is your first step?", opts: ["Facilitate a calm alignment check to prioritize shared goals", "Do all the work alone", "Cancel the project", "Panic"], ans: 0 },
          { q: "What makes persuasive storytelling compelling to an audience?", opts: ["Clear structure, authentic emotion, and relatable examples", "Reading slides word-for-word", "Using complicated jargon only", "Avoiding eye contact"], ans: 0 }
        ]
      ],
      dailyskills: [
        [
          { q: "You have homework and playtime. Which habit builds daily success?", opts: ["Finish homework first, then enjoy guilt-free play!", "Stay up past midnight", "Skip both", "Forget your backpack"], ans: 0 },
          { q: "Practicing gratitude each evening helps you feel:", opts: ["Happier and more resilient", "More stressed", "Sleepier in class", "Bored"], ans: 0 }
        ],
        [
          { q: "What is the 'Pomodoro Technique' for focused study?", opts: ["25 minutes of deep focus followed by a 5-minute break", "Studying for 10 hours straight", "Checking messages every minute", "Multitasking 5 apps"], ans: 0 },
          { q: "When facing a big goal, how should you tackle it?", opts: ["Break it into small daily milestones", "Wait until the last day", "Never write it down", "Give up early"], ans: 0 }
        ],
        [
          { q: "Which mindset turns setbacks into growth?", opts: ["Growth Mindset: 'I haven't mastered this YET'", "Fixed Mindset: 'I can never improve'", "Blaming luck", "Avoiding challenges"], ans: 0 },
          { q: "How do you build a reliable personal budget?", opts: ["Track income, prioritize needs/savings, then plan wants", "Spend everything immediately", "Never check balances", "Borrow impulsively"], ans: 0 }
        ]
      ]
    };

    const set = (banks[game.type] || banks.quiz)[Math.min(tier, 2)];
    let idx = 0;
    let score = 0;

    const renderQ = () => {
      const item = set[idx];
      container.innerHTML = `
        <div style="text-align:center;">
          <div class="section-pill">Question ${idx + 1} of ${set.length} • Score: ${score}/${set.length}</div>
          <h3 style="font-size:1.5rem; margin:1rem 0 1.4rem; color:#fff;">${item.q}</h3>
          <div style="display:grid; gap:0.85rem; max-width:560px; margin:0 auto;">
            ${item.opts.map((opt, i) => `
              <button class="btn btn-glass quiz-opt-btn" data-idx="${i}" style="justify-content:flex-start; padding:1rem 1.3rem; font-size:1.05rem; border-radius:20px;">
                <span style="background:rgba(251,191,36,0.25); color:#fde047; padding:0.2rem 0.65rem; border-radius:999px; margin-right:0.6rem;">${String.fromCharCode(65 + i)}</span>
                ${opt}
              </button>
            `).join("")}
          </div>
          <p id="quiz-feedback" style="margin-top:1rem; font-weight:800; min-height:24px;"></p>
        </div>
      `;

      container.querySelectorAll(".quiz-opt-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const chosen = Number(btn.dataset.idx);
          const fb = document.getElementById("quiz-feedback");
          if (chosen === item.ans) {
            score++;
            btn.style.background = "linear-gradient(135deg, #10b981, #059669)";
            fb.style.color = "#6ee7b7";
            fb.textContent = "✨ Magical! That's completely right!";
          } else {
            btn.style.background = "linear-gradient(135deg, #ef4444, #b91c1c)";
            fb.style.color = "#fca5a5";
            fb.textContent = `💫 Good try! The correct answer was: ${item.opts[item.ans]}`;
          }
          container.querySelectorAll(".quiz-opt-btn").forEach(b => b.disabled = true);
          setTimeout(() => {
            idx++;
            if (idx < set.length) renderQ();
            else onWin();
          }, 950);
        });
      });
    };
    renderQ();
  },

  /* 2. Funny Riddles */
  renderRiddleArena({ tier, container, onWin }) {
    const riddles = [
      { q: "I have keys that open no locks, space without a room, and you can enter without going outside. What am I?", a: "KEYBOARD", hint: "You are typing on one!" },
      { q: "The more you take away from me, the bigger I become. What am I?", a: "HOLE", hint: "Digging in the ground creates me." },
      { q: "I speak without a mouth and hear without ears. I have no body, but I come alive with wind. What am I?", a: "ECHO", hint: "Shout in a canyon and I answer back!" }
    ];
    const r = riddles[Math.min(tier, 2)];
    container.innerHTML = `
      <div style="text-align:center; max-width:560px; margin:0 auto;">
        <div class="section-pill">🎭 Sky Sphinx Riddle</div>
        <h3 style="font-size:1.45rem; margin:1rem 0; line-height:1.5;">"${r.q}"</h3>
        <p style="color:#fde047; font-size:0.92rem; margin-bottom:1rem;">💡 Hint: ${r.hint}</p>
        <input id="riddle-input" class="form-control" placeholder="Type your one-word answer..." style="text-align:center; font-size:1.15rem; margin-bottom:1rem;">
        <div style="display:flex; gap:0.8rem; justify-content:center;">
          <button id="riddle-submit" class="btn btn-gold">✨ Solve Riddle</button>
          <button id="riddle-reveal" class="btn btn-glass">🪄 Magic Hint Fill</button>
        </div>
        <p id="riddle-msg" style="margin-top:0.9rem; font-weight:800;"></p>
      </div>
    `;
    document.getElementById("riddle-reveal").onclick = () => {
      document.getElementById("riddle-input").value = r.a;
    };
    document.getElementById("riddle-submit").onclick = () => {
      const val = document.getElementById("riddle-input").value.trim().toUpperCase();
      if (val.includes(r.a)) {
        onWin();
      } else {
        document.getElementById("riddle-msg").innerHTML = `<span style="color:#fca5a5;">Not quite! Try again or use the Magic Hint.</span>`;
      }
    };
  },

  /* 3. Sliding Enchanted Rune Puzzle */
  renderSlidingPuzzle({ tier, container, onWin }) {
    const emojis = ["🏰", "🦄", "🌟", "🔮", "🐉", "🌈", "🍄", "👑"];
    // Create a nearly solved 3x3 board so players can solve intuitively in 2-5 moves
    let tiles = [1, 2, 3, 4, 5, 6, 7, 0, 8];
    if (tier === 1) tiles = [1, 2, 3, 4, 0, 6, 7, 5, 8];
    if (tier >= 2) tiles = [1, 2, 3, 0, 4, 6, 7, 5, 8];

    const renderBoard = () => {
      const solved = tiles.slice(0, 8).every((v, i) => v === i + 1);
      container.innerHTML = `
        <div style="text-align:center;">
          <div class="section-pill">🧩 Arrange tiles 1 to 8 in order!</div>
          <div style="display:grid; grid-template-columns:repeat(3, 92px); gap:10px; justify-content:center; margin:1.3rem auto;">
            ${tiles.map((val, idx) => val === 0
              ? `<div style="height:92px; border-radius:20px; background:rgba(15,23,42,0.45); border:2px dashed rgba(255,255,255,0.2);"></div>`
              : `<button class="btn btn-portal tile-btn" data-idx="${idx}" style="height:92px; border-radius:20px; font-size:1.5rem; flex-direction:column; padding:0;">
                   <span>${emojis[val - 1]}</span>
                   <span style="font-size:0.85rem;">${val}</span>
                 </button>`
            ).join("")}
          </div>
          <button id="puzzle-auto" class="btn btn-glass" style="font-size:0.85rem;">✨ Cast Auto-Align Spell</button>
        </div>
      `;
      if (solved) {
        setTimeout(onWin, 350);
        return;
      }
      container.querySelectorAll(".tile-btn").forEach(btn => {
        btn.onclick = () => {
          const i = Number(btn.dataset.idx);
          const empty = tiles.indexOf(0);
          const validMoves = [empty - 1, empty + 1, empty - 3, empty + 3];
          if (validMoves.includes(i)) {
            [tiles[i], tiles[empty]] = [tiles[empty], tiles[i]];
            renderBoard();
          }
        };
      });
      document.getElementById("puzzle-auto").onclick = () => {
        tiles = [1, 2, 3, 4, 5, 6, 7, 8, 0];
        renderBoard();
      };
    };
    renderBoard();
  },

  /* 4. Memory Rune Sequence */
  renderMemorySequence({ tier, container, onWin }) {
    const runes = ["🔮", "🌟", "🦋", "🍀", "🔥", "💎"];
    const len = 3 + tier;
    const seq = Array.from({ length: len }, () => runes[Math.floor(Math.random() * runes.length)]);
    let userSeq = [];

    container.innerHTML = `
      <div style="text-align:center;">
        <div class="section-pill">🧠 Memorize this ${len}-Rune Spell!</div>
        <div id="seq-display" style="font-size:2.6rem; letter-spacing:12px; margin:1.3rem 0; padding:1rem; background:rgba(15,23,42,0.6); border-radius:24px;">
          ${seq.join(" ")}
        </div>
        <p id="seq-status" style="color:#fde047; margin-bottom:1rem;">Memorize carefully... hiding in 3 seconds!</p>
        <div id="seq-pad" style="display:none; gap:0.7rem; justify-content:center; flex-wrap:wrap;">
          ${runes.map(r => `<button class="btn btn-glass rune-pick" data-rune="${r}" style="font-size:1.8rem; padding:0.8rem 1.2rem;">${r}</button>`).join("")}
        </div>
      </div>
    `;

    setTimeout(() => {
      const disp = document.getElementById("seq-display");
      const pad = document.getElementById("seq-pad");
      const stat = document.getElementById("seq-status");
      if (!disp) return;
      disp.textContent = "❓ ".repeat(len);
      stat.textContent = "Now tap the runes in exact order!";
      pad.style.display = "flex";

      pad.querySelectorAll(".rune-pick").forEach(btn => {
        btn.onclick = () => {
          userSeq.push(btn.dataset.rune);
          disp.textContent = userSeq.join(" ");
          const curIdx = userSeq.length - 1;
          if (userSeq[curIdx] !== seq[curIdx]) {
            stat.innerHTML = `<span style="color:#fca5a5;">Oops! Sequence reset — try again!</span>`;
            userSeq = [];
            setTimeout(() => { disp.textContent = "❓ ".repeat(len); }, 600);
          } else if (userSeq.length === seq.length) {
            onWin();
          }
        };
      });
    }, 3000);
  },

  /* 5. Guess the Sound (Web Audio Synthesizer) */
  renderSoundGuess({ tier, container, onWin }) {
    const sounds = [
      { name: "Crystal Fairy Bell", icon: "🔔", freqs: [880, 1318, 1760], type: "sine" },
      { name: "Thunder Sky Drum", icon: "🥁", freqs: [130, 98, 75], type: "triangle" },
      { name: "Starship Warp Whistle", icon: "🚀", freqs: [330, 660, 990], type: "sawtooth" }
    ];
    const target = sounds[tier % sounds.length];

    const playTone = () => {
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        target.freqs.forEach((f, i) => {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = target.type;
          osc.frequency.value = f;
          g.gain.setValueAtTime(0.18, ctx.currentTime + i * 0.16);
          g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.16 + 0.35);
          osc.connect(g);
          g.connect(ctx.destination);
          osc.start(ctx.currentTime + i * 0.16);
          osc.stop(ctx.currentTime + i * 0.16 + 0.35);
        });
      } catch (_) {}
    };

    container.innerHTML = `
      <div style="text-align:center;">
        <div class="section-pill">🎧 Acoustic Mystery</div>
        <h3 style="margin:0.8rem 0;">Listen to the Magical Sound & Identify Its Source!</h3>
        <button id="play-sound-btn" class="btn btn-gold" style="font-size:1.15rem; margin:1rem 0;">🔊 Play Mystery Sound</button>
        <div style="display:flex; gap:1rem; justify-content:center; flex-wrap:wrap; margin-top:1rem;">
          ${sounds.map(s => `
            <button class="btn btn-glass sound-choice" data-name="${s.name}" style="padding:1rem 1.4rem; border-radius:24px;">
              ${s.icon} ${s.name}
            </button>
          `).join("")}
        </div>
        <p id="sound-fb" style="margin-top:1rem; font-weight:800;"></p>
      </div>
    `;
    document.getElementById("play-sound-btn").onclick = playTone;
    playTone();

    container.querySelectorAll(".sound-choice").forEach(btn => {
      btn.onclick = () => {
        if (btn.dataset.name === target.name) onWin();
        else document.getElementById("sound-fb").innerHTML = `<span style="color:#fca5a5;">Listen closely and try another sound source!</span>`;
      };
    });
  },

  /* 6. Music Matching */
  renderMusicMatch({ tier, container, onWin }) {
    const notes = [
      { label: "Do (C4)", freq: 261.63, icon: "🎵" },
      { label: "Mi (E4)", freq: 329.63, icon: "🎶" },
      { label: "Sol (G4)", freq: 392.00, icon: "🎼" }
    ];
    let matched = 0;

    const playFreq = (f) => {
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.frequency.value = f;
        g.gain.setValueAtTime(0.18, ctx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.4);
      } catch (_) {}
    };

    container.innerHTML = `
      <div style="text-align:center;">
        <div class="section-pill">🎼 Harmony Studio</div>
        <h3 style="margin:0.8rem 0;">Tap Each Celestial Note to Harmonize the Chord!</h3>
        <div style="display:flex; gap:1rem; justify-content:center; flex-wrap:wrap; margin:1.3rem 0;">
          ${notes.map(n => `
            <button class="btn btn-portal note-btn" data-freq="${n.freq}" style="padding:1.2rem 1.6rem; font-size:1.1rem;">
              ${n.icon} ${n.label}
            </button>
          `).join("")}
        </div>
        <p id="music-prog" style="color:#fde047; font-weight:800;">Harmonized Notes: 0 / ${notes.length}</p>
      </div>
    `;
    container.querySelectorAll(".note-btn").forEach(btn => {
      btn.onclick = () => {
        if (btn.disabled) return;
        playFreq(Number(btn.dataset.freq));
        btn.disabled = true;
        btn.style.opacity = "0.55";
        matched++;
        document.getElementById("music-prog").textContent = `Harmonized Notes: ${matched} / ${notes.length}`;
        if (matched === notes.length) setTimeout(onWin, 450);
      };
    });
  },

  /* 7. Rhythm Challenge */
  renderRhythmChallenge({ tier, container, onWin }) {
    const targetBeats = 4 + tier * 2;
    let beats = 0;

    container.innerHTML = `
      <div style="text-align:center;">
        <div class="section-pill">🥁 Celestial Percussion</div>
        <h3 style="margin:0.8rem 0;">Tap the Glowing Sky Drum ${targetBeats} Times to Charge the Symphony!</h3>
        <button id="drum-pad" class="btn btn-gold" style="width:150px; height:150px; border-radius:50%; font-size:3rem; margin:1.2rem auto; box-shadow:0 0 40px rgba(251,191,36,0.65);">
          🥁
        </button>
        <p id="beat-counter" style="font-size:1.2rem; font-weight:800; color:#fde047;">Beats Charged: 0 / ${targetBeats}</p>
      </div>
    `;

    document.getElementById("drum-pad").onclick = () => {
      beats++;
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.frequency.value = 140 + beats * 35;
        g.gain.setValueAtTime(0.2, ctx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.18);
      } catch (_) {}
      document.getElementById("beat-counter").textContent = `Beats Charged: ${beats} / ${targetBeats}`;
      if (beats >= targetBeats) onWin();
    };
  },

  /* 8. Play Quest Treasure Hunt */
  renderTreasureHunt({ tier, container, onWin }) {
    const spots = [
      { label: "🌴 Whispering Palm Cove", hasTreasure: false },
      { label: " waterfall Crystal Lagoon", hasTreasure: false },
      { label: "🗿 Ancient Sky Totem", hasTreasure: true },
      { label: "⛵ Sunken Cloud Galleon", hasTreasure: false }
    ];
    // Shuffle
    spots.sort(() => Math.random() - 0.5);

    container.innerHTML = `
      <div style="text-align:center;">
        <div class="section-pill">🗺️ Island Clues</div>
        <h3 style="margin:0.8rem 0;">Search the Island Landmarks to Uncover the Buried Chest!</h3>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:1rem; max-width:560px; margin:1.2rem auto;">
          ${spots.map((s, i) => `
            <button class="btn btn-glass dig-btn" data-win="${s.hasTreasure}" style="padding:1.2rem; border-radius:24px;">
              🔍 Dig at ${s.label}
            </button>
          `).join("")}
        </div>
        <p id="dig-msg" style="font-weight:800; color:#fde047; min-height:24px;"></p>
      </div>
    `;

    container.querySelectorAll(".dig-btn").forEach(btn => {
      btn.onclick = () => {
        if (btn.dataset.win === "true") {
          onWin();
        } else {
          btn.disabled = true;
          btn.style.opacity = "0.45";
          document.getElementById("dig-msg").textContent = "🪙 You found shiny seashells! Keep digging at another landmark...";
        }
      };
    });
  },

  /* 9. Createopia: Mood-Based Storytelling */
  renderMoodStoryStudio({ tier, container, onWin }) {
    const stories = {
      Happy: "Under a rainbow waterfall on Createopia, a cheerful cloud-fox painted wings onto every daisy, turning the sky into a festival of flying flowers!",
      Curious: "With a glowing astrolabe in hand, you stepped through a shimmering archway and discovered a library where every book whispered secret star maps!",
      Brave: "When a playful thunder-dragon blocked the sky bridge, you offered it a golden melody bell—and together you soared above the clouds!",
      Calm: "Floating beside lanterns of warm starlight, you wove a gentle breeze that carried peaceful dreams across all seven islands."
    };

    container.innerHTML = `
      <div style="text-align:center; max-width:620px; margin:0 auto;">
        <div class="section-pill">📖 Mood-Based Story Weaver</div>
        <h3 style="margin:0.8rem 0;">First, What Is Your Current Mood Today?</h3>
        <div style="display:flex; gap:0.75rem; justify-content:center; flex-wrap:wrap; margin:1rem 0;">
          ${Object.keys(stories).map(m => `
            <button class="btn btn-portal mood-btn" data-mood="${m}">✨ ${m}</button>
          `).join("")}
        </div>
        <div id="story-stage" style="display:none; margin-top:1.2rem; background:rgba(15,23,42,0.65); padding:1.4rem; border-radius:24px; border:1px solid #fde047;">
          <p id="generated-story" style="font-size:1.1rem; line-height:1.65; color:#fef08a; margin-bottom:1rem;"></p>
          <textarea id="user-ending" class="form-control" rows="2" placeholder="Add your own magical ending sentence..."></textarea>
          <button id="finish-story-btn" class="btn btn-gold" style="margin-top:1rem;">🪶 Publish Story & Claim Reward</button>
        </div>
      </div>
    `;

    container.querySelectorAll(".mood-btn").forEach(btn => {
      btn.onclick = () => {
        const m = btn.dataset.mood;
        document.getElementById("story-stage").style.display = "block";
        document.getElementById("generated-story").textContent = stories[m];
      };
    });

    document.getElementById("finish-story-btn").onclick = () => onWin();
  },

  /* 10. Createopia: Digital Drawing Studio */
  renderDigitalDrawingStudio({ tier, container, onWin }) {
    container.innerHTML = `
      <div style="text-align:center;">
        <div class="section-pill">🖌️ Rainbow Canvas Studio</div>
        <h3 style="margin:0.6rem 0;">Paint Your Magical Creation on the Sky Canvas!</h3>
        <div style="display:flex; gap:0.6rem; justify-content:center; flex-wrap:wrap; margin-bottom:0.8rem;">
          <button class="btn btn-glass color-pick" data-c="#fde047">🟡 Star Gold</button>
          <button class="btn btn-glass color-pick" data-c="#f472b6">🩷 Aurora Pink</button>
          <button class="btn btn-glass color-pick" data-c="#38bdf8">🔵 Sky Cyan</button>
          <button class="btn btn-glass color-pick" data-c="#34d399">🟢 Emerald</button>
          <button id="clear-canvas" class="btn btn-glass">🧹 Clear</button>
        </div>
        <canvas id="wonder-canvas" width="540" height="270" style="background:#0f172a; border:2px solid #fde047; border-radius:24px; max-width:100%; cursor:crosshair; touch-action:none;"></canvas>
        <div style="margin-top:1rem;">
          <button id="save-art-btn" class="btn btn-gold">🎨 Complete Artwork & Claim Reward</button>
        </div>
      </div>
    `;

    const canvas = document.getElementById("wonder-canvas");
    const ctx = canvas.getContext("2d");
    let color = "#fde047";
    let painting = false;

    container.querySelectorAll(".color-pick").forEach(b => {
      b.onclick = () => { color = b.dataset.c; };
    });
    document.getElementById("clear-canvas").onclick = () => ctx.clearRect(0, 0, canvas.width, canvas.height);

    const getPos = (e) => {
      const rect = canvas.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return {
        x: (clientX - rect.left) * (canvas.width / rect.width),
        y: (clientY - rect.top) * (canvas.height / rect.height)
      };
    };

    const draw = (e) => {
      if (!painting) return;
      e.preventDefault();
      const p = getPos(e);
      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 7, 0, Math.PI * 2);
      ctx.fill();
    };

    canvas.addEventListener("mousedown", () => painting = true);
    canvas.addEventListener("mouseup", () => painting = false);
    canvas.addEventListener("mousemove", draw);
    canvas.addEventListener("touchstart", () => painting = true);
    canvas.addEventListener("touchend", () => painting = false);
    canvas.addEventListener("touchmove", draw);

    document.getElementById("save-art-btn").onclick = () => onWin();
  },

  /* 11. Createopia: Digital Poster Making */
  renderDigitalPosterMaker({ tier, container, onWin }) {
    container.innerHTML = `
      <div style="max-width:640px; margin:0 auto; text-align:center;">
        <div class="section-pill">🖼️ Wonderland Poster Designer</div>
        <h3 style="margin:0.6rem 0 1rem;">Design Your Custom Fantasy Event Poster!</h3>
        <div class="grid-2" style="margin-bottom:1rem;">
          <input id="poster-title-in" class="form-control" value="WONDERLAND SKY FESTIVAL" placeholder="Poster Headline">
          <select id="poster-theme-in" class="form-control">
            <option value="linear-gradient(135deg, #6d28d9, #ec4899)">Aurora Twilight</option>
            <option value="linear-gradient(135deg, #0284c7, #10b981)">Ocean Emerald</option>
            <option value="linear-gradient(135deg, #d97706, #be123c)">Royal Sunset</option>
          </select>
        </div>
        <div id="poster-preview" style="background:linear-gradient(135deg, #6d28d9, #ec4899); padding:2.2rem; border-radius:28px; border:3px solid #fde047; box-shadow:0 15px 35px rgba(0,0,0,0.5);">
          <div style="font-size:2.6rem;">🏰✨🚀</div>
          <h2 id="poster-title-out" style="font-size:1.9rem; color:#fde047; margin:0.5rem 0;">WONDERLAND SKY FESTIVAL</h2>
          <p style="color:#fff; font-weight:700;">7 Islands • Endless Adventures • Magic Awaits</p>
        </div>
        <button id="publish-poster-btn" class="btn btn-gold" style="margin-top:1.2rem;">💠 Finalize Poster & Claim Reward</button>
      </div>
    `;
    const titleIn = document.getElementById("poster-title-in");
    const themeIn = document.getElementById("poster-theme-in");
    titleIn.oninput = () => {
      document.getElementById("poster-title-out").textContent = titleIn.value || "MY WONDERLAND POSTER";
    };
    themeIn.onchange = () => {
      document.getElementById("poster-preview").style.background = themeIn.value;
    };
    document.getElementById("publish-poster-btn").onclick = () => onWin();
  },

  /* 12. Curiosity Island: Animal Kingdom Care */
  renderAnimalKingdom({ tier, container, onWin }) {
    const animals = [
      { name: "Pip the Panda", icon: "🐼", food: "🎋 Bamboo Shoots" },
      { name: "Ella the Elephant", icon: "🐘", food: "🍌 Golden Bananas" },
      { name: "Gigi the Giraffe", icon: "🦒", food: "🌿 Acacia Leaves" }
    ];
    let fed = 0;

    container.innerHTML = `
      <div style="text-align:center;">
        <div class="section-pill">🐼 Animal Kingdom Sanctuary</div>
        <h3 style="margin:0.8rem 0;">Feed All 3 Island Friends Their Favorite Treats!</h3>
        <div class="grid-3" style="margin:1.2rem 0;">
          ${animals.map((a, idx) => `
            <div class="glass-panel" style="padding:1.2rem;">
              <div style="font-size:3rem;">${a.icon}</div>
              <h4 style="margin:0.4rem 0;">${a.name}</h4>
              <button class="btn btn-gold feed-btn" style="margin-top:0.6rem;">Feed ${a.food}</button>
            </div>
          `).join("")}
        </div>
      </div>
    `;
    container.querySelectorAll(".feed-btn").forEach(btn => {
      btn.onclick = () => {
        if (btn.disabled) return;
        btn.disabled = true;
        btn.textContent = "💚 Happy & Full!";
        fed++;
        if (fed === animals.length) setTimeout(onWin, 450);
      };
    });
  },

  /* 13. Curiosity Island: Space Exploration Shooter */
  renderSpaceShooter({ tier, container, onWin }) {
    const targetStars = 4 + tier * 2;
    let score = 0;

    container.innerHTML = `
      <div style="text-align:center;">
        <div class="section-pill">🚀 Starfighter Command</div>
        <h3 style="margin:0.6rem 0;">Blast ${targetStars} Cosmic Energy Orbs to Chart the Galaxy!</h3>
        <p id="space-score" style="color:#fde047; font-weight:800; margin-bottom:0.8rem;">Orbs Collected: 0 / ${targetStars}</p>
        <div id="space-arena" style="position:relative; height:260px; max-width:580px; margin:0 auto; background:radial-gradient(circle, #1e1b4b, #090d16); border:2px solid #38bdf8; border-radius:26px; overflow:hidden;">
          <button id="cosmic-orb" class="btn btn-gold" style="position:absolute; top:40%; left:45%; border-radius:50%; width:58px; height:58px; font-size:1.6rem; padding:0;">☄️</button>
        </div>
      </div>
    `;

    const orb = document.getElementById("cosmic-orb");
    const moveOrb = () => {
      if (!orb) return;
      orb.style.top = `${Math.random() * 72 + 8}%`;
      orb.style.left = `${Math.random() * 78 + 8}%`;
    };
    const timer = setInterval(moveOrb, 1100);

    orb.onclick = () => {
      score++;
      document.getElementById("space-score").textContent = `Orbs Collected: ${score} / ${targetStars}`;
      if (score >= targetStars) {
        clearInterval(timer);
        onWin();
      } else {
        moveOrb();
      }
    };
  },

  /* 14. Funfinity: Timed Word Game (4 Levels: Small, Medium, High, Very High) */
  renderTimedWordSprint({ tier, container, onWin }) {
    const words = ["WONDER", "GALAXY", "CRYSTAL", "ADVENTURE"][Math.min(tier, 3)];
    const scrambled = words.split("").sort(() => Math.random() - 0.5).join(" ");
    let timeLeft = Math.max(18, 35 - tier * 5);

    container.innerHTML = `
      <div style="text-align:center; max-width:520px; margin:0 auto;">
        <div class="section-pill">⚡ Timed Word Sprint • <span id="word-timer">${timeLeft}s</span></div>
        <h3 style="margin:0.8rem 0;">Unscramble the Enchanted Word Before Time Runs Out!</h3>
        <div style="font-size:2.1rem; font-weight:800; letter-spacing:6px; color:#fde047; margin:1rem 0; background:rgba(15,23,42,0.65); padding:0.9rem; border-radius:20px;">
          ${scrambled}
        </div>
        <input id="word-guess" class="form-control" placeholder="Type unscrambled word..." style="text-align:center; text-transform:uppercase; font-size:1.2rem; margin-bottom:1rem;">
        <button id="word-check" class="btn btn-gold">⚡ Submit Word</button>
      </div>
    `;

    const interval = setInterval(() => {
      timeLeft--;
      const el = document.getElementById("word-timer");
      if (!el) { clearInterval(interval); return; }
      el.textContent = `${timeLeft}s`;
      if (timeLeft <= 0) {
        timeLeft = 25; // Friendly reset so player can retry smoothly
      }
    }, 1000);

    document.getElementById("word-check").onclick = () => {
      const val = document.getElementById("word-guess").value.trim().toUpperCase();
      if (val === words) {
        clearInterval(interval);
        onWin();
      }
    };
  },

  /* 15. Skill Sprout: Public Speaking Experience */
  renderPublicSpeakingStage({ tier, container, onWin }) {
    const prompts = [
      "Introduce yourself as the Ambassador of Wonderland and share one dream you want to achieve!",
      "Explain why kindness and curiosity are the greatest superpowers in school and life.",
      "Deliver a 20-second inspiring keynote pitch for your favorite floating island!"
    ];
    const topic = prompts[Math.min(tier, 2)];

    container.innerHTML = `
      <div style="text-align:center; max-width:600px; margin:0 auto;">
        <div class="section-pill">🎤 Amphitheater Spotlight</div>
        <h3 style="margin:0.8rem 0;">Your Stage Prompt:</h3>
        <div style="background:rgba(244,114,182,0.18); border:1px solid #f472b6; padding:1.2rem; border-radius:22px; font-size:1.12rem; margin-bottom:1.1rem;">
          "${topic}"
        </div>
        <textarea id="speech-notes" class="form-control" rows="3" placeholder="Jot down your opening hook or speak aloud with confidence..."></textarea>
        <button id="deliver-speech-btn" class="btn btn-gold" style="margin-top:1rem;">🌟 Complete Stage Delivery & Claim Trophy</button>
      </div>
    `;
    document.getElementById("deliver-speech-btn").onclick = () => onWin();
  }
};
