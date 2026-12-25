# Riefcourse Proficiency Corner

A free, mobile-first English practice app with adaptive difficulty, CEFR level filtering, session caps, micro-lessons, and a modular content architecture.

Live site: [rief2777.github.io/rpc](https://rief2777.github.io/rpc/)

---

## Features

- **9 game modes** covering lexis, grammar, discourse, writing, and situational English
- **Adaptive CAT engine** across all modes — adjusts difficulty per question based on your ability (`theta`)
- **CEFR level filter** (`All levels · A1–A2 · B1–B2 · C1–C2`) — narrow the pool to your target level
- **Session caps** — short, focused runs (10 MCQ / 6 reading-ordering / 2 writing)
- **Quick Play** — 10 adaptive questions across 6 skills
- **Just-in-time remediation** — miss a question and see the exact rule + trap → fix example
- **Learning Passport** — XP, streaks, stamps, badges, and a Weak-Spot Vault
- **Time Attack** mode — per-question countdown and hearts
- **Type It** mode — type the answer from memory (Word Twins)
- **Dark / light theme** toggle with a subtle photo background
- **Procedural SFX** and optional background music
- **Offline-friendly** — no framework, no build step, no dependencies

---

## Game Modes

| Mode | Skill | Description |
|---|---|---|
| **Word Twins** | Lexis | Match formal words to their everyday phrasal twins |
| **Sentence Rescue** | Flow | Join ideas with the right linker — contrast, cause, condition |
| **Grammar Drill** | Grammar | TOEFL-style agreement, tense, and error-spotting drills |
| **Paragraph Desk** | Structure | Order a paragraph and cut the off-topic sentence |
| **Evidence Hunter** | Reading | Answer the inference question and tap the proof line |
| **Writing Studio** | Writing | Fix weak sentences, then draft your own paragraph |
| **Survival Trip** | Situational | Real travel situations — pick the reply that works |
| **Form Lab** | Word Forms | Pick the right noun, verb, adjective, or participle |
| **Tense Lab** | 12 Tenses | Fill the gap, then name the tense |

---

## File Structure

```
/
├── index.html                          # UI shell + inline CSS + script loader
├── app.js                              # Game engine, adaptive CAT, passport, vault
├── questions.js                        # Original question pools
├── a1_a2_questions.js                  # A1–A2 foundation bank
├── b1_b2_questions.js                  # B1–B2 intermediate bank
├── c1_c2_questions.js                  # C1–C2 advanced bank
├── punctuation_and_sense_questions.js  # Punctuation & sentence sense (English to the Max Ch 1–5)
├── advanced_style_and_sense_questions.js # Modifiers, parallelism, conciseness (Ch 3, 4, 7)
├── questions-loader.js                 # Tags level on all legacy items (skips wordTwins arrays)
├── lessons.js                          # Micro-lesson bank keyed by code (T-01, P-02, M-02, …)
├── bgm.mp3                             # Background music
└── README.md
```

### How it loads

`index.html` loads scripts in this order:

1. `questions.js` — sets up `window.GAME_DATA`
2. All level banks (`a1_a2`, `b1_b2`, `c1_c2`, `punctuation`, `style`) — each appends to `GAME_DATA` with CEFR tags
3. `questions-loader.js` — tags any legacy items that lack a `level` (leaves `wordTwins` arrays untouched)
4. `lessons.js` — sets up `window.LESSON_BANK`
5. `app.js` — reads `GAME_DATA` and `LESSON_BANK`, wires all UI

**Important:** `questions-loader.js` must run *after* all banks and *before* `app.js`.

---

## Adding New Questions

Create a new file (e.g. `my_topic_questions.js`) with this pattern:

```javascript
(() => {
  const D = window.GAME_DATA;
  if (!D) return;

  const grammarDrill = [
    { prompt: "...", sub: "Which part is wrong?", answer: "...",
      options: ["...", "...", "..."], why: "...", level: "B1-B2" },
    // ...
  ];

  const sentenceRescue = [
    { prompt: "...", sub: "Pick the cleanest way to join the sentences.",
      answer: "...", options: ["...", "...", "..."], why: "...", level: "B1-B2" },
    // ...
  ];

  D.grammarDrill = (D.grammarDrill || []).concat(grammarDrill);
  D.sentenceRescue = (D.sentenceRescue || []).concat(sentenceRescue);
})();
```

Then add **one** line to the `<script>` list in `index.html`, after `questions.js` and before `questions-loader.js`:

```html
<script src="my_topic_questions.js"></script>
```

### Field reference

Every question object needs:
- `prompt` — the question text (use `___` for blanks)
- `sub` — optional instruction line
- `answer` — the correct option (exact string)
- `options` — array of answer choices (string array)
- `why` — explanation shown after answering
- `level` — `"A1-A2"` | `"B1-B2"` | `"C1-C2"` | `"mixed"`

`wordTwins` is special: each row is an **array** `[formal, twin, note]`, not an object. The loader leaves it untouched.

---

## Adding New Lessons

Add an entry to `window.LESSON_BANK` in `lessons.js`, keyed by a code:

```javascript
"P-06": {
  code: "P-06",
  area: "Punctuation",
  title: "Title of the lesson",
  rule: "One-sentence rule.",
  mistakeCue: "What went wrong.",
  payAttentionTo: ["Point 1", "Point 2", "Point 3"],
  example: {
    trap: "✗ Wrong version.",
    fix: "✓ Fixed version.",
    why: "Why the fix works."
  }
}
```

Then route to it from `lessonCodeFor()` in `app.js` by adding a keyword check.

Existing lesson codes:
`T-01`–`T-07`, `A-01`–`A-03`, `F-01`–`F-02`, `M-01`–`M-02`, `I-01`, `C-01`, `P-01`–`P-05`, `V-01`, `R-01`, `Q-01`, `PRAG-01`–`PRAG-03`, `SFL-ID-01`, `SFL-ID-04`, `SFL-ID-05`, `SFL-IP-01`, `SFL-IP-03`, `SFL-IP-04`, `SFL-TX-01`, `SFL-TX-03`, `SFL-TX-04`, `G-01`.

---

## Architecture Notes

### Adaptive engine

Each question has an estimated difficulty `b` (0.6–2.5). The engine tracks an ability value `theta`:
- Correct answer → `theta` rises
- Wrong answer → `theta` falls
- Next question = the unseen item closest to `theta`

Displayed as `Estimated level: A1 … C1` (the raw `theta` is hidden from the UI).

### Level filtering

When the user picks a level, `poolForGame()` filters by `q.level`. If a mode has no items at that level, it falls back to the full pool (so nothing ever shows empty).

### Session caps

Per-mode caps live in `SESSION_CAPS` in `app.js`. Adjust there to change run length.

### Vault & remediation

Missed questions go into `passport.vault` (localStorage). Clearing a question twice removes it from the vault. The `lessonCodeFor()` function routes misses to the right `LESSON_BANK` entry by keyword.

---

## Local Development

No build step. Just serve the folder:

```bash
# Python
python3 -m http.server 8000

# or Node
npx serve .
```

Then open `http://localhost:8000`.

---

## Credits

- Background photo: [Andras Stefuca on Pexels](https://www.pexels.com/photo/river-thames-winding-through-london-18351701/)
- Font: [Literata](https://fonts.google.com/specimen/Literata) (Google Fonts)
- Punctuation/modifier/sense questions adapted from *English to the Max: 1,200 Questions* (LearningExpress, 2008)

---

## License

Personal / educational project. Content adapted from public study materials.
