const find = (selector) => document.querySelector(selector);
const search = find("input");
const plugins = find("select");
const categories = document.querySelectorAll("#categories button");
const cards = document.querySelectorAll("article");
const bundles = document.querySelectorAll(".bundle");
const dialog = find("dialog");
// Hook-only plugins have no cards. List them below the skills.
for (const bundle of bundles) {
  if (bundle.dataset.count === "0") find("#empty").before(bundle);
}
let category = "";

function filter() {
  const query = search.value.trim().toLowerCase();
  const matches = (item) =>
    (!category || item.dataset.category === category) &&
    (!plugins.value || item.dataset.plugin === plugins.value) &&
    [
      item.dataset.plugin,
      item.querySelector("h2").textContent,
      item.querySelector("p").textContent,
    ]
      .join(" ")
      .toLowerCase()
      .includes(query);
  let visible = 0;
  for (const card of cards) {
    card.hidden = !matches(card);
    if (!card.hidden) visible++;
  }
  for (const bundle of bundles) {
    bundle.hidden = plugins.value
      ? plugins.value !== bundle.dataset.plugin
      : bundle.dataset.count !== "0" || !matches(bundle);
    if (!bundle.hidden) visible++;
  }
  for (const button of categories) {
    button.setAttribute("aria-pressed", button.dataset.category === category);
  }
  find("#empty").hidden = visible > 0;
}

function selectPlugin(name) {
  category = "";
  plugins.value = name;
  search.value = "";
  filter();
  find(".tools").scrollIntoView({ block: "nearest" });
}

search.oninput = filter;
plugins.onchange = () => selectPlugin(plugins.value);
find("#empty button").onclick = () => selectPlugin("");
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
      button === button.parentElement.lastElementChild,
    );
  };
}

function install(item) {
  const skill = item?.querySelector("h2 button");
  const example = skill || find("article h2 button");
  find("#title").textContent = item
    ? skill?.title || item.dataset.plugin
    : "How to install";
  find("#description").textContent = item
    ? item.querySelector("p").textContent
    : "Choose Install on any skill for its commands. Here’s an example using " +
      example.textContent +
      ".";
  find("#single").hidden = !!item && !skill;
  find("#single span").textContent = example.textContent;
  find("dialog > .command span").textContent = (
    item || find("article")
  ).dataset.plugin;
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
    item.querySelector(".tag").onclick = () =>
      selectPlugin(item.dataset.plugin);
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
