## What’s new in v8.12
- Daily sets now contain one or two actual chapter objectives. An internal estimate of the remaining study effort fits the second objective only when appropriate. Strong / Just revision chapters are preferred for the second objective; fresh revision practice is used when needed.
- Completing an exact linked chapter objective awards its daily credit automatically; there is no second checkbox. Previously assigned daily sets and earned XP remain intact. No duration estimates are shown.
- A prominent first-visit Quick guide stays visible until the learner chooses Start studying. Returning users retain the compact release-note notice.
- Keep the stable folder and existing links, including Dual Prep.

## What’s new in v8.11
- Lighter daily assignments built from unfinished original chapter objectives. Long concept goals may be worked on in fresh sections; short daily claims do not certify the full chapter goal. Finishing the linked original goal automatically clears its eligible daily task.
- Light, Balanced and Intensive preferences apply to the next generated daily set. Extra tasks are short practice or revision, not another lecture. Recent assignments and wording rotate; no displayed time estimates. Existing daily tasks, lifetime challenge XP, Pokémon, progress and milestone records are preserved. The original quest icons are unchanged.
- This release keeps the existing folder layout and Dual Prep link. No database changes.

## What’s new in v8.10
- Quick subject assessment in both initial assessment and Chapter Map: select a readiness level for each subject. Fills unassessed chapters by default; replacing existing assessed ratings requires opting in and confirming. Completed quest sets are protected.
- Individual chapter assessment, optional skip, XP, catches, leaderboard and storage keys are unchanged.
- Install by copying updated files into the existing dashboard folder, keeping personal Dual Prep files and other existing files.

# Study Quest — JEE + GSEB Boards Dashboard v8.9

## What's new in v8.9
- One personalised study order in each Chapter Map; completed sets appear at the bottom of that order. Easy first, syllabus and chapter name are alternate views. Exam value only appears in chapter analysis and comparison. The ranking uses readiness, the existing research rank and a small relative-ease boost, with equal scores in syllabus order. Actual JEE quests remain restricted by upcoming test scope.
- Difficulty is relative to the exam and subject, not an official exam rating. Existing research numbers and rank order are unchanged; no new past-paper audit was conducted. The previous XP rate and task workload are retained for all units, including any grandfathered reward tiers already recorded. All progress and catch thresholds are unchanged.
- Every chapter lecture link is paired with its own AI notes action. JEE YouTube searches still require selecting and pasting the specific video URL. Boards direct video links preselect the video. Link styling makes destinations easier to identify.
- Boards can keep up to 10 private groups on one device. Existing membership and trainer profile-sharing settings migrate automatically. Join with another invite or generate and run the existing room setup SQL for a new room (reuse the same Supabase project). Only your selected room's rankings are shown. Shared aggregate scores sync to all saved groups while the dashboard is open, and profile sharing is independently opt-in for each. Group names are local, and a group invite remains private. Leaving one group does not affect the others. No schema upgrade required for existing rooms.

## What's new in v8.8
- JEE Home asks each student to select their personal Session 1 Paper 1 exam date: 20, 21, 22, 23, 24 or 28 January 2027, based on the [NTA public notice of 30 December 2026](https://nta.ac.in/Download/Notice/Notice_20261230203620.pdf). The setting is optional, editable and saved locally; it is also included in exported JEE backups. The countdown uses calendar days in IST.
- Existing Allen test checkpoints are unchanged. The final Session 1 milestone uses the selected date (or the earliest official date as a provisional deadline); editing the date preserves its existing milestone record and claimed XP.
- No changes to study progress, XP, catches, or GSEB's exam schedule. No new Supabase setup.

## What's new in v8.7
- Compact **NotebookLM notes** button inside chapter lecture sections in both dashboards and the Boards video library. Copy a selected direct lecture URL and open Google's notebook app in a new tab; JEE's existing recommendations are search links, so paste the specific chosen YouTube video URL first. Custom lecture links are accepted in both dashboards.
- Copy a prompt tailored to the chapter, subject, syllabus scope and exam. English notes, with JEE Main problem patterns or GSEB board-style practice; prompts explicitly flag unsupported material. Paste the link into Add sources and the prompt into notebook chat after import. The website does not automatically submit either into another site. A manual-copy fallback is available if clipboard permission is blocked. No NotebookLM API or shared notebook setup is needed; students use their own Google account. Public captioned videos are supported by NotebookLM.
- No progress or reward data is modified, and no new Supabase setup is required.

## What's new in v8.6
- Next Toppers and Physics Wallah (NCERT Wallah) Hindi/Hinglish lecture options for all 50 science syllabus units across Chemistry, Physics, Mathematics and Biology. The direct links are matched by published chapter/video metadata; spoken language and full content have not been individually audited. Some lectures combine chapters.
- Removed Gujarati lecture recommendations and Gujarati channel search links. English FL and Computer retain their existing non-Gujarati specialist references where available. English SL, Sanskrit and Computer chapter 9 have no confirmed non-Gujarati recommendation at present.
- No changes to study progress, XP, quests, catches, shinies, companions, leaderboard or its SQL.

## What's new in v8.5 (historical)
- Added optional PW Gujarat and NCERT Wallah (PW) lecture routes in Boards chapter quests and Study Material, keeping the existing recommended videos. Seven additional directly matched videos are included; where no exact link was verified, labelled chapter search links are offered.
- Official PW Gujarat Class 12 collection: https://www.pw.live/gshseb/class-12. English FL/SL lesson-level coverage is not confirmed. Computer and Sanskrit retain the previous recommendations.
- No changes to JEE study features, progress, rewards, or leaderboard SQL.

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
4. Commit as "Update to v8.9" and Push origin normally. Do not force push. Keep the repository's root index.html redirect unchanged.
5. Wait for GitHub Pages to deploy, then refresh the same website URL. The header reads v8.9.

The existing catch algorithm, progress storage keys and Boards leaderboard score schema are unchanged; started XP rewards are grandfathered; optional profiles are stored separately. Cosmetic unlocks use existing earned progress; no extra XP is granted or spent. Progress remains tied to your existing browser and website origin. Don't clear site data or change the origin. Equipped cosmetics remain local unless the user opts into profile sharing on the Boards leaderboard.

## Preview locally
Run `python3 -m http.server 8000` from this folder and visit http://localhost:8000/. Local previews have separate browser storage from GitHub Pages.

## Folder structure
- `index.html`, `styles.css`, `app.js`: shell and switcher.
- `research-data.js`, `research.js`, `research.css`: sourced research and on-demand comparison.
- `notebook-notes.js`, `notebook-notes.css`: optional chapter-specific lecture notes helper.
- `updates.js`, `updates.css`: one-time welcome and patch notes.
- `RESEARCH.md`: source list and limitations.
- `progression.js`, `progression.css`: shared cosmetics, Vault and chapter-readiness transition logic.
- `jee/`: JEE dashboard.
- `boards/`: Boards dashboard and existing syllabus and collection data.
