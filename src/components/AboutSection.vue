<script setup>
import { about, player } from '../data/profile.js'
import SectionTitle from './SectionTitle.vue'
</script>

<template>
  <section id="profil">
    <div class="container">
      <SectionTitle index="01" label="PROFIL" title="Qui est le joueur ?" />
      <div class="grid">
        <div class="text reveal">
          <p v-for="(p, i) in about" :key="i">{{ p }}</p>
        </div>
        <dl class="infos panel reveal">
          <div><dt class="pixel">NOM</dt><dd>{{ player.nom }}</dd></div>
          <div><dt class="pixel">NIVEAU</dt><dd>{{ player.niveau }}</dd></div>
          <div><dt class="pixel">ZONE</dt><dd>{{ player.localisation }}</dd></div>
          <div><dt class="pixel">LANGUES</dt><dd>{{ player.langues }}</dd></div>
          <div><dt class="pixel">QUÊTE PRINCIPALE</dt><dd>{{ player.objectif }}</dd></div>
          <div><dt class="pixel">RECHERCHE</dt><dd>{{ player.dispo }}<br /><span class="small">{{ player.rythme }}</span></dd></div>
        </dl>
      </div>
    </div>
  </section>
</template>

<style scoped>
.grid { display: grid; grid-template-columns: 1.4fr 1fr; gap: 3rem; align-items: start; }
.text p { color: #c3cad8; font-size: 1.05rem; margin-bottom: 1.2rem; }
.infos { padding: 1.5rem; display: grid; gap: 1.1rem; }
.infos div { display: grid; gap: 0.3rem; }
dt { font-size: 0.55rem; color: var(--accent); }
dd { font-size: 0.95rem; }
.small { font-size: 0.8rem; color: var(--muted); }
@media (max-width: 820px) { .grid { grid-template-columns: 1fr; } }
</style>
