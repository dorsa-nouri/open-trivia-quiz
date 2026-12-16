# Open Trivia Quiz (Vue 3)

A small, clean Vue 3 + Vite front-end for the [Open Trivia DB](https://opentdb.com) API.

## Stack
- Vue 3 (Composition API, `<script setup>`)
- Vite
- Plain CSS (no UI framework)

## Project structure
```text
src/
  api/
    opentdb.js        # API calls + rate-limit handling + response-code checks
  components/
    StartScreen.vue   # Category/difficulty/amount form
    QuizScreen.vue    # Question view, answers, progress
    ResultScreen.vue  # Final score and restart
  utils/
    quiz.js           # decode, shuffle, normalize helpers
  App.vue             # App state / screen flow
  main.js             # App bootstrap
  style.css           # Global styles (matches demo)
```

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Notes
- Questions are fetched with `encode=url3986` and decoded with `decodeURIComponent`.
- The API is rate-limited (1 request / 5 seconds per IP). The client waits when needed.
- Question text is rendered as text (never `v-html`) because API content is untrusted.
- Questions are provided by Open Trivia DB under CC BY-SA 4.0.
