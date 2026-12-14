<script setup>
import SectionHeading from '@/components/ui/SectionHeading.vue'
import ProjectCard from './ProjectCard.vue'

const props = defineProps({
  projetos: { type: Array, default: () => [] },
})

const contagem = `${String(props.projetos.length).padStart(2, '0')} projetos`
</script>

<template>
  <section id="projetos" class="secao casca" aria-labelledby="titulo-projetos">
    <SectionHeading id="titulo-projetos" titulo="Projetos" :meta="contagem" />
    <div class="lista">
      <ProjectCard v-for="(p, i) in projetos" :key="p.titulo" :projeto="p" :indice="i" />
    </div>
  </section>
</template>

<style scoped>
.secao {
  padding-block: var(--s-9);
}
@media (max-width: 600px) {
  .secao { padding-block: var(--s-8); }
}
.lista {
  margin-top: var(--s-4);
}
</style>
