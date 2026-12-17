export const perfil = {
  nome: "Anderson Crespani",
  funcao: "Desenvolvedor Full Stack",
  frase: "contruindo soluções.",
  email: "andersonpessoal2007@gmail.com",
  github: "https://github.com/andersoncrespani",
  linkedin:
    "https://www.linkedin.com/in/anderson-crespani-da-silva/",
};

export const sobre = [
  "Me chamo Anderson e moro no Rio Grande do Sul. Descobri a programação no meu segundo ano do ensino médio. Depois disso, no terceiro ano, fui pesquisando mais e descobrindo outras linguagens. Quando terminei o ensino médio, minha dinda me recomendou o curso da +Prati. Eu, que já tinha curiosidade por programação, fiz a turma preparatória da +Prati, que serviu apenas para me preparar para a prova de admissão e para o primeiro módulo do curso. O preparatório foi tranquilo porque era o básico. Fui aprovado na prova e comecei o curso, que foi bem desafiador, pois havia muita coisa que eu não conhecia. Pensei muitas vezes em desistir, mas tinha força de vontade para continuar, e curiosidade também.",
  "Ao longo do curso, enfrentei muitos desafios e problemas, tanto pessoais quanto do curso, e quase larguei tudo. Mas eu disse a mim mesmo: não, agora eu vou terminar.",
  "No fim do curso, havia o projeto final. Eu nunca tinha participado de um projeto em equipe e achei que seria bem difícil, pois cada pessoa tem o seu jeito de programar, mas na verdade foi muito tranquilo. Outro desafio foi fazer um projeto com pessoas que eu nem conhecia. No começo do projeto, duas pessoas do nosso grupo saíram por motivos pessoais, então fizemos o projeto com o tempo apertado e com pouca gente, mas foi uma experiência muito boa. As reuniões eram bem legais, e eu era o mais novo do grupo: tinha 18 anos, enquanto meus colegas tinham em média 26. Tivemos perrengues, mas superamos todos e conseguimos apresentar o projeto dentro do limite de tempo. Tínhamos 4 minutos para apresentar e batemos exatamente 4 minutos, nem mais, nem menos. Treinei a minha parte da apresentação até quase ficar sem voz, mas para mim foi muito gratificante terminar esse curso, pois no começo eu quase desisti, e agora penso: o que teria acontecido se eu tivesse desistido?",
  "Bom, obrigado, +Prati! E obrigado, Trindtech!",
];

export const linguagens = [
  { nome: "Java", icone: "java" },
  { nome: "JavaScript", icone: "js" },
  { nome: "Python", icone: "py" },
  { nome: "SQL", icone: "postgres" },
  { nome: "HTML", icone: "html" },
  { nome: "CSS", icone: "css" },
  
];

export const ferramentas = [
  { nome: "React", icone: "react" },
  { nome: "PostgreSQL", icone: "postgres" },
  { nome: "Git", icone: "git" },
  { nome: "GitHub", icone: "github" },
  { nome: "VS Code", icone: "vscode" },
  { nome: "IntelliJ", icone: "idea" },
  { nome: "Docker", icone: "docker" },
  { nome: "nodejs", icone: "nodejs" }
];

export const projetos = [
  {
    id: "01",
    titulo: "Informa Saúde",
    descricao:
      "Plataforma de jornadas de saúde para idosos, com login, cadastro, dashboard e um mapa das redes públicas de atendimento.",
    tecnologias: ["React", "JavaScript"],
    link: "https://github.com/jaq1997/informa-saude-frontend",
  },
  
  {
    id: "03",
    titulo: "Recuperação de senha em modais",
    descricao:
      "Fluxo de três etapas (e-mail, código e nova senha) feito para o informa Saúde.",
    tecnologias: ["React", "CSS"],
    link: "https://github.com/jaq1997/informa-saude-frontend",
  },
  {
    id: "04",
    titulo: "Login com FastAPI",
    descricao:
      "Autenticação com login local e Google, senha com bcrypt, tokens JWT e tabela de usuários no PostgreSQL esta logica de autenticação foi usada no informa Saúde.",
    tecnologias: ["Python", "FastAPI", "PostgreSQL"],
    link: "https://github.com/andersoncrespani/backend-python",
  },

  {
    id: "05",
    titulo: "macro inspirado no tiny task feito em c++",
    descricao:
      "Gravador de macros portátil em .exe único para repetir movimentos de mouse, cliques e teclado em loop, com atalhos globais, macros nomeadas e suporte a Raw Input para jogos 3D.",
    tecnologias: ["C++", "Windows API", "Raw Input"],
    link: "https://github.com/andersoncrespani/Mimic"
  },

    {
    id: "06",
    titulo: "landing page para loja de tricô feita em react",
    descricao:
      "Página de vendas responsiva com catálogo de produtos, pedidos direto pelo WhatsApp e componentes separados para facilitar a manutenção.",
    tecnologias: ["React", "Vite", "JavaScript", "CSS"],
    link: "https://github.com/andersoncrespani/landing-page-trico"
    },

     {
    id: "07",
    titulo: "landing page para churrascaria",
    descricao:
      "Site demonstrativo e responsivo com banner em destaque, cardápio com fotos, reserva de mesa pelo WhatsApp, horários e rota até o restaurante pelo Google Maps.",
    tecnologias: ["React", "Vite", "JavaScript", "CSS"],
    link: "https://github.com/andersoncrespani/churrascaria"
    }
];
