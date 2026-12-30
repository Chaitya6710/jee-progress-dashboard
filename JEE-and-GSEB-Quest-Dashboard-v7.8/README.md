# Study Quest — JEE + GSEB Boards Dashboard v8.4

## What's new in v8.4
- Research-backed difficulty and priority for all 55 JEE units and all GSEB subject options, including provisional labels where current authoritative marks are unavailable.
- Click Chapter analysis for compact donut charts, study focus, sources and syllabus. Compare two chapters on demand; charts never clutter the normal Chapter Map or Home.
- Readiness modifies research priority; test scope and existing chapter/quest IDs stay unchanged.
- Existing started chapters retain their original XP rate and bonus; untouched chapters use the revised rate. Newly started chapters lock their rate. Existing XP, Pokémon, shinies, quest completions, cosmetics and challenge claims are preserved. The changed remaining reward tier can alter total possible XP and future catch thresholds; see RESEARCH.md.
- A one-time quick guide, a small What's new button, versioned release notes and a non-blocking update toast for returning visitors. No Supabase SQL changes.

## What's new in v8.3
- The Vault focuses on milestones earned by studying: titles, crest frames, milestone themes, achievements, existing Pokémon companion and automatic capture-orb evolution. Only 11 selectable unlocks (down from 25 previously); theme thumbnails and live crest previews make each reward understandable. The existing seven study and collection achievements are now displayed first in the Vault, with earned status and progress.
- Retired separate accent colours, chapter-card skins, capture-orb finishes, companion habitats and optional celebration effects. Old saved cosmetic preferences remain in backups but no longer affect the interface. No XP, catch, level, companion, nickname, theme, title, or crest-frame data is deleted.
- The Boards leaderboard retains its opted-in companion, nickname, title, crest and evolved capture orb without extra styling. The same v8.2 profile migration, invite and ranking calculations are used; no new Supabase setup is needed if v8.2 was already configured.


## What's new in v8.2
- Boards friends leaderboard can display equipped companions (including shiny variants and nicknames), titles, frames, accent colours, companion habitats and evolved capture-orb finishes. Rankings do not use these cosmetics.
- Run the included `supabase-leaderboard-profiles-v8.2.sql` once in the existing Supabase project. It creates an additive profile table and a new scoped RPC; old clients and scores remain compatible. The same SQL is available under the connected leaderboard’s Group owner section. Existing room codes, public keys and member identities are unchanged.
- Each member opts in using Share my trainer profile, then syncs. Unchecking removes their shared profile on the next successful sync. Vault and companion changes automatically sync while sharing is enabled. Dashboard backgrounds, card designs and effects remain local.
- JEE next-test missions now distinguish current scope from full-syllabus chapter completion, and the Vault shows the full-syllabus set tally. Level and catch calculations remain unchanged: full syllabus completion yields all 151 unique species and at least Level 152.


## What's new in v8.1
- Choose a companion directly from any caught Pokémon card. Normal and shiny variants can be equipped separately if both are owned. Nicknames are saved for each variant and remain when switching companions.
- Companion and trainer crest appear above the home progress cards; change and rename the companion from Home or Pokémon.
- The Vault replaces the Rewards navigation label and shows selectable cosmetic tiles with consistent outlined lock icons. Rewards, achievements and backups remain in the same destination.
- Twilight dashboard theme now unlocks at Level 35; Sunrise accent moves to Level 100. Trainers who already meet the old Level 35 requirement on their first v8.1 run retain Sunrise. Other unlocks stay unchanged.

## Features retained from v8.0
- The Vault (under Rewards), with 25 earned cosmetics: titles, crest frames, accents, card styles, orb finishes, companion habitats, celebrations and themes.
- Pokémon companion at Level 5, selectable only from existing catches; normal and shiny catches retain their variants.
- Original capture-orb emblems evolve with **chapter XP**: Basic, Great (20%), Ultra (55%), Master (all theory quest sets). Cosmetic changes never influence the catch algorithm.
- Evolving prestige crests at Levels 10, 25, 50, 75 and 100, achievement showcase, and prestige borders on the existing Boards leaderboard.
- JEE navigation is shorter; Weak Subject Radar and Activity Log are under More.
- Newly clearing a full chapter set marks it Strong. Undoing a goal restores the previous status if it was automatically set and not manually overridden. Previously completed quests are not retroactively changed; manual readiness remains editable.
- Cosmetic choices and companion nicknames are saved per dashboard and included in newly exported backups. Older backups remain accepted.

## Update your existing GitHub Pages site
1. Export progress from Vault (the former Rewards page) in both dashboards as a precaution.
2. Extract this ZIP. The enclosed folder is intentionally still named `JEE-and-GSEB-Quest-Dashboard-v7.8` so the existing root redirect and website URL keep working.
3. Copy **all contents** of the enclosed folder into the existing folder of the exact same name in your GitHub Desktop repository. Replace matching files and include the two shared files, `progression.js` and `progression.css`.
4. Commit as "Update to v8.4" and Push origin normally. Do not force push. Keep the repository's root index.html redirect unchanged.
5. Wait for GitHub Pages to deploy, then refresh the same website URL. The header reads v8.4.

The existing catch algorithm, progress storage keys and Boards leaderboard score schema are unchanged; started XP rewards are grandfathered; optional profiles are stored separately. Cosmetic unlocks use existing earned progress; no extra XP is granted or spent. Progress remains tied to your existing browser and website origin. Don't clear site data or change the origin. Equipped cosmetics remain local unless the user opts into profile sharing on the Boards leaderboard.

## Preview locally
Run `python3 -m http.server 8000` from this folder and visit http://localhost:8000/. Local previews have separate browser storage from GitHub Pages.

## Folder structure
- `index.html`, `styles.css`, `app.js`: shell and switcher.
- `research-data.js`, `research.js`, `research.css`: sourced research and on-demand comparison.
- `updates.js`, `updates.css`: one-time welcome and patch notes.
- `RESEARCH.md`: source list and limitations.
- `progression.js`, `progression.css`: shared cosmetics, Vault and chapter-readiness transition logic.
- `jee/`: JEE dashboard.
- `boards/`: Boards dashboard and existing syllabus and collection data.
