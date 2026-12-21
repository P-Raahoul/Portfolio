<script setup>
defineProps({
  index: { type: String, required: true }, // ex : '01'
  label: { type: String, required: true }, // petit texte style jeu, ex : 'PROFIL'
  title: { type: String, required: true }, // vrai titre lisible
})
</script>

<template>
  <header class="section-title reveal">
    <p class="pixel kicker"><span class="idx">{{ index }}</span> // {{ label }}</p>
    <h2>{{ title }}</h2>
  </header>
</template>

<style scoped>
.section-title { margin-bottom: 3rem; }
.kicker { font-size: 0.6rem; color: var(--muted); margin-bottom: 0.9rem; }
.idx { color: var(--accent); }
h2 { font-size: clamp(1.8rem, 4vw, 2.5rem); font-weight: 700; letter-spacing: -0.02em; }
</style>
