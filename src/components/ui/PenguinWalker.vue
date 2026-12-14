<script setup>
// Pinguim que anda sobre a linha do hero.
// Clique: atravessa até o outro lado (esquerda → direita; clicando de novo, volta).
// Parado, fica de frente; andando, de perfil para o lado em que vai.
//
// Responsividade: a posição é guardada como fração do trajeto (0 = esquerda,
// 1 = direita). Em px, o trajeto é `largura da pista − largura do pinguim`,
// medido por ResizeObserver; assim, ao girar o celular ou redimensionar a janela,
// ele continua no mesmo ponto relativo e nunca sai da pista.
import { onMounted, onUnmounted, ref } from 'vue'

const QUADROS = 8
const PROPORCAO_ANDANDO = 102 / 160 // largura / altura de um quadro de andando.webp
const PROPORCAO_PARADO = 169 / 160 // largura / altura de parado.webp (de frente)
const ESCALA_PARADO = 0.9 // de frente ele parece maior; compensa para manter o tamanho
const MS_POR_QUADRO = 85

const pista = ref(null)
const pinguim = ref(null)

const fracao = ref(0) // 0..1 ao longo do trajeto
const olhandoDireita = ref(true)
const andando = ref(false)
const quadro = ref(0)

let trajeto = 0 // px disponíveis para andar
let alvo = 0
let raf = 0
let antes = 0
let tempoQuadro = 0
let observador

const reduzir = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

function medir() {
  if (!pista.value || !pinguim.value) return
  trajeto = Math.max(0, pista.value.clientWidth - pinguim.value.offsetWidth)
}

// velocidade proporcional ao tamanho do pinguim: passo parece igual em qualquer tela
function velocidade() {
  const altura = pinguim.value?.offsetHeight || 64
  return altura * 2.6 // px por segundo
}

function passo(agora) {
  const dt = Math.min(50, agora - antes)
  antes = agora
  if (trajeto <= 0) return parar()

  const dir = Math.sign(alvo - fracao.value)
  const delta = (velocidade() * dt) / 1000 / trajeto
  const prox = fracao.value + dir * delta
  fracao.value = dir > 0 ? Math.min(alvo, prox) : Math.max(alvo, prox)

  tempoQuadro += dt
  if (tempoQuadro >= MS_POR_QUADRO) {
    quadro.value = (quadro.value + Math.floor(tempoQuadro / MS_POR_QUADRO)) % QUADROS
    tempoQuadro %= MS_POR_QUADRO
  }

  if (fracao.value === alvo) return parar()
  raf = requestAnimationFrame(passo)
}

function parar() {
  andando.value = false
  quadro.value = 0
  cancelAnimationFrame(raf)
}

function andar() {
  if (andando.value) return
  medir()
  alvo = fracao.value < 0.5 ? 1 : 0
  olhandoDireita.value = alvo === 1
  if (reduzir) {
    fracao.value = alvo
    return
  }
  andando.value = true
  antes = performance.now()
  tempoQuadro = 0
  raf = requestAnimationFrame(passo)
}

onMounted(() => {
  // pré-carrega a caminhada para não piscar no primeiro clique
  new Image().src = '/pinguim/andando.webp'
  medir()
  observador = new ResizeObserver(medir)
  observador.observe(pista.value)
})
onUnmounted(() => {
  cancelAnimationFrame(raf)
  observador?.disconnect()
})
</script>

<template>
  <div ref="pista" class="pista">
    <button
      ref="pinguim"
      type="button"
      class="pinguim"
      :class="{ 'pinguim--esquerda': !olhandoDireita }"
      :style="{
        '--x': `${fracao * trajeto}px`,
        '--quadro': quadro,
        '--proporcao-andando': PROPORCAO_ANDANDO,
        '--proporcao-parado': PROPORCAO_PARADO,
        '--escala-parado': ESCALA_PARADO,
      }"
      :aria-label="fracao < 0.5 ? 'Fazer o pinguim andar para a direita' : 'Fazer o pinguim voltar'"
      @click="andar"
    >
      <span v-if="andando" class="pinguim__sprite pinguim__sprite--andando" aria-hidden="true"></span>
      <span v-else class="pinguim__sprite pinguim__sprite--parado" aria-hidden="true"></span>
    </button>
  </div>
</template>

<style scoped>
/* A pista tem altura zero e fica colada na linha: o pinguim pisa nela. */
.pista {
  position: relative;
  height: 0;
}
.pinguim {
  /* altura acompanha a tela. A largura é a da pose mais larga (de frente),
     para o trajeto calculado valer nas duas poses sem sair da linha. */
  --altura: clamp(44px, 3rem + 2vw, 76px);
  position: absolute;
  left: 0;
  bottom: 0;
  width: calc(var(--altura) * var(--proporcao-parado) * var(--escala-parado));
  height: var(--altura);
  padding: 0;
  transform: translateX(var(--x));
  /* o desenho tem uma sombra nos pés; desce 4% para pisar de verdade na linha */
  margin-bottom: calc(var(--altura) * -0.04);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.pinguim__sprite {
  position: absolute;
  bottom: 0;
  left: 50%;
  translate: -50% 0;
  background-repeat: no-repeat;
}
.pinguim__sprite--andando {
  width: calc(var(--altura) * var(--proporcao-andando));
  height: 100%;
  background-image: url('/pinguim/andando.webp');
  background-size: 800% 100%;
  background-position-x: calc(var(--quadro) * 100% / 7);
}
.pinguim__sprite--parado {
  width: 100%;
  height: calc(var(--altura) * var(--escala-parado));
  background-image: url('/pinguim/parado.webp');
  background-size: 100% 100%;
}
.pinguim--esquerda .pinguim__sprite--andando {
  transform: scaleX(-1);
}
.pinguim:focus-visible {
  outline-offset: 4px;
}
</style>
