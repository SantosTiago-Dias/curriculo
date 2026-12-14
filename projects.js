/* =====================================================================
   YOUR PORTFOLIO DATA — this is the only file you need to edit.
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
   ===================================================================== */

const PROFILE = {
  name: "Tiago Santos",
  role: "Software Developer",
  bio: "I build things for the web and like turning ideas into working software. Here are some of the projects I've worked on.",
  location: "Portugal",
  links: {
    github: "https://github.com/SantosTiago-Dias",
    linkedin: "",          // e.g. "https://www.linkedin.com/in/your-name"
    email: "",             // e.g. "you@example.com"
    cv: "",                // e.g. "cv.pdf"
  },
};

const PROJECTS = [
  { github: "https://github.com/SantosTiago-Dias/rust-crud-api", featured: true },
  {
    github: "https://github.com/SantosTiago-Dias/Projeto_Final",
    description: "Final project for my Computer Engineering degree: a daily Python ETL pipeline that scrapes public data, stores it in MySQL and serves it through a Laravel API to a Vue 3 frontend, with Redis caching, real-time updates over WebSockets and full Docker deployment.",
    tags: ["Vue", "Laravel", "Python", "MySQL", "Docker", "Redis"],
  },
  {
    github: "https://github.com/SantosTiago-Dias/Projeto_CN",
    title: "Cloud Computing Project",
    description: "Project for the Cloud Computing course in my Master's degree: a full-stack app with a Laravel API (background jobs, real-time broadcasting with Reverb) and a Vue 3 frontend, running as Docker Compose services with MySQL, Redis, S3-compatible MinIO storage and Nginx Proxy Manager.",
    tags: ["Vue", "Laravel", "Docker", "MySQL", "Redis", "MinIO"],
  },
  {
    github: "https://github.com/SantosTiago-Dias/DA_PSI",
    title: "RestGest",
    description: "Restaurant management desktop app in C# (Windows Forms): manages restaurants, staff, clients, menu items and categories, takes orders and handles payments, using Entity Framework and SQL Server.",
    tags: ["C#", "Windows Forms", "Entity Framework", "SQL Server"],
  },
  {
    github: "https://github.com/SantosTiago-Dias/Projeto-PWS",
    title: "Invoicing Web App",
    description: "PHP web app for issuing invoices, built with an MVC structure and ActiveRecord: login, companies, clients, employees, products, VAT rates and invoices with line items.",
    tags: ["PHP", "MVC", "ActiveRecord"],
  },
  {
    github: "https://github.com/SantosTiago-Dias/Projeto-de-C-true",
    title: "School Payments System",
    description: "Console app in C for managing schools, users (students, teachers and staff) and payment transactions, with statistics such as revenue per school, and data saved to binary files.",
    tags: ["C", "Console", "File I/O"],
  },

  // Hidden for now — remove the "//" to show them:
  // { github: "https://github.com/SantosTiago-Dias/FP-Markdown" },
  // { github: "https://github.com/SantosTiago-Dias/tiago" },
  // { github: "https://github.com/SantosTiago-Dias/lab6" },                         // fork
  // { github: "https://github.com/SantosTiago-Dias/MDS-FP-GitKraken-presencas" },   // fork

  // Example of a project WITHOUT GitHub (all fields written by hand):
  // {
  //   title: "My Project",
  //   description: "What it does.",
  //   tags: ["HTML", "CSS"],
  //   demo: "https://...",
  //   image: "images/screenshot.png",
  // },
];
