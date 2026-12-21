<script setup>
import { ref } from 'vue'
import { player } from '../data/profile.js'
import SectionTitle from './SectionTitle.vue'

const copied = ref(false)
async function copyEmail() {
  try {
    await navigator.clipboard.writeText(player.email)
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  } catch {
    window.location.href = 'mailto:' + player.email
  }
}
</script>

<template>
  <section id="contact">
    <div class="container">
      <SectionTitle index="06" label="MULTIJOUEUR" title="On fait équipe ?" />
      <div class="panel box reveal">
        <p class="lead">
          Une question, un stage alterné ou un projet ? Envoie-moi un message, je réponds rapidement.
        </p>
        <div class="actions">
          <a :href="'mailto:' + player.email" class="btn">✉ M'ÉCRIRE</a>
          <button class="btn ghost" @click="copyEmail">{{ copied ? 'COPIÉ ✓' : "COPIER L'E-MAIL" }}</button>
        </div>
        <ul class="links mono">
          <li><span>e-mail</span>{{ player.email }}</li>
          <li v-if="player.github"><span>github</span><a :href="player.github" target="_blank" rel="noopener">{{ player.github }}</a></li>
          <li v-if="player.linkedin"><span>linkedin</span><a :href="player.linkedin" target="_blank" rel="noopener">{{ player.linkedin }}</a></li>
          <li v-if="player.cv"><span>cv</span><a :href="player.cv" target="_blank" rel="noopener">Télécharger mon CV</a></li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.box { padding: clamp(1.5rem, 4vw, 3rem); }
.lead { font-size: 1.15rem; max-width: 40rem; color: #c3cad8; }
.actions { display: flex; gap: 1rem; flex-wrap: wrap; margin: 2rem 0; }
.links { list-style: none; display: grid; gap: 0.5rem; font-size: 0.85rem; color: var(--muted); }
.links span { display: inline-block; width: 6rem; color: var(--accent); }
.links a:hover { color: var(--text); text-decoration: underline; }
</style>
