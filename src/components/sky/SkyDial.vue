<script setup>
// Leitura fixa do céu: hora exibida, nome da fase, faixa do dia
// (o marcador anda com a rolagem) e o botão de chuva.
import { computed, onMounted, ref } from 'vue'
import { agoraEmMinutos, cores } from '@/sky/engine.js'
import { CHUVAS, useSky } from '@/sky/useSky.js'

const { horaTexto, nome, nivelChuva, progresso, trocarChuva } = useSky()

const faixa = ref('')
const rotuloChuva = computed(() => CHUVAS[nivelChuva.value].nome)

onMounted(() => {
  // O dia a partir de agora, do topo ao fim da página.
  const inicio = agoraEmMinutos()
  const paradas = []
  for (let k = 0; k <= 24; k++) paradas.push(`${cores(inicio + k * 60)[1]} ${((k / 24) * 100).toFixed(1)}%`)
  faixa.value = `linear-gradient(90deg,${paradas.join(',')})`
})
</script>

<template>
  <aside class="dial vidro" aria-label="Céu da página">
    <p class="dial__leitura">
      <span class="dial__hora">{{ horaTexto }}</span>
      <span class="dial__nome">{{ nome }}</span>
    </p>
    <div class="dial__faixa" :style="{ background: faixa }" aria-hidden="true">
      <span class="dial__marca" :style="{ left: `${progresso * 100}%` }"></span>
    </div>
    <button class="dial__chuva" type="button" :aria-pressed="nivelChuva > 0" @click="trocarChuva">
      {{ rotuloChuva }}
    </button>
  </aside>
</template>

<style scoped>
.dial {
  position: fixed;
  left: max(var(--margem), calc((100% - var(--largura)) / 2 + var(--margem)));
  bottom: var(--s-4);
  z-index: 20;
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: var(--s-4);
  width: min(420px, calc(100vw - 2 * var(--margem)));
  padding: var(--s-2) var(--s-2) var(--s-2) var(--s-4);
  border-radius: var(--r-2);
}
.dial__leitura {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}
.dial__hora {
  font-size: var(--t-1);
  font-weight: 500;
  font-variant-numeric: tabular-nums;
}
.dial__nome {
  font-size: var(--t-meta);
  color: var(--fg-2);
  white-space: nowrap;
}
.dial__faixa {
  position: relative;
  height: 6px;
  border-radius: 3px;
  box-shadow: inset 0 0 0 1px var(--linha);
}
.dial__marca {
  position: absolute;
  top: 50%;
  width: 2px;
  height: 16px;
  background: var(--fg);
  transform: translate(-50%, -50%);
  border-radius: 1px;
}
.dial__chuva {
  min-height: 40px;
  padding: 0 var(--s-3);
  border-radius: var(--r-1);
  font-size: var(--t-meta);
  white-space: nowrap;
  border: 1px solid var(--linha);
  transition: background-color var(--d-1), border-color var(--d-1);
}
.dial__chuva:hover,
.dial__chuva[aria-pressed='true'] {
  background: var(--vidro-forte);
  border-color: var(--linha-forte);
}

/* celular: vira uma pílula compacta no canto; a faixa do dia
   desce para a borda de baixo, como uma barra de progresso */
@media (max-width: 600px) {
  .dial {
    left: auto;
    right: var(--s-3);
    bottom: var(--s-3);
    width: auto;
    gap: var(--s-3);
    padding: var(--s-1) var(--s-1) var(--s-1) var(--s-3);
    overflow: hidden;
  }
  .dial__leitura {
    flex-direction: row;
    align-items: baseline;
    gap: var(--s-2);
  }
  .dial__hora {
    font-size: 1rem;
  }
  .dial__faixa {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 3px;
    border-radius: 0;
    box-shadow: none;
  }
  .dial__marca {
    height: 3px;
    width: 3px;
    top: 0;
    transform: translateX(-50%);
  }
  .dial__chuva {
    min-height: 36px;
    padding: 0 var(--s-3);
  }
}
@media (max-width: 359px) {
  .dial__nome { display: none; }
}
</style>
