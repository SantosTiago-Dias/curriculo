/* =====================================================================
   YOUR PROJECTS
   (Your name, bio, experience, education and skills are in cv.js)
   =====================================================================

   ➕ ADD A PROJECT:    copy one { ... } block inside PROJECTS and edit it.
   ➖ REMOVE A PROJECT: delete its { ... } block (and the comma after it).
   🔃 REORDER:          move the blocks up or down.

   The quickest project is just a GitHub link:

       { github: "https://github.com/your-user/your-repo" },

   The site will fetch the repo's name, description, language, stars,
   topics and GitHub preview image automatically.

   Any field you write yourself overrides what comes from GitHub:
     title        – project name
     description  – short text
     image        – your own screenshot (e.g. "images/my-app.png" or a URL)
     demo         – link to a live version
     tags         – ["React", "Node"]   (defaults to GitHub language + topics)
     featured     – true  → shown bigger, at the top

   🌍 LANGUAGES: any text can be one string (same in every language)
   or have one version per language:

       description: { en: "A web app for...", pt: "Uma aplicação web para..." },

   The languages themselves and the interface text (buttons, headings…)
   are in translations.js.
   ===================================================================== */

const PROJECTS = [
  {
    github: "https://github.com/SantosTiago-Dias/rust-crud-api",
    title: "Rust CRUD API",
    featured: true,
    description: {
      en: "My first app in Rust: a simple CRUD API with PostgreSQL.",
      pt: "A minha primeira aplicação em Rust: uma API CRUD simples com PostgreSQL.",
    },
  },
  {
    github: "https://github.com/SantosTiago-Dias/Projeto_Final",
    title: { en: "Final Project", pt: "Projeto Final" },
    description: {
      en: "Final project for my Computer Engineering degree: a daily Python ETL pipeline that scrapes public data, stores it in MySQL and serves it through a Laravel API to a Vue 3 frontend, with Redis caching, real-time updates over WebSockets and full Docker deployment.",
      pt: "Projeto final da licenciatura em Engenharia Informática: um pipeline ETL diário em Python que recolhe dados públicos, guarda-os em MySQL e disponibiliza-os através de uma API Laravel a um frontend em Vue 3, com cache em Redis, atualizações em tempo real por WebSockets e deployment completo em Docker.",
    },
    tags: ["Vue", "Laravel", "Python", "MySQL", "Docker", "Redis"],
  },
  {
    github: "https://github.com/SantosTiago-Dias/Projeto_CN",
    title: { en: "Cloud Computing Project", pt: "Projeto de Computação em Nuvem" },
    description: {
      en: "Project for the Cloud Computing course in my Master's degree: a full-stack app with a Laravel API (background jobs, real-time broadcasting with Reverb) and a Vue 3 frontend, running as Docker Compose services with MySQL, Redis, S3-compatible MinIO storage and Nginx Proxy Manager.",
      pt: "Projeto da unidade curricular de Computação em Nuvem do mestrado: uma aplicação full-stack com uma API Laravel (jobs em segundo plano, broadcast em tempo real com Reverb) e um frontend em Vue 3, a correr como serviços Docker Compose com MySQL, Redis, armazenamento MinIO compatível com S3 e Nginx Proxy Manager.",
    },
    tags: ["Vue", "Laravel", "Docker", "MySQL", "Redis", "MinIO"],
  },
  {
    github: "https://github.com/SantosTiago-Dias/DA_PSI",
    title: "RestGest",
    description: {
      en: "Restaurant management desktop app in C# (Windows Forms): manages restaurants, staff, clients, menu items and categories, takes orders and handles payments, using Entity Framework and SQL Server.",
      pt: "Aplicação desktop de gestão de restaurantes em C# (Windows Forms): gere restaurantes, funcionários, clientes, itens e categorias do menu, regista pedidos e trata dos pagamentos, com Entity Framework e SQL Server.",
    },
    tags: ["C#", "Windows Forms", "Entity Framework", "SQL Server"],
  },
  {
    github: "https://github.com/SantosTiago-Dias/Projeto-PWS",
    title: { en: "Invoicing Web App", pt: "Aplicação Web de Faturação" },
    description: {
      en: "PHP web app for issuing invoices, built with an MVC structure and ActiveRecord: login, companies, clients, employees, products, VAT rates and invoices with line items.",
      pt: "Aplicação web em PHP para emissão de faturas, com estrutura MVC e ActiveRecord: login, empresas, clientes, funcionários, produtos, taxas de IVA e faturas com linhas de fatura.",
    },
    tags: ["PHP", "MVC", "ActiveRecord"],
  },
  {
    github: "https://github.com/SantosTiago-Dias/Projeto-de-C-true",
    title: { en: "School Payments System", pt: "Sistema de Pagamentos Escolares" },
    description: {
      en: "Console app in C for managing schools, users (students, teachers and staff) and payment transactions, with statistics such as revenue per school, and data saved to binary files.",
      pt: "Aplicação de consola em C para gerir escolas, utilizadores (estudantes, docentes e funcionários) e transações de pagamento, com estatísticas como o total faturado por escola, e dados guardados em ficheiros binários.",
    },
    tags: ["C", "Console", "File I/O"],
  },

  // Hidden for now — remove the "//" to show them:
  // { github: "https://github.com/SantosTiago-Dias/FP-Markdown" },
  // { github: "https://github.com/SantosTiago-Dias/tiago" },
  // { github: "https://github.com/SantosTiago-Dias/lab6" },                         // fork
  // { github: "https://github.com/SantosTiago-Dias/MDS-FP-GitKraken-presencas" },   // fork

  // Example of a project WITHOUT GitHub (all fields written by hand):
  // {
  //   title: { en: "My Project", pt: "O Meu Projeto" },
  //   description: { en: "What it does.", pt: "O que faz." },
  //   tags: ["HTML", "CSS"],
  //   demo: "https://...",
  //   image: "images/screenshot.png",
  // },
];
