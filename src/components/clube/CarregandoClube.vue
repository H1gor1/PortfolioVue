<script setup>
import { useClube } from '@/composables/useClube.js'
import Pinguim from './Pinguim.vue'

const { entrando, saindo, cor, aoCobrirTela } = useClube()
</script>

<template>
  <Transition name="carregando" @after-enter="aoCobrirTela">
    <div v-if="saindo" class="carregando despedida" role="status">
      <Pinguim :cor="cor" acao="acenar" :altura="144" />
      <p class="carregando__texto">Até logo!</p>
    </div>
    <div v-else-if="entrando" class="carregando" role="status" aria-live="polite">
      <img class="carregando__logo" src="../../../design/images/logo.png" alt="" width="737" height="278" />
      <img class="carregando__setas" src="/arte/carregando.gif" alt="" width="60" height="60" />
      <p class="carregando__texto">Carregando...</p>
    </div>
  </Transition>
</template>

<style scoped>
.carregando {
  position: fixed;
  inset: 0;
  z-index: 60;
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 16px;
  background: radial-gradient(120% 90% at 50% 30%, #36a9e8, #0b63b8 60%, #063a73);
  color: #fff;
  text-align: center;
}
.carregando__logo {
  width: min(76vw, 100svh, 368px);
  height: auto;
  filter: drop-shadow(0 -3px 0 #0b2340) drop-shadow(0 4px 0 #0b2340) drop-shadow(0 5px 0 #032e6080);
}
.carregando__setas {
  width: 60px;
  height: auto;
}
.carregando__texto {
  font-family: 'A.C.M.E. Secret Agent', 'Manrope', sans-serif;
  font-size: 1.25rem;
  letter-spacing: 0.04em;
  text-shadow: 0 2px 0 var(--cp-azul-escuro, #063a73);
}
.carregando-enter-active,
.carregando-leave-active {
  transition: opacity 220ms ease;
}
.carregando-enter-from,
.carregando-leave-to {
  opacity: 0;
}
.despedida.carregando-leave-active {
  transition: opacity 440ms ease-in-out;
}
@media (prefers-reduced-motion: reduce) {
  .carregando { transition: none; }
}
</style>
