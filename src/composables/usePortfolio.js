import { ref } from 'vue'
import { buscarPortfolio } from '@/services/portfolio.js'

const dados = ref(null)
const erro = ref(null)
let pedido = null

// Carrega uma vez e compartilha entre os componentes.
export function usePortfolio() {
  if (!pedido) {
    pedido = buscarPortfolio()
      .then(d => { dados.value = d })
      .catch(e => { erro.value = e })
  }
  return { dados, erro, pronto: pedido }
}
