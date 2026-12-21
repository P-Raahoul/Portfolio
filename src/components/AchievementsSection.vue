<script setup>
import { achievements } from '../data/profile.js'
import SectionTitle from './SectionTitle.vue'
</script>

<template>
  <section id="succes">
    <div class="container">
      <SectionTitle index="05" label="SUCCÈS DÉBLOQUÉS" title="Certifications" />
      <ul class="grid">
        <li v-for="a in achievements" :key="a.titre" class="panel ach reveal">
          <span class="icon pixel">{{ a.icone }}</span>
          <div>
            <p class="pixel unlocked">SUCCÈS DÉBLOQUÉ</p>
            <h3>{{ a.titre }}</h3>
            <p class="src mono">{{ a.source }}</p>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.grid { list-style: none; display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 1rem; }
.ach { display: flex; gap: 1rem; align-items: center; padding: 1.1rem 1.2rem; transition: border-color 0.2s; }
.ach:hover { border-color: var(--accent-2); }
.icon {
  width: 52px; height: 52px; flex-shrink: 0; display: grid; place-items: center;
  font-size: 0.7rem; color: var(--bg); background: var(--accent-2); border-radius: 6px;
  box-shadow: inset -3px -3px 0 rgba(0, 0, 0, 0.2);
}
.unlocked { font-size: 0.45rem; color: var(--accent-2); margin-bottom: 0.35rem; }
h3 { font-size: 1rem; font-weight: 600; }
.src { font-size: 0.75rem; color: var(--muted); }
</style>
