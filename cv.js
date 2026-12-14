/* =====================================================================
   YOUR CV — profile, experience, education and skills.
   =====================================================================

   🌍 Texts are NOT written here: each one points to a variable in
      translations.js, e.g.  role: "experience.internship"
      Names, places and technologies that are the same in every language
      (like "Link Consulting" or "Laravel") are written directly.

   📅 Dates are written "YEAR-MONTH" (e.g. "2023-02") and are shown in the
      visitor's language ("Feb 2023" / "fev. 2023").
      Leave `end` empty ("") for something you are still doing → "Present".

   ➕➖ Add or remove entries by copying or deleting a { ... } block
      (and add/remove its texts in translations.js).
   ===================================================================== */

// Order of the sections on the page. Remove one to hide it.
const SECTIONS = ["projects", "experience", "education", "skills"];

const PROFILE = {
  name: "Tiago Santos",
  photo: "",               // e.g. "photo.jpg" (put the file next to index.html)
  role: "profile.role",
  bio: "profile.bio",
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
    role: "experience.softgold.role",
    org: "SoftGold",
    place: "experience.softgold.place",
    start: "2026-11",
    end: "",                 // still working here → "Present"
  },
  {
    role: "experience.internship",
    org: "Link Consulting",
    place: "Leiria",
    start: "2023-02",
    end: "2023-06",
    points: ["experience.link.p1", "experience.link.p2", "experience.link.p3"],
    tags: ["Spring Boot", "TypeScript", "Vue 3"],
  },
  {
    role: "experience.internship",
    org: "Codebehind",
    place: "experience.obidosPark",
    start: "2021-02",
    end: "2021-06",
    points: ["experience.codebehind2021.p1", "experience.codebehind2021.p2"],
    tags: ["Laravel", "C#", "MySQL", "WordPress", "PrestaShop"],
  },
  {
    role: "experience.internship",
    org: "Codebehind",
    place: "experience.obidosPark",
    start: "2020-05",
    end: "2020-06",
    points: ["experience.codebehind2020.p1", "experience.codebehind2020.p2"],
    tags: ["Laravel", "MySQL", "PrestaShop", "WordPress"],
  },
  {
    role: "experience.summerJobs",
    points: ["experience.summer.p1", "experience.summer.p2"],
  },
];

const EDUCATION = [
  {
    degree: "education.master.degree",
    school: "Universidade de Leiria e Oeste",
    place: "Leiria",
    start: "2026-09",
    end: "",                 // still studying → "Present"
  },
  {
    degree: "education.bachelor.degree",
    school: "education.ipl",
    place: "Leiria",
    start: "2023-09",
    end: "2026-06",
    points: ["education.bachelor.p1", "education.bachelor.p2"],
  },
  {
    degree: "education.tesp.degree",
    school: "education.ipl",
    place: "Leiria",
    start: "2021-09",
    end: "2023-06",
    points: ["education.tesp.p1", "education.tesp.p2"],
  },
  {
    degree: "education.vocational.degree",
    school: "Escola Secundária Raul Proença",
    place: "Caldas da Rainha",
    start: "2019-01",
    end: "2021-12",
  },
];

// Each group is shown as a box of chips. Add or remove groups freely.
const SKILLS = [
  {
    title: "skills.areas",
    items: ["skills.backend", "skills.integration", "skills.databases"],
  },
  {
    title: "skills.technologies",
    items: [
      "Laravel", "PHP", "Vue 3", "TypeScript", "JavaScript", "Spring Boot", "Java",
      "C#", "C", "Python", "MySQL", "Docker", "Yii2", "WordPress", "PrestaShop", "HTML", "CSS",
    ],
  },
  {
    title: "skills.soft",
    items: ["skills.teamwork", "skills.learning", "skills.problems"],
  },
  {
    title: "skills.languages",
    items: ["skills.portuguese", "skills.english", "skills.french"],
  },
];
