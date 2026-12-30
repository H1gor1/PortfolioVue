<script setup>
import Pinguim from './Pinguim.vue'
import { useClube } from '@/composables/useClube.js'

const { ativo, cor, alternar } = useClube()
</script>

<template>
  <div class="clube" :class="{ 'clube--ativo': ativo }">
    <button
      class="clube__pinguim"
      type="button"
      :aria-pressed="ativo"
      :aria-label="ativo ? 'Sair do modo Clube' : 'Entrar no modo Clube'"
      :title="ativo ? 'Sair do modo Clube' : 'Entrar no modo Clube'"
      @click="alternar"
    >
      <Pinguim :cor="cor" :altura="ativo ? 64 : 104" />
    </button>
  </div>
</template>

<style scoped>
.clube {
  position: fixed;
  right: var(--s-4);
  bottom: var(--s-4);
  z-index: 40;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  pointer-events: none;
}
.clube > * {
  pointer-events: auto;
}

/* o pinguim em si: botão sem moldura, só a sprite do jogo */
.clube__pinguim {
  padding: 0;
  border: 0;
  background: none;
  border-radius: 14px;
  filter: drop-shadow(0 4px 6px rgb(0 20 50 / 0.35));
  transition: transform 160ms ease;
  animation: balancar 3.6s ease-in-out infinite;
}
.clube__pinguim:hover {
  transform: translateY(-3px) scale(1.04);
}
.clube__pinguim:active {
  transform: translateY(1px) scale(0.98);
}
.clube__pinguim:focus-visible {
  outline: 3px solid var(--cp-amarelo, #ffc51f);
  outline-offset: 2px;
}
@keyframes balancar {
  0%, 100% { transform: rotate(0deg); }
  50% { transform: rotate(-2.5deg); }
}

@media (max-width: 720px) {
  .clube:not(.clube--ativo) { right: var(--s-3); bottom: 76px; }
  .clube:not(.clube--ativo) :deep(.pinguim) { height: 84px; }
}
@media (prefers-reduced-motion: reduce) {
  .clube__pinguim { animation: none; transition: none; }
}
</style>
