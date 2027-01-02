# Riefcourse Proficiency Corner

A free, mobile-first English practice site. No installs, no accounts, no build step.

**Live site:** [rief2777.github.io/rpc](https://rief2777.github.io/rpc/)

## What’s inside

| Area | Features |
|---|---|
| **Play** | Quick Play, Gauntlet, Word Twins, Sentence Rescue, Grammar Drill, Survival Trip, Form Lab, Tense Lab, Paragraph Desk, Evidence Hunter, Word Builder, Writing Studio, Bomb Party |
| **Learn** | Lesson Library with grammar, tense guides, common Indonesian learner mistakes and SFL colour coding; a Vault for missed questions |
| **Speak** | Speaking Coach (five everyday scenes) and Pronunciation Coach |
| **Exams** | IELTS, TOEFL ITP, TOEFL iBT and PTE Academic helpers and practice; Mini Reading Mock |

Sample answers and CEFR level tags are study aids. They are not official scores and have not been validated with learner data.

## Privacy

- Progress is saved in the learner’s browser. There is no Riefcourse server.
- The coaches do not save or upload recordings.
- The mock test and “Report a mistake” send nothing automatically. The learner chooses whether to send the message.

## Run it locally

```
python -m http.server
```

Then open `http://localhost:8000`.

## Health check

GitHub Actions runs `health_check.py` on each push. It looks for broken scripts, missing files and pages that fail to open, and checks basic question data. It does not check whether the English is correct.

To run it yourself (needs Python and Node):

```
pip install playwright
playwright install chromium
python health_check.py
```

## Mock tests

`mock-reading.html` holds questions and choices only. **Never commit the marking sheet or an answer key.**

## Credits

- Icons: [Solar](https://icon-sets.iconify.design/solar/) by 480 Design, CC BY 4.0
- Everyday word list: SCOWL, see `common_words_LICENSE.txt`
- Bomb Party word list: [dwyl/english-words](https://github.com/dwyl/english-words), filtered with [Open English WordNet](https://github.com/globalwordnet/english-wordnet) (CC BY 4.0, derived from Princeton WordNet; see `wordnet_LICENSE.md`)
- Real-life example sentences: linked and credited inside each lesson
- Font: [Literata](https://fonts.google.com/specimen/Literata)
- Background photo: [Andras Stefuca on Pexels](https://www.pexels.com/photo/river-thames-winding-through-london-18351701/)

## Licence

Personal and educational project. Third-party material keeps its own licence.
