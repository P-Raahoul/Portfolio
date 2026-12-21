<script setup>
import { onMounted, onBeforeUnmount } from 'vue'
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import QuestLog from './components/QuestLog.vue'
import InventorySection from './components/InventorySection.vue'
import MissionsSection from './components/MissionsSection.vue'
import AchievementsSection from './components/AchievementsSection.vue'
import ContactSection from './components/ContactSection.vue'
import { player } from './data/profile.js'

// Fait apparaître les blocs .reveal quand ils entrent à l'écran
let observer
onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('visible')
          observer.unobserve(e.target)
        }
      })
    },
    { threshold: 0.15 }
  )
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <NavBar />
  <main>
    <HeroSection />
    <AboutSection />
    <QuestLog />
    <InventorySection />
    <MissionsSection />
    <AchievementsSection />
    <ContactSection />
  </main>
  <footer class="footer">
    <div class="container footer-inner">
      <span class="mono">© {{ new Date().getFullYear() }} {{ player.nom }}</span>
      <span class="pixel footer-save">PARTIE SAUVEGARDÉE ✓</span>
    </div>
  </footer>
</template>

<style scoped>
.footer { border-top: 1px solid var(--border); padding: 2rem 0; color: var(--muted); font-size: 0.85rem; }
.footer-inner { display: flex; justify-content: space-between; align-items: center; gap: 1rem; flex-wrap: wrap; }
.footer-save { font-size: 0.55rem; color: var(--accent); }
</style>
