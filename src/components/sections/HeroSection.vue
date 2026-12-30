<script setup>
// Abertura: nome em display, cargo e resumo. As linhas do nome
// sobem de uma fenda na carga (única entrada animada do hero).
import { computed } from 'vue'
import PenguinWalker from '@/components/ui/PenguinWalker.vue'
import CenaClube from '@/components/clube/CenaClube.vue'
import CartaoJogador from '@/components/clube/CartaoJogador.vue'
import { useClube } from '@/composables/useClube.js'

const props = defineProps({
  pessoa: { type: Object, required: true },
})

const { ativo } = useClube()
const linhas = computed(() => props.pessoa.nome.split(' '))
</script>

<template>
  <section id="inicio" class="hero casca" :class="{ 'hero--clube': ativo }" aria-labelledby="hero-nome">
    <CenaClube v-if="ativo" class="hero__cena" />
    <div class="hero__topo">
      <h1 id="hero-nome" class="hero__nome" :aria-label="pessoa.nome">
        <img v-if="ativo" class="marca-clube" src="../../../design/images/logo.png" :alt="pessoa.nome" width="737" height="278" />
        <template v-else>
          <span v-for="(l, i) in linhas" :key="l" class="hero__fenda" aria-hidden="true">
            <span class="hero__linha" :style="{ '--i': i }">{{ l }}<template v-if="i === linhas.length - 1">.</template></span>
          </span>
        </template>
      </h1>
      <img
        v-if="pessoa.foto"
        class="hero__foto"
        :src="pessoa.foto"
        :alt="`Foto de ${pessoa.nome}`"
        width="400"
        height="400"
        fetchpriority="high"
      />
    </div>

    <div class="hero__base">
      <PenguinWalker class="hero__pinguim" />
      <p class="hero__cargo">{{ pessoa.cargo }}</p>
      <p class="hero__resumo">{{ pessoa.resumo }}</p>
      <p class="hero__dica">
        O céu atrás do texto é o de agora. Conforme você desce, o dia passa.
      </p>
    </div>

    <CartaoJogador v-if="ativo" class="hero__cartao" :nome="pessoa.nome" :foto="pessoa.foto" />
  </section>
</template>

<style scoped>
.hero {
  min-height: 100vh;
  min-height: 100dvh;
  display: grid;
  grid-template-rows: 1fr auto;
  padding-top: calc(64px + var(--s-8));
  padding-bottom: var(--s-9);
}
.hero__topo {
  align-self: end;
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--s-6);
}
.hero__foto {
  flex: none;
  width: clamp(112px, 20vw, 260px);
  height: auto;
  aspect-ratio: 1;
  object-fit: cover;
  object-position: 50% 35%;
  border-radius: 50%;
  margin-bottom: 0.6rem;
  animation: abrir 1100ms var(--curva) 350ms both;
}
@keyframes abrir {
  from { clip-path: circle(0% at 50% 50%); }
  to { clip-path: circle(50% at 50% 50%); }
}
.hero__nome {
  font-size: var(--t-4);
  font-weight: 300;
  line-height: 0.88;
  letter-spacing: -0.055em;
  text-shadow: var(--sombra-texto);
}
.hero__fenda {
  display: block;
  overflow: hidden;
  /* espaço para descendentes (g) sem abrir a entrelinha */
  padding-bottom: 0.3em;
  margin-bottom: -0.14em;
}
.hero__fenda:nth-child(2) {
  padding-left: 0.9em; /* segunda linha deslocada: quebra o bloco alinhado */
}
.hero__linha {
  display: block;
  animation: subir 900ms var(--curva) both;
  animation-delay: calc(150ms + var(--i) * 130ms);
}
@keyframes subir {
  from { transform: translateY(105%); }
}

.hero__base {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 7fr) minmax(0, 3fr);
  gap: var(--s-6);
  align-items: start;
  margin-top: var(--s-8);
  padding-top: var(--s-5);
  border-top: 1px solid var(--linha);
  animation: aparecer 700ms var(--curva) 550ms both;
}
@keyframes aparecer {
  from { opacity: 0; transform: translateY(12px); }
}
/* pista do pinguim: colada em cima da linha (borda) da base */
.hero__base > .hero__pinguim {
  position: absolute;
  left: 0;
  right: 0;
  top: -1px;
}
.hero__cargo {
  font-weight: 500;
}
.hero__resumo {
  font-size: var(--t-1);
  line-height: 1.45;
  max-width: 30em;
  font-weight: 300;
}
.hero__dica {
  font-size: 0.875rem;
  color: var(--fg-3);
  line-height: 1.5;
}

@media (max-width: 600px) {
  .hero {
    padding-top: calc(64px + var(--s-6));
    padding-bottom: var(--s-8);
  }
  .hero__topo {
    flex-direction: column-reverse;
    align-items: flex-start;
    gap: var(--s-5);
  }
  .hero__foto {
    width: clamp(88px, 28vw, 120px);
    margin-bottom: 0;
  }
  .hero__base {
    margin-top: var(--s-6);
  }
  .hero__resumo {
    font-size: 1.1875rem;
  }
}
@media (max-width: 900px) {
  .hero__base {
    grid-template-columns: 1fr;
    gap: var(--s-4);
  }
}
@media (prefers-reduced-motion: reduce) {
  .hero__linha,
  .hero__foto,
  .hero__base { animation: none; }
}
</style>
