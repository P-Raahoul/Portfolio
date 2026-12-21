<script setup>
import { ref, computed } from 'vue'
import { missions } from '../data/profile.js'
import SectionTitle from './SectionTitle.vue'

// Filtres générés à partir du « type » de chaque projet (avant le « · »)
const filters = computed(() => ['Tous', ...new Set(missions.map((m) => m.type.split(' · ')[0]))])
const current = ref('Tous')
const shown = computed(() =>
  current.value === 'Tous' ? missions : missions.filter((m) => m.type.startsWith(current.value))
)
</script>

<template>
  <section id="missions">
    <div class="container">
      <SectionTitle index="04" label="MISSIONS" title="Projets & TP" />

      <div class="filters reveal" role="tablist">
        <button
          v-for="f in filters" :key="f" class="mono chip" :class="{ on: current === f }"
          role="tab" :aria-selected="current === f" @click="current = f"
        >{{ f }}</button>
      </div>

      <TransitionGroup tag="div" name="list" class="grid">
        <article v-for="(m, i) in shown" :key="m.titre" class="panel mission">
          <div class="top">
            <span class="pixel num">#{{ String(i + 1).padStart(2, '0') }}</span>
            <span class="mono type">{{ m.type }}</span>
          </div>
          <h3>{{ m.titre }}</h3>
          <p>{{ m.texte }}</p>
          <div class="tags"><span v-for="t in m.tags" :key="t" class="tag">{{ t }}</span></div>
          <a v-if="m.lien" :href="m.lien" target="_blank" rel="noopener" class="link mono">Voir la mission →</a>
        </article>
      </TransitionGroup>
    </div>
  </section>
</template>

<style scoped>
.filters { display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 2rem; }
.chip {
  font-size: 0.8rem; padding: 0.45rem 0.9rem; cursor: pointer;
  background: transparent; color: var(--muted); border: 1px solid var(--border); border-radius: 999px;
  transition: 0.15s;
}
.chip:hover { color: var(--text); }
.chip.on { background: var(--accent); color: var(--bg); border-color: var(--accent); }

.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1.25rem; }
.mission { padding: 1.5rem; display: flex; flex-direction: column; gap: 0.8rem; transition: border-color 0.2s, transform 0.2s; }
.mission:hover { border-color: var(--accent); transform: translateY(-4px); }
.top { display: flex; justify-content: space-between; align-items: center; }
.num { font-size: 0.6rem; color: var(--accent); }
.type { font-size: 0.75rem; color: var(--muted); }
h3 { font-size: 1.15rem; font-weight: 600; }
p { color: #c3cad8; font-size: 0.95rem; flex: 1; }
.tags { display: flex; gap: 0.4rem; flex-wrap: wrap; }
.link { color: var(--accent); font-size: 0.85rem; }

.list-enter-active, .list-leave-active { transition: opacity 0.25s, transform 0.25s; }
.list-enter-from, .list-leave-to { opacity: 0; transform: scale(0.97); }
.list-leave-active { position: absolute; }
</style>
