// Renders the portfolio from PROFILE and PROJECTS (defined in projects.js).
// You normally don't need to edit this file.

const CACHE_HOURS = 12; // GitHub data is cached in the browser to stay under the API rate limit

const LANG_COLORS = {
  JavaScript: "#f1e05a", TypeScript: "#3178c6", Python: "#3572A5", Java: "#b07219",
  PHP: "#4F5D95", "C#": "#178600", "C++": "#f34b7d", C: "#555555", Go: "#00ADD8",
  Rust: "#dea584", Kotlin: "#A97BFF", Swift: "#F05138", Dart: "#00B4AB", Ruby: "#701516",
  HTML: "#e34c26", CSS: "#563d7c", Vue: "#41b883", Shell: "#89e051", "Jupyter Notebook": "#DA5B0B",
};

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

// Merge hand-written fields over GitHub data
async function resolveProject(p) {
  const gh = parseGithub(p.github);
  let data = null, error = null;
  if (gh) {
    try { data = await fetchRepo(gh.owner, gh.repo); } catch (e) { error = e; }
  }
  const tags = p.tags?.length ? p.tags
    : [data?.language, ...(data?.topics || [])].filter(Boolean).slice(0, 6);
  return {
    ...p,
    gh,
    data,
    error,
    title: p.title || data?.name && prettyName(data.name) || (gh && prettyName(gh.repo)) || "Untitled",
    description: p.description || data?.description || "",
    demo: p.demo || data?.homepage || "",
    image: p.image || (gh ? `https://opengraph.githubassets.com/1/${gh.owner}/${gh.repo}` : ""),
    tags,
  };
}

// ---------- Rendering ----------
function renderProfile() {
  document.title = `${PROFILE.name} — Portfolio`;
  $("#name").textContent = PROFILE.name;
  $("#role").textContent = PROFILE.role;
  $("#bio").textContent = PROFILE.bio;
  $("#location").textContent = PROFILE.location || "";
  $("#footer-name").textContent = PROFILE.name;
  $("#year").textContent = new Date().getFullYear();

  const L = PROFILE.links || {};
  const items = [
    L.github && ["GitHub", L.github],
    L.linkedin && ["LinkedIn", L.linkedin],
    L.email && ["Email", `mailto:${L.email}`],
    L.cv && ["Download CV", L.cv],
  ].filter(Boolean);
  $("#links").innerHTML = items
    .map(([label, href]) => `<a href="${esc(href)}" target="_blank" rel="noopener">${label}</a>`)
    .join("");
}

function thumbHTML(p) {
  // Placeholder sits behind the image and shows if there is no image or it fails to load
  const placeholder = `<div class="placeholder">${esc(p.title[0] || "?")}</div>`;
  const img = p.image ? `<img src="${esc(p.image)}" alt="" loading="lazy" onerror="this.remove()">` : "";
  return `<div class="thumb">${placeholder}${img}${p.featured ? '<span class="badge">Featured</span>' : ""}</div>`;
}

function cardHTML(p, i) {
  const d = p.data;
  const meta = d ? `
    <div class="meta">
      ${d.language ? `<span><i class="dot" style="background:${LANG_COLORS[d.language] || "#999"}"></i>${esc(d.language)}</span>` : ""}
      <span>★ ${d.stars}</span>
      <span>⑂ ${d.forks}</span>
    </div>` : "";
  return `
    <article class="card ${p.featured ? "featured" : ""}" tabindex="0" data-i="${i}">
      ${thumbHTML(p)}
      <div class="card-body">
        <h3>${esc(p.title)}</h3>
        ${p.description ? `<p>${esc(p.description)}</p>` : ""}
        ${meta}
        <div class="tags">${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
      </div>
    </article>`;
}

function openPreview(p) {
  const d = p.data;
  const stats = d ? `
    <div class="pv-stats">
      ${d.language ? `<div><span>Language</span><b>${esc(d.language)}</b></div>` : ""}
      <div><span>Stars</span><b>★ ${d.stars}</b></div>
      <div><span>Forks</span><b>⑂ ${d.forks}</b></div>
      ${d.updated ? `<div><span>Last update</span><b>${new Date(d.updated).toLocaleDateString()}</b></div>` : ""}
    </div>` : "";
  const repoLine = p.gh ? `<p class="pv-repo">github.com/${esc(p.gh.owner)}/${esc(p.gh.repo)}</p>` : "";
  const ghBtn = p.github ? `<a class="btn primary" href="${esc(p.github)}" target="_blank" rel="noopener">View on GitHub</a>` : "";
  const demoBtn = p.demo ? `<a class="btn" href="${esc(p.demo)}" target="_blank" rel="noopener">Live demo ↗</a>` : "";

  $("#preview-body").innerHTML = `
    ${p.image ? `<img class="pv-image" src="${esc(p.image)}" alt="Preview of ${esc(p.title)}" onerror="this.remove()">` : ""}
    <div class="pv-body">
      <h2>${esc(p.title)}</h2>
      ${repoLine}
      ${p.description ? `<p class="desc">${esc(p.description)}</p>` : ""}
      ${stats}
      <div class="tags">${p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
      <div class="pv-actions">${ghBtn}${demoBtn}</div>
    </div>`;
  $("#preview").showModal();
}

function renderFilters(projects, onPick) {
  const counts = {};
  projects.forEach((p) => p.tags.forEach((t) => (counts[t] = (counts[t] || 0) + 1)));
  const tags = Object.keys(counts).sort((a, b) => counts[b] - counts[a]).slice(0, 8);
  if (tags.length < 2) { $("#filters").innerHTML = ""; return; }
  $("#filters").innerHTML = ["All", ...tags]
    .map((t, i) => `<button class="${i === 0 ? "active" : ""}" data-tag="${esc(t)}">${esc(t)}</button>`)
    .join("");
  $("#filters").onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    $("#filters").querySelectorAll("button").forEach((x) => x.classList.toggle("active", x === b));
    onPick(b.dataset.tag === "All" ? null : b.dataset.tag);
  };
}

async function init() {
  renderProfile();
  const grid = $("#grid");

  // Skeleton cards while GitHub data loads
  grid.innerHTML = PROJECTS.map(() => `
    <article class="card loading"><div class="thumb"></div>
    <div class="card-body"><h3>Loading project</h3><p>Loading description text</p></div></article>`).join("");

  const projects = await Promise.all(PROJECTS.map(resolveProject));
  // Featured projects first, otherwise keep the order from projects.js
  const ordered = projects.map((p, i) => ({ p, i })).sort((a, b) => (b.p.featured ? 1 : 0) - (a.p.featured ? 1 : 0) || a.i - b.i).map((x) => x.p);

  const draw = (tag) => {
    const list = tag ? ordered.filter((p) => p.tags.includes(tag)) : ordered;
    grid.innerHTML = list.map((p) => cardHTML(p, ordered.indexOf(p))).join("") ||
      `<p style="color:var(--muted)">No projects yet — add some in <code>projects.js</code>.</p>`;
  };
  draw(null);
  renderFilters(ordered, draw);

  const open = (e) => {
    const card = e.target.closest(".card[data-i]");
    if (card) openPreview(ordered[+card.dataset.i]);
  };
  grid.addEventListener("click", open);
  grid.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(e); } });

  const dlg = $("#preview");
  dlg.addEventListener("click", (e) => { if (e.target === dlg || e.target.closest("[data-close]")) dlg.close(); });

  projects.filter((p) => p.error).forEach((p) => console.warn(`Could not load ${p.github}:`, p.error.message));
}

init();
