/* =====================================================================
   LANGUAGES & TRANSLATIONS — the text of the site's interface.
   =====================================================================

   Each language has:
     label   – what the switch button shows (e.g. "PT")
     name    – full name, read by screen readers
     locale  – used to format dates (e.g. "pt-PT")
     ui      – every piece of interface text

   🌍 ADD A LANGUAGE (e.g. Spanish):
     1. Copy the whole `en: { ... }` block, rename it to `es`, and translate
        the texts. A button appears in the switch automatically.
     2. In projects.js, add `es: "..."` next to `en`/`pt` wherever you want
        a Spanish version. Missing texts fall back to DEFAULT_LANG.

   The order of the languages here is the order of the switch buttons.
   ===================================================================== */

// Used when a visitor's browser language isn't listed below,
// and for any text that has no translation.
const DEFAULT_LANG = "en";

const LANGUAGES = {
  pt: {
    label: "PT",
    name: "Português",
    locale: "pt-PT",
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
    },
  },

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
    },
  },
};
