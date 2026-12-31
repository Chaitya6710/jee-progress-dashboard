# Study Quest · JEE + GSEB Boards (v8.13)

A flexible study tracker with chapter-based quests, rewards, a private friends leaderboard and personal Dual Prep. This release reorganises files only; the v8.12 daily quest and welcome-guide features are retained.

## Website links

All links stay under the existing GitHub Pages origin: **https://chaitya6710.github.io/jee-progress-dashboard/**.

- [Combined dashboard — JEE](https://chaitya6710.github.io/jee-progress-dashboard/#jee)
- [Combined dashboard — Boards](https://chaitya6710.github.io/jee-progress-dashboard/#boards)
- [Dual Prep](https://chaitya6710.github.io/jee-progress-dashboard/dual-prep/)
- [Standalone JEE](https://chaitya6710.github.io/jee-progress-dashboard/jee/)
- [Standalone Boards](https://chaitya6710.github.io/jee-progress-dashboard/boards/)

The old versioned dashboard address, its JEE and Boards subpages, and the old Dual Prep filename all remain valid. Their small HTML forwarding pages retain URL query strings and fragments (including #jee and #boards). The versioned compatibility folder is intentionally retained; it does not contain another copy of the dashboard. Root-level older Boards and Dual Prep HTML aliases are included too.

## One-time upgrade (GitHub Desktop on Mac)

1. Export your JEE and Boards progress from Vault and your Dual Prep backup as a precaution. Close any open Study Quest tabs before updating.
2. Open GitHub Desktop for **jee-progress-dashboard**, select main, and pull origin. Make sure there are no unrelated uncommitted changes. Open the repository in Finder.
3. Extract the release ZIP. Inside is the **Study-Quest-v8.13** folder. The files inside this folder belong at the **repository root**, NOT in another versioned folder.
4. Move the repository's existing **JEE-and-GSEB-Quest-Dashboard-v7.8** folder somewhere outside the repository as a backup; do not delete the repository or its hidden .git directory. The new ZIP supplies a smaller compatibility folder of the same name.
5. Copy all contents of **Study-Quest-v8.13** into the repository root. Replace the root index.html when prompted. Preserve unrelated files such as .gitattributes and .gitignore. If Finder asks about an unrelated folder, stop and review its contents before replacing it.
6. In GitHub Desktop check the changes: root index.html and the new assets, jee, boards, dual-prep, docs, and database folders should be present, along with the small old compatibility folder. Commit **v8.13 - Restructure site and preserve old links** and Push origin. Do not force push. Keep GitHub Pages publishing from main / (root).
7. After Pages deploys, open the original bookmarked URL and confirm it opens the new v8.13 dashboard. Check JEE, Boards and the old Dual Prep URL.

The dashboard uses the same origin and storage keys, so changing path names does not reset browser-local progress, Pokémon, XP, leaderboard settings, Dual Prep sync or backups. No new Supabase SQL is required. Never clear browser site data when updating. Progress is browser/profile-specific; a local file or localhost preview will not contain your GitHub Pages storage.

## Repository layout

```
index.html                    Combined dashboard (real entry point)
assets/
  css/                        Shared styles and shell styles
  js/                         Shared quest, research, notes, guide and progression logic
jee/                          JEE dashboard and its UI
boards/                       Boards dashboard, UI and syllabus/collection data
dual-prep/                    Stable personal Dual Prep page
docs/                         Research and release history
database/                     Existing optional leaderboard migration
JEE-and-GSEB-Quest-Dashboard-v7.8/
  index.html                  Legacy URL forwarding only
  jee/index.html
  boards/index.html
  Study-Quest-Dual-Prep-v1.1.html
  Study-Quest-Dual-Prep-v1.0.html
```

Additional small root HTML aliases preserve older filenames. Keep them and the compatibility folder in future updates. Only the release archive is versioned; the app itself has stable public paths.

## Preview locally

Run `python3 -m http.server 8000` from the repository root and open http://localhost:8000/. Dual Prep live sync is deliberately limited to the original GitHub Pages website.

## Documentation

- [Release history](docs/CHANGELOG.md)
- [Research sources and limitations](docs/RESEARCH.md)
- [Existing Supabase leaderboard profile migration](database/supabase-leaderboard-profiles-v8.2.sql) (not needed for this update)
