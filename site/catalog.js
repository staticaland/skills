const find = (selector) => document.querySelector(selector);
const search = find("input");
const plugins = find("select");
const categories = document.querySelectorAll("#categories button");
const cards = document.querySelectorAll("article");
const bundles = [...document.querySelectorAll(".bundle")];
const dialog = find("dialog");
const expand = find("#expand");
let category = "";
let savedOpen;

function updateExpand() {
  const visible = bundles.filter((bundle) => !bundle.hidden);
  expand.disabled = !visible.length;
  expand.textContent =
    visible.length && visible.every((bundle) => bundle.open)
      ? "Collapse all"
      : "Expand all";
}
expand.onclick = () => {
  const visible = bundles.filter((bundle) => !bundle.hidden);
  const open = visible.some((bundle) => !bundle.open);
  for (const bundle of visible) bundle.open = open;
  updateExpand();
};
for (const bundle of bundles) bundle.ontoggle = updateExpand;

function filter() {
  const query = search.value.trim().toLowerCase();
  // Search and plugin selection temporarily reveal results.
  const reveal = query || plugins.value;
  if (reveal && !savedOpen) {
    savedOpen = new Set(bundles.filter((bundle) => bundle.open));
  }
  for (const bundle of bundles) {
    const { plugin, category: group } = bundle.dataset;
    const wholePlugin = plugin.toLowerCase().includes(query);
    const skills = [...bundle.querySelectorAll("article")];
    for (const skill of skills) {
      const text = [
        skill.dataset.slug,
        skill.querySelector("button").title,
        skill.querySelector("p").textContent,
      ]
        .join(" ")
        .toLowerCase();
      skill.hidden = !wholePlugin && !text.includes(query);
    }
    const skillMatch = skills.some((skill) => !skill.hidden);
    const descriptionMatch = bundle
      .querySelector(".description")
      .textContent.toLowerCase()
      .includes(query);
    if (!skillMatch && descriptionMatch) {
      for (const skill of skills) skill.hidden = false;
    }
    const matches = wholePlugin || skillMatch || descriptionMatch;
    bundle.hidden =
      !matches ||
      (category && category !== group) ||
      (plugins.value && plugins.value !== plugin);
    if (reveal) bundle.open = !bundle.hidden;
    else if (savedOpen) bundle.open = savedOpen.has(bundle);
  }
  if (!reveal) savedOpen = null;
  for (const button of categories) {
    button.setAttribute("aria-pressed", button.dataset.category === category);
  }
  const visible = bundles.filter((bundle) => !bundle.hidden);
  const total = visible.length;
  find(".views").hidden = !visible.some(
    (bundle) => bundle.querySelectorAll("article:not([hidden])").length > 1,
  );
  find("#results-title span").textContent = total;
  find("#empty").hidden = total > 0;
  updateExpand();
}

search.oninput = filter;
plugins.onchange = () => {
  category = "";
  search.value = "";
  filter();
};
find("#empty button").onclick = () => {
  plugins.value = "";
  plugins.onchange();
};
for (const button of categories) {
  button.onclick = () => {
    category = button.dataset.category;
    plugins.value = "";
    filter();
  };
}
document.onkeydown = (event) => {
  if (event.key === "/" && event.target !== search && !dialog.open) {
    event.preventDefault();
    search.focus();
  }
};
for (const button of document.querySelectorAll(".views button")) {
  button.onclick = () => {
    for (const view of button.parentElement.children) {
      view.setAttribute("aria-pressed", view === button);
    }
    find("#results").classList.toggle(
      "list",
      button === button.parentElement.firstElementChild,
    );
  };
}

function install(item) {
  const skill = item?.matches("article") && item.querySelector("h2 button");
  const example = skill || find("article h2 button");
  find("#title").textContent = item
    ? skill?.title || item.dataset.plugin
    : "How to install";
  find("#description").textContent = item
    ? item.querySelector(skill ? "p" : ".description").textContent
    : "Choose Install on any skill for its commands. Here’s an example using " +
      example.textContent +
      ".";
  find("#single").hidden = !!item && !skill;
  find("#single span").textContent = example.textContent;
  find("dialog > .command span").textContent = (
    item || find("article")
  ).closest(".bundle").dataset.plugin;
  find("#source").replaceChildren();
  if (item) {
    const link = item.querySelector("a").cloneNode(true);
    link.hidden = false;
    find("#source").append(link);
  }
  find("output").textContent = "";
  dialog.showModal();
  dialog.scrollTop = 0;
}
const examples = [...document.querySelectorAll("[data-example]")];
for (const example of examples) {
  example.onclick = () =>
    install(
      [...cards].find((card) => card.dataset.slug === example.dataset.example),
    );
}
if (find("#next")) {
  find("#next").onclick = () => {
    const index = examples.findIndex((example) => !example.hidden);
    examples[index].hidden = true;
    const next = (index + 1) % examples.length;
    examples[next].hidden = false;
    find("#next span").textContent = `${next + 1} / ${examples.length}`;
  };
}

find("#guide").onclick = () => install();
for (const item of [...cards, ...bundles]) {
  item.querySelector(".install").onclick = () => install(item);
  if (item.matches("article")) {
    item.querySelector("h2 button").onclick = () => install(item);
  }
}
for (const button of dialog.querySelectorAll(".command button")) {
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(
        button.previousElementSibling.textContent,
      );
      find("output").textContent = "Command copied";
    } catch {
      window.getSelection().selectAllChildren(button.previousElementSibling);
      find("output").textContent = "Copy the selected command manually.";
    }
  };
}
filter();
