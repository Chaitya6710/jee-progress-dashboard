# Study Quest — JEE + GSEB Boards Dashboard v7.11

A visual-only update to GSEB quest-emblem colors, building on the v7.10 dashboard. No changes to XP, quests, saved progress, Pokémon, syllabus, leaderboard or storage keys.

## Update the existing GitHub Pages site
1. As a precaution, export your saved progress from Rewards in both dashboards.
2. Extract this ZIP. The enclosed folder is still named `JEE-and-GSEB-Quest-Dashboard-v7.8` so that the existing root redirect keeps working.
3. Copy the following files over their matching files in that existing folder on GitHub: `index.html`, `README.md`, `jee/index.html`, `jee/styles.css`, `jee/app.js`, `boards/index.html`, `boards/styles.css`, `boards/app.js`. Or replace all contents of the existing folder with the matching ZIP contents.
4. Commit and wait for GitHub Pages. Keep the repository's root index.html redirect unchanged.
5. Refresh the same website URL. The footer/header version now reads v7.11.

## Preview locally
Open the enclosed folder's index.html, or run `python3 -m http.server 8000` from the enclosed folder and browse to http://localhost:8000/. Browser storage is tied to the site origin; a local preview or different host may have separate progress.

The original localStorage keys, quest logic, XP, Pokémon and leaderboard configuration are unchanged. Keep the same published origin to retain browser progress.

## Folder structure
- `index.html`, `styles.css`, `app.js`: shell and switcher.
- `jee/index.html`, `jee/styles.css`, `jee/app.js`: JEE dashboard.
- `boards/index.html`, `boards/styles.css`, `boards/syllabus.js`, `boards/pokemon.js`, `boards/app.js`: Boards dashboard.
