<script setup>
defineProps({
  tags: { type: Array, default: () => [] },
})
</script>

<template>
  <ul class="tags" aria-label="Tecnologias">
    <li v-for="t in tags" :key="t">{{ t }}</li>
  </ul>
</template>

<style scoped>
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--s-2);
}
li {
  padding: 3px 12px;
  border: 1px solid var(--linha-forte);
  border-radius: 999px;
  font-size: 0.8125rem;
  color: var(--fg-2);
}
</style>
