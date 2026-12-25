# Study Quest — JEE + GSEB Boards Dashboard v7.8
This is the same v7.8 dashboard, reorganised into a static website folder. No package installation, compilation or database migration is required.

## Run it
- Open the folder's `index.html` in a browser, or serve the folder locally using a static web server. A local server is recommended for reliable browser storage:
  `python3 -m http.server 8000` (run in this folder), then open `http://localhost:8000/`.
- Use the JEE / Boards toggle as before.

## Deploy on your existing GitHub Pages website
1. Export your current progress in **both** dashboards (Rewards → Export my progress) as a precaution.
2. Extract the ZIP. Open the folder inside it.
3. Upload its **contents** (not the outer folder) to the root of the existing GitHub Pages repository. Replace the old root `index.html`, and keep the directory structure.
4. Commit the files and wait for the existing Pages deployment to finish.
5. Open the same published website URL; the #jee and #boards links continue to work.

The original localStorage keys, quest logic, XP, Pokemon and leaderboard configuration are unchanged. On the **same hosted origin** (scheme, hostname and port), your saved browser data remains available. Browsers do not guarantee the same local storage for different file:// URLs or local server origins. If opening from your downloads folder or another website, use the exported progress backups as needed. If moving across origins, the leaderboard group identity may need to be reconnected separately; do not leave the original group merely to migrate.

## Folder structure
- `index.html`, `styles.css`, `app.js`: dashboard switcher and shared site shell.
- `jee/index.html`, `jee/styles.css`, `jee/app.js`: JEE dashboard.
- `boards/index.html`, `boards/styles.css`, `boards/syllabus.js`, `boards/pokemon.js`, `boards/app.js`: Boards dashboard, syllabus, Pokemon data and leaderboard.

All internal paths are relative, suitable for GitHub Pages project sites.
