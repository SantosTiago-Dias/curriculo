// Renders the portfolio from PROFILE and PROJECTS (defined in projects.js).
// You normally don't need to edit this file.

const CACHE_HOURS = 12; // GitHub data is cached in the browser to stay under the API rate limit

const LANG_COLORS = {
  JavaScript: "#f1e05a", TypeScript: "#3178c6", Python: "#3572A5", Java: "#b07219",
  PHP: "#4F5D95", "C#": "#178600", "C++": "#f34b7d", C: "#555555", Go: "#00ADD8",
  Rust: "#dea584", Kotlin: "#A97BFF", Swift: "#F05138", Dart: "#00B4AB", Ruby: "#701516",
  HTML: "#e34c26", CSS: "#563d7c", Vue: "#41b883", Shell: "#89e051", "Jupyter Notebook": "#DA5B0B",
};

// ---------- Language (texts live in translations.js) ----------

// Saved choice → visitor's browser languages → DEFAULT_LANG
function detectLang() {
  const saved = localStorage.getItem("lang");
  if (LANGUAGES[saved]) return saved;
  for (const l of navigator.languages || [navigator.language || ""]) {
    const code = l.toLowerCase().split("-")[0];
    if (LANGUAGES[code]) return code;
  }
  return LANGUAGES[DEFAULT_LANG] ? DEFAULT_LANG : Object.keys(LANGUAGES)[0];
}

let lang = detectLang();
const current = () => LANGUAGES[lang];

// Look up a path like "projects.restgest.description" in one language
function lookup(code, path) {
  const v = String(path).split(".").reduce((o, k) => (o && typeof o === "object" ? o[k] : undefined), LANGUAGES[code]);
  return typeof v === "string" ? v : undefined;
}

// Text in cv.js / projects.js:
//  - a path into translations.js  → the text in the current language
//    (falls back to the default language)
//  - anything else (e.g. "RestGest") → shown as it is
//  - { en: "...", pt: "..." } is also accepted
function tr(v) {
  if (!v) return "";
  if (typeof v === "object") return v[lang] ?? v[DEFAULT_LANG] ?? Object.values(v)[0] ?? "";
  return lookup(lang, v) ?? lookup(DEFAULT_LANG, v) ?? v;
}

// Interface text: translations.js → ui
const ui = (key) => lookup(lang, `ui.${key}`) ?? lookup(DEFAULT_LANG, `ui.${key}`) ?? key;

const $ = (sel) => document.querySelector(sel);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

// ---------- GitHub ----------
function parseGithub(url) {
  const m = String(url || "").match(/github\.com\/([^/\s]+)\/([^/\s#?]+)/i);
  return m ? { owner: m[1], repo: m[2].replace(/\.git$/, "") } : null;
}

async function fetchRepo(owner, repo) {
  const key = `gh:${owner}/${repo}`.toLowerCase();
  try {
    const cached = JSON.parse(localStorage.getItem(key));
    if (cached && Date.now() - cached.t < CACHE_HOURS * 3600e3) return cached.d;
  } catch {}

  const res = await fetch(`https://api.github.com/repos/${owner}/${repo}`, {
    headers: { Accept: "application/vnd.github+json" },
  });
  if (!res.ok) throw new Error(`GitHub ${res.status}`);
  const r = await res.json();
  const d = {
    name: r.name,
    fullName: r.full_name,
    description: r.description,
    language: r.language,
    topics: r.topics || [],
    stars: r.stargazers_count,
    forks: r.forks_count,
    homepage: r.homepage,
    updated: r.pushed_at,
    url: r.html_url,
  };
  try { localStorage.setItem(key, JSON.stringify({ t: Date.now(), d })); } catch {}
  return d;
}

const prettyName = (s) => s.replace(/[-_]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

// Fetch GitHub data once; the text is picked per language when drawing
async function resolveProject(p) {
  const gh = parseGithub(p.github);
  let data = null, error = null;
  if (gh) {
    try { data = await fetchRepo(gh.owner, gh.repo); } catch (e) { error = e; }
  }
  return {
    raw: p,
    gh,
    data,
    error,
    featured: !!p.featured,
    github: p.github || "",
    demo: p.demo || data?.homepage || "",
    image: p.image || (gh ? `https://opengraph.githubassets.com/1/${gh.owner}/${gh.repo}` : ""),
    tags: p.tags?.length ? p.tags : [data?.language, ...(data?.topics || [])].filter(Boolean).slice(0, 6),
  };
}

const titleOf = (p) => tr(p.raw.title) || (p.data?.name && prettyName(p.data.name)) || (p.gh && prettyName(p.gh.repo)) || ui("untitled");
const descOf = (p) => tr(p.raw.description) || p.data?.description || "";

// ---------- Rendering ----------
function renderProfile() {
  document.documentElement.lang = current().locale || lang;
  document.title = `${PROFILE.name} — ${tr(PROFILE.role)}`;
  $("#brand").textContent = PROFILE.name;
  $("#name").textContent = PROFILE.name;
  $("#role").textContent = tr(PROFILE.role);
  $("#bio").textContent = tr(PROFILE.bio);
  $("#location").textContent = tr(PROFILE.location);
  $("#footer-text").textContent = `© ${new Date().getFullYear()} ${PROFILE.name}`;
  const photo = $("#photo");
  if (PROFILE.photo) { photo.src = PROFILE.photo; photo.alt = PROFILE.name; photo.hidden = false; }
  // Static text in index.html: <h2 data-i18n="projects">, <button data-i18n-label="close">
  document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = ui(el.dataset.i18n)));
  document.querySelectorAll("[data-i18n-label]").forEach((el) => el.setAttribute("aria-label", ui(el.dataset.i18nLabel)));

  // Links: the CV is the main action, the rest are secondary
  const L = PROFILE.links || {};
  const items = [
    L.cv && [ui("cv"), L.cv, true],
    L.github && ["GitHub", L.github],
    L.linkedin && ["LinkedIn", L.linkedin],
    L.email && [ui("email"), `mailto:${L.email}`],
  ].filter(Boolean);
  $("#links").innerHTML = items
    .map(([label, href, primary]) => `<a href="${esc(href)}"${primary ? ' class="primary"' : ""}${href.startsWith("mailto:") ? "" : ' target="_blank" rel="noopener"'}>${esc(label)}</a>`)
    .join("");

  updateThemeButton();

  // One button per language in translations.js (hidden if there is only one)
  const sw = $("#lang-switch");
  const codes = Object.keys(LANGUAGES);
  sw.hidden = codes.length < 2;
  sw.setAttribute("aria-label", ui("langSwitch"));
  sw.innerHTML = codes.map((code) => {
    const L = LANGUAGES[code];
    return `<button data-lang="${esc(code)}" lang="${esc(L.locale || code)}" title="${esc(L.name)}"
      aria-label="${esc(L.name)}" aria-pressed="${code === lang}" class="${code === lang ? "active" : ""}">${esc(L.label || code.toUpperCase())}</button>`;
  }).join("");

  renderCV();

  // Top bar links, in the same order as the (visible) sections
  $("#nav").setAttribute("aria-label", ui("sectionsNav"));
  $("#nav").innerHTML = sectionOrder()
    .map((id) => `<a href="#${esc(id)}">${esc(ui(id))}</a>`)
    .join("");
}

// ---------- Theme (light / dark) ----------
// The starting theme is set by a small script in index.html's <head>
function updateThemeButton() {
  const dark = document.documentElement.dataset.theme === "dark";
  const label = ui(dark ? "themeLight" : "themeDark");
  const btn = $("#theme-toggle");
  btn.setAttribute("aria-label", label);
  btn.title = label;
}

function toggleTheme() {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  localStorage.setItem("theme", next);
  updateThemeButton();
}

// ---------- Hero tiles ----------
function renderTiles() {
  $("#tiles").innerHTML = Array.from({ length: 16 }, (_, i) =>
    `<svg viewBox="0 0 100 100" style="--i:${(i % 4) + Math.floor(i / 4)}"><use href="#azulejo"/></svg>`
  ).join("");
}

// ---------- CV sections (data in cv.js) ----------
const sectionOrder = () =>
  (typeof SECTIONS !== "undefined" ? SECTIONS : ["projects", "experience", "education", "skills"])
    .filter((id) => document.getElementById(id) && !document.getElementById(id).hidden);

// "2023-02" → "Feb 2023" / "fev. 2023"
function fmtMonth(ym) {
  const [y, m] = String(ym).split("-").map(Number);
  if (!y) return "";
  if (!m) return String(y);
  return new Date(y, m - 1).toLocaleDateString(current().locale || lang, { month: "short", year: "numeric" });
}

function fmtRange(start, end) {
  if (!start && !end) return "";
  if (!end) return `${fmtMonth(start)} – ${ui("present")}`;
  return start ? `${fmtMonth(start)} – ${fmtMonth(end)}` : fmtMonth(end);
}

function timelineHTML(items, titleKey, orgKey) {
  return (items || []).map((it) => {
    const title = tr(it[titleKey]);
    const org = tr(it[orgKey]);
    const place = tr(it.place);
    const dates = fmtRange(it.start, it.end);
    const points = (it.points || []).map(tr).filter(Boolean);
    return `
      <article class="tl-item">
        <div class="tl-date">${esc(dates)}</div>
        <div class="tl-body">
          <h3>${esc(title)}${org ? `<span class="tl-org">${esc(org)}</span>` : ""}</h3>
          ${place ? `<p class="tl-place">${esc(place)}</p>` : ""}
          ${points.length ? `<ul>${points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}
          ${it.tags?.length ? `<div class="tags">${it.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>` : ""}
        </div>
      </article>`;
  }).join("");
}

function renderCV() {
  const exp = typeof EXPERIENCE !== "undefined" ? EXPERIENCE : [];
  const edu = typeof EDUCATION !== "undefined" ? EDUCATION : [];
  const skills = typeof SKILLS !== "undefined" ? SKILLS : [];

  $("#experience-list").innerHTML = timelineHTML(exp, "role", "org");
  $("#education-list").innerHTML = timelineHTML(edu, "degree", "school");
  $("#skills-list").innerHTML = skills.map((g) => `
    <div class="skill-row">
      <dt>${esc(tr(g.title))}</dt>
      <dd>${(g.items || []).map((s) => `<span class="chip">${esc(tr(s))}</span>`).join("")}</dd>
    </div>`).join("");

  // Put sections in the order of SECTIONS and hide the rest (or empty ones)
  const order = typeof SECTIONS !== "undefined" ? SECTIONS : ["projects", "experience", "education", "skills"];
  const counts = { projects: 1, experience: exp.length, education: edu.length, skills: skills.length };
  const main = $("#sections");
  main.querySelectorAll(":scope > .section").forEach((s) => (s.hidden = true));
  order.forEach((id) => {
    const s = document.getElementById(id);
    if (!s) return;
    s.hidden = !counts[id];
    main.appendChild(s);
  });
}

function thumbHTML(p, title) {
  // Placeholder sits behind the image and shows if there is no image or it fails to load
  const placeholder = `<div class="placeholder">${esc(title[0] || "?")}</div>`;
  const img = p.image ? `<img src="${esc(p.image)}" alt="" loading="lazy" onerror="this.remove()">` : "";
  return `<div class="thumb">${placeholder}${img}</div>`;
}

function cardHTML(p, i) {
  const d = p.data, title = titleOf(p), desc = descOf(p);
  // Stars / forks only when there are some; "★ 0" says nothing
  const bits = [
    d?.language && `<span><i class="dot" style="background:${LANG_COLORS[d.language] || "#999"}"></i>${esc(d.language)}</span>`,
    d?.stars > 0 && `<span>★ ${d.stars}</span>`,
    d?.forks > 0 && `<span>⑂ ${d.forks}</span>`,
  ].filter(Boolean);
  const meta = bits.length ? `<div class="meta">${bits.join("")}</div>` : "";
  return `
    <article class="card ${p.featured ? "featured" : ""}" tabindex="0" role="button" aria-haspopup="dialog" data-i="${i}">
      ${thumbHTML(p, title)}
      <div class="card-body">
        ${p.featured ? `<span class="badge">${esc(ui("featured"))}</span>` : ""}
        <h3>${esc(title)}</h3>
        ${desc ? `<p>${esc(desc)}</p>` : ""}
        ${meta}
        <div class="tags">${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
      </div>
    </article>`;
}

function previewHTML(p) {
  const d = p.data, title = titleOf(p), desc = descOf(p);
  const stats = d ? `
    <div class="pv-stats">
      ${d.language ? `<div><span>${ui("language")}</span><b>${esc(d.language)}</b></div>` : ""}
      <div><span>${ui("stars")}</span><b>★ ${d.stars}</b></div>
      <div><span>${ui("forks")}</span><b>⑂ ${d.forks}</b></div>
      ${d.updated ? `<div><span>${ui("updated")}</span><b>${new Date(d.updated).toLocaleDateString(current().locale || lang)}</b></div>` : ""}
    </div>` : "";
  const repoLine = p.gh ? `<p class="pv-repo">github.com/${esc(p.gh.owner)}/${esc(p.gh.repo)}</p>` : "";
  const ghBtn = p.github ? `<a class="btn primary" href="${esc(p.github)}" target="_blank" rel="noopener">${ui("viewGithub")}</a>` : "";
  const demoBtn = p.demo ? `<a class="btn" href="${esc(p.demo)}" target="_blank" rel="noopener">${ui("demo")}</a>` : "";

  return `
    ${p.image ? `<img class="pv-image" src="${esc(p.image)}" alt="${esc(ui("previewOf"))} ${esc(title)}" onerror="this.remove()">` : ""}
    <div class="pv-body">
      <h2>${esc(title)}</h2>
      ${repoLine}
      ${desc ? `<p class="desc">${esc(desc)}</p>` : ""}
      ${stats}
      <div class="tags">${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
      <div class="pv-actions">${ghBtn}${demoBtn}</div>
    </div>`;
}

// ---------- App ----------
let ordered = [];     // resolved projects, featured first
let activeTag = null; // current filter (null = all)
let openIndex = null; // project shown in the preview, if any

function drawFilters() {
  const counts = {};
  ordered.forEach((p) => p.tags.forEach((t) => (counts[t] = (counts[t] || 0) + 1)));
  const tags = Object.keys(counts).sort((a, b) => counts[b] - counts[a]).slice(0, 8);
  if (tags.length < 2) { $("#filters").innerHTML = ""; return; }
  $("#filters").innerHTML =
    `<button class="${activeTag ? "" : "active"}" data-tag="">${ui("all")}</button>` +
    tags.map((t) => `<button class="${t === activeTag ? "active" : ""}" data-tag="${esc(t)}">${esc(t)}</button>`).join("");
}

function drawGrid() {
  const list = activeTag ? ordered.filter((p) => p.tags.includes(activeTag)) : ordered;
  $("#grid").innerHTML = list.map((p) => cardHTML(p, ordered.indexOf(p))).join("") ||
    `<p style="color:var(--muted)">${esc(ui("empty"))}</p>`;
}

function drawAll() {
  renderProfile();
  drawFilters();
  drawGrid();
  if (openIndex !== null && $("#preview").open) $("#preview-body").innerHTML = previewHTML(ordered[openIndex]);
}

function setLang(l) {
  if (!LANGUAGES[l] || l === lang) return;
  lang = l;
  localStorage.setItem("lang", l);
  if (loaded) drawAll(); else renderProfile(); // keep the loading cards until GitHub data arrives
}

let loaded = false;

async function init() {
  renderTiles();
  renderProfile();
  const grid = $("#grid");

  // Skeleton cards while GitHub data loads
  grid.innerHTML = PROJECTS.map(() => `
    <article class="card loading"><div class="thumb"></div>
    <div class="card-body"><h3>Loading project</h3><p>Loading description text</p></div></article>`).join("");

  const projects = await Promise.all(PROJECTS.map(resolveProject));
  // Featured projects first, otherwise keep the order from projects.js
  ordered = projects.map((p, i) => ({ p, i }))
    .sort((a, b) => (b.p.featured ? 1 : 0) - (a.p.featured ? 1 : 0) || a.i - b.i)
    .map((x) => x.p);
  loaded = true;
  drawAll();

  $("#filters").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    activeTag = b.dataset.tag || null;
    drawFilters();
    drawGrid();
  });

  const open = (e) => {
    const card = e.target.closest(".card[data-i]");
    if (!card) return;
    openIndex = +card.dataset.i;
    $("#preview-body").innerHTML = previewHTML(ordered[openIndex]);
    $("#preview").showModal();
  };
  grid.addEventListener("click", open);
  grid.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(e); } });

  const dlg = $("#preview");
  dlg.addEventListener("click", (e) => { if (e.target === dlg || e.target.closest("[data-close]")) dlg.close(); });

  projects.filter((p) => p.error).forEach((p) => console.warn(`Could not load ${p.github}:`, p.error.message));
}

$("#theme-toggle").addEventListener("click", toggleTheme);

$("#lang-switch").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-lang]");
  if (b) setLang(b.dataset.lang);
});

init();
