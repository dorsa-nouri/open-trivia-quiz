<script setup>
import { computed } from 'vue'

const props = defineProps({
  score: { type: Number, required: true },
  total: { type: Number, required: true },
})

const emit = defineEmits(['restart'])

const verdict = computed(() => {
  const ratio = props.total === 0 ? 0 : props.score / props.total
  if (ratio === 1) return 'Flawless. The trivia database fears you.'
  if (ratio >= 0.7) return 'Strong round. Nicely done.'
  if (ratio >= 0.4) return 'Respectable. One more round?'
  return 'Rough one. The questions were unkind.'
})
</script>

<template>
  <section class="screen screen--center">
    <p class="eyebrow">Round finished</p>
    <p class="result-score">{{ score }} / {{ total }}</p>
    <p class="subtitle verdict">{{ verdict }}</p>
    <button class="primary" type="button" @click="emit('restart')">Play again</button>
  </section>
</template>
