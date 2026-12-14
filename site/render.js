const categories = {
  writing: "Writing",
  dev: "Development",
  ai: "AI",
  other: "Other",
};
const prompts = {
  "writing-revision": "Make this draft easier to skim.",
  "grill-me": "Find the gaps in my plan.",
  "polish-ui": "Review the spacing on this page.",
  "create-pr": "Open a pull request for my changes.",
  "anki-flashcards": "Turn my notes into flashcards.",
};

function escape(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function icon(id) {
  return `<svg aria-hidden="true"><use href="#${escape(id)}"/></svg>`;
}

function renderSkill(skill, github) {
  return `
                  <article data-slug="${escape(skill.slug)}">
                    <h2><button title="${escape(skill.name)}">${escape(skill.slug)}</button></h2>
                    <p>${escape(skill.description)}</p>
                    <button class="install">${icon("download")} Install skill</button>
                    <a hidden href="${github}/blob/main/${escape(skill.path)}">SKILL.md ${icon("arrow")}</a>
                  </article>`;
}

function renderPlugin(plugin, github) {
  const count = plugin.skills.length;
  const label = count
    ? `${count} skill${count === 1 ? "" : "s"}`
    : "Hooks only";
  return `
            <details class="bundle" data-plugin="${escape(plugin.name)}" data-category="${escape(plugin.category)}">
              <summary>
                <span class="name">
                  <strong>${escape(plugin.name)}</strong>
                  <span class="count">${label}</span>
                </span>
                <span class="description">${escape(plugin.description)}</span>
                ${icon("chevron")}
              </summary>
              <footer>
                <button class="install">${icon("download")} Install plugin</button>
                <a href="${github}/tree/main/${escape(plugin.dir)}">Source ${icon("arrow")}</a>
                <span>${escape(categories[plugin.category])}</span>
              </footer>
              <div class="skills">
                ${plugin.skills.map((skill) => renderSkill(skill, github)).join("")}
              </div>
            </details>`;
}

function renderExamples(skills) {
  const examples = Object.entries(prompts).filter(([slug]) =>
    skills.some((skill) => skill.slug === slug),
  );
  if (!examples.length) return "";
  return `
        <div class="examples">
          <div aria-live="polite">
            ${examples
              .map(
                ([slug, prompt], i) => `
              <button data-example="${escape(slug)}" ${i ? "hidden" : ""}>
                <em>“${escape(prompt)}”</em>
                <code>→ /${escape(slug)}</code>
              </button>`,
              )
              .join("")}
          </div>
          ${
            examples.length > 1
              ? `
            <button id="next" aria-label="Next example" title="Next example">
              <span>1 / ${examples.length}</span>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18m-7-7 7 7-7 7"/></svg>
            </button>`
              : ""
          }
        </div>`;
}

export function render(market, plugins, skills) {
  const repo = escape(market.owner.name) + "/skills";
  const github = "https://github.com/" + repo;
  const filters = Object.entries({ "": "All plugins", ...categories })
    .map(([key, label]) => {
      const count = plugins.filter(
        (plugin) => !key || plugin.category === key,
      ).length;
      return `
            <button data-category="${key}" aria-pressed="${!key}">
              ${icon(key || "grid")} ${label}
              <small>${count}</small>
            </button>`;
    })
    .join("");
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Agent Skills · Plugin and skill directory</title>
  <link rel="stylesheet" href="./style.css">
  <script defer src="./catalog.js"></script>
</head>
<body>
  <svg xmlns="http://www.w3.org/2000/svg" class="sprites" aria-hidden="true">
    <symbol id="writing" viewBox="0 0 24 24"><path d="m4 16 13-13 4 4-13 13-5 1zM14 6l4 4"/></symbol>
    <symbol id="dev" viewBox="0 0 24 24"><path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16"/></symbol>
    <symbol id="ai" viewBox="0 0 24 24"><path d="M10 4Q10 13 2 13q8 0 8 9 0-9 8-9-8 0-8-9ZM18 2v6m-3-3h6"/></symbol>
    <symbol id="other" viewBox="0 0 24 24"><circle cx="6" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="18" cy="12" r="1"/></symbol>
    <symbol id="chevron" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></symbol>
    <symbol id="book" viewBox="0 0 24 24"><path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/></symbol>
    <symbol id="arrow" viewBox="0 0 24 24"><path d="M5 19 19 5M6 5h13v13"/></symbol>
    <symbol id="grid" viewBox="0 0 24 24"><path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/></symbol>
    <symbol id="list" viewBox="0 0 24 24"><path d="M3 5h1m4 0h13M3 12h1m4 0h13M3 19h1m4 0h13"/></symbol>
    <symbol id="box" viewBox="0 0 24 24"><path d="M12 2 2 7.5v10L12 23l10-5.5v-10zM2 7.5 12 13l10-5.5M12 13v10M7 5l10 5.5"/></symbol>
    <symbol id="download" viewBox="0 0 24 24"><path d="M12 3v12m-5-5 5 5 5-5M3 15v5h18v-5"/></symbol>
    <symbol id="copy" viewBox="0 0 24 24"><rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V3H3v12h2"/></symbol>
  </svg>
  <header><nav>
    <a class="brand" href="./"><svg viewBox="0 0 26 24" aria-hidden="true"><path d="M2 3v18M7 3v18M12 3v18M17 4l6 16"/></svg> Library</a>
    <button id="guide">${icon("book")} How to install</button>
    <a href="${github}"><svg viewBox="0 0 24 24" style="fill:currentColor;stroke:none" aria-hidden="true"><path d="M12 0a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.3c-3.3.7-4-1.4-4-1.4-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.3 1.9 1.3 1 1.9 2.8 1.4 3.5 1 .1-.7.4-1.2.8-1.5-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.3-3.2-.2-.3-.6-1.6.1-3.2 0 0 1-.3 3.3 1.2a12 12 0 0 1 6 0C17.4 4.7 18.4 5 18.4 5c.7 1.6.3 2.9.1 3.2.8.8 1.3 1.9 1.3 3.2 0 4.7-2.8 5.7-5.5 6 .5.4.9 1.2.9 2.4v3c0 .3.2.7.8.6A12 12 0 0 0 12 0"/></svg> GitHub ${icon("arrow")}</a>
  </nav></header>
  <main>
    <section class="hero">
      <div>
        <h1>Agent Skills</h1>
        <p>Browse <b>${skills.length} skills</b> across <b>${plugins.length} plugins</b> for coding agents.</p>
      </div>
      ${renderExamples(skills)}
    </section>
    <div class="tools">
      <label class="search">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
        <input type="search" aria-label="Search skills and plugins" placeholder="Search skills or plugins…">
        <kbd>/</kbd>
      </label>
      <label class="plugins">${icon("box")}
        <select aria-label="Filter by plugin">
          <option value="">All plugins</option>
          ${plugins
            .map(
              ({ name }) => `
            <option value="${escape(name)}">${escape(name)}</option>`,
            )
            .join("")}
        </select>
      </label>
    </div>
    <div class="directory">
      <aside>
        <h2>Categories</h2>
        <div id="categories">
          ${filters}
        </div>
      </aside>
      <section aria-labelledby="results-title">
        <div class="filters">
          <h2 id="results-title" aria-live="polite">Plugins <span>${plugins.length}</span></h2>
          <div class="views" hidden>
            ${["list", "grid"]
              .map(
                (view) => `
              <button aria-label="Show skills in a ${view}" title="Skill ${view}" aria-pressed="${view === "list"}">${icon(view)}</button>`,
              )
              .join("")}
          </div>
          <button id="expand" aria-controls="results">Expand all</button>
        </div>
        <div id="results" class="list">
          ${plugins.map((plugin) => renderPlugin(plugin, github)).join("")}
        </div>
        <p id="empty" hidden>No matches. <button>Clear filters</button></p>
      </section>
    </div>
  </main>
  <dialog aria-labelledby="title">
    <form method="dialog"><button aria-label="Close">×</button></form>
    <h2 id="title"></h2>
    <p id="description"></p>
    <div id="single">
      <h3>Individual skill</h3>
      <p>Run in your terminal. This skips plugin hooks.</p>
      <div class="command"><code>npx skills add ${repo} --skill <span></span></code><button aria-label="Copy skill command">${icon("copy")}</button></div>
    </div>
    <h3>Full plugin</h3>
    <p>In Claude Code, add the marketplace once, then install the plugin.</p>
    <div class="command"><code>/plugin marketplace add ${repo}</code><button aria-label="Copy marketplace command">${icon("copy")}</button></div>
    <div class="command"><code>/plugin install <span></span>@${escape(market.name)}</code><button aria-label="Copy plugin command">${icon("copy")}</button></div>
    <output></output>
    <div id="source"></div>
  </dialog>
</body>
</html>
`;
}
