<script setup>
// Cartão do jogador, no canto do cenário: foto, nome e as cores de pinguim.
// Trocar a cor muda o pinguim (e a cor fica guardada).
import { useClube, CORES } from '@/composables/useClube.js'

defineProps({
  nome: { type: String, required: true },
  foto: { type: String, default: '' },
})

const { cor, definirCor } = useClube()
</script>

<template>
  <aside class="cartao" aria-label="Cartão do jogador">
    <p class="cartao__nome">Cor do seu pinguim</p>
    <img v-if="foto" class="cartao__foto" :src="foto" :alt="`Foto de ${nome}`" width="206" height="206" />
    <div class="cartao__cores" role="group" aria-label="Cor do pinguim">
      <button
        v-for="c in CORES"
        :key="c.nome"
        class="cartao__cor"
        :class="{ 'cartao__cor--ativa': cor === c.nome }"
        :style="{ '--cor': c.hex }"
        type="button"
        :aria-pressed="cor === c.nome"
        :aria-label="`Pinguim ${c.nome}`"
        :title="`Pinguim ${c.nome}`"
        @click="definirCor(c.nome)"
      ></button>
    </div>
  </aside>
</template>

<style scoped>
.cartao {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 8px 16px;
  width: fit-content;
  align-items: center;
  background: #043e79;
  padding: 16px;
  border-radius: 24px;
  box-shadow: inset 0 0 0 2px #3694d5, 0 4px #032e60;
}
.cartao__foto {
  grid-area: 1 / 1 / 3;
  width: 64px;
  height: 64px;
  object-fit: cover;
  border-radius: 50%;
  border: 3px solid white;
}
.cartao__nome { font: 800 1rem/24px var(--fonte); }
.cartao__cores { display: flex; gap: 8px; }
.cartao__cor {
  width: 32px;
  height: 32px;
  padding: 0;
  border-radius: 50%;
  background: var(--cor);
  border: 2px solid white;
  box-shadow: inset 0 3px #ffffff40;
}
.cartao__cor:hover { transform: translateY(-2px); }
.cartao__cor--ativa::after { content: '✓'; color: white; font-weight: 900; text-shadow: 0 1px 3px #000; }
@media (max-width: 400px) {
  .cartao { padding: 8px; gap: 8px; }
  .cartao__foto { width: 48px; height: 48px; }
  .cartao__cor { width: 28px; height: 28px; }
}
</style>
