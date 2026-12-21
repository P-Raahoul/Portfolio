<script setup>
import { ref, onMounted } from 'vue'
import { player, stats } from '../data/profile.js'

// Les barres se remplissent au chargement
const loaded = ref(false)
onMounted(() => setTimeout(() => (loaded.value = true), 300))
</script>

<template>
  <section id="top" class="hero">
    <div class="container hero-grid">
      <div class="intro">
        <p class="pixel p1">PLAYER 1 <span class="ready">· READY</span></p>
        <h1>
          Salut, moi c'est<br />
          <span class="name">{{ player.nom }}</span>.
        </h1>
        <p class="role mono">&gt; {{ player.classe }} · {{ player.niveau }}</p>
        <p class="pitch">{{ player.accroche }}</p>
        <div class="actions">
          <a href="#profil" class="btn">▶ COMMENCER</a>
          <a href="#contact" class="btn ghost">ME CONTACTER</a>
        </div>
      </div>

      <aside class="card panel" aria-label="Fiche joueur">
        <div class="card-head">
          <div>
            <p class="pixel card-name">{{ player.pseudo }}</p>
            <p class="mono card-sub">Classe : {{ player.classe }}</p>
            <p class="mono card-sub">Niveau : <span class="lvl">{{ player.niveau }}</span></p>
          </div>
        </div>

        <ul class="stats">
          <li v-for="s in stats" :key="s.label">
            <div class="stat-top">
              <span>{{ s.label }}</span>
              <span class="mono">{{ s.value }}</span>
            </div>
            <div class="bar"><div class="fill" :style="{ width: loaded ? s.value + '%' : '0%' }"></div></div>
          </li>
        </ul>

        <p class="status mono"><span class="dot"></span>{{ player.dispo }}</p>
      </aside>
    </div>

    <a href="#profil" class="press pixel">APPUIE SUR START</a>
  </section>
</template>

<style scoped>
.hero { min-height: 100vh; display: flex; flex-direction: column; justify-content: center; padding-top: 7rem; position: relative; }
.hero-grid { display: grid; grid-template-columns: 1.2fr 1fr; gap: 4rem; align-items: center; }

.p1 { font-size: 0.65rem; color: var(--accent); margin-bottom: 1.5rem; }
.ready { color: var(--muted); }
h1 { font-size: clamp(2rem, 5vw, 3.4rem); line-height: 1.1; font-weight: 700; letter-spacing: -0.03em; }
.name { color: var(--accent); }
.role { color: var(--muted); margin: 1rem 0 1.5rem; }
.pitch { max-width: 34rem; color: #c3cad8; font-size: 1.05rem; }
.actions { display: flex; gap: 1rem; margin-top: 2.2rem; flex-wrap: wrap; }

.card { padding: 1.75rem; position: relative; }
/* petits coins façon interface de jeu */
.card::before, .card::after {
  content: ''; position: absolute; width: 14px; height: 14px; border: 2px solid var(--accent);
}
.card::before { top: -1px; left: -1px; border-right: 0; border-bottom: 0; border-top-left-radius: var(--radius); }
.card::after { bottom: -1px; right: -1px; border-left: 0; border-top: 0; border-bottom-right-radius: var(--radius); }

.card-head { margin-bottom: 1.4rem; }
.card-name { font-size: 0.8rem; line-height: 1.6; margin-bottom: 0.6rem; }
.card-sub { font-size: 0.8rem; color: var(--muted); }
.lvl { color: var(--accent-2); }

.stats { list-style: none; display: grid; gap: 0.9rem; }
.stat-top { display: flex; justify-content: space-between; font-size: 0.85rem; margin-bottom: 0.35rem; }
.stat-top .mono { color: var(--muted); }
.bar { height: 8px; background: var(--bg-2); border: 1px solid var(--border); border-radius: 2px; overflow: hidden; }
.fill {
  height: 100%;
  background: repeating-linear-gradient(90deg, var(--accent) 0 8px, #3fcfb9 8px 10px);
  transition: width 1.2s cubic-bezier(0.2, 0.8, 0.2, 1);
}

.status { margin-top: 1.5rem; font-size: 0.8rem; color: var(--muted); display: flex; align-items: center; gap: 0.5rem; }
.dot { width: 8px; height: 8px; border-radius: 50%; background: #4ade80; box-shadow: 0 0 8px #4ade80; }

.press {
  align-self: center; margin-top: 4rem; font-size: 0.55rem; color: var(--muted);
  animation: blink 1.2s steps(1) infinite;
}
@keyframes blink { 50% { opacity: 0; } }

@media (max-width: 900px) {
  .hero-grid { grid-template-columns: 1fr; gap: 3rem; }
}
</style>
