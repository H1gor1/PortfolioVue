<script setup>
// Contato: e-mail grande, botão de copiar e redes como linhas largas de vidro.
import { ref } from 'vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'

const props = defineProps({
  contato: { type: Object, required: true },
})

const estado = ref('Copiar e-mail')
let timer

async function copiar() {
  clearTimeout(timer)
  try {
    await navigator.clipboard.writeText(props.contato.email)
    estado.value = 'E-mail copiado'
  } catch {
    estado.value = 'Selecione e copie o endereço'
  }
  timer = setTimeout(() => { estado.value = 'Copiar e-mail' }, 1800)
}
</script>

<template>
  <section id="contato" class="secao casca" aria-labelledby="titulo-contato">
    <SectionHeading id="titulo-contato" titulo="Vamos conversar" />

    <div class="email" v-reveal>
      <a class="email__endereco" :href="`mailto:${contato.email}`">{{ contato.email }}</a>
      <button class="email__copiar vidro" type="button" @click="copiar">
        <span aria-live="polite">{{ estado }}</span>
      </button>
    </div>

    <ul class="redes">
      <li v-for="(r, i) in contato.redes" :key="r.nome" v-reveal="i">
        <a class="rede vidro" :href="r.url" target="_blank" rel="noopener">
          <span class="rede__nome">{{ r.nome }}</span>
          <span class="rede__rotulo">{{ r.rotulo }}</span>
          <span class="rede__seta" aria-hidden="true">↗</span>
        </a>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.secao {
  padding-block: var(--s-9) var(--s-8);
}
.email {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--s-5);
  margin-top: var(--s-8);
}
.email__endereco {
  font-size: clamp(1.375rem, 0.4rem + 5.6vw, 4.25rem);
  font-weight: 300;
  letter-spacing: -0.035em;
  line-height: 1.1;
  overflow-wrap: anywhere;
  text-shadow: var(--sombra-texto);
  background: linear-gradient(currentColor, currentColor) 0 100% / 0 1px no-repeat;
  transition: background-size var(--d-2) var(--curva);
}
.email__endereco:hover {
  background-size: 100% 1px;
}
.email__copiar {
  min-height: 56px;
  padding: 0 var(--s-6);
  border-radius: var(--r-1);
  font-weight: 500;
}
.email__copiar:hover {
  background: var(--vidro-forte);
}
.redes {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--s-4);
  margin-top: var(--s-7);
}
.rede {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: var(--s-4);
  min-height: 88px;
  padding: 0 var(--s-5);
  border-radius: var(--r-2);
}
.rede:hover {
  background: var(--vidro-forte);
  border-color: var(--linha-forte);
}
.rede__nome {
  font-size: var(--t-1);
  font-weight: 500;
}
.rede__rotulo {
  color: var(--fg-2);
}
.rede__seta {
  font-size: var(--t-1);
  transition: transform var(--d-2) var(--curva);
}
.rede:hover .rede__seta {
  transform: translate(3px, -3px);
}
@media (max-width: 640px) {
  .secao { padding-block: var(--s-8) var(--s-7); }
  .email { margin-top: var(--s-6); }
  .rede { min-height: 72px; }
  .redes { grid-template-columns: 1fr; }
  .email__copiar { width: 100%; }
}
</style>
