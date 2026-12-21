<script setup>
import { quests, stages } from '../data/profile.js'
import SectionTitle from './SectionTitle.vue'
</script>

<template>
  <section id="parcours">
    <div class="container">
      <SectionTitle index="02" label="PROGRESSION" title="Mon parcours" />

      <div class="cols">
        <div>
          <h3 class="pixel sub">FORMATION</h3>
          <ol class="timeline">
            <li v-for="q in quests" :key="q.titre" class="step reveal" :class="{ current: q.statut === 'en cours' }">
              <span class="node"></span>
              <div class="panel item">
                <div class="item-top">
                  <span class="pixel lvl">{{ q.niveau }}</span>
                  <span class="mono period">{{ q.periode }}</span>
                </div>
                <h4>{{ q.titre }}</h4>
                <p class="place">{{ q.lieu }}</p>
                <p class="desc">{{ q.texte }}</p>
                <span class="mono badge" :class="q.statut === 'en cours' ? 'on' : 'done'">
                  {{ q.statut === 'en cours' ? '◉ EN COURS' : '✓ TERMINÉ' }}
                </span>
              </div>
            </li>
          </ol>
        </div>

        <div>
          <h3 class="pixel sub">EXPÉRIENCE</h3>
          <div class="stages">
            <article v-for="s in stages" :key="s.titre" class="panel item reveal">
              <div class="item-top">
                <span class="pixel lvl">{{ s.titre.includes('Stage') ? 'STAGE' : 'JOB' }}</span>
                <span class="mono period">{{ s.periode }}</span>
              </div>
              <h4>{{ s.entreprise }}</h4>
              <p class="place">{{ s.titre }} · {{ s.lieu }}</p>
              <ul class="points">
                <li v-for="pt in s.points" :key="pt">{{ pt }}</li>
              </ul>
            </article>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cols { display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; }
.sub { font-size: 0.6rem; color: var(--muted); margin-bottom: 1.5rem; }

.timeline { list-style: none; position: relative; padding-left: 1.8rem; }
.timeline::before {
  content: ''; position: absolute; left: 6px; top: 6px; bottom: 6px;
  border-left: 2px dashed var(--border);
}
.step { position: relative; margin-bottom: 1.25rem; }
.node {
  position: absolute; left: calc(-1.8rem + 1px); top: 1.4rem;
  width: 12px; height: 12px; background: var(--bg); border: 2px solid var(--muted);
}
.step.current .node { border-color: var(--accent); background: var(--accent); box-shadow: 0 0 10px var(--accent); }

.item { padding: 1.3rem 1.4rem; transition: border-color 0.2s, transform 0.2s; }
.item:hover { border-color: var(--accent); }
.item-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.7rem; }
.lvl { font-size: 0.55rem; color: var(--accent); }
.period { font-size: 0.8rem; color: var(--muted); }
h4 { font-size: 1.1rem; font-weight: 600; }
.place { color: var(--muted); font-size: 0.9rem; margin-bottom: 0.6rem; }
.desc { color: #c3cad8; font-size: 0.95rem; }
.badge { display: inline-block; margin-top: 0.9rem; font-size: 0.7rem; }
.badge.on { color: var(--accent); }
.badge.done { color: var(--muted); }

.stages { display: grid; gap: 1.25rem; }
.points { list-style: none; display: grid; gap: 0.45rem; }
.points li { position: relative; padding-left: 1.1rem; color: #c3cad8; font-size: 0.92rem; }
.points li::before { content: '▸'; position: absolute; left: 0; color: var(--accent); }
@media (max-width: 900px) { .cols { grid-template-columns: 1fr; } }
</style>
