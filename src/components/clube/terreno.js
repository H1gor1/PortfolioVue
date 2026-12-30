// Contornos para o ponto de apoio dos pés, na escala 760 × 480 das ilustrações.
// A margem interna acomoda a largura do pinguim nas bordas da neve.
const mapas = {
  Praia: {
    centro: [390, 285],
    borda: [
      [82, 249], [165, 242], [292, 201], [390, 155], [472, 160],
      [551, 192], [587, 196], [563, 240], [615, 284], [543, 334],
      [499, 363], [476, 418], [423, 437], [330, 425], [278, 401],
      [263, 378], [192, 339], [143, 293],
    ],
  },
  Iceberg: {
    centro: [350, 275],
    borda: [
      [78, 285], [105, 247], [172, 216], [191, 186], [295, 161],
      [429, 153], [485, 187], [570, 221], [617, 260], [577, 326],
      [536, 343], [468, 341], [414, 378], [346, 381], [256, 354],
      [178, 359], [128, 327], [98, 322],
    ],
  },
}

function dentro([x, y], borda) {
  let interior = false
  let [ax, ay] = borda.at(-1)
  for (const [bx, by] of borda) {
    if ((ay > y) !== (by > y) && x < ax + (y - ay) * (bx - ax) / (by - ay)) {
      interior = !interior
    }
    ax = bx
    ay = by
  }
  return interior
}

function livre([x, y], [fimX, fimY], borda) {
  const dx = fimX - x
  const dy = fimY - y
  const passos = Math.ceil(Math.hypot(dx, dy))
  for (let i = 1; i < passos; i++) {
    if (!dentro([x + dx * i / passos, y + dy * i / passos], borda)) return false
  }
  return true
}

export function caminho(local, origem, x, y) {
  const { borda, centro } = mapas[local]
  const inicio = [origem.x * 7.6, origem.y * 4.8]
  const u = x * 7.6
  const v = y * 4.8
  const alvo = [u, v]
  // Para cliques fora do chão, encontra o ponto mais próximo em cada aresta.
  if (!dentro(alvo, borda)) {
    let menor = Infinity
    let [ax, ay] = borda.at(-1)
    for (const [bx, by] of borda) {
      const dx = bx - ax
      const dy = by - ay
      const t = Math.max(0, Math.min(1, ((u - ax) * dx + (v - ay) * dy) / (dx * dx + dy * dy)))
      const px = ax + t * dx
      const py = ay + t * dy
      const distancia = Math.hypot(px - u, py - v)
      if (distancia < menor) {
        menor = distancia
        alvo[0] = px + (centro[0] - px) * 0.01
        alvo[1] = py + (centro[1] - py) * 0.01
      }
      ax = bx
      ay = by
    }
  }
  const pontos = [alvo]
  if (!livre(inicio, alvo, borda)) {
    // O centro enxerga toda a borda. Tenta um desvio menor antes de ir até lá.
    let desvio = centro
    for (let t = 0.05; t < 1; t *= 2) {
      const meio = centro.map((c, i) => (inicio[i] + alvo[i]) / 2 * (1 - t) + c * t)
      if (dentro(meio, borda) && livre(inicio, meio, borda) && livre(meio, alvo, borda)) {
        desvio = meio
        break
      }
    }
    pontos.unshift(desvio)
  }
  return pontos.map(([px, py]) => ({ x: px / 7.6, y: py / 4.8 }))
}
