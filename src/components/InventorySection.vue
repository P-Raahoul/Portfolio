<script setup>
import { inventory } from '../data/profile.js'
import SectionTitle from './SectionTitle.vue'
</script>

<template>
  <section id="inventaire">
    <div class="container">
      <SectionTitle index="03" label="INVENTAIRE" title="Compétences" />
      <div class="grid">
        <div v-for="cat in inventory" :key="cat.categorie" class="panel bag reveal">
          <h3 class="pixel">{{ cat.categorie.toUpperCase() }}</h3>
          <ul class="slots">
            <li v-for="item in cat.items" :key="item" class="slot">{{ item }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.25rem; }
.bag { padding: 1.4rem; }
h3 { font-size: 0.6rem; color: var(--accent); margin-bottom: 1.1rem; }
.slots { list-style: none; display: flex; flex-wrap: wrap; gap: 0.5rem; }
.slot {
  font-size: 0.85rem; padding: 0.5rem 0.75rem;
  background: var(--bg-2); border: 1px solid var(--border); border-radius: 6px;
  transition: border-color 0.15s, color 0.15s, transform 0.15s;
}
.slot:hover { border-color: var(--accent); color: var(--accent); transform: translateY(-2px); }
</style>
