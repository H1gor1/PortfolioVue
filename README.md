# Portfólio, Higor Lino

Vue 3 + Vite. O fundo é o céu do dia: o topo da página mostra o céu da hora real e,
conforme se rola, o relógio avança até completar 24 h no fim da página.

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera dist/
```

## Onde mexer

| Quero… | Arquivo |
|---|---|
| Trocar textos, projetos, stack, trajetória, contato | `src/data/portfolio.js` |
| Trocar a foto | substitua `public/foto.jpg` |
| Pôr imagem num projeto | coloque em `public/projetos/` e use `imagem: '/projetos/arquivo.jpg'` |
| Ligar numa API | `src/services/portfolio.js` (troque o retorno por um `fetch`; mesmo formato) |
| Cores, tipografia, espaços | `src/styles/tokens.css` |

## Estrutura

```
src/
  data/portfolio.js          conteúdo (fonte única)
  services/portfolio.js      leitura do conteúdo (local hoje, API amanhã)
  composables/
    usePortfolio.js          carrega e compartilha os dados
    reveal.js                diretiva v-reveal (aparece uma vez ao entrar na tela)
  sky/
    engine.js                cores por hora (OKLab), nomes das fases, legibilidade
    renderer.js              canvas: estrelas, sol/lua, chuva, relâmpago
    useSky.js                estado: rolagem → hora, nível de chuva
  components/
    sky/SkyCanvas.vue        fundo fixo; define data-fg (texto claro/escuro)
    sky/SkyDial.vue          leitura da hora + faixa do dia + botão de chuva
    layout/SiteHeader.vue, SiteFooter.vue
    ui/SectionHeading.vue, TagList.vue
    sections/HeroSection, ProjectsSection + ProjectCard,
             AboutSection, ExperienceSection, ContactSection
```

`artifact-original/` guarda a versão HTML/JS original do céu.

## Decisões de design

- **Uma assinatura de movimento:** a rolagem move o dia. O resto é discreto: nome do hero
  subindo de uma fenda na carga e blocos aparecendo uma vez ao entrar na tela.
  Tudo respeita `prefers-reduced-motion`.
- **Contraste automático:** `legibilidade()` escolhe texto claro ou escuro e o véu mínimo
  sobre o degradê para manter a leitura em qualquer hora.
- **Vidro** só nas superfícies de interação (projetos, contato, dial, cabeçalho rolado).
- Manrope, uma família; escala de tipo em `tokens.css`.
