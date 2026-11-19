# Which Feels Better? — Six UX Rounds

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/which-feels-better-six-ux-rounds/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

Recreated from the uploaded 63.43-second, 720×1280, 30fps video.

## Source video: six quiz rounds and answer key

The video presents six A/B comparisons:

1. **Which toggle feels better?**
   - Correct: **B**
   - Answer-key wording: `B. a spring, not a slide`
   - Slow-motion label: `SPRING + STRETCH`
   - Explanation: it stretches, overshoots, then settles like a real switch.

2. **Which like feels better?**
   - Correct: **A**
   - Answer-key wording: `A. pop and burst`
   - Slow-motion label: `TAP FEEDBACK`
   - Explanation: the pop and burst tell you the tap landed.

3. **Which menu opens better?**
   - Correct: **A**
   - Answer-key wording: `A. grows from the button`
   - Slow-motion label: `SPATIAL ORIGIN`
   - Explanation: the menu grows out of the button you tapped.

4. **Wrong password. Which one?**
   - Correct: **B**
   - Answer-key wording: `B. the field shakes no`
   - Slow-motion label: `MOTION AS MEANING`
   - Explanation: a shake communicates the error before you read a word.

5. **Which tab bar feels better?**
   - Correct: **A**
   - Answer-key wording: `A. the pill slides across`
   - Slow-motion label: `CONTINUITY`
   - Explanation: the pill slides, so your eye follows it.

6. **Deleting a row. Which one?**
   - Correct: **B**
   - Answer-key wording: `B. the gap closes smoothly`
   - Slow-motion label: `NO JUMPS`
   - Explanation: nothing jumps, so you never lose your place.

## App features
- Six interactive A/B rounds.
- Instant answer feedback and source-derived explanations.
- Progress indicator.
- Replay motion button.
- Final answer key and score.
- Restart quiz.

## Run locally
No dependencies or build process required:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Project files
- `index.html` — quiz structure
- `styles.css` — dark visual design and motion demos
- `app.js` — six rounds, answer key, score and interactions
- `README.md` — source transcription and setup

## Source accuracy
The video is a visual A/B UX quiz, not a source-code tutorial. The six question titles, correct choices, answer-key descriptions and motion explanations are transcribed from the video. The page, styles, SVG/CSS demo animations and JavaScript quiz logic are a new runnable recreation, not the original creator's source code. The visual effects approximate the visible motion rather than reproducing hidden original keyframes.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
