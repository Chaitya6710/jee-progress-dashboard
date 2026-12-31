# Study Quest · JEE + GSEB Boards (v8.15)

A flexible study tracker with chapter-based quests, rewards, a private friends leaderboard and personal Dual Prep. This release refreshes JEE lecture recommendations for Manzil 2027 and preserves earlier study features.

## Website links

All links stay under the existing GitHub Pages origin: **https://chaitya6710.github.io/jee-progress-dashboard/**.

- [Combined dashboard — JEE](https://chaitya6710.github.io/jee-progress-dashboard/#jee)
- [Combined dashboard — Boards](https://chaitya6710.github.io/jee-progress-dashboard/#boards)
- [Dual Prep](https://chaitya6710.github.io/jee-progress-dashboard/dual-prep/)
- [Standalone JEE](https://chaitya6710.github.io/jee-progress-dashboard/jee/)
- [Standalone Boards](https://chaitya6710.github.io/jee-progress-dashboard/boards/)

The old versioned dashboard address, its JEE and Boards subpages, and the old root Boards address remain valid. Their small HTML forwarding pages retain URL query strings and fragments (including #jee and #boards). The versioned compatibility folder is intentionally retained; it does not contain another copy of the dashboard. Dual Prep has one stable URL, /dual-prep/. The four unused versioned Dual Prep aliases have been retired; update any personal bookmark to the stable URL.

## Upgrade from v8.14 (GitHub Desktop on Mac)

1. Export JEE/Boards progress from Vault and your Dual Prep backup as a precaution; close open Study Quest tabs.
2. Open GitHub Desktop, select main, pull origin if offered and confirm no unrelated uncommitted changes. Open the repository in Finder.
3. Extract the ZIP and copy the **contents** of Study-Quest-v8.15 into the repository root, replacing the corresponding files. Do not replace the .git directory or remove unrelated files.
4. If still present, **explicitly delete** the following obsolete files from the repository (copying the ZIP contents alone does not delete existing files):
   - Study-Quest-Dual-Prep-v1.0.html
   - Study-Quest-Dual-Prep-v1.1.html
   - JEE-and-GSEB-Quest-Dashboard-v7.8/Study-Quest-Dual-Prep-v1.0.html
   - JEE-and-GSEB-Quest-Dashboard-v7.8/Study-Quest-Dual-Prep-v1.1.html
   Keep the old folder's JEE and Boards forwarding files, gseb-boards.html, and dual-prep/index.html.
5. Commit **v8.15 - Update Manzil 2027 lectures** and Push origin. Do not force push. Keep GitHub Pages publishing from main / (root).
6. After deployment, check the root JEE and Boards links, friends' old JEE/Boards links, and the canonical Dual Prep URL.

The dashboard uses the same origin and storage keys, so changing path names does not reset browser-local progress, Pokémon, XP, leaderboard settings, Dual Prep sync or backups. No new Supabase SQL is required. Never clear browser site data when updating. Progress is browser/profile-specific; a local file or localhost preview will not contain your GitHub Pages storage.

## Repository layout

```
index.html                    Combined dashboard (real entry point)
assets/
  css/                        Shared styles and shell styles
  js/                         Shared quest, research, notes, guide and progression logic
jee/                          JEE dashboard, UI and Manzil 2027 lecture index
boards/                       Boards dashboard, UI and syllabus/collection data
dual-prep/                    Stable personal Dual Prep page
docs/                         Research and release history
database/                     Existing optional leaderboard migration
JEE-and-GSEB-Quest-Dashboard-v7.8/
  index.html                  Legacy URL forwarding only
  jee/index.html
  boards/index.html
```

The small root gseb-boards.html alias preserves the older Boards filename. Keep it and the remaining compatibility folder in future updates. Only the release archive is versioned; the app itself has stable public paths.

## Preview locally

Run `python3 -m http.server 8000` from the repository root and open http://localhost:8000/. Dual Prep live sync is deliberately limited to the original GitHub Pages website. Its stable URL is publicly reachable on GitHub Pages; not sharing the URL is not authentication.

## Documentation

- [Release history](docs/CHANGELOG.md)
- [Research sources and limitations](docs/RESEARCH.md)
- [Existing Supabase leaderboard profile migration](database/supabase-leaderboard-profiles-v8.2.sql) (not needed for this update)

- [Manzil 2027 lecture index and sources](docs/MANZIL-2027.md)
