<script setup>
// Tela de "carregando" ao entrar no modo Clube: as setas reais do carregamento
// do Club Penguin (loader_arrows) com o logo em Bumbastika.
import { useClube } from '@/composables/useClube.js'

const { entrando } = useClube()
</script>

<template>
  <Transition name="carregando">
    <div v-if="entrando" class="carregando" role="status" aria-live="polite">
      <p class="carregando__logo" aria-hidden="true">Higor Lino</p>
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
  font-family: var(--fonte-display, 'Bumbastika'), sans-serif;
  font-size: clamp(2.4rem, 6vw, 4.6rem);
  line-height: 0.95;
  letter-spacing: 0.01em;
  color: #ffc51f;
  -webkit-text-stroke: 4px #0b2340;
  paint-order: stroke fill;
  text-shadow: 0 5px 0 rgb(11 35 64 / 0.55);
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
@media (prefers-reduced-motion: reduce) {
  .carregando__texto { animation: none; }
}
</style>
