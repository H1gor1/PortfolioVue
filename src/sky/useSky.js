// Estado compartilhado do céu.
// A rolagem da página move o relógio: topo = hora real, fim = 24 h depois
// (o mesmo céu de novo). O valor exibido persegue o alvo suavemente.
import { ref, readonly } from 'vue'
import { agoraEmMinutos, formatar, nomeDa, volta } from './engine.js'

export const CHUVAS = [
  { nome: 'sem chuva', valor: 0 },
  { nome: 'garoa', valor: 0.3 },
  { nome: 'chuva', valor: 0.65 },
  { nome: 'tempestade', valor: 1 },
]

const reduzir = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

const horaTexto = ref(formatar(agoraEmMinutos()))
const nome = ref(nomeDa(agoraEmMinutos()))
const nivelChuva = ref(0)
const progresso = ref(0)

let hora = agoraEmMinutos()
let chuva = 0

function lerProgresso() {
  const max = document.documentElement.scrollHeight - innerHeight
  progresso.value = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0
}

/** Avança um quadro. Devolve a hora e a chuva atuais (números). */
function passo(dt) {
  const alvo = volta(agoraEmMinutos() + progresso.value * 1440)
  // caminha pelo lado mais curto do relógio
  let d = volta(alvo - hora)
  if (d > 720) d -= 1440
  hora = volta(hora + d * (reduzir ? 1 : 1 - Math.exp(-dt / 220)))

  const alvoChuva = CHUVAS[nivelChuva.value].valor
  chuva += (alvoChuva - chuva) * (reduzir ? 1 : 1 - Math.exp(-dt / 600))

  const texto = formatar(hora)
  if (texto !== horaTexto.value) {
    horaTexto.value = texto
    nome.value = nomeDa(hora)
  }
  return { hora, chuva }
}

function trocarChuva() {
  nivelChuva.value = (nivelChuva.value + 1) % CHUVAS.length
}

export function useSky() {
  return {
    horaTexto: readonly(horaTexto),
    nome: readonly(nome),
    nivelChuva: readonly(nivelChuva),
    progresso: readonly(progresso),
    reduzir,
    lerProgresso,
    passo,
    trocarChuva,
  }
}
