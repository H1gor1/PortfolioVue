<script setup>
// Pinguim de verdade: quadros do penguin.swf do Club Penguin (idle, andar,
// acenar, dançar, sentar e jogar bola de neve), já coloridos por cor.
// `acao`: 'parado' | 'sentar' | 'andar-direita' | 'andar-esquerda' | 'andar-cima' | 'andar-baixo' | 'acenar' | 'dancar' | 'atirar'
import { computed } from 'vue'

const props = defineProps({
  cor: { type: String, default: 'azul' },
  acao: { type: String, default: 'parado' },
  altura: { type: [Number, String], default: 96 },
  alt: { type: String, default: '' },
})

const ESTATICAS = new Set(['parado', 'sentar'])

const src = computed(() => {
  const ext = ESTATICAS.has(props.acao) ? 'png' : 'webp'
  return `/arte/personagens/${props.cor}/${props.acao}.${ext}`
})

const estilo = computed(() => ({
  '--altura': typeof props.altura === 'number' ? `${props.altura}px` : props.altura,
}))
</script>

<template>
  <img
    class="pinguim"
    :src="src"
    :alt="alt"
    :aria-hidden="alt ? undefined : 'true'"
    :style="estilo"
    draggable="false"
  />
</template>

<style scoped>
.pinguim {
  display: block;
  height: var(--altura);
  width: auto;
  aspect-ratio: 128 / 120;
  user-select: none;
  pointer-events: none;
}
</style>
