# Wonderland — 7 Islands, Endless Adventures

## Folder Overview
- `index.html`: Main homepage with interactive 3D floating island world map, Children vs. Teenagers category filter, Daily Mission, and Rewards preview.
- `css/styles.css`: 3D floating animations, sky particles, glassmorphic navigation, and full-screen treasure chest celebration styles.
- `js/data.js`: Complete catalog of 7 Islands, 19 Games, Children & Teenager tracks, 63+ Rewards, Wonder Passport stamps, Achievements, and Secret Wonderland.
- `js/auth-db.js`: SHA-256 password hashing and persistent progress engine (syncs with Python FastAPI + SQLite and works offline via browser storage).
- `js/games-engine.js`: Interactive playable games for all 19 challenges.
- `pages/`: All 13 website views (`explore.html`, `island.html`, `level.html`, `game.html`, `dashboard.html`, `passport.html`, `achievements.html`, `secret.html`, `login.html`, `signup.html`, `profile.html`, `about.html`, `contact.html`).
- `backend/server.py`: Optional FastAPI + SQLite backend (`pip install fastapi uvicorn && uvicorn backend.server:app --reload`).
