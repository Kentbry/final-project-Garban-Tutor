# AI Log

## Entry 1: Nov 28, 2026
- **User story:** US1: Homepage Overview & Responsive Layout
- **What I asked:** I asked [the AI tool you used]: "Show me how to build index.html and styles.css so users can browse popular games without logging in."
- **What the AI suggested:** Semantic HTML5 cards (`article.game-card`) inside a mobile-first CSS Grid layout.
- **What I changed or rejected, and why:** Changed the colors to dark carbon (`#0b090a`) and crimson (`#ff2a4b`), picked my own 6 games (Wuthering Waves, Tekken 8, Bloodborne, Cyberpunk 2077, Red Dead Redemption 2, and Elden Ring), and set the desktop grid to `repeat(3, 1fr)` for a 3×2 layout.
- **How I tested it:**
AC1.1 passed (all 6 game cards display with descriptions and links without login).
AC1.2 passed (layout stacks on mobile and shows a 3×2 grid on desktop).
- **What I learned:** CSS Grid `repeat(3, 1fr)` inside `@media (min-width: 768px)` switches a single-column mobile layout into 3 columns on desktop.

## Entry 2: Nov 30, 2026
- **User story:** US2: Game Requirements Display & PC Specification Input
- **What I asked:** I asked [the AI tool you used]: "Show me how to let users select a game on app.html, view its requirements, and submit their PC specs."
- **What the AI suggested:** A `<select>` dropdown wired to a `GAMES` object via `URLSearchParams` and a `change` listener, plus a `<form>` with ranked CPU/GPU tiers (`1`–`4`) and numeric RAM/storage inputs.
- **What I changed or rejected, and why:** Kept ranked CPU/GPU tier dropdowns instead of free-text inputs to avoid spelling errors, and added `(Est.)` to Bloodborne's requirements to clarify it is an estimated PC port/emulation spec.
- **How I tested it:** 
AC2.1 passed (selecting a game updates Minimum and Recommended specs immediately).
AC2.2 passed (clicking a game card from `index.html` pre-selects it via `?game=`).
AC2.3 passed (HTML5 `required` and `min`/`max` validation blocks empty or invalid numbers).
- **What I learned:** `URLSearchParams` reads query parameters from the URL so pages can pass data without a backend.

## Entry 3: Dec 3, 2026
- **User story:** US1: Compatibility Checker, Result Dashboard & Debugging
- **What I asked:** I asked [the AI tool you used]: "Show me how to compare user specs on results.html with localStorage, and why VS Code flagged an error near meetsRec."
- **What the AI suggested:** Saving form values in `localStorage` as JSON, checking `meetsRec` and `meetsMin` to render PASS/LOW cards, and restoring missing backticks (`` ` ``) around `${...}` template literals above `meetsRec` that caused a syntax error.
- **What I changed or rejected, and why:** Fixed the missing backticks on the template literal strings in `script.js` and kept the `!saved || !game` check so opening `results.html` directly shows a fallback message instead of crashing.
- **How I tested it:**
AC3.1 passed (high-spec test showed **Meets Recommended Requirements** and all **PASS** cards).
AC3.2 passed (low-spec test showed **Below Minimum Requirements** and **LOW** parts).
AC3.3 passed after my backtick fix (zero VS Code or console errors).
- **What I learned:** JavaScript template literals require backticks (`` ` ``) around `${variable}` expressions, and `localStorage` uses `JSON.stringify`/`JSON.parse` to share data across pages.

## Entry 4: Dec 2, 2026
- **User story:** US3: Compare my PC to a game's requirements (results dashboard)
- **What I asked:** I sent my index, app, results, script and styles files to Claude and asked it to redo the whole design, because the first version looked very bad and needed changes.
- **What the AI suggested:** A neutral dark design with one accent color, where color only shows compatibility (green, amber, red), and gauge bars on the results page instead of four identical cards. It kept my element IDs and the localStorage flow.
- **What I changed or rejected, and why:** I didn't like the first colors, so I asked for borders and a different color scheme. I chose the violet theme and added my own background picture (images/pc.png). I kept my original GAMES data structure so the checking logic stayed the same.
- **How I tested it:**
AC3.1 passed (each part shows "Recommended met," "Minimum met" or "Below minimum," plus one overall status).
AC3.2 passed (a part below the minimum gives "Below minimum requirements").
AC3.3 passed ("Check another game" goes back to the Spec Checker).
- **What I learned:** CSS variables let me change the whole color theme from one place.

## Entry 5: Dec 2, 2026
- **User story:** US4: Look up a game's requirements (browsing games)
- **What I asked:** I showed Claude a screenshot of an anime site and asked for the same layout with games: a top-games slider with 5 games, and a grid of latest games below it.
- **What the AI suggested:** A slider with previous and next buttons, a 3x3 grid, genre filter chips and a search box, with the sliding and filtering done in script.js.
- **What I changed or rejected, and why:** I asked for a 4x4 grid instead of 3x3. I rejected the wide cards for the popular games because they took up other cards' space and left a gap, so Claude made all 16 cards the same size with a "Popular" badge. I downloaded my own pictures and typed each picture's file name into the code myself so the images show up.
- **How I tested it:**
AC2.1 passed (clicked "Check specs" on a slider game and on a card, and saw its minimum and recommended requirements).
- **What I learned:** Picture file names must match the code exactly, including capital letters, or the image won't load.

## Entry 6: Dec 3, 2026
- **User story:** US5: Look up a game's requirements (Games page and search)
- **What I asked:** I wanted all the games and the search on their own page instead of scrolling down the home page, so the Games button goes to a separate page.
- **What the AI suggested:** Claude suggested a new games.html with the chips, search and all 16 cards, a short preview with a link on the home page, and one line changed in script.js so the filters only run on the Games page.
- **What I changed or rejected, and why:** The idea of moving everything to a Games page was mine, because scrolling down the home page felt cramped. I updated the nav in app.html and results.html myself so all three pages match, and I changed the home preview to show the popular games.
- **How I tested it:**
AC2.2 passed (typed a title and clicked Search, and only matching games showed).
AC2.3 passed (searched a game that doesn't exist and saw "No games match your current filter or search.").
- **What I learned:** One script.js can serve every page if each part first checks that its element exists.

## Entry 7: Dec 3, 2026
- **User story:** US6: Enter my PC specs (checker form)
- **What I asked:** I asked Claude for suggestions to make the site more appealing, then asked it to build the ones I wanted.
- **What the AI suggested:** A "What else can your PC run?" list on the results page, a game cover preview on the checker page, quick-fill PC presets, a form that remembers my last specs, slider dots, and frosted-glass panels.
- **What I changed or rejected, and why:** I told Claude to add whatever it could to make it good. I noticed the slider dots looked off in a screenshot, so I asked for a fix and it centered them and made them all the same size. I also found that picking no game gave no message, so I changed focus() to reportValidity() so the browser asks me to choose one.
- **How I tested it:**
AC1.2 passed (filled every field, clicked "See my results," and reached the results page).
AC1.3 passed (left a field blank, and also left the game unselected, and was asked to fill it in).
- **What I learned:** `reportValidity()` shows the browser's "please fill this in" message, while `focus()` only moves the cursor.

## Entry 8: Dec 3, 2026
- **User story:** US7: Enter my PC specs (reaching the checker on a phone)
- **What I asked:** I chose the phone-friendly nav from Claude's list of ideas.
- **What the AI suggested:** CSS only, with no HTML changes: on screens under 600px the logo sits above the three links, and the links share one row in equal buttons.
- **What I changed or rejected, and why:** I picked this over a hamburger menu because I only have three links, and a hamburger would add extra clicks and JavaScript for no benefit.
- **How I tested it:**
AC1.1 passed (on a phone-sized screen in Chrome's device toolbar, Spec Checker opens the form with CPU, GPU, RAM and Storage and no login).
- **What I learned:** A media query applies CSS only when the screen matches a condition, so one stylesheet can handle phones and laptops.