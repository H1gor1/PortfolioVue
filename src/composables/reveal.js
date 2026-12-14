// Diretiva v-reveal: o elemento sobe e aparece uma vez ao entrar na tela.
// Uso: <div v-reveal> ou <li v-reveal="indice"> (o número atrasa em cascata, máx. 3).
let observador

function obter() {
  if (observador || typeof IntersectionObserver === 'undefined') return observador
  observador = new IntersectionObserver(
    entradas => {
      for (const e of entradas) {
        if (e.isIntersecting) {
          e.target.classList.add('visivel')
          observador.unobserve(e.target)
        }
      }
    },
    { rootMargin: '0px 0px -12% 0px' },
  )
  return observador
}

export const reveal = {
  mounted(el, { value }) {
    el.classList.add('revelar')
    if (typeof value === 'number') el.style.setProperty('--ordem', Math.min(value, 2))
    const o = obter()
    if (o) o.observe(el)
    else el.classList.add('visivel')
  },
  unmounted(el) {
    observador?.unobserve(el)
  },
}
