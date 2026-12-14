<script setup>
// Trajetória e formação: dois blocos simples, cada um com seu título.
defineProps({
  trajetoria: { type: Array, default: () => [] },
  formacao: { type: Object, default: null },
})
</script>

<template>
  <section class="secao casca" aria-labelledby="titulo-trajetoria">
    <div class="grade">
      <h2 id="titulo-trajetoria" class="titulo">Trajetória</h2>
      <ol class="lista" v-reveal>
        <li v-for="t in trajetoria" :key="t.empresa + t.periodo" class="linha">
          <span class="meta">{{ t.periodo }}</span>
          <span class="linha__empresa">{{ t.empresa }}</span>
          <span class="linha__cargo">{{ t.cargo }}</span>
        </li>
      </ol>
    </div>

    <div v-if="formacao" class="grade grade--formacao">
      <h2 class="titulo">Formação</h2>
      <ul class="lista" v-reveal>
        <li class="linha">
          <span class="meta">{{ formacao.periodo }}</span>
          <span class="linha__empresa">{{ formacao.instituicao }}</span>
          <span class="linha__cargo">{{ formacao.curso }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.secao {
  padding-block: var(--s-8) var(--s-9);
}
.grade {
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
  gap: var(--s-6);
}
.grade--formacao {
  margin-top: var(--s-8);
}
.titulo {
  font-size: var(--t-1);
  font-weight: 500;
  letter-spacing: -0.01em;
  padding-top: var(--s-4);
}
.linha {
  display: grid;
  grid-template-columns: 9em minmax(0, 1fr) minmax(0, 1fr);
  gap: var(--s-4);
  align-items: baseline;
  padding-block: var(--s-4);
  border-top: 1px solid var(--linha);
}
.linha:last-child {
  border-bottom: 1px solid var(--linha);
}
.linha__empresa {
  font-weight: 500;
}
.linha__cargo {
  color: var(--fg-2);
}
@media (max-width: 820px) {
  .grade { grid-template-columns: 1fr; gap: var(--s-2); }
  .grade--formacao { margin-top: var(--s-7); }
  .linha {
    grid-template-columns: 1fr;
    gap: var(--s-1);
    padding-block: var(--s-5);
  }
}
</style>
