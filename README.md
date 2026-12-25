# Riefcourse Proficiency Corner

A free, mobile-first English practice app built for phones and laptops. No installs, no build steps, no paywalls.

Live site: [rief2777.github.io/rpc](https://rief2777.github.io/rpc/)

---

## What It Is

An interactive English study hub covering vocabulary, grammar, reading, writing, and everyday situations. It adapts to the learner's estimated level, caps sessions so practice stays focused, and gives short rule-based explanations whenever a question is missed.

---

## Game Modes

| Mode | Focus |
|---|---|
| **Word Twins** | Formal vocabulary ↔ everyday phrasal verbs |
| **Sentence Rescue** | Linking ideas, connectors, sentence flow |
| **Grammar Drill** | Agreement, tense, punctuation, modifiers, error spotting |
| **Paragraph Desk** | Paragraph structure and removing off-topic lines |
| **Evidence Hunter** | Short reading comprehension + finding the proof line |
| **Writing Studio** | Fixing weak sentences and drafting short paragraphs |
| **Survival Trip** | Real-world travel and service English |
| **Form Lab** | Word forms — nouns, verbs, adjectives, participles |
| **Tense Lab** | The 12 core English tenses |
| **Bomb Party** | Speed spelling/typing — find any valid word containing a letter combo before time runs out |

---

## Core Features

- **Adaptive difficulty** — adjusts to how the learner performs in real time.
- **CEFR level filter** — practice across All levels, A1–A2, B1–B2, or C1–C2.
- **Short sessions** — capped runs so practice stays digestible.
- **Quick Play** — a mixed adaptive warm-up across skills.
- **Micro-lessons** — post-mistake explanations with a rule, a trap, and a fix.
- **Learning Passport** — XP, streaks, badges, and a personal weak-spot vault.
- **Modes** — Standard, Time Attack (per-question clock), Type It (free typing).
- **Bomb Party** — letter-combo word challenge with ticking countdown and explosion SFX.
- **Themes & sound** — light/dark mode, River Thames backdrop, optional music, and procedural sound effects.
- **Offline-friendly** — runs purely in the browser with no backend.

---

## How It Works (High Level)

- The app is a static site: plain HTML, CSS, and JavaScript.
- Questions are organised by game mode and tagged by CEFR level.
- A single engine handles adaptive question selection, scoring, hearts, timers, vault tracking, and XP.
- Adding new content means dropping in a new question data file; the engine picks it up automatically.
- Progress is stored locally in the browser — nothing is sent to a server.

---

## Credits

- Background photo: [Andras Stefuca on Pexels](https://www.pexels.com/photo/river-thames-winding-through-london-18351701/)
- Font: [Literata](https://fonts.google.com/specimen/Literata) (Google Fonts)
- Word list (Bomb Party): [dwyl/english-words](https://github.com/dwyl/english-words)
- Punctuation, modifier, and sentence-sense drills adapted from *English to the Max: 1,200 Questions* (LearningExpress, 2008)

---

## License

Personal / educational project.
