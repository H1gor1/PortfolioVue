<script setup>
defineProps({
  nome: { type: String, required: true },
})
const ano = new Date().getFullYear()
</script>

<template>
  <footer class="casca">
    <div class="rodape">
      <p class="meta">{{ [nome, ano].filter(Boolean).join(' · ') }}</p>
      <a class="meta rodape__topo" href="#inicio">Voltar ao topo ↑</a>
    </div>
  </footer>
</template>

<style scoped>
.rodape {
  display: flex;
  justify-content: space-between;
  gap: var(--s-4);
  padding-top: var(--s-7);
  /* espaço para o dial fixo não cobrir o rodapé */
  padding-bottom: calc(var(--s-9) + var(--s-4));
  border-top: 1px solid var(--linha);
}
@media (max-width: 600px) {
  .rodape {
    flex-direction: column;
    padding-bottom: calc(var(--s-9) - var(--s-4));
  }
}
.rodape__topo:hover {
  color: var(--fg);
}
</style>
