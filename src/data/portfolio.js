// ============================================================
//  Conteúdo do portfólio. Hoje é um arquivo local; quando a API
//  existir, basta trocar src/services/portfolio.js para buscar
//  este mesmo formato via fetch. Os componentes não mudam.
// ============================================================
export default {
  pessoa: {
    nome: 'Higor Lino',
    cargo: 'Desenvolvedor full stack',
    // foto em /public; deixe '' para esconder
    foto: '/foto.jpg',
    // Frase de abertura do hero. Curta, concreta.
    resumo:
      'Construo sistemas web de ponta a ponta: APIs em Spring Boot e Laravel, interfaces em Angular, dados em PostgreSQL e deploy em Docker.',
  },

  // Projetos: troque pelos seus. `imagem` aceita um caminho em /public
  // (ex.: '/projetos/meu-app.jpg') ou uma URL. Vazio mostra um espaço reservado.
  projetos: [
    {
      titulo: 'Ethos Reader',
      descricao:
        'Leitor de EPUB e PDF sem anúncios para Android e web. Sincroniza os livros que você escolher e retoma a leitura na frase exata, até no navegador do Kindle.',
      tags: ['Kotlin Multiplatform', 'React', 'Hono + Cloudflare Workers'],
      imagem: '/projetos/ethos.webp',
      ano: '2026',
      link: 'https://ethosreader.com/',
      codigo: '',
    },
    {
      titulo: 'OrcaBrains',
      descricao: 'Modificação em cima do projeto open-source Orca, transformando em uma IDE Agêntica com controle de worktrees nos moldes das IDEs da Jetbrains',
      tags: ['OpenSource', 'IA Orchestration', 'IDE'],
      imagem: '/projetos/orcabrains.webp',
      ano: '2026',
      link: 'https://github.com/H1gor1/orcabrains',
      codigo: 'https://github.com/H1gor1/orcabrains',
    },
    {
      titulo: 'Limi',
      descricao:
        'Compartilhe o mesmo mouse, teclado e fone entre dois computadores conectados na mesma rede.',
      tags: ['OpenSource', 'Rust'],
      imagem: '/projetos/limi.webp',
      ano: '2026',
      link: 'https://limi.higorlino.dev/',
      codigo: 'https://github.com/H1gor1/Limi',
    },
  ],

  sobre: [
    'Sou full stack com pé no backend. Trabalho em todas as camadas: modelagem de dados, APIs RESTful, integração com sistemas legados e a interface que o usuário de fato usa.',
    'Antes do código, fui aprendiz de ajustagem mecânica na CSN Cimentos. Dali veio o hábito de entender o processo inteiro antes de mexer numa peça.',
  ],

  // [grupo, itens]
  stack: [
    ['Backend', 'Java, Spring Boot, Spring Data JPA, PHP, Laravel, Python'],
    ['Frontend', 'Angular, TypeScript, JavaScript, Vue'],
    ['IA', 'Skills, MCP, Orquestração de Agentes, Pipelines de Desenvolvimento'],
    ['Dados', 'PostgreSQL, MySQL'],
    ['Infra', 'Docker, Nginx, Git, Maven, Composer'],
  ],

  trajetoria: [
    { periodo: '2026 —', cargo: 'Desenvolvedor full stack', empresa: 'AZ Tecnologia em Gestão' },
    { periodo: '2024 —', cargo: 'Desenvolvedor de software', empresa: 'Polo de Inovação IFMG' },
    { periodo: '2025 — 2026', cargo: 'Estagiário full stack', empresa: 'Célula Web' },
    { periodo: '2021 — 2022', cargo: 'Aprendiz em ajustagem mecânica', empresa: 'CSN Cimentos' },
  ],

  formacao: { curso: 'Ciência da Computação', instituicao: 'IFMG Campus Formiga', periodo: '2022 — 2026' },

  contato: {
    email: 'contato@higorlino.dev',
    redes: [
      { nome: 'LinkedIn', rotulo: 'in/higor-lino', url: 'https://www.linkedin.com/in/higor-lino' },
      { nome: 'GitHub', rotulo: 'H1gor1', url: 'https://github.com/H1gor1' },
    ],
  },
}
