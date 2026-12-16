<script setup>
defineProps({
  categories: { type: Array, default: () => [] },
  loading: { type: Boolean, default: false },
  status: { type: String, default: '' },
  statusTone: { type: String, default: 'muted' },
})

const emit = defineEmits(['start'])

const category = defineModel('category', { type: String, default: '' })
const difficulty = defineModel('difficulty', { type: String, default: '' })
const amount = defineModel('amount', { type: Number, default: 10 })

function onSubmit() {
  emit('start')
}
</script>

<template>
  <section class="screen">
    <header class="screen-header">
      <p class="eyebrow">Open Trivia DB</p>
      <h1 class="title">Open Trivia quiz</h1>
      <p class="subtitle">Questions from the free Open Trivia DB API, no key needed.</p>
    </header>

    <form class="form" @submit.prevent="onSubmit">
      <label class="field">
        <span class="label">Category</span>
        <select v-model="category" class="control">
          <option value="">Any category</option>
          <option v-for="item in categories" :key="item.id" :value="String(item.id)">
            {{ item.name }}
          </option>
        </select>
      </label>

      <div class="row">
        <label class="field">
          <span class="label">Difficulty</span>
          <select v-model="difficulty" class="control">
            <option value="">Any</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </label>

        <label class="field">
          <span class="label">Questions</span>
          <select v-model.number="amount" class="control">
            <option :value="5">5</option>
            <option :value="10">10</option>
            <option :value="20">20</option>
          </select>
        </label>
      </div>

      <button class="primary" type="submit" :disabled="loading">
        {{ loading ? 'Loading...' : 'Start quiz' }}
      </button>

      <p class="status" :class="`status--${statusTone}`" aria-live="polite">
        {{ status }}
      </p>
    </form>
  </section>
</template>
