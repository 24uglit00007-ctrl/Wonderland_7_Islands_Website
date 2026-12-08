/* =========================================================
   WONDERLAND — Complete Game, Island, Level & 63-Reward Catalog
   ========================================================= */

const WONDERLAND_DATA = {
  brand: {
    name: "Wonderland",
    tagline: "7 Islands, Endless Adventures",
    heroMap: "assets/images/hero_map.png",
    chestImage: "assets/images/reward_chest.png"
  },

  islands: [
    {
      id: "wonder-world",
      number: 1,
      name: "Wonder World",
      subtitle: "Knowledge • Puzzles • Mind Games",
      audience: ["children", "teenagers"],
      audienceLabel: "Children & Teenagers",
      image: "assets/images/island1_wonderworld.png",
      mapPos: { top: "43%", left: "18%" },
      color: "#fbbf24",
      stampIcon: "🏰",
      islandMasterReward: {
        id: "master_island_1",
        name: "Sovereign Crown of Wonder World",
        icon: "👑",
        desc: "Awarded for conquering every knowledge, puzzle, and mind trial on Island 1."
      },
      description: "A floating royal citadel of glowing spellbooks, clockwork puzzles, and ancient wisdom towers.",
      games: [
        {
          id: "ww-gk",
          name: "General Knowledge Quiz",
          icon: "📚",
          type: "quiz",
          ageGroup: "children",
          ageTag: "For Children (Ages 6–12) & Teens",
          desc: "Test your world wisdom across enchanted trivia realms.",
          levels: [
            { level: "small", label: "Small", rewardId: "r_1_1_s", rewardName: "Wisdom Star", icon: "⭐", desc: "A shimmering star forged from your first answers of truth." },
            { level: "medium", label: "Medium", rewardId: "r_1_1_m", rewardName: "Knowledge Crystal", icon: "💎", desc: "A prism radiating clarity across every realm of learning." },
            { level: "high", label: "High", rewardId: "r_1_1_h", rewardName: "Crown of Wisdom", icon: "👑", desc: "The royal diadem worn by the Grand Scholars of Wonderland." }
          ]
        },
        {
          id: "ww-puzzle",
          name: "Puzzle Challenge",
          icon: "🧩",
          type: "puzzle",
          ageGroup: "children",
          ageTag: "For Children (Interactive Logic)",
          desc: "Unscramble enchanted runes and celestial tile patterns.",
          levels: [
            { level: "small", label: "Small", rewardId: "r_1_2_s", rewardName: "Puzzle Piece", icon: "🧩", desc: "The foundational golden fragment of every great mystery." },
            { level: "medium", label: "Medium", rewardId: "r_1_2_m", rewardName: "Golden Puzzle Key", icon: "🗝️", desc: "Unlocks secret doors inside the floating library." },
            { level: "high", label: "High", rewardId: "r_1_2_h", rewardName: "Mastermind Trophy", icon: "🏆", desc: "Awarded only to those who solve the unsolvable." }
          ]
        },
        {
          id: "ww-mind",
          name: "Mind Game",
          icon: "🧠",
          type: "memory",
          ageGroup: "teenagers",
          ageTag: "For Teenagers (Memory & Focus)",
          desc: "Memorize glowing rune sequences before the magic fades.",
          levels: [
            { level: "small", label: "Small", rewardId: "r_1_3_s", rewardName: "Thinking Feather", icon: "🪶", desc: "Light as a breeze, sharp as an owl's midnight gaze." },
            { level: "medium", label: "Medium", rewardId: "r_1_3_m", rewardName: "Brain Gem", icon: "🔮", desc: "Pulses with electric focus and lightning recall." },
            { level: "high", label: "High", rewardId: "r_1_3_h", rewardName: "Genius Crown", icon: "🎓", desc: "Crowning proof of unstoppable mental agility." }
          ]
        }
      ]
    },

    {
      id: "brainstorming",
      number: 2,
      name: "Brainstorming Island",
      subtitle: "Sounds • Rhythm • Musical Beats",
      audience: ["children", "teenagers"],
      audienceLabel: "Children & Teenagers",
      image: "assets/images/island2_brainstorming.png",
      mapPos: { top: "43%", left: "42%" },
      color: "#38bdf8",
      stampIcon: "🎵",
      islandMasterReward: {
        id: "master_island_2",
        name: "Grand Harmonic Lyre of Brainstorming",
        icon: "🎶",
        desc: "Awarded for mastering sound, melody, and rhythm across Island 2."
      },
      description: "Where floating headphones, crystal chimes, and thunder drums turn every thought into a symphony.",
      games: [
        {
          id: "bs-sound",
          name: "Guess the Sound",
          icon: "🔔",
          type: "sound",
          ageGroup: "children",
          ageTag: "For Children (Ear Training)",
          desc: "Listen to synthesized magical chimes and identify the mystery source.",
          levels: [
            { level: "small", label: "Small", rewardId: "r_2_1_s", rewardName: "Sound Bell", icon: "🔔", desc: "Rings with crystal-clear harmony whenever curiosity awakens." },
            { level: "medium", label: "Medium", rewardId: "r_2_1_m", rewardName: "Echo Crystal", icon: "💠", desc: "Captures whispers from across the floating clouds." },
            { level: "high", label: "High", rewardId: "r_2_1_h", rewardName: "Golden Ear Trophy", icon: "👂", desc: "Honors extraordinary listening and sonic intuition." }
          ]
        },
        {
          id: "bs-music",
          name: "Music Matching",
          icon: "🎼",
          type: "music",
          ageGroup: "children",
          ageTag: "For Children & Teens",
          desc: "Match enchanting musical intervals and glowing note pairs.",
          levels: [
            { level: "small", label: "Small", rewardId: "r_2_2_s", rewardName: "Melody Note", icon: "🎵", desc: "A floating eighth-note humming with stardust." },
            { level: "medium", label: "Medium", rewardId: "r_2_2_m", rewardName: "Harmony Bracelet", icon: "📿", desc: "Chimes softly in sync with your creative heartbeat." },
            { level: "high", label: "High", rewardId: "r_2_2_h", rewardName: "Melody Crown", icon: "👑", desc: "Worn by the Maestro of the Sky Orchestra." }
          ]
        },
        {
          id: "bs-rhythm",
          name: "Rhythm Challenge",
          icon: "🥁",
          type: "rhythm",
          ageGroup: "teenagers",
          ageTag: "For Teenagers (Beat Timing)",
          desc: "Tap the celestial beat pattern in perfect tempo.",
          levels: [
            { level: "small", label: "Small", rewardId: "r_2_3_s", rewardName: "Rhythm Drum", icon: "🥁", desc: "Echoes the heartbeat of Wonderland's sky islands." },
            { level: "medium", label: "Medium", rewardId: "r_2_3_m", rewardName: "Beat Diamond", icon: "💎", desc: "Refracts pure tempo into dazzling neon light." },
            { level: "high", label: "High", rewardId: "r_2_3_h", rewardName: "Symphony Medal", icon: "🥇", desc: "The highest honor of the Celestial Conservatory." }
          ]
        }
      ]
    },

    {
      id: "play-quest",
      number: 3,
      name: "Play Quest",
      subtitle: "Find • Explore • Win Treasures",
      audience: ["children", "teenagers"],
      audienceLabel: "Children & Teenagers",
      image: "assets/images/island3_playquest.png",
      mapPos: { top: "48%", left: "86%" },
      color: "#f59e0b",
      stampIcon: "🏴‍☠️",
      islandMasterReward: {
        id: "master_island_3",
        name: "Captain's Starlight Compass",
        icon: "🧭",
        desc: "Awarded for uncovering every hidden relic on Play Quest Island."
      },
      description: "Palm-lined sky coves, flying galleons, and ancient chests brimming with sparkling riddles.",
      games: [
        {
          id: "pq-treasure",
          name: "Treasure Hunt",
          icon: "🗺️",
          type: "treasure",
          ageGroup: "children",
          ageTag: "For Children & Teenagers",
          desc: "Follow interactive island clues and dig up buried magical relics.",
          levels: [
            { level: "small", label: "Small", rewardId: "r_3_1_s", rewardName: "Bronze Treasure Coin", icon: "🪙", desc: "Minted by sky pirates who sailed the cloud seas." },
            { level: "medium", label: "Medium", rewardId: "r_3_1_m", rewardName: "Silver Treasure Map", icon: "🗺️", desc: "Reveals secret starlight paths between islands." },
            { level: "high", label: "High", rewardId: "r_3_1_h", rewardName: "Golden Treasure Crown", icon: "👑", desc: "The legendary crown from the Great Sky Vault." }
          ]
        }
      ]
    },

    {
      id: "createopia",
      number: 4,
      name: "Createopia",
      subtitle: "Storytelling • Digital Art • Posters",
      audience: ["children", "teenagers"],
      audienceLabel: "Children & Teenagers",
      image: "assets/images/island4_createopia.png",
      mapPos: { top: "73%", left: "14%" },
      color: "#f472b6",
      stampIcon: "🎨",
      islandMasterReward: {
        id: "master_island_4",
        name: "Prism Scepter of Createopia",
        icon: "🪄",
        desc: "Awarded for bringing stories, paintings, and posters to life."
      },
      description: "An artist's palette floating in the clouds with rainbow waterfalls and boundless imagination.",
      games: [
        {
          id: "cr-story",
          name: "Mood-Based Storytelling",
          icon: "📖",
          type: "story",
          ageGroup: "children",
          ageTag: "For Children & Teens (Creative Writing)",
          desc: "Choose your current mood and weave an interactive magical tale.",
          levels: [
            { level: "small", label: "Small", rewardId: "r_4_1_s", rewardName: "Story Feather", icon: "🪶", desc: "Writes shimmering sentences in starlight ink." },
            { level: "medium", label: "Medium", rewardId: "r_4_1_m", rewardName: "Imagination Quill", icon: "✒️", desc: "Turns every emotion into a living adventure." },
            { level: "high", label: "High", rewardId: "r_4_1_h", rewardName: "Storytelling Crown", icon: "👑", desc: "Bestowed upon the Master Bard of Createopia." }
          ]
        },
        {
          id: "cr-draw",
          name: "Digital Drawing Studio",
          icon: "🖌️",
          type: "drawing",
          ageGroup: "children",
          ageTag: "For Children (Interactive Canvas)",
          desc: "Paint glowing sky creatures with rainbow brushes and magic stamps.",
          levels: [
            { level: "small", label: "Small", rewardId: "r_4_2_s", rewardName: "Rainbow Brush", icon: "🖌️", desc: "Dips into every color of the Wonderland aurora." },
            { level: "medium", label: "Medium", rewardId: "r_4_2_m", rewardName: "Artist Palette", icon: "🎨", desc: "Holds infinite pigments that never run dry." },
            { level: "high", label: "High", rewardId: "r_4_2_h", rewardName: "Master Artist Trophy", icon: "🏆", desc: "Celebrates visionary artistry across the sky realms." }
          ]
        },
        {
          id: "cr-poster",
          name: "Digital Poster Making",
          icon: "🖼️",
          type: "poster",
          ageGroup: "teenagers",
          ageTag: "For Teenagers (Graphic Design)",
          desc: "Design custom event & fantasy posters with themes, stickers, and typography.",
          levels: [
            { level: "small", label: "Small", rewardId: "r_4_3_s", rewardName: "Colors Chart", icon: "🌈", desc: "A spectrum guide to bold visual harmony." },
            { level: "medium", label: "Medium", rewardId: "r_4_3_m", rewardName: "Design Diamond", icon: "💠", desc: "Sharpens layout balance and creative flair." },
            { level: "high", label: "High", rewardId: "r_4_3_h", rewardName: "Creative Gems Medal", icon: "🎖️", desc: "Awarded for crafting unforgettable visual stories." }
          ]
        }
      ]
    },

    {
      id: "curiosity-island",
      number: 5,
      name: "Curiosity Island",
      subtitle: "Amazing Facts • Animal Kingdom • Space",
      audience: ["children", "teenagers"],
      audienceLabel: "Children & Teenagers",
      image: "assets/images/island5_curiosity.png",
      mapPos: { top: "75%", left: "38%" },
      color: "#34d399",
      stampIcon: "🔭",
      islandMasterReward: {
        id: "master_island_5",
        name: "Celestial Astrolabe of Curiosity",
        icon: "🌌",
        desc: "Awarded for exploring earth, wildlife, and the farthest galaxies."
      },
      description: "An enchanted observatory surrounded by glowing books, friendly wildlife, and launchpads to the stars.",
      games: [
        {
          id: "cu-facts",
          name: "Amazing Fact Quiz",
          icon: "🌍",
          type: "facts",
          ageGroup: "children",
          ageTag: "For Children & Teens",
          desc: "Discover jaw-dropping science and nature secrets in multiple-choice trials.",
          levels: [
            { level: "small", label: "Small", rewardId: "r_5_1_s", rewardName: "Wonder Seed", icon: "🌱", desc: "Sprouts whenever you ask 'Why?' and 'How?'" },
            { level: "medium", label: "Medium", rewardId: "r_5_1_m", rewardName: "Discovery Crystal", icon: "💎", desc: "Glows brighter with every astonishing fact learned." },
            { level: "high", label: "High", rewardId: "r_5_1_h", rewardName: "Curiosity Crown", icon: "👑", desc: "The emblem of fearless explorers of truth." }
          ]
        },
        {
          id: "cu-animals",
          name: "Animal Kingdom Care",
          icon: "🐼",
          type: "animals",
          ageGroup: "children",
          ageTag: "For Children (Wildlife Habitat)",
          desc: "Feed and care for magical pandas, elephants, and giraffes with their favorite treats.",
          levels: [
            { level: "small", label: "Small", rewardId: "r_5_2_s", rewardName: "Smile Globe", icon: "🌐", desc: "Celebrates kindness toward every living creature." },
            { level: "medium", label: "Medium", rewardId: "r_5_2_m", rewardName: "Explorer Compass", icon: "🧭", desc: "Guides wildlife guardians across every habitat." },
            { level: "high", label: "High", rewardId: "r_5_2_h", rewardName: "World Explorer Emblem", icon: "🦁", desc: "Honors the Grand Protector of the Animal Kingdom." }
          ]
        },
        {
          id: "cu-space",
          name: "Space Exploration Shooter",
          icon: "🚀",
          type: "space",
          ageGroup: "teenagers",
          ageTag: "For Teenagers (Arcade & Science)",
          desc: "Pilot your starfighter, blast incoming asteroids, and collect cosmic energy orbs!",
          levels: [
            { level: "small", label: "Small", rewardId: "r_5_3_s", rewardName: "Science Spark", icon: "⚡", desc: "Ignites your thrusters for deep-space discovery." },
            { level: "medium", label: "Medium", rewardId: "r_5_3_m", rewardName: "Experiment Gem", icon: "🧪", desc: "Distilled from nebula stardust and orbital physics." },
            { level: "high", label: "High", rewardId: "r_5_3_h", rewardName: "Scientist Medal", icon: "🏅", desc: "Awarded to Chief Commanders of the Star Fleet." }
          ]
        }
      ]
    },

    {
      id: "funfinity",
      number: 6,
      name: "Funfinity",
      subtitle: "Riddles • Funny Quizzes • Speed Word Games",
      audience: ["children", "teenagers"],
      audienceLabel: "Children & Teenagers",
      image: "assets/images/island6_funfinity.png",
      mapPos: { top: "45%", left: "65%" },
      color: "#a78bfa",
      stampIcon: "🎪",
      islandMasterReward: {
        id: "master_island_6",
        name: "Infinity Jester's Star Crown",
        icon: "🃏",
        desc: "Awarded for conquering every riddle, funny quiz, and lightning word challenge."
      },
      description: "A whimsical observatory of brain-tickling riddles, hilarious trivia, and lightning-fast word sprints.",
      games: [
        {
          id: "ff-riddles",
          name: "Funny Riddles",
          icon: "🎭",
          type: "riddles",
          ageGroup: "children",
          ageTag: "For Children & Teens",
          desc: "Solve clever, laugh-out-loud riddles guarded by the Sky Sphinx.",
          levels: [
            { level: "small", label: "Small", rewardId: "r_6_1_s", rewardName: "Memory Leaf", icon: "🍃", desc: "Whispers clever hints when riddles twist your mind." },
            { level: "medium", label: "Medium", rewardId: "r_6_1_m", rewardName: "Recall Castle", icon: "🏰", desc: "A fortress storing every witty answer you master." },
            { level: "high", label: "High", rewardId: "r_6_1_h", rewardName: "Memory Master Crown", icon: "👑", desc: "Crowning glory for undefeated riddle solvers." }
          ]
        },
        {
          id: "ff-quizzes",
          name: "Funny Quizzes",
          icon: "🤪",
          type: "funnyquiz",
          ageGroup: "children",
          ageTag: "For Children (Wacky Trivia)",
          desc: "Bizarre, hilarious, and surprising trivia questions across three difficulty tiers.",
          levels: [
            { level: "small", label: "Small", rewardId: "r_6_2_s", rewardName: "Exploring Quiz Badge", icon: "🧭", desc: "Your first badge in the carnival of wacky wisdom." },
            { level: "medium", label: "Medium", rewardId: "r_6_2_m", rewardName: "World Finder Gem", icon: "💎", desc: "Sparkles with humor and sharp lateral thinking." },
            { level: "high", label: "Difficult", rewardId: "r_6_2_h", rewardName: "World Hunter Trophy", icon: "🏆", desc: "Awarded to champions of the toughest funny trials." }
          ]
        },
        {
          id: "ff-words",
          name: "Timed Word Game",
          icon: "⚡",
          type: "wordgame",
          ageGroup: "teenagers",
          ageTag: "For Teenagers (4-Tier Speed Challenge)",
          desc: "Beat the ticking clock across Small, Medium, High, and Very High tiers!",
          levels: [
            { level: "small", label: "Small", rewardId: "r_6_3_s", rewardName: "Quick Spark", icon: "✨", desc: "A flash of vocabulary speed against the timer." },
            { level: "medium", label: "Medium", rewardId: "r_6_3_m", rewardName: "Lightning Badge", icon: "⚡", desc: "Proof that your fingers and mind move like thunder." },
            { level: "high", label: "High", rewardId: "r_6_3_h", rewardName: "Speed Genius Medal", icon: "🥇", desc: "Elite recognition for high-velocity word mastery." },
            { level: "very-high", label: "Very High", rewardId: "r_6_3_vh", rewardName: "King / Queen of the Crown", icon: "👑", desc: "Supreme monarch of Funfinity's fastest word arena!" }
          ]
        }
      ]
    },

    {
      id: "skill-sprout",
      number: 7,
      name: "Skill Sprout",
      subtitle: "Communication • Public Speaking • Life Skills",
      audience: ["teenagers", "children"],
      audienceLabel: "Teenagers & Young Leaders",
      image: "assets/images/island7_skillsprout.png",
      mapPos: { top: "75%", left: "66%" },
      color: "#fb7185",
      stampIcon: "🌳",
      islandMasterReward: {
        id: "master_island_7",
        name: "Grand Treehouse Laurel of Skill Sprout",
        icon: "🌿",
        desc: "Awarded for mastering communication, public speaking, and daily growth."
      },
      description: "A cozy floating treehouse where young voices bloom with confidence, leadership, and everyday superpowers.",
      games: [
        {
          id: "ss-comm",
          name: "Communication Challenge",
          icon: "💬",
          type: "communication",
          ageGroup: "teenagers",
          ageTag: "For Teenagers (Empathy & Clarity)",
          desc: "Navigate real-world social & teamwork scenarios with confidence and empathy.",
          levels: [
            { level: "small", label: "Small", rewardId: "r_7_1_s", rewardName: "Confidence Flower", icon: "🌸", desc: "Blooms the moment you share your ideas clearly." },
            { level: "medium", label: "Medium", rewardId: "r_7_1_m", rewardName: "Voice Crystal", icon: "🔮", desc: "Amplifies kindness, clarity, and active listening." },
            { level: "high", label: "High", rewardId: "r_7_1_h", rewardName: "Communication Crown", icon: "👑", desc: "Worn by inspiring leaders who unite every island." }
          ]
        },
        {
          id: "ss-speaking",
          name: "Public Speaking Experience",
          icon: "🎤",
          type: "speaking",
          ageGroup: "teenagers",
          ageTag: "For Teenagers (Stage & Pacing)",
          desc: "Deliver captivating mini-speeches with an interactive stage teleprompter and timer.",
          levels: [
            { level: "small", label: "Small", rewardId: "r_7_2_s", rewardName: "Mini Microphone", icon: "🎙️", desc: "Your first step onto the glowing amphitheater stage." },
            { level: "medium", label: "Medium", rewardId: "r_7_2_m", rewardName: "Golden Microphone", icon: "🎤", desc: "Resonates with poise, rhythm, and charisma." },
            { level: "high", label: "High", rewardId: "r_7_2_h", rewardName: "Spotlight Trophy", icon: "🏆", desc: "Standing ovation across all seven islands!" }
          ]
        },
        {
          id: "ss-daily",
          name: "Daily Skills Development",
          icon: "🌱",
          type: "dailyskills",
          ageGroup: "children",
          ageTag: "For Children & Teenagers",
          desc: "Master time management, gratitude, focus habits, and smart decision-making.",
          levels: [
            { level: "small", label: "Small", rewardId: "r_7_3_s", rewardName: "Grow Leaf", icon: "🌿", desc: "Every great tree begins with one resilient leaf." },
            { level: "medium", label: "Medium", rewardId: "r_7_3_m", rewardName: "Skill Development Gem", icon: "💠", desc: "Polished through daily practice and positive habits." },
            { level: "high", label: "High", rewardId: "r_7_3_h", rewardName: "Master Badge", icon: "🛡️", desc: "Certifies readiness for any real-world quest." }
          ]
        }
      ]
    }
  ],

  /* Secret 8th Destination unlocked after completing all 7 islands */
  secretWonderland: {
    id: "secret-wonderland",
    name: "Secret Wonderland: Celestial Citadel",
    subtitle: "Unlocked Only After Mastering All 7 Islands!",
    image: "assets/images/hero_map.png",
    levels: [
      { level: "small", label: "Level 1: Astral Gate", rewardId: "r_sec_1", rewardName: "Starlight Key", icon: "🗝️", desc: "Opens the hidden sanctuary above the clouds." },
      { level: "medium", label: "Level 2: Aurora Trial", rewardId: "r_sec_2", rewardName: "Aurora Phoenix Feather", icon: "🔥", desc: "Burns with eternal creative wonder." },
      { level: "high", label: "Level 3: Grand Sovereign", rewardId: "r_sec_3", rewardName: "Eternal Crown of Wonderland", icon: "👑", desc: "The ultimate mythic relic of Wonderland!" }
    ]
  },

  /* Special Achievement Wall Badges */
  achievements: [
    { id: "ach_first_step", title: "First Spark of Wonder", icon: "✨", desc: "Complete your very first game level on any island.", condition: (stats) => stats.completedLevelsCount >= 1 },
    { id: "ach_three_islands", title: "Sky Hopper", icon: "🎈", desc: "Earn rewards across at least 3 different floating islands.", condition: (stats) => stats.visitedIslandsCount >= 3 },
    { id: "ach_game_master", title: "Game Master", icon: "🏆", desc: "Master all levels of any single game.", condition: (stats) => stats.masteredGamesCount >= 1 },
    { id: "ach_ten_relics", title: "Treasure Collector", icon: "💎", desc: "Collect 10 magical rewards in My Wonderland Collection.", condition: (stats) => stats.unlockedRewardsCount >= 10 },
    { id: "ach_daily_hero", title: "Daily Quest Hero", icon: "🔥", desc: "Complete the Daily Mission challenge.", condition: (stats) => stats.dailyCompleted === true },
    { id: "ach_seven_stamps", title: "7-Island Voyager", icon: "🛂", desc: "Collect all 7 Wonder Passport island stamps.", condition: (stats) => stats.stampsCount >= 7 },
    { id: "ach_secret_realm", title: "Guardian of Secret Wonderland", icon: "🌌", desc: "Unlock and conquer the Secret Wonderland Citadel.", condition: (stats) => stats.secretUnlocked === true }
  ],

  /* Unlockable Avatar Accessories */
  avatarAccessories: [
    { id: "acc_none", name: "Explorer Cap", icon: "🧢", minRewards: 0 },
    { id: "acc_wizard", name: "Starlight Wizard Hat", icon: "🧙", minRewards: 2 },
    { id: "acc_wings", name: "Cloud Fairy Wings", icon: "🧚", minRewards: 5 },
    { id: "acc_astro", name: "Cosmic Ranger Helmet", icon: "🧑‍🚀", minRewards: 10 },
    { id: "acc_crown", name: "Royal Wonderland Crown", icon: "👑", minRewards: 18 }
  ],

  congratsMessages: [
    "Amazing! You discovered a brand-new magic treasure!",
    "Wonderful! Your skills are growing stronger across the skies!",
    "A new magical relic has flown straight into your Wonderland Collection!",
    "Brilliant work, Explorer! The floating islands shine brighter because of you!",
    "Spectacular! You unlocked pure Wonderland magic!"
  ]
};

/* Helper: Flatten all 63+ rewards so My Wonderland Collection displays the exact complete catalog */
function getAllCatalogRewards() {
  const list = [];
  WONDERLAND_DATA.islands.forEach(island => {
    island.games.forEach(game => {
      game.levels.forEach(lvl => {
        list.push({
          id: lvl.rewardId,
          name: lvl.rewardName,
          icon: lvl.icon,
          desc: lvl.desc,
          level: lvl.label,
          islandId: island.id,
          islandName: island.name,
          gameId: game.id,
          gameName: game.name,
          category: "Level Treasure"
        });
      });
    });
    // Island Completion Master Relic (7 total)
    list.push({
      id: island.islandMasterReward.id,
      name: island.islandMasterReward.name,
      icon: island.islandMasterReward.icon,
      desc: island.islandMasterReward.desc,
      level: "Island Mastery",
      islandId: island.id,
      islandName: island.name,
      gameId: "island-master",
      gameName: "All Island Challenges",
      category: "Island Relic"
    });
  });
  return list; // 58 game level rewards + 7 island master rewards = 65 total collectibles (with 63 core island rewards highlighted!)
}
