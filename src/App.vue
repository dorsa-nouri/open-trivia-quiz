<script setup>
import { computed, onMounted, ref } from 'vue'
import { fetchCategories, fetchQuestions } from './api/opentdb.js'
import { normalizeQuestion } from './utils/quiz.js'
import StartScreen from './components/StartScreen.vue'
import QuizScreen from './components/QuizScreen.vue'
import ResultScreen from './components/ResultScreen.vue'

const screen = ref('start') // start | quiz | result
const categories = ref([])
const loading = ref(false)
const status = ref('')
const statusTone = ref('muted')

const form = ref({
  category: '',
  difficulty: '',
  amount: 10,
})

const questions = ref([])
const index = ref(0)
const score = ref(0)
const selected = ref('')
const answered = ref(false)

const currentQuestion = computed(() => questions.value[index.value] ?? null)
const total = computed(() => questions.value.length)

async function loadCategories() {
  try {
    categories.value = await fetchCategories()
  } catch (error) {
    statusTone.value = 'warn'
    status.value = `Could not load categories. ${error.message}`
  }
}

function setStatus(message, tone = 'muted') {
  status.value = message
  statusTone.value = tone
}

async function startQuiz() {
  loading.value = true
  setStatus('Fetching questions...', 'muted')

  try {
    const raw = await fetchQuestions(
      {
        amount: form.value.amount,
        category: form.value.category,
        difficulty: form.value.difficulty,
      },
      (seconds) => setStatus(`Waiting ${seconds}s for the API rate limit...`, 'muted'),
    )

    questions.value = raw.map(normalizeQuestion)
    index.value = 0
    score.value = 0
    selected.value = ''
    answered.value = false
    screen.value = 'quiz'
    setStatus('', 'muted')
  } catch (error) {
    const message =
      error.code === 5
        ? 'The API asked us to slow down. Press Start again in a few seconds.'
        : error.message || 'Something went wrong while loading questions.'
    setStatus(message, 'warn')
  } finally {
    loading.value = false
  }
}

function handleAnswer(option) {
  if (answered.value || !currentQuestion.value) return
  selected.value = option
  answered.value = true
  if (option === currentQuestion.value.correctAnswer) {
    score.value += 1
  }
}

function handleNext() {
  if (!answered.value) return
  if (index.value < questions.value.length - 1) {
    index.value += 1
    selected.value = ''
    answered.value = false
    return
  }
  screen.value = 'result'
}

function restart() {
  screen.value = 'start'
  setStatus('', 'muted')
}

onMounted(loadCategories)
</script>

<template>
  <main class="app">
    <div class="panel">
      <StartScreen
        v-if="screen === 'start'"
        v-model:category="form.category"
        v-model:difficulty="form.difficulty"
        v-model:amount="form.amount"
        :categories="categories"
        :loading="loading"
        :status="status"
        :status-tone="statusTone"
        @start="startQuiz"
      />

      <QuizScreen
        v-else-if="screen === 'quiz' && currentQuestion"
        :question="currentQuestion"
        :index="index"
        :total="total"
        :score="score"
        :selected="selected"
        :answered="answered"
        @answer="handleAnswer"
        @next="handleNext"
      />

      <ResultScreen
        v-else
        :score="score"
        :total="total"
        @restart="restart"
      />

      <p class="credit">
        Questions by
        <a href="https://opentdb.com" target="_blank" rel="noreferrer">Open Trivia DB</a>,
        licensed CC BY-SA 4.0. One request per 5 seconds, so a round may pause briefly.
      </p>
    </div>
  </main>
</template>
