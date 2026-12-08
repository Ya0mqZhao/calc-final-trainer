# Calc 1 Cram

A single-page study app for one Calculus 1 final: six topics, the shortcuts that save time,
worked examples, and unlimited randomized practice with computed answer checking.

Static files only — no build step, no backend, no accounts, no API keys.

## Run it

- **Just open it:** double-click `index.html` (works from `file://`).
- **Or serve it:** `python3 -m http.server 8000` in this folder, then open <http://localhost:8000>.

KaTeX is loaded from a CDN for typesetting. If it cannot load, every formula falls back to
readable plain text and the app still works offline.

## What's inside

- Home screen: six topics with per-topic progress (first-try correct / attempted), a difficulty
  selector, a mixed drill (random topic + difficulty, scored), and the formula sheet.
- Each topic: **Learn** (short explanation), **Tricks** (recognition cues, traps, memory aids),
  **Worked** (full solution with a reason for every step), **Practice** (randomized, Easy/Medium/Hard).
- Answers are checked by evaluation, not string matching: fractions vs decimals, `x^3/3 + C` vs
  `0.333x^3`, `(-inf, 2) U (3, inf)` vs `(-∞, 2) ∪ (3, ∞)` are all accepted.
- Progress lives in `localStorage` on the device. Nothing is sent anywhere.

## File layout

```
index.html              app shell, CDN links, script manifest
README.md
css/style.css           dark, mobile-first styles
js/lib/util.js          randomness, number formatting, LaTeX polynomial builder, topic registry
js/lib/tex.js           KaTeX wrapper + plain-text fallback + $...$ rich text
js/lib/math.js          expression parser and the answer checkers (number / expr / interval)
js/lib/state.js         localStorage progress
js/formulas.js          formula sheet data
js/topics/related-rates.js
js/topics/extrema-mvt.js
js/topics/curve-sketching.js
js/topics/optimization.js
js/topics/antiderivatives.js
js/topics/lhopital.js
js/app.js               routing, screens, practice engine
```

Each topic file is self-contained: its lesson text, shortcuts, worked examples, exam notes, and
three arrays of problem generators (`easy`, `medium`, `hard`). A generator returns
`{ prompt, answer, answerTex, solution, hint, trap }`; the answer is computed from the randomized
numbers, so checking is numerical/symbolic rather than a fixed string.
