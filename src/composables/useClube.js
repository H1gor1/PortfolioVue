// Modo Clube: um tema retrô inspirado no Club Penguin, ligado ao clicar no
// pinguim do canto inferior direito. O estado mora aqui (compartilhado) e a
// classe `clube-ativo` vai para o <html>, para o CSS global reagir sem
// precisar passar props por todos os componentes.
import { ref, watch } from 'vue'

const CHAVE_ATIVO = 'clube-ativo'
const CHAVE_COR = 'clube-cor'

// Cores de pinguim do jogo; os sprites de cada cor estão em /arte/personagens/<cor>.
export const CORES = [
  { nome: 'azul', hex: '#2C47A8' },
  { nome: 'vermelho', hex: '#C8262C' },
  { nome: 'verde', hex: '#1F8A3B' },
  { nome: 'roxo', hex: '#6B3FA0' },
  { nome: 'preto', hex: '#333333' },
  { nome: 'rosa', hex: '#E0579A' },
]

const ativo = ref(false)
const cor = ref('azul')
const entrando = ref(false) // tela de carregamento (entrada no "jogo")
let timer = 0

function guardar(chave, valor) {
  try {
    localStorage.setItem(chave, valor)
  } catch {
    /* sem armazenamento: o tema só não persiste */
  }
}

try {
  if (localStorage.getItem(CHAVE_ATIVO) === '1') ativo.value = true
  const salva = localStorage.getItem(CHAVE_COR)
  if (CORES.some(c => c.nome === salva)) cor.value = salva
} catch {
  /* sem armazenamento */
}

watch(
  ativo,
  valor => {
    if (typeof document !== 'undefined') document.documentElement.classList.toggle('clube-ativo', valor)
    guardar(CHAVE_ATIVO, valor ? '1' : '0')
  },
  { immediate: true },
)
watch(cor, valor => guardar(CHAVE_COR, valor))

function reduzirMovimento() {
  return typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
}

// Liga/desliga o modo Clube. Entrando, mostra a tela de carregando do jogo
// por um instante; com movimento reduzido a troca é imediata.
function alternar() {
  clearTimeout(timer)
  if (ativo.value) {
    ativo.value = false
    entrando.value = false
    return
  }
  ativo.value = true
  if (reduzirMovimento()) return
  entrando.value = true
  timer = setTimeout(() => {
    entrando.value = false
  }, 900)
}

function definirCor(nome) {
  if (CORES.some(c => c.nome === nome)) cor.value = nome
}

export function useClube() {
  return { ativo, cor, entrando, alternar, definirCor }
}
