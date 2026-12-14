<script setup>
// Um projeto, solto sobre o céu: imagem de um lado, texto do outro,
// separado do próximo só por uma linha. O botão leva ao projeto.
// Sem imagem, mostra um espaço reservado pintado com o céu de uma hora fixa.
import { computed } from 'vue'
import TagList from '@/components/ui/TagList.vue'
import { cores } from '@/sky/engine.js'

const props = defineProps({
  projeto: { type: Object, required: true },
  indice: { type: Number, required: true },
})

const numero = computed(() => String(props.indice + 1).padStart(2, '0'))
const espelhado = computed(() => props.indice % 2 === 1)

// horas diferentes para cada espaço reservado: manhã, pôr do sol, noite
const HORAS = [8 * 60 + 30, 18 * 60 + 22, 23 * 60]
const reserva = computed(() => {
  const c = cores(HORAS[props.indice % HORAS.length])
  return `linear-gradient(180deg, ${c.join(', ')})`
})
</script>

<template>
  <article class="projeto" :class="{ 'projeto--espelhado': espelhado }" v-reveal>
    <a
      v-if="projeto.link"
      class="projeto__midia"
      :href="projeto.link"
      target="_blank"
      rel="noopener"
      tabindex="-1"
      aria-hidden="true"
    >
      <img v-if="projeto.imagem" :src="projeto.imagem" alt="" loading="lazy" />
      <div v-else class="projeto__reserva" :style="{ background: reserva }"><span>[imagem do projeto]</span></div>
    </a>
    <div v-else class="projeto__midia">
      <img v-if="projeto.imagem" :src="projeto.imagem" :alt="`Tela do projeto ${projeto.titulo}`" loading="lazy" />
      <div v-else class="projeto__reserva" :style="{ background: reserva }"><span>[imagem do projeto]</span></div>
    </div>

    <div class="projeto__texto">
      <p class="meta projeto__linha-meta">
        <span>{{ numero }}</span>
        <span>{{ projeto.ano }}</span>
      </p>
      <h3 class="projeto__titulo">{{ projeto.titulo }}</h3>
      <p class="projeto__descricao">{{ projeto.descricao }}</p>
      <TagList :tags="projeto.tags" />

      <div class="projeto__acoes">
        <a v-if="projeto.link" class="botao" :href="projeto.link" target="_blank" rel="noopener">
          Ver projeto <span class="botao__seta" aria-hidden="true">↗</span>
        </a>
        <span v-else class="botao botao--vazio">[link do projeto]</span>
        <a v-if="projeto.codigo" class="projeto__codigo" :href="projeto.codigo" target="_blank" rel="noopener">
          Código
        </a>
      </div>
    </div>
  </article>
</template>

<style scoped>
.projeto {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: var(--s-8);
  padding-block: var(--s-8);
  border-top: 1px solid var(--linha);
}
.projeto:first-child {
  border-top: 0;
  padding-top: var(--s-6);
}
.projeto--espelhado {
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
}
.projeto--espelhado .projeto__midia {
  order: 2;
}

.projeto__midia {
  display: block;
  aspect-ratio: 16 / 10;
  border-radius: var(--r-1);
  overflow: hidden;
}
.projeto__midia img,
.projeto__reserva {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--d-3) var(--curva);
}
a.projeto__midia:hover img,
a.projeto__midia:hover .projeto__reserva {
  transform: scale(1.025);
}
.projeto__reserva {
  display: grid;
  place-items: center;
  font-size: 0.8125rem;
}
.projeto__reserva span {
  padding: 4px 12px;
  border-radius: 999px;
  background: rgb(8 10 24 / 0.45);
  color: #f6f2ea;
}

.projeto__texto {
  display: flex;
  flex-direction: column;
  gap: var(--s-4);
}
.projeto__linha-meta {
  display: flex;
  justify-content: space-between;
}
.projeto__titulo {
  font-size: var(--t-2);
  font-weight: 400;
  line-height: 1.05;
  letter-spacing: -0.03em;
  margin-top: auto;
  text-shadow: var(--sombra-texto);
}
.projeto__descricao {
  color: var(--fg-2);
  max-width: var(--medida);
}

.projeto__acoes {
  display: flex;
  align-items: center;
  gap: var(--s-5);
  margin-top: var(--s-3);
}
.botao {
  display: inline-flex;
  align-items: center;
  gap: var(--s-3);
  min-height: 52px;
  padding: 0 var(--s-5);
  border: 1px solid var(--linha-forte);
  border-radius: var(--r-1);
  font-weight: 500;
  transition: background-color var(--d-1), border-color var(--d-1);
}
a.botao:hover {
  background: var(--vidro-forte);
  border-color: var(--fg);
}
.botao__seta {
  transition: transform var(--d-2) var(--curva);
}
a.botao:hover .botao__seta {
  transform: translate(3px, -3px);
}
.botao--vazio {
  border-style: dashed;
  color: var(--fg-3);
  font-weight: 400;
}
.projeto__codigo {
  color: var(--fg-2);
  border-bottom: 1px solid var(--linha-forte);
  padding-bottom: 2px;
  transition: color var(--d-1), border-color var(--d-1);
}
.projeto__codigo:hover {
  color: var(--fg);
  border-color: var(--fg);
}

@media (max-width: 820px) {
  .projeto,
  .projeto--espelhado {
    grid-template-columns: 1fr;
    gap: var(--s-5);
    padding-block: var(--s-7);
  }
  .projeto--espelhado .projeto__midia {
    order: 0;
  }
}
</style>
