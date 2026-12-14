<script setup>
// Título grande de seção com ponto final e um metadado opcional à direita.
defineProps({
  titulo: { type: String, required: true },
  meta: { type: String, default: '' },
  id: { type: String, default: undefined },
})
</script>

<template>
  <div class="cabeca">
    <h2 :id="id" class="cabeca__titulo" v-reveal>{{ titulo }}<span aria-hidden="true">.</span></h2>
    <p v-if="meta" class="meta cabeca__meta">{{ meta }}</p>
  </div>
</template>

<style scoped>
.cabeca {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--s-5);
  padding-bottom: var(--s-5);
  border-bottom: 1px solid var(--linha);
}
.cabeca__titulo {
  font-size: var(--t-3);
  font-weight: 300;
  line-height: 0.95;
  letter-spacing: -0.045em;
  text-shadow: var(--sombra-texto);
}
.cabeca__meta {
  padding-bottom: 0.6em;
}
</style>
