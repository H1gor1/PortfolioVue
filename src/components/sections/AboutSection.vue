<script setup>
// Sobre: texto curto à esquerda, stack em linhas à direita.
import SectionHeading from '@/components/ui/SectionHeading.vue'

defineProps({
  sobre: { type: Array, default: () => [] },
  stack: { type: Array, default: () => [] },
})
</script>

<template>
  <section id="sobre" class="secao casca" aria-labelledby="titulo-sobre">
    <SectionHeading id="titulo-sobre" titulo="Sobre" />
    <div class="grade">
      <div class="texto">
        <p v-for="(p, i) in sobre" :key="i" v-reveal="i">{{ p }}</p>
      </div>
      <dl class="stack" v-reveal>
        <div v-for="[grupo, itens] in stack" :key="grupo" class="stack__linha">
          <dt class="meta">{{ grupo }}</dt>
          <dd>{{ itens }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
.secao {
  padding-block: var(--s-9);
}
.grade {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: var(--s-8);
  margin-top: var(--s-7);
}
.texto {
  display: grid;
  gap: var(--s-5);
  font-size: var(--t-1);
  line-height: 1.5;
  font-weight: 300;
  max-width: 32em;
}
.texto p + p {
  color: var(--fg-2);
}
.stack {
  align-self: end;
}
.stack__linha {
  display: grid;
  grid-template-columns: 7em 1fr;
  gap: var(--s-4);
  padding-block: var(--s-4);
  border-top: 1px solid var(--linha);
}
.stack__linha dt {
  padding-top: 0.3em;
}
@media (max-width: 820px) {
  .grade {
    grid-template-columns: 1fr;
    gap: var(--s-7);
  }
}
@media (max-width: 600px) {
  .secao { padding-block: var(--s-8); }
  .texto { font-size: 1.1875rem; }
  .stack__linha { grid-template-columns: 1fr; gap: var(--s-1); }
}
</style>
