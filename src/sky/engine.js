// Cores do céu por horário, interpoladas em OKLab, e cálculo de legibilidade.
// Funções puras: não tocam no DOM.

const CHAVES_BRUTAS = [
  ['Madrugada alta', '04:58', ['#0B1026', '#1B2350', '#3A3F7A', '#6E5A93']],
  ['Hora azul', '06:12', ['#1E2A5A', '#3E5A9A', '#8FA6CF', '#D7C3D3']],
  ['Primeira luz', '06:47', ['#4B5E9C', '#A58CB8', '#F2A7A0', '#FFD3A5']],
  ['Névoa da manhã', '08:30', ['#8FB8E0', '#BFD6EC', '#E8EEF3', '#F7EFE2']],
  ['Meio-dia', '12:04', ['#2D7FD3', '#5FA4E8', '#A9CFF3', '#E9F4FD']],
  ['Tarde dourada', '15:40', ['#6FA3D8', '#B9C9D9', '#EBD7B1', '#F6C58A']],
  ['Hora dourada', '17:55', ['#F2C14E', '#F29A4A', '#E8644C', '#A63D55']],
  ['Pôr do sol em brasa', '18:22', ['#2B1B4A', '#8A2F5E', '#E8554A', '#FFB45E']],
  ['Crepúsculo violeta', '18:48', ['#141B3D', '#3D2C6B', '#8C4F8E', '#E58A86']],
  ['Meia-noite', '23:30', ['#04060F', '#0A1024', '#14213F', '#22355E']],
]

export const DIA = 1440
export const volta = t => ((t % DIA) + DIA) % DIA

export function minutos(texto) {
  const [h, m] = texto.split(':').map(Number)
  return h * 60 + m
}

export function formatar(t) {
  t = volta(Math.round(t))
  return String((t / 60) | 0).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0')
}

export function agoraEmMinutos(data = new Date()) {
  return data.getHours() * 60 + data.getMinutes() + data.getSeconds() / 60
}

// --- cor ---
const rgb = h => h.match(/\w\w/g).map(v => parseInt(v, 16) / 255)
const linear = c => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
const srgb = c => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055)

function paraLab(h) {
  const [r, g, b] = rgb(h).map(linear)
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ]
}

function deLab([L, a, b]) {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3
  return (
    '#' +
    [
      4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
      -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
      -0.0041960771 * l - 0.7034186147 * m + 1.707614701 * s,
    ]
      .map(c => Math.round(Math.min(1, Math.max(0, srgb(c))) * 255).toString(16).padStart(2, '0'))
      .join('')
  )
}

const CHAVES = CHAVES_BRUTAS.map(([nome, t, cores]) => ({ nome, min: minutos(t), lab: cores.map(paraLab) }))

export const luminancia = h => {
  const [r, g, b] = rgb(h).map(linear)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function trecho(t) {
  let i = CHAVES.length - 1
  CHAVES.forEach((k, j) => { if (k.min <= t) i = j })
  const n = (i + 1) % CHAVES.length
  const f = volta(t - CHAVES[i].min) / volta(CHAVES[n].min - CHAVES[i].min)
  return { i, n, f }
}

/** Quatro cores (topo → horizonte) para a hora `t` em minutos. `chuva` de 0 a 1 dessatura. */
export function cores(t, chuva = 0) {
  const { i, n, f } = trecho(volta(t))
  const e = f * f * (3 - 2 * f)
  return CHAVES[i].lab.map((a, k) => {
    const c = a.map((v, j) => v + (CHAVES[n].lab[k][j] - v) * e)
    return deLab([c[0] * (1 - 0.3 * chuva), c[1] * (1 - 0.78 * chuva), c[2] * (1 - 0.78 * chuva)])
  })
}

export function nomeDa(t) {
  const { i, n, f } = trecho(volta(t))
  return CHAVES[f < 0.5 ? i : n].nome
}

/**
 * Escolhe texto claro ou escuro e o véu mínimo que garante contraste
 * em todas as faixas do degradê.
 */
export function legibilidade(c) {
  const veuPara = (alvo, base, passa) => {
    const b = rgb(base)
    for (let a = 0; a <= 0.8; a += 0.02) {
      const ok = c.every(h => {
        const mix = rgb(h).map((v, k) => v * (1 - a) + b[k] * a)
        const [r, g, bl] = mix.map(linear)
        return passa(0.2126 * r + 0.7152 * g + 0.0722 * bl)
      })
      if (ok) return { fg: alvo, alfa: a, base }
    }
    return { fg: alvo, alfa: 0.8, base }
  }
  const claro = veuPara('light', '#070b1c', l => l <= 0.17)
  const escuro = veuPara('dark', '#f4f8ff', l => l >= 0.27)
  return claro.alfa <= escuro.alfa ? claro : escuro
}
