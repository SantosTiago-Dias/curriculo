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

   🌍 Titles and descriptions point to a variable in translations.js:

       description: "projects.restgest.description",

   A title that is the same in every language can be written directly
   (e.g. title: "RestGest").
   ===================================================================== */

const PROJECTS = [
  {
    github: "https://github.com/SantosTiago-Dias/Projeto_Final",
    title: "projects.final.title",
    featured: true,
    description: "projects.final.description",
    tags: ["Vue", "Laravel", "Python", "MySQL", "Docker", "Redis"],
  },
  {
    github: "https://github.com/SantosTiago-Dias/CarGo",
    title: "CarGo",
    description: "projects.cargo.description",
    tags: ["Kotlin", "Android", "Firebase", "AI", "CameraX", "SQLite"],
  },
  {
    github: "https://github.com/SantosTiago-Dias/Projeto_CN",
    title: "projects.cloud.title",
    description: "projects.cloud.description",
    tags: ["Vue", "Laravel", "Docker", "MySQL", "Redis", "MinIO"],
  },
  {
    github: "https://github.com/SantosTiago-Dias/DA_PSI",
    title: "RestGest",
    description: "projects.restgest.description",
    tags: ["C#", "Windows Forms", "Entity Framework", "SQL Server"],
  },
  {
    github: "https://github.com/SantosTiago-Dias/Projeto-PWS",
    title: "projects.invoicing.title",
    description: "projects.invoicing.description",
    tags: ["PHP", "MVC", "ActiveRecord"],
  },
  {
    github: "https://github.com/SantosTiago-Dias/Projeto-de-C-true",
    title: "projects.schoolPayments.title",
    description: "projects.schoolPayments.description",
    tags: ["C", "Console", "File I/O"],
  },

  // Hidden for now — remove the "//" to show them:
  // { github: "https://github.com/SantosTiago-Dias/FP-Markdown" },
  // { github: "https://github.com/SantosTiago-Dias/tiago" },
  // { github: "https://github.com/SantosTiago-Dias/lab6" },                         // fork
  // { github: "https://github.com/SantosTiago-Dias/MDS-FP-GitKraken-presencas" },   // fork

  // Example of a project WITHOUT GitHub (all fields written by hand):
  // {
  //   title: "projects.myProject.title",              // add these keys to translations.js
  //   description: "projects.myProject.description",
  //   tags: ["HTML", "CSS"],
  //   demo: "https://...",
  //   image: "images/screenshot.png",
  // },
];
