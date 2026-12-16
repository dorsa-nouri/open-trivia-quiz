<script setup>
import { formatDifficulty } from '../utils/quiz.js'

defineProps({
  question: { type: Object, required: true },
  index: { type: Number, required: true },
  total: { type: Number, required: true },
  score: { type: Number, required: true },
  selected: { type: String, default: '' },
  answered: { type: Boolean, default: false },
})

const emit = defineEmits(['answer', 'next'])

function optionClass(option, correctAnswer) {
  if (!option) return 'option'
  // answered state handled via bindings in template
  return 'option'
}
</script>

<template>
  <section class="screen">
    <div class="progress" aria-hidden="true">
      <div class="progress-bar" :style="{ width: `${(index / total) * 100}%` }"></div>
    </div>

    <div class="meta">
      <span>Question {{ index + 1 }} of {{ total }}</span>
      <span class="score-label">Score {{ score }}</span>
    </div>

    <p class="chip">{{ question.category }} &bull; {{ formatDifficulty(question.difficulty) }}</p>

    <h2 class="question">{{ question.question }}</h2>

    <div class="options" role="group" aria-label="Answer options">
      <button
        v-for="option in question.options"
        :key="option"
        type="button"
        class="option"
        :class="{
          'option--correct': answered && option === question.correctAnswer,
          'option--wrong': answered && selected === option && option !== question.correctAnswer,
          'option--muted': answered && option !== question.correctAnswer && option !== selected,
        }"
        :disabled="answered"
        @click="emit('answer', option)"
      >
        <span class="option-text">{{ option }}</span>
      </button>
    </div>

    <div class="foot">
      <p class="hint" aria-live="polite">
        <template v-if="answered">
          <span v-if="selected === question.correctAnswer" class="hint-good">Correct.</span>
          <span v-else class="hint-bad">The answer was: {{ question.correctAnswer }}</span>
        </template>
        <span v-else>Pick one answer.</span>
      </p>

      <button class="ghost" type="button" :disabled="!answered" @click="emit('next')">
        {{ index === total - 1 ? 'See result' : 'Next' }}
      </button>
    </div>
  </section>
</template>
