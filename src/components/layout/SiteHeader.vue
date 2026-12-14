<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

defineProps({
  nome: { type: String, required: true },
})

const links = [
  { href: '#projetos', rotulo: 'Projetos' },
  { href: '#sobre', rotulo: 'Sobre' },
  { href: '#contato', rotulo: 'Contato' },
]

const rolou = ref(false)
const aoRolar = () => { rolou.value = scrollY > 40 }
onMounted(() => { aoRolar(); addEventListener('scroll', aoRolar, { passive: true }) })
onUnmounted(() => removeEventListener('scroll', aoRolar))

const iniciais = nome => nome.split(' ').map(p => p[0]).join('')
</script>

<template>
  <header class="topo" :class="{ 'topo--rolou': rolou }">
    <div class="topo__barra casca">
      <a class="topo__marca" href="#inicio" :aria-label="`${nome}, início`">{{ iniciais(nome) }}.</a>
      <nav aria-label="Seções">
        <a v-for="l in links" :key="l.href" :href="l.href">{{ l.rotulo }}</a>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.topo {
  position: fixed;
  inset: 0 0 auto;
  z-index: 30;
  transition: background-color var(--d-2), backdrop-filter var(--d-2);
}
.topo--rolou {
  background: var(--vidro);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--linha);
}
.topo__barra {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
}
.topo__marca {
  font-weight: 600;
  font-size: var(--t-1);
  letter-spacing: -0.02em;
}
nav {
  display: flex;
  gap: var(--s-5);
  font-size: 0.9375rem;
}
nav a {
  color: var(--fg-2);
  padding-block: var(--s-3); /* alvo de toque ≥ 44px */
  transition: color var(--d-1);
}
nav a:hover {
  color: var(--fg);
}
@media (max-width: 420px) {
  nav { gap: var(--s-4); font-size: 0.875rem; }
  .topo__barra { height: 56px; }
}
</style>
