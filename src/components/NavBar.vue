<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const links = [
  { id: 'profil', label: 'Profil' },
  { id: 'parcours', label: 'Parcours' },
  { id: 'inventaire', label: 'Compétences' },
  { id: 'missions', label: 'Projets' },
  { id: 'succes', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

// Logo animé : « R » qui écrit le nom complet, puis l'efface, en boucle
const fullName = 'Raahoul Pandourangame'
const logoText = ref('R')
let timer
function typeLoop(i = 1, dir = 1) {
  logoText.value = fullName.slice(0, i)
  let delay = dir > 0 ? 110 : 55 // écrit doucement, efface plus vite
  if (dir > 0 && i === fullName.length) { dir = -1; delay = 2500 } // pause sur le nom complet
  else if (dir < 0 && i === 1) { dir = 1; delay = 4000 } // pause sur « R »
  timer = setTimeout(() => typeLoop(i + dir, dir), delay)
}

const active = ref('')
const open = ref(false)
const scrolled = ref(false)

function onScroll() {
  scrolled.value = window.scrollY > 20
  let current = ''
  for (const l of links) {
    const el = document.getElementById(l.id)
    if (el && el.getBoundingClientRect().top <= 120) current = l.id
  }
  active.value = current
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
  timer = setTimeout(() => typeLoop(2, 1), 1500)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  clearTimeout(timer)
})
</script>

<template>
  <nav class="nav" :class="{ scrolled }">
    <div class="container nav-inner">
      <a href="#top" class="logo pixel" aria-label="Raahoul Pandourangame, retour en haut" @click="open = false">{{ logoText }}<span class="cursor">_</span></a>

      <button class="burger" :aria-expanded="open" aria-label="Menu" @click="open = !open">
        <span></span><span></span><span></span>
      </button>

      <ul class="links" :class="{ open }">
        <li v-for="l in links" :key="l.id">
          <a :href="'#' + l.id" :class="{ active: active === l.id }" @click="open = false">
            <span class="arrow">▶</span>{{ l.label }}
          </a>
        </li>
      </ul>
    </div>
  </nav>
</template>

<style scoped>
.nav {
  position: fixed; inset: 0 0 auto 0; z-index: 50;
  transition: background 0.25s, border-color 0.25s;
  border-bottom: 1px solid transparent;
}
.nav.scrolled { background: rgba(11, 15, 23, 0.85); backdrop-filter: blur(10px); border-color: var(--border); }
.nav-inner { display: flex; align-items: center; justify-content: space-between; height: 68px; }
.logo { font-size: 0.85rem; color: var(--accent); white-space: nowrap; }
.cursor { animation: blink 1s steps(1) infinite; }
@keyframes blink { 50% { opacity: 0; } }

.links { display: flex; gap: 0.3rem; list-style: none; }
.links a {
  display: flex; align-items: center; gap: 0.4rem;
  padding: 0.5rem 0.75rem; font-size: 0.9rem; color: var(--muted);
  border-radius: 6px; transition: color 0.2s;
}
.arrow { font-size: 0.55rem; color: var(--accent); opacity: 0; transform: translateX(-4px); transition: 0.2s; }
.links a:hover, .links a.active { color: var(--text); }
.links a:hover .arrow, .links a.active .arrow { opacity: 1; transform: none; }

.burger { display: none; background: none; border: 0; cursor: pointer; padding: 0.5rem; }
.burger span { display: block; width: 22px; height: 2px; background: var(--text); margin: 5px 0; }

@media (max-width: 820px) {
  .burger { display: block; }
  .links {
    position: absolute; top: 68px; left: 0; right: 0;
    flex-direction: column; padding: 1rem 1.25rem 1.5rem;
    background: var(--bg); border-bottom: 1px solid var(--border);
    display: none;
  }
  .links.open { display: flex; }
  .arrow { opacity: 1; transform: none; }
}
</style>
