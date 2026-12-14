// Ponto único de leitura do conteúdo.
// Para usar a API no futuro:
//   const res = await fetch(`${import.meta.env.VITE_API_URL}/portfolio`)
//   return res.json()
import dadosLocais from '@/data/portfolio.js'

export async function buscarPortfolio() {
  return dadosLocais
}
