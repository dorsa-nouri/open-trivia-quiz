export function decodeField(value) {
  return decodeURIComponent(value)
}

export function shuffle(items) {
  const array = [...items]
  for (let i = array.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[array[i], array[j]] = [array[j], array[i]]
  }
  return array
}

export function normalizeQuestion(raw) {
  const correct = decodeField(raw.correct_answer)
  const incorrect = raw.incorrect_answers.map(decodeField)
  return {
    category: decodeField(raw.category),
    difficulty: raw.difficulty,
    question: decodeField(raw.question),
    correctAnswer: correct,
    options: shuffle([correct, ...incorrect]),
  }
}

export function formatDifficulty(value) {
  if (!value) return 'Any'
  return value.charAt(0).toUpperCase() + value.slice(1)
}
