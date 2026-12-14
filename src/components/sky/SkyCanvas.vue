<script setup>
// Fundo fixo: degradê + canvas + véu de legibilidade + clarão.
// Também define data-fg no <html> (texto claro ou escuro).
import { onMounted, onUnmounted, ref } from 'vue'
import { cores, legibilidade } from '@/sky/engine.js'
import { criarRenderer } from '@/sky/renderer.js'
import { useSky } from '@/sky/useSky.js'

const { passo, lerProgresso, reduzir } = useSky()

const degrade = ref(null)
const tela = ref(null)
const veu = ref(null)
const clarao = ref(null)

let raf = 0
let antes = 0
let ultimo = ''
let renderer
let observaAltura

function pintar(hora, chuva) {
  const chave = Math.round(hora * 2) + ':' + Math.round(chuva * 100)
  if (chave === ultimo) return
  ultimo = chave
  const c = cores(hora, chuva)
  const r = legibilidade(c)
  degrade.value.style.background = `linear-gradient(180deg,${c.map((v, k) => `${v} ${Math.round((k * 100) / 3)}%`).join(',')})`
  veu.value.style.background = r.base
  veu.value.style.opacity = r.alfa.toFixed(2)
  const raiz = document.documentElement
  raiz.dataset.fg = r.fg
  raiz.style.setProperty('--ceu-topo', c[0])
  raiz.style.setProperty('--ceu-meio', c[1])
  raiz.style.setProperty('--ceu-base', c[3])
}

function quadro(agora) {
  const dt = Math.min(50, agora - antes)
  antes = agora
  const { hora, chuva } = passo(dt)
  pintar(hora, chuva)
  const flash = renderer.quadro(hora, chuva, agora, dt)
  clarao.value.style.opacity = flash.toFixed(2)
  raf = requestAnimationFrame(quadro)
}

function aoRedimensionar() {
  renderer.ajustar()
  lerProgresso()
}

onMounted(() => {
  renderer = criarRenderer(tela.value, { reduzir })
  renderer.ajustar()
  lerProgresso()
  addEventListener('resize', aoRedimensionar)
  addEventListener('scroll', lerProgresso, { passive: true })
  // a altura da página muda quando o conteúdo carrega
  observaAltura = new ResizeObserver(lerProgresso)
  observaAltura.observe(document.body)
  antes = performance.now()
  raf = requestAnimationFrame(quadro)
})

onUnmounted(() => {
  cancelAnimationFrame(raf)
  removeEventListener('resize', aoRedimensionar)
  removeEventListener('scroll', lerProgresso)
  observaAltura?.disconnect()
})
</script>

<template>
  <div class="ceu" aria-hidden="true">
    <div ref="degrade" class="ceu__camada"></div>
    <canvas ref="tela" class="ceu__camada"></canvas>
    <div ref="veu" class="ceu__camada ceu__veu"></div>
    <div ref="clarao" class="ceu__camada ceu__clarao"></div>
  </div>
</template>

<style scoped>
.ceu {
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background: #0a1024;
}
.ceu__camada {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.ceu__veu {
  transition: opacity 0.6s, background-color 0.6s;
}
.ceu__clarao {
  background: #eef3ff;
  opacity: 0;
}
</style>
