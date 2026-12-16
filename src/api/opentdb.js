/** Open Trivia DB client (minimal, production-safe for this app). */
const BASE_URL = 'https://opentdb.com'
const MIN_GAP_MS = 5200

let lastCallAt = 0

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

function buildQuestionUrl({ amount, category, difficulty }) {
  const params = new URLSearchParams({
    amount: String(amount),
    encode: 'url3986',
  })
  if (category) params.set('category', category)
  if (difficulty) params.set('difficulty', difficulty)
  return `${BASE_URL}/api.php?${params.toString()}`
}

async function requestJson(path, onWait) {
  const waitMs = MIN_GAP_MS - (Date.now() - lastCallAt)
  if (waitMs > 0) {
    if (onWait) onWait(Math.ceil(waitMs / 1000))
    await sleep(waitMs)
  }
  lastCallAt = Date.now()

  const response = await fetch(`${BASE_URL}${path}`)
  const text = await response.text()
  if (!text) throw new Error('Empty response from Open Trivia DB.')
  const body = JSON.parse(text)

  if (response.status === 429 || body.response_code === 5) {
    const error = new Error('RATE_LIMIT')
    error.code = 5
    throw error
  }
  return body
}

export async function fetchCategories() {
  const body = await requestJson('/api_category.php')
  return body.trivia_categories ?? []
}

export async function fetchQuestions({ amount, category, difficulty }, onWait) {
  const params = new URLSearchParams({
    amount: String(amount),
    encode: 'url3986',
  })
  if (category) params.set('category', category)
  if (difficulty) params.set('difficulty', difficulty)

  const body = await requestJson(`/api.php?${params.toString()}`, onWait)

  if (body.response_code === 1) {
    throw new Error('Not enough questions match that choice. Try "Any" difficulty or a smaller amount.')
  }
  if (body.response_code !== 0) {
    throw new Error(`The trivia service returned code ${body.response_code}.`)
  }
  return body.results
}

export function decodeField(value) {
  return decodeURIComponent(value)
}
