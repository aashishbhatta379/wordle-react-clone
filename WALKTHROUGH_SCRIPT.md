# 3–5 minute operational walkthrough recording plan

**Important:** This is a narration and capture checklist, not a recorded video. Record your actual running application with a screen recorder (for example, OBS Studio or your operating system's built-in recorder), and save the resulting MP4 alongside your submission.

Target duration: about 4 minutes.

1. **0:00–0:25 — Introduction.** Show the project folder and explain that it is a React/Vite Wordle-style game with six attempts and five letters per attempt.
2. **0:25–0:55 — Application layout.** Start `npm run dev`. Show the six-by-five board, instructions, and on-screen keyboard. Count six rows and five tiles.
3. **0:55–1:35 — Physical input.** Type letters using the physical keyboard. Demonstrate the five-letter limit, then press Backspace twice and show sequential deletion.
4. **1:35–2:15 — Virtual input.** Enter letters by clicking the on-screen keys. Press Enter on an incomplete row to show the validation message. Complete a five-letter guess and submit.
5. **2:15–2:55 — Feedback.** Show green, yellow, and gray tile feedback and the corresponding keyboard colors. Explain that exact matches are consumed before misplaced duplicates are scored.
6. **2:55–3:25 — Win and loss.** For a win demonstration, use the visible solution only in a local instructor/demo run or temporarily set a known answer in `useWordle.js`, then restore the random selection. For loss, submit six incorrect five-letter guesses and show the game-over modal revealing the answer. Do not expose the answer during the normal play demonstration.
7. **3:25–3:50 — Reset and implementation.** Click Play again/New game, briefly show `useWordle.js`, `App.jsx`, and the component directory. Mention that the keyboard listener is cleaned up by the effect return function.

Before recording, verify the project with `npm install` and `npm run build`. Capture the browser and terminal/editor clearly, with notifications hidden. Submit the actual MP4 separately.
