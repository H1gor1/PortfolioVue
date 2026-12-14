// ============================================================
//  SEU CONTEÚDO. É o único arquivo que você precisa editar.
//  Tudo que está aqui é exemplo: troque pelos seus dados.
// ============================================================
const PORTFOLIO = {
  nome: 'Higor Gabriel',
  funcao: 'Desenvolvedor',
  frase: 'Construo coisas para a web e gosto quando elas parecem vivas.',
  cidade: 'sua cidade', // aparece no rodapé; deixe '' para esconder

  // hora: o céu que aparece quando alguém olha para o projeto ('HH:MM')
  // chuva: 0 = seco, 0.3 = garoa, 0.65 = chuva, 1 = tempestade
  // link / codigo: deixe '' para esconder o botão
  projetos: [
    {
      nome: 'Céu do dia',
      hora: '18:22',
      chuva: 0,
      ano: '2026',
      descricao: 'Um relógio que pinta o céu conforme a hora, com interpolação de cores em OKLab e chuva desenhada em canvas. É o fundo desta página.',
      stack: ['JavaScript', 'Canvas', 'CSS'],
      link: 'https://claude.ai/artifact/3izkHsVQQ4cQT2gWNTCj2X',
      codigo: '',
    },
    {
      nome: 'Projeto exemplo: painel',
      hora: '12:04',
      chuva: 0,
      ano: '2026',
      descricao: 'Troque este texto: qual problema o projeto resolve, para quem e qual foi a sua parte nele.',
      stack: ['React', 'Node.js'],
      link: 'https://exemplo.com',
      codigo: 'https://github.com/seu-usuario',
    },
    {
      nome: 'Projeto exemplo: aplicativo',
      hora: '06:47',
      chuva: 0.3,
      ano: '2025',
      descricao: 'Uma decisão técnica interessante ou um resultado que você consegue mostrar vale mais do que uma lista de funções.',
      stack: ['TypeScript', 'PostgreSQL'],
      link: '',
      codigo: 'https://github.com/seu-usuario',
    },
    {
      nome: 'Projeto exemplo: madrugada',
      hora: '23:30',
      chuva: 1,
      ano: '2025',
      descricao: 'Aquele projeto que nasceu de um bug às duas da manhã. Este chega com tempestade.',
      stack: ['Python', 'Docker'],
      link: '',
      codigo: 'https://github.com/seu-usuario',
    },
  ],

  sobre: [
    'Escreva aqui quem você é em dois ou três parágrafos curtos: o que você faz hoje, como chegou até aqui e o que quer construir em seguida.',
    'Vale contar algo que não cabe no currículo.',
  ],

  // [grupo, itens]
  ferramentas: [
    ['Interface', 'HTML, CSS, JavaScript, React'],
    ['Servidor', 'Node.js, PostgreSQL'],
    ['Dia a dia', 'Git, Linux, Docker'],
  ],

  // [período, cargo, onde]
  trajetoria: [
    ['2025 até hoje', 'Seu cargo atual', 'Empresa'],
    ['2023 a 2025', 'Cargo anterior', 'Empresa'],
  ],

  email: 'voce@exemplo.com',

  // [rede, como aparece, endereço]
  redes: [
    ['GitHub', '/seu-usuario', 'https://github.com/seu-usuario'],
    ['LinkedIn', '/in/seu-usuario', 'https://linkedin.com/in/seu-usuario'],
    ['Instagram', 'seu.usuario', 'https://instagram.com/seu.usuario'],
  ],
};
