<script setup>
import { ref, onUnmounted, watch } from 'vue'
import { caminho } from './terreno.js'
import Pinguim from './Pinguim.vue'
import { useClube } from '@/composables/useClube.js'

const { cor } = useClube()
const local = ref('Praia')
const reduzir = matchMedia('(prefers-reduced-motion: reduce)').matches
const grupo = [
  { cor: 'vermelho', acao: 'sentar', x: 33, y: 59 },
  { cor: 'verde', acao: 'acenar', x: 44, y: 51 },
  { cor: 'rosa', acao: 'dancar', x: 65, y: 76 },
]

// Percentual da largura do cenário percorrido por segundo.
const velocidade = 25
const inicio = { x: 46, y: 76 }
const posicao = ref(inicio)
const acao = ref('parado')
const mirando = ref(false)
const esquerda = ref(false)
const bola = ref(null)
const acoes = [
  { id: 'acenar', nome: 'Acenar', duracao: 2100 },
  { id: 'dancar', nome: 'Dançar' },
  { id: 'sentar', nome: 'Sentar' },
  { id: 'atirar', nome: 'Jogar bola de neve' },
]
let timer
let quadro

function parar() {
  mirando.value = false
  esquerda.value = false
  bola.value = null
  clearTimeout(timer)
  cancelAnimationFrame(quadro)
  acao.value = 'parado'
}

function fazer({ id, duracao }) {
  if (id === 'atirar') {
    const ativar = !mirando.value
    parar()
    mirando.value = ativar
    return
  }
  const repetir = acao.value === id
  parar()
  if (repetir) return
  acao.value = id
  if (duracao) timer = setTimeout(parar, duracao)
}

onUnmounted(parar)
watch(local, () => {
  parar()
  posicao.value = inicio
})

function andar(x, y) {
  parar()
  const rota = caminho(local.value, posicao.value, x, y)
  if (reduzir) {
    posicao.value = rota.at(-1)
    return
  }
  percorrer(rota)
}

function percorrer(rota) {
  const destino = rota.shift()
  if (!destino) {
    acao.value = 'parado'
    return
  }
  const origem = posicao.value
  const dx = destino.x - origem.x
  const dy = destino.y - origem.y
  const duracao = Math.hypot(dx, dy * 12 / 19) * 1000 / velocidade
  if (duracao < 40) {
    posicao.value = destino
    return percorrer(rota)
  }

  // 8 direções: escolhe a animação pelo ângulo do movimento
  // (dy conta menos que dx por causa da perspectiva da cena)
  const dyN = dy * 12 / 19
  const setores = [
    'andar-cima', 'andar-cima-direita', 'andar-direita', 'andar-baixo-direita',
    'andar-baixo', 'andar-baixo-esquerda', 'andar-esquerda', 'andar-cima-esquerda',
  ]
  const setor = ((Math.round(Math.atan2(dx, -dyN) / (Math.PI / 4)) % 8) + 8) % 8
  acao.value = setores[setor]
  const partida = performance.now()
  function passo(agora) {
    const t = Math.min(1, Math.max(0, agora - partida) / duracao)
    posicao.value = { x: origem.x + dx * t, y: origem.y + dy * t }
    if (t < 1) quadro = requestAnimationFrame(passo)
    else percorrer(rota)
  }
  quadro = requestAnimationFrame(passo)
}

function lancar(x, y) {
  parar()
  esquerda.value = x < posicao.value.x
  if (!reduzir) acao.value = 'atirar'

  // A bola sai da nadadeira no quadro 11 do sprite de 12 fps.
  const origemX = posicao.value.x + (esquerda.value ? -4 : 4)
  const origemY = posicao.value.y - 12
  const dx = x - origemX
  const dy = y - origemY
  const distancia = Math.hypot(dx, dy * 12 / 19)
  const altura = Math.min(16, distancia * 0.4, origemY * 0.8)
  const duracao = reduzir ? 0 : 240 + distancia * 6
  const partida = performance.now() + (reduzir ? 0 : 830)

  function voo(agora) {
    const tempo = agora - partida
    if (tempo >= 320) {
      acao.value = 'parado'
      esquerda.value = false
    }
    if (tempo >= duracao + 320) {
      bola.value = null
      return
    }
    if (tempo >= 0) {
      const t = duracao ? Math.min(1, tempo / duracao) : 1
      bola.value = {
        x: origemX + dx * t,
        y: origemY + dy * t - 4 * altura * t * (1 - t),
        impacto: t === 1,
      }
    }
    quadro = requestAnimationFrame(voo)
  }
  quadro = requestAnimationFrame(voo)
}

function aoClicar(evento) {
  const area = evento.currentTarget
  const caixa = area.getBoundingClientRect()
  const executar = mirando.value ? lancar : andar
  executar(
    (evento.clientX - caixa.left - area.clientLeft) * 100 / area.clientWidth,
    (evento.clientY - caixa.top - area.clientTop) * 100 / area.clientHeight,
  )
}

function aoTeclar(evento) {
  const direcoes = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }
  const direcao = direcoes[evento.key]
  if (!direcao) return
  evento.preventDefault()
  andar(posicao.value.x + direcao[0], posicao.value.y + direcao[1])
}
</script>

<template>
  <div class="cena" @keydown.esc="parar">
    <div class="paisagem" :class="{ mirando }" tabindex="0" role="group"
      aria-label="Clique, toque ou use as setas para mover o pinguim"
      @click="aoClicar" @keydown="aoTeclar">
      <img class="fundo" :src="`/arte/cenario-${local.toLowerCase()}.webp`" alt="" />
      <div v-for="p in grupo" :key="p.cor" class="morador" :style="{ left: p.x + '%', top: p.y + '%' }">
        <Pinguim :cor="p.cor" :acao="reduzir ? 'parado' : p.acao" altura="10cqw" />
      </div>
      <div class="morador jogador" :style="{ left: posicao.x + '%', top: posicao.y + '%' }">
        <Pinguim :class="{ esquerda }" :cor="cor" :acao="acao" altura="12cqw" />
      </div>
      <img class="morador bicho laranja" src="/arte/bicho-laranja.png" alt="" />
      <img class="morador bicho roxo" src="/arte/bicho-roxo.png" alt="" />
      <span v-if="bola" class="bola" :class="{ impacto: bola.impacto }"
        :style="{ left: bola.x + '%', top: bola.y + '%' }" aria-hidden="true" />
    </div>
    <div class="controles">
      <div class="lugares" role="group" aria-label="Cenário">
        <button v-for="l in ['Praia', 'Iceberg']" :key="l" type="button"
          :aria-pressed="local === l" @click="local = l">{{ l }}</button>
      </div>
      <div class="acoes" role="group" aria-label="Ações do pinguim">
        <button v-for="a in acoes" :key="a.id" type="button"
          :title="a.nome" :aria-label="a.nome" :aria-pressed="a.id === 'atirar' ? mirando : acao === a.id" @click="fazer(a)">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <template v-if="a.id === 'acenar'">
              <path d="M7 12V5.5a1.5 1.5 0 0 1 3 0V11m0-6.5a1.5 1.5 0 0 1 3 0V11m0-5.5a1.5 1.5 0 0 1 3 0V12m0-3.5a1.5 1.5 0 0 1 3 0v6.5c0 3-2 5-5 5h-1.5c-2 0-3.5-1-4.5-3L5 14a1.6 1.6 0 0 1 2.6-1.8L9 13.5" />
            </template>
            <template v-else-if="a.id === 'dancar'">
              <path d="M9 18V6l10-2v12" />
              <circle cx="6.5" cy="18" r="2.6" />
              <circle cx="16.5" cy="16" r="2.6" />
            </template>
            <template v-else-if="a.id === 'sentar'">
              <path d="M6 11V8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3" />
              <path d="M4.5 11.5a1.8 1.8 0 0 1 3.5 0V14h8v-2.5a1.8 1.8 0 0 1 3.5 0V17h-15z" />
              <path d="M5.5 17v2M18.5 17v2" />
            </template>
            <template v-else>
              <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9" />
              <path d="M12 6.2 9.8 4.6M12 6.2l2.2-1.6M12 17.8l-2.2 1.6M12 17.8l2.2 1.6M6.5 9.6 5.9 6.8M6.5 9.6l-2.6.8M17.5 14.4l.6 2.8M17.5 14.4l2.6-.8M17.5 9.6l.6-2.8M17.5 9.6l2.6.8M6.5 14.4l-.6 2.8M6.5 14.4l-2.6-.8" />
            </template>
          </svg>
        </button>
      </div>
    </div>
    <p v-if="mirando" class="instrucao" role="status">Clique ou toque no cenário para lançar</p>
  </div>
</template>

<style scoped>
.cena {
  position: relative;
  padding: 8px;
  background: linear-gradient(#66d6ff, #1479c5);
  border: 3px solid var(--cp-contorno);
  border-radius: 24px;
  box-shadow: inset 0 2px #adf1ff, 0 8px #032e60;
}
.paisagem {
  position: relative;
  cursor: pointer;
  user-select: none;
  container-type: inline-size;
  border: 2px solid var(--cp-azul-escuro);
  border-radius: 16px;
  overflow: hidden;
}
.paisagem.mirando { cursor: crosshair; border-color: var(--cp-amarelo); }
.esquerda { transform: scaleX(-1); }
.instrucao {
  position: absolute;
  inset: 16px 16px auto;
  z-index: 3;
  pointer-events: none;
  font-size: 0.875rem;
  padding: 8px;
  border-radius: 12px;
  background: var(--cp-azul-escuro);
  text-align: center;
  font-weight: 700;
}
.bola {
  position: absolute;
  z-index: 2;
  transform: translate(-50%, -50%);
  width: max(10px, 2cqw);
  aspect-ratio: 1;
  border-radius: 50%;
  border: 1px solid #133f66;
  background: radial-gradient(circle at 35% 30%, white 35%, #8bd6ff);
  box-shadow: 0 2px 4px #00366866;
}
.impacto {
  box-shadow: 0 0 0 4px white, 0 0 0 6px #128bd2;
}
@media (prefers-reduced-motion: no-preference) {
  .impacto { animation: neve 320ms ease-out forwards; }
  @keyframes neve { to { transform: translate(-50%, -50%) scale(1.8); opacity: 0; } }
}
.fundo { width: 100%; aspect-ratio: 19/12; display: block; }
.morador { position: absolute; transform: translate(-50%, -85%); }
.paisagem > * { pointer-events: none; }
.jogador { z-index: 1; }
.jogador::before {
  content: '';
  position: absolute;
  inset: -1cqw 50% auto;
  transform: translateX(-50%);
  border: 1.2cqw solid transparent;
  border-top: 1.8cqw solid var(--cp-amarelo);
  filter: drop-shadow(0 1px 1px #052c50);
}
.bicho { width: 5cqw; }
.laranja { left: 54%; top: 77%; }
.roxo { left: 26%; top: 62%; }
.controles, .lugares, .acoes {
  display: flex;
  justify-content: center;
  gap: 8px;
}
.controles {
  flex-wrap: wrap;
  justify-content: space-evenly;
  padding-top: 8px;
}
.acoes button {
  display: grid;
  place-items: center;
  width: 48px;
  padding: 0;
  color: var(--cp-azul-escuro);
  background: linear-gradient(white, #c9e8fa);
}
svg {
  width: 24px;
  height: 24px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.9;
  stroke-linecap: round;
  stroke-linejoin: round;
}

button {
  min-height: 48px;
  padding-inline: 24px;
  border-radius: 16px;
  border: 2px solid var(--cp-contorno);
  background: #064983;
  color: white;
  font: 700 1rem var(--fonte);
  box-shadow: 0 2px #06366b;
}
button:hover { filter: brightness(1.12); }
button[aria-pressed=true] {
  background: linear-gradient(#ffe476, #ffb710);
  color: var(--cp-contorno);
}
</style>
