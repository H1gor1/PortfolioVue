<script setup>
import SkyCanvas from '@/components/sky/SkyCanvas.vue'
import SkyDial from '@/components/sky/SkyDial.vue'
import SiteHeader from '@/components/layout/SiteHeader.vue'
import SiteFooter from '@/components/layout/SiteFooter.vue'
import HeroSection from '@/components/sections/HeroSection.vue'
import ProjectsSection from '@/components/sections/ProjectsSection.vue'
import AboutSection from '@/components/sections/AboutSection.vue'
import ExperienceSection from '@/components/sections/ExperienceSection.vue'
import ContactSection from '@/components/sections/ContactSection.vue'
import PinguimClube from '@/components/clube/PinguimClube.vue'
import CarregandoClube from '@/components/clube/CarregandoClube.vue'
import { usePortfolio } from '@/composables/usePortfolio.js'

const { dados } = usePortfolio()
</script>

<template>
  <SkyCanvas />
  <template v-if="dados">
    <SiteHeader :nome="dados.pessoa.nome" :destaque="dados.projetos[0]" />
    <main>
      <HeroSection :pessoa="dados.pessoa" />
      <ProjectsSection :projetos="dados.projetos" />
      <AboutSection :sobre="dados.sobre" :stack="dados.stack" />
      <ExperienceSection :trajetoria="dados.trajetoria" :formacao="dados.formacao" />
      <ContactSection :contato="dados.contato" />
    </main>
    <SiteFooter :nome="dados.pessoa.nome" />
  </template>
  <SkyDial />
  <PinguimClube />
  <CarregandoClube />
</template>
