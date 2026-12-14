/* =====================================================================
   YOUR CV — profile, experience, education and skills.
   (Projects are in projects.js; interface text is in translations.js)
   =====================================================================

   🌍 Any text can be one string (same in every language) or one version
      per language:  { en: "...", pt: "..." }

   📅 Dates are written "YEAR-MONTH" (e.g. "2023-02") and are shown in the
      visitor's language ("Feb 2023" / "fev. 2023").
      Leave `end` empty ("") for something you are still doing → "Present".

   ➕➖ Add or remove entries by copying or deleting a { ... } block.
   ===================================================================== */

// Order of the sections on the page. Remove one to hide it.
const SECTIONS = ["projects", "experience", "education", "skills"];

const PROFILE = {
  name: "Tiago Santos",
  photo: "",               // e.g. "photo.jpg" (put the file next to index.html)
  role: { en: "Software Developer", pt: "Programador de Software" },
  bio: {
    en: "I recently graduated in Computer Engineering from the Polytechnic of Leiria. I work mostly on the backend, systems integration and databases, and I enjoy learning new technologies and solving problems as part of a team.",
    pt: "Concluí recentemente a licenciatura em Engenharia Informática no Politécnico de Leiria. Trabalho sobretudo em backend, integração de sistemas e bases de dados, e gosto de aprender novas tecnologias e de resolver problemas em equipa.",
  },
  location: "Leiria, Portugal",
  links: {
    github: "https://github.com/SantosTiago-Dias",
    linkedin: "https://www.linkedin.com/in/tiago-santos-198207220/",
    email: "tiago.m.santos.201323@gmail.com",
    cv: "Tiago_Santos_Curriculo.pdf",
  },
};

const EXPERIENCE = [
  {
    role: { en: "Internship", pt: "Estágio" },
    org: "Link Consulting",
    place: "Leiria",
    start: "2023-02",
    end: "2023-06",
    points: [
      {
        en: "Developed and delivered two new tools using Spring Boot, TypeScript and Vue 3.",
        pt: "Desenvolvimento e implementação de duas ferramentas inovadoras utilizando Spring Boot, TypeScript e Vue 3.",
      },
      {
        en: "Built endpoints (Completeness and Compare) for text similarity analysis and object integrity checks.",
        pt: "Criação de endpoints (Completeness e Compare) para análise de similaridade de texto e integridade de objetos.",
      },
      {
        en: "Full-stack systems integration with data visualisation through charts and dynamic tables.",
        pt: "Integração de sistemas fullstack com visualização de dados através de gráficos e tabelas dinâmicas.",
      },
    ],
    tags: ["Spring Boot", "TypeScript", "Vue 3"],
  },
  {
    role: { en: "Internship", pt: "Estágio" },
    org: "Codebehind",
    place: { en: "Óbidos (Technology Park)", pt: "Óbidos (Parque Tecnológico)" },
    start: "2021-02",
    end: "2021-06",
    points: [
      {
        en: "Worked on projects using Laravel, C#, MySQL, WordPress and PrestaShop.",
        pt: "Realização de projetos utilizando tecnologias como Laravel, C#, MySQL, WordPress e PrestaShop.",
      },
      {
        en: "Deepened technical skills to meet the current demands of the software market.",
        pt: "Aprofundamento de competências técnicas em resposta às exigências atuais do mercado de programação.",
      },
    ],
    tags: ["Laravel", "C#", "MySQL", "WordPress", "PrestaShop"],
  },
  {
    role: { en: "Internship", pt: "Estágio" },
    org: "Codebehind",
    place: { en: "Óbidos (Technology Park)", pt: "Óbidos (Parque Tecnológico)" },
    start: "2020-05",
    end: "2020-06",
    points: [
      {
        en: "Developed web solutions focused on Laravel and MySQL database management.",
        pt: "Desenvolvimento de soluções web com foco em Laravel e gestão de bases de dados MySQL.",
      },
      {
        en: "Hands-on experience with e-commerce and CMS platforms (PrestaShop and WordPress).",
        pt: "Experiência prática com plataformas de e-commerce e CMS (PrestaShop e WordPress).",
      },
    ],
    tags: ["Laravel", "MySQL", "PrestaShop", "WordPress"],
  },
  {
    role: { en: "Summer jobs", pt: "Trabalho de verão" },
    org: "",
    place: "",
    start: "",
    end: "",
    points: [
      { en: "Fruit picking.", pt: "Apanha da fruta." },
      { en: "Factory operator in a fruit warehouse.", pt: "Operador fabril num armazém de fruta." },
    ],
  },
];

const EDUCATION = [
  {
    degree: { en: "Bachelor's in Computer Engineering", pt: "Licenciatura em Engenharia Informática" },
    school: { en: "Polytechnic Institute of Leiria", pt: "Instituto Politécnico de Leiria" },
    place: "Leiria",
    start: "2023-09",
    end: "2026-06",
    points: [
      {
        en: "Consolidated and expanded advanced knowledge in backend, frontend and databases.",
        pt: "Consolidação e expansão de conhecimentos avançados em Backend, Frontend e Bases de Dados.",
      },
      {
        en: "Final project, together with a colleague: a Python script that fetches data from a source and applies an ETL process to turn it into readable data, plus the Laravel backend that serves it.",
        pt: "Projeto final, realizado em conjunto com uma colega: um script em Python que vai buscar dados a uma fonte e aplica o modelo ETL (transformando os dados para uma linguagem corrente), e o backend em Laravel.",
      },
    ],
  },
  {
    degree: {
      en: "Higher Technical Professional Course (TeSP) in Information Systems Programming",
      pt: "TeSP em Programação de Sistemas de Informação",
    },
    school: { en: "Polytechnic Institute of Leiria", pt: "Instituto Politécnico de Leiria" },
    place: "Leiria",
    start: "2021-09",
    end: "2023-06",
    points: [
      {
        en: "Learned and applied several programming technologies, including C, C#, HTML, JS, CSS and Java (Android).",
        pt: "Aprendizagem e aplicação de diversas tecnologias de programação, incluindo C, C#, HTML, JS, CSS e Java (Android).",
      },
      {
        en: "Gained experience with development frameworks, namely Yii2.",
        pt: "Aquisição de competências em frameworks de desenvolvimento, especificamente Yii2.",
      },
    ],
  },
  {
    degree: {
      en: "Vocational Course in Computer Systems Programming",
      pt: "Curso Profissional de Programação de Sistemas Informáticos",
    },
    school: "Escola Secundária Raul Proença",
    place: "Caldas da Rainha",
    start: "2019-01",
    end: "2021-12",
    points: [],
  },
];

// Each group is shown as a box of chips. Add or remove groups freely.
const SKILLS = [
  {
    title: { en: "Areas", pt: "Áreas" },
    items: [
      { en: "Backend", pt: "Backend" },
      { en: "Systems integration", pt: "Integração de sistemas" },
      { en: "Databases", pt: "Bases de dados" },
    ],
  },
  {
    title: { en: "Technologies", pt: "Tecnologias" },
    items: [
      "Laravel", "PHP", "Vue 3", "TypeScript", "JavaScript", "Spring Boot", "Java",
      "C#", "C", "Python", "MySQL", "Docker", "Yii2", "WordPress", "PrestaShop", "HTML", "CSS",
    ],
  },
  {
    title: { en: "Soft skills", pt: "Soft skills" },
    items: [
      { en: "Teamwork", pt: "Trabalho em equipa" },
      { en: "Eagerness to learn new things", pt: "Iniciativa para aprender e adquirir novos conhecimentos" },
      { en: "Problem solving", pt: "Resolução de problemas" },
    ],
  },
  {
    title: { en: "Languages", pt: "Idiomas" },
    items: [
      { en: "Portuguese (native)", pt: "Português (nativo)" },
      { en: "English", pt: "Inglês" },
      { en: "French", pt: "Francês" },
    ],
  },
];
