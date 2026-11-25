# Wordle React Clone

A responsive, six-attempt / five-letter Wordle-style game built with React and Vite.

## Run locally
1. Install Node.js 18 or newer.
2. In this directory run `npm install`.
3. Run `npm run dev` and open the local URL printed by Vite.
4. Run `npm run build` to verify a production build.

## Features
- Exactly six rows and five tiles per row.
- Physical keyboard and clickable virtual keyboard.
- A–Z input, five-character cap, Backspace, and Enter.
- Duplicate-aware green/yellow/gray scoring.
- Keyboard color synchronization with status priority: correct > present > absent.
- Win/loss modal reveals the answer; new game resets state.

## Project structure
- `src/App.jsx`: top-level composition and keyboard status aggregation.
- `src/hooks/useWordle.js`: centralized state, input architecture, game transitions, and scoring.
- `src/components/`: reusable GameBoard, Row, Tile, Keyboard, and GameModal.
- `src/styles.css`: responsive layout and state classes.
- `screenshots/`: illustrative application and source-code screenshots included with the report.

## Notes
The word list is intentionally small and local for a self-contained coursework demo. Guesses are checked for length and character input, not against a comprehensive dictionary. For production, replace `WORDS` with a curated answer/guess list and add dictionary validation. The game chooses a new answer at random; it is not displayed during play.

## Walkthrough video
See `WALKTHROUGH_SCRIPT.md` for a 3–5 minute recording plan. A screen recording must be captured on the student's own machine; this project package does not contain a fabricated recording.

## GitHub publication
See `GITHUB_PUBLISHING.md` for commands to create and publish a public repository from your own GitHub account.
