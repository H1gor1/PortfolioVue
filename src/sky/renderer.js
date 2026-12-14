// Desenho do céu em canvas: estrelas, estrela cadente, sol/lua e chuva.
import { cores, luminancia, volta } from './engine.js'

export function criarRenderer(canvas, { reduzir = false } = {}) {
  const x = canvas.getContext('2d')
  let L = 0
  let A = 0
  let cadente = null
  let clarao = 0

  const sorteio = (n, fn) => Array.from({ length: n }, fn)
  const estrelas = sorteio(170, () => ({
    x: Math.random(),
    y: Math.random() ** 1.4 * 0.85,
    r: Math.random() < 0.12 ? 1.4 : 0.7,
    fase: Math.random() * 7,
  }))
  const gotas = sorteio(700, () => ({
    x: Math.random(),
    y: Math.random(),
    l: 12 + Math.random() * 18,
    v: 0.85 + Math.random() * 0.6,
    z: 0.35 + Math.random() * 0.65,
  }))

  function ajustar() {
    const d = Math.min(2, devicePixelRatio || 1)
    L = innerWidth
    A = innerHeight
    canvas.width = L * d
    canvas.height = A * d
    x.setTransform(d, 0, 0, d, 0, 0)
  }

  function disco(px, py, raio, cor, brilho) {
    const g = x.createRadialGradient(px, py, 0, px, py, raio * 7)
    g.addColorStop(0, brilho)
    g.addColorStop(1, 'rgba(255,255,255,0)')
    x.fillStyle = g
    x.fillRect(px - raio * 7, py - raio * 7, raio * 14, raio * 14)
    x.fillStyle = cor
    x.beginPath()
    x.arc(px, py, raio, 0, 7)
    x.fill()
  }

  function astro(hora, chuva) {
    const nasce = 360
    const poe = 1110 // 06:00 e 18:30
    const dia = hora >= nasce && hora < poe
    const p = dia ? (hora - nasce) / (poe - nasce) : volta(hora - poe) / (1440 - (poe - nasce))
    const px = L * (0.06 + 0.88 * p)
    const py = A * (0.78 - Math.sin(p * Math.PI) * 0.64)
    x.globalAlpha = Math.max(0, 1 - chuva * 1.3) * Math.min(1, Math.sin(p * Math.PI) * 5)
    const r = Math.max(18, Math.min(34, L * 0.022))
    if (dia) disco(px, py, r, '#fff6dc', 'rgba(255,226,160,.45)')
    else {
      disco(px, py, r * 0.8, '#e8edfb', 'rgba(180,196,240,.22)')
      x.fillStyle = 'rgba(150,164,205,.35)'
      for (const [dx, dy, s] of [[-0.25, -0.2, 0.2], [0.28, 0.15, 0.14], [-0.05, 0.38, 0.1]]) {
        x.beginPath()
        x.arc(px + dx * r, py + dy * r, s * r, 0, 7)
        x.fill()
      }
    }
    x.globalAlpha = 1
  }

  /** Desenha um quadro. Devolve a opacidade do clarão de relâmpago (0 a 1). */
  function quadro(hora, chuva, agora, dt) {
    x.clearRect(0, 0, L, A)
    const noite =
      Math.max(0, Math.min(1, (0.06 - luminancia(cores(hora)[0])) / 0.05)) * Math.max(0, 1 - chuva * 1.4)

    if (noite > 0.01) {
      x.fillStyle = '#fff'
      for (const e of estrelas) {
        x.globalAlpha = noite * (reduzir ? 0.75 : 0.6 + 0.4 * Math.sin(agora / 900 + e.fase))
        x.beginPath()
        x.arc(e.x * L, e.y * A, e.r, 0, 7)
        x.fill()
      }
      if (!reduzir && !cadente && Math.random() < dt / 11000) {
        cadente = { x: Math.random() * L * 0.7 + L * 0.3, y: Math.random() * A * 0.35, v: 1 }
      }
      if (cadente) {
        cadente.x -= dt * 0.7
        cadente.y += dt * 0.28
        cadente.v -= dt / 800
        if (cadente.v <= 0) cadente = null
        else {
          x.globalAlpha = noite * cadente.v
          x.strokeStyle = '#fff'
          x.lineWidth = 1.2
          x.beginPath()
          x.moveTo(cadente.x, cadente.y)
          x.lineTo(cadente.x + 90, cadente.y - 36)
          x.stroke()
        }
      }
      x.globalAlpha = 1
    }

    astro(hora, chuva)

    const n = Math.round(chuva * gotas.length * Math.min(1, L / 900 + 0.25))
    if (n) {
      const vento = 0.16 + chuva * 0.12
      x.lineCap = 'round'
      x.lineWidth = 1
      x.strokeStyle = 'rgba(214,225,245,.42)'
      x.beginPath()
      for (let k = 0; k < n; k++) {
        const g = gotas[k]
        if (!reduzir) {
          g.y += ((g.v * g.z * dt) / 560) * (1 + chuva * 0.6)
          g.x += (vento * g.z * dt) / 5600
          if (g.y > 1.05) { g.y = -0.05; g.x = Math.random() * 1.1 - 0.05 }
          if (g.x > 1.05) g.x -= 1.1
        }
        const px = g.x * L
        const py = g.y * A
        const l = g.l * g.z * (1 + chuva * 0.5)
        x.moveTo(px, py)
        x.lineTo(px - l * vento * 0.8, py - l)
      }
      x.stroke()
    }

    if (!reduzir && chuva > 0.9 && Math.random() < dt / 9000) clarao = 1
    if (clarao > 0) clarao = Math.max(0, clarao - dt / 260)
    return clarao > 0.55 ? clarao * 0.45 : clarao * 0.2
  }

  return { ajustar, quadro }
}
