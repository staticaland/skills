import {
  copyFileSync,
  globSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { basename, dirname, join } from "node:path";
import { parse } from "yaml";
import { render } from "./render.js";

const root = dirname(import.meta.dirname);
const read = (path) => readFileSync(join(root, path), "utf8");
const market = JSON.parse(read(".claude-plugin/marketplace.json"));

function readSkill(path) {
  const header = read(path).match(/^---\r?\n([\s\S]*?)^---\s*$/m);
  if (!header || header.index !== 0)
    throw new Error(`Missing frontmatter in ${path}`);
  const { name, description } = parse(header[1]);
  if (typeof name !== "string" || typeof description !== "string") {
    throw new Error(`Missing name or description in ${path}`);
  }
  // The CLI uses the directory slug even when the display name has spaces.
  return {
    slug: basename(dirname(path)),
    name,
    description: description.trim(),
    path,
  };
}

const plugins = market.plugins
  .map(({ source, category }) => {
    const dir = source.replace(/^\.\//, "");
    const { name, description } = JSON.parse(
      read(`${dir}/.claude-plugin/plugin.json`),
    );
    const skills = globSync(`${dir}/skills/*/SKILL.md`, { cwd: root })
      .sort()
      .map(readSkill);
    return { name, description, category, dir, skills };
  })
  .sort((a, b) => a.name.localeCompare(b.name, "en"));

const skills = plugins.flatMap((plugin) => plugin.skills);
const page = render(market, plugins, skills);
const output = join(root, "_site");
mkdirSync(output, { recursive: true });
for (const file of ["style.css", "catalog.js"]) {
  copyFileSync(join(import.meta.dirname, file), join(output, file));
}
writeFileSync(join(output, "index.html"), page);
console.log(
  `Built ${skills.length} skills from ${plugins.length} plugins in _site/`,
);
