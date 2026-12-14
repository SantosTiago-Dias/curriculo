/* =====================================================================
   LANGUAGES & TRANSLATIONS — ALL the text of the site lives here.
   =====================================================================

   cv.js and projects.js don't contain text: they point to a variable in
   this file by its path, for example:

       description: "projects.restgest.description"

   means  LANGUAGES[<current language>].projects.restgest.description

   ✏️ CHANGE A TEXT:   edit it here, in every language.
   ➕ NEW TEXT:        add the same key to every language below, then use
                       its path ("group.key") in cv.js or projects.js.
   🌍 ADD A LANGUAGE:  copy the whole `en: { ... }` block, rename it
                       (e.g. `es`) and translate it. A button appears in
                       the language switch automatically.

   If a key is missing in a language, the DEFAULT_LANG text is used.
   A value in cv.js/projects.js that isn't a path here (like "RestGest"
   or "Laravel") is shown as it is, in every language.

   The order of the languages here is the order of the switch buttons.
   ===================================================================== */

const DEFAULT_LANG = "en";

const LANGUAGES = {
  /* ------------------------------------------------------------------ */
  pt: {
    label: "PT",
    name: "Português",
    locale: "pt-PT",

    // Interface: headings, buttons, labels
    ui: {
      projects:   "Projetos",
      experience: "Experiência",
      education:  "Educação",
      skills:     "Competências",
      present:    "Presente",
      all:        "Todos",
      featured:   "Destaque",
      language:   "Linguagem",
      stars:      "Estrelas",
      forks:      "Forks",
      updated:    "Última atualização",
      viewGithub: "Ver no GitHub",
      demo:       "Ver online ↗",
      cv:         "Descarregar CV",
      email:      "Email",
      close:      "Fechar",
      previewOf:  "Pré-visualização de",
      untitled:   "Sem título",
      empty:      "Ainda não há projetos — adiciona-os em projects.js.",
      langSwitch: "Idioma",
      themeLight: "Mudar para modo claro",
      themeDark:  "Mudar para modo escuro",
      sectionsNav: "Secções",
      skip:       "Saltar para o conteúdo",
      backToTop:  "Voltar ao topo",
    },

    profile: {
      role: "Engenheiro de Software",
      bio:  "Sou engenheiro de software na empresa SoftGold e estou a tirar o Mestrado em Engenharia Informática na Universidade de Leiria e Oeste. Trabalho sobretudo em desenvolvimento backend, integração de sistemas e bases de dados. Gosto de aprender novas tecnologias e de trabalhar em equipa para resolver problemas.",
    },

    projects: {
      rust: {
        description: "A minha primeira aplicação em Rust: uma API CRUD simples com PostgreSQL.",
      },
      final: {
        title:       "Projeto Final",
        description: "Projeto final da licenciatura em Engenharia Informática: um pipeline ETL diário em Python que recolhe dados públicos, guarda-os em MySQL e disponibiliza-os através de uma API Laravel a um frontend em Vue 3, com cache em Redis, atualizações em tempo real por WebSockets e deployment completo em Docker.",
      },
      cargo: {
        description: "Aplicação Android que transforma o car spotting num jogo de coleção: tiras uma foto a um carro e um modelo de IA identifica a marca, o modelo, o ano e o motor, e atribui-lhe uma raridade. Os carros vão para a tua garagem, ganhas XP e sobes de nível, e os avistamentos aparecem num mapa para os jogadores próximos. Feita em Kotlin com CameraX, Firebase e OpenStreetMap.",
      },
      cloud: {
        title:       "Projeto de Computação em Nuvem",
        description: "Projeto da unidade curricular de Computação em Nuvem do mestrado: uma aplicação full-stack com uma API Laravel (jobs em segundo plano, broadcast em tempo real com Reverb) e um frontend em Vue 3, a correr como serviços Docker Compose com MySQL, Redis, armazenamento MinIO compatível com S3 e Nginx Proxy Manager.",
      },
      restgest: {
        description: "Aplicação desktop de gestão de restaurantes em C# (Windows Forms): gere restaurantes, funcionários, clientes, itens e categorias do menu, regista pedidos e trata dos pagamentos, com Entity Framework e SQL Server.",
      },
      invoicing: {
        title:       "Aplicação Web de Faturação",
        description: "Aplicação web em PHP para emissão de faturas, com estrutura MVC e ActiveRecord: login, empresas, clientes, funcionários, produtos, taxas de IVA e faturas com linhas de fatura.",
      },
      schoolPayments: {
        title:       "Sistema de Pagamentos Escolares",
        description: "Aplicação de consola em C para gerir escolas, utilizadores (estudantes, docentes e funcionários) e transações de pagamento, com estatísticas como o total faturado por escola, e dados guardados em ficheiros binários.",
      },
    },

    experience: {
      internship:   "Estágio",
      softgold: {
        role:  "Engenheiro de Software (estágio)",
        place: "Alcobaça, Leiria · Presencial",
        p1: "Desenvolvimento de APIs em Laravel (PHP), com bases de dados MySQL.",
        p2: "Desenvolvimento de frontend em Vue.",
      },
      summerJobs:   "Trabalho de verão",
      obidosPark:   "Óbidos (Parque Tecnológico)",
      link: {
        p1: "Desenvolvimento e implementação de duas ferramentas inovadoras utilizando Spring Boot, TypeScript e Vue 3.",
        p2: "Criação de endpoints (Completeness e Compare) para análise de similaridade de texto e integridade de objetos.",
        p3: "Integração de sistemas fullstack com visualização de dados através de gráficos e tabelas dinâmicas.",
      },
      codebehind2021: {
        p1: "Realização de projetos utilizando tecnologias como Laravel, C#, MySQL, WordPress e PrestaShop.",
        p2: "Aprofundamento de competências técnicas em resposta às exigências atuais do mercado de programação.",
      },
      codebehind2020: {
        p1: "Desenvolvimento de soluções web com foco em Laravel e gestão de bases de dados MySQL.",
        p2: "Experiência prática com plataformas de e-commerce e CMS (PrestaShop e WordPress).",
      },
      summer: {
        p1: "Apanha da fruta.",
        p2: "Operador fabril num armazém de fruta.",
      },
    },

    education: {
      ipl: "Instituto Politécnico de Leiria",
      master: {
        degree: "Mestrado em Engenharia Informática",
      },
      bachelor: {
        degree: "Licenciatura em Engenharia Informática",
        p1: "Consolidação e expansão de conhecimentos avançados em Backend, Frontend e Bases de Dados.",
        p2: "Projeto final, realizado em conjunto com uma colega: um script em Python que vai buscar dados a uma fonte e aplica o modelo ETL (transformando os dados para uma linguagem corrente), e o backend em Laravel.",
      },
      tesp: {
        degree: "TeSP em Programação de Sistemas de Informação",
        p1: "Aprendizagem e aplicação de diversas tecnologias de programação, incluindo C, C#, HTML, JS, CSS e Java (Android).",
        p2: "Aquisição de competências em frameworks de desenvolvimento, especificamente Yii2.",
      },
      vocational: {
        degree: "Curso Profissional de Programação de Sistemas Informáticos",
      },
    },

    skills: {
      areas:        "Áreas",
      technologies: "Tecnologias",
      soft:         "Soft skills",
      languages:    "Idiomas",
      backend:      "Backend",
      integration:  "Integração de sistemas",
      databases:    "Bases de dados",
      teamwork:     "Trabalho em equipa",
      learning:     "Iniciativa para aprender e adquirir novos conhecimentos",
      problems:     "Resolução de problemas",
      portuguese:   "Português (nativo)",
      english:      "Inglês",
      french:       "Francês",
    },
  },

  /* ------------------------------------------------------------------ */
  en: {
    label: "EN",
    name: "English",
    locale: "en-GB",

    ui: {
      projects:   "Projects",
      experience: "Experience",
      education:  "Education",
      skills:     "Skills",
      present:    "Present",
      all:        "All",
      featured:   "Featured",
      language:   "Language",
      stars:      "Stars",
      forks:      "Forks",
      updated:    "Last update",
      viewGithub: "View on GitHub",
      demo:       "Live demo ↗",
      cv:         "Download CV",
      email:      "Email",
      close:      "Close",
      previewOf:  "Preview of",
      untitled:   "Untitled",
      empty:      "No projects yet — add some in projects.js.",
      langSwitch: "Language",
      themeLight: "Switch to light mode",
      themeDark:  "Switch to dark mode",
      sectionsNav: "Sections",
      skip:       "Skip to content",
      backToTop:  "Back to top",
    },

    profile: {
      role: "Software Engineer",
      bio:  "I'm a software engineer at SoftGold and I'm doing a Master's in Computer Engineering at Universidade de Leiria e Oeste. I work mostly on backend development, systems integration and databases. I enjoy learning new technologies and working as part of a team to solve problems.",
    },

    projects: {
      rust: {
        description: "My first app in Rust: a simple CRUD API with PostgreSQL.",
      },
      final: {
        title:       "Final Project",
        description: "Final project for my Computer Engineering degree: a daily Python ETL pipeline that scrapes public data, stores it in MySQL and serves it through a Laravel API to a Vue 3 frontend, with Redis caching, real-time updates over WebSockets and full Docker deployment.",
      },
      cargo: {
        description: "Android app that turns car spotting into a collection game: take a photo of a car and an AI model identifies its make, model, year and engine, and gives it a rarity. Cars go into your garage, you earn XP and level up, and sightings appear on a map for nearby players. Built in Kotlin with CameraX, Firebase and OpenStreetMap.",
      },
      cloud: {
        title:       "Cloud Computing Project",
        description: "Project for the Cloud Computing course in my Master's degree: a full-stack app with a Laravel API (background jobs, real-time broadcasting with Reverb) and a Vue 3 frontend, running as Docker Compose services with MySQL, Redis, S3-compatible MinIO storage and Nginx Proxy Manager.",
      },
      restgest: {
        description: "Restaurant management desktop app in C# (Windows Forms): manages restaurants, staff, clients, menu items and categories, takes orders and handles payments, using Entity Framework and SQL Server.",
      },
      invoicing: {
        title:       "Invoicing Web App",
        description: "PHP web app for issuing invoices, built with an MVC structure and ActiveRecord: login, companies, clients, employees, products, VAT rates and invoices with line items.",
      },
      schoolPayments: {
        title:       "School Payments System",
        description: "Console app in C for managing schools, users (students, teachers and staff) and payment transactions, with statistics such as revenue per school, and data saved to binary files.",
      },
    },

    experience: {
      internship:   "Internship",
      softgold: {
        role:  "Software Engineer (internship)",
        place: "Alcobaça, Leiria · On-site",
        p1: "Building APIs in Laravel (PHP), backed by MySQL databases.",
        p2: "Frontend development with Vue.",
      },
      summerJobs:   "Summer jobs",
      obidosPark:   "Óbidos (Technology Park)",
      link: {
        p1: "Developed and delivered two new tools using Spring Boot, TypeScript and Vue 3.",
        p2: "Built endpoints (Completeness and Compare) for text similarity analysis and object integrity checks.",
        p3: "Full-stack systems integration with data visualisation through charts and dynamic tables.",
      },
      codebehind2021: {
        p1: "Worked on projects using Laravel, C#, MySQL, WordPress and PrestaShop.",
        p2: "Deepened technical skills to meet the current demands of the software market.",
      },
      codebehind2020: {
        p1: "Developed web solutions focused on Laravel and MySQL database management.",
        p2: "Hands-on experience with e-commerce and CMS platforms (PrestaShop and WordPress).",
      },
      summer: {
        p1: "Fruit picking.",
        p2: "Factory operator in a fruit warehouse.",
      },
    },

    education: {
      ipl: "Polytechnic Institute of Leiria",
      master: {
        degree: "Master of Engineering in Computer Engineering",
      },
      bachelor: {
        degree: "Bachelor's in Computer Engineering",
        p1: "Consolidated and expanded advanced knowledge in backend, frontend and databases.",
        p2: "Final project, together with a colleague: a Python script that fetches data from a source and applies an ETL process to turn it into readable data, plus the Laravel backend that serves it.",
      },
      tesp: {
        degree: "Higher Technical Professional Course (TeSP) in Information Systems Programming",
        p1: "Learned and applied several programming technologies, including C, C#, HTML, JS, CSS and Java (Android).",
        p2: "Gained experience with development frameworks, namely Yii2.",
      },
      vocational: {
        degree: "Vocational Course in Computer Systems Programming",
      },
    },

    skills: {
      areas:        "Areas",
      technologies: "Technologies",
      soft:         "Soft skills",
      languages:    "Languages",
      backend:      "Backend",
      integration:  "Systems integration",
      databases:    "Databases",
      teamwork:     "Teamwork",
      learning:     "Eagerness to learn new things",
      problems:     "Problem solving",
      portuguese:   "Portuguese (native)",
      english:      "English",
      french:       "French",
    },
  },
};
