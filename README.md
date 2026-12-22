# Skills

Skills and hooks for Claude Code, distributed as a marketplace of small,
single-purpose plugins. Install only the plugins you want - each one is an
independent bundle.

## Install

Add the marketplace, then install individual plugins:

```text
/plugin marketplace add staticaland/skills
/plugin install prose@staticaland-skills
/plugin install toolchain@staticaland-skills
```

The catalog below lists every plugin. Each one installs on its own, so you take
the ones you want and leave the rest.

To install an individual skill in another supported agent, use its name with
the skills CLI:

```bash
npx skills add staticaland/skills --skill writing-revision
```

Each plugin README lists the command for every available skill. Hooks need the
plugin install above, because the skills CLI skips them.

Each plugin also has a `plugin.json` manifest at its root per the
[Agent Plugins](https://agent-plugins.org/) specification, and its skills
follow the [Agent Skills](https://agentskills.io/) format, so any client that
supports those specifications can install the plugins too.

To upload a plugin to Claude or ChatGPT as a custom plugin, download its ZIP
from the plugin's latest [GitHub release](https://github.com/staticaland/skills/releases),
then upload it:

- **Claude**: in [Customize > Plugins](https://claude.ai/customize/plugins),
  select **Add** > **Upload plugin** and choose
  `<plugin>-<version>-claude.zip`.
- **ChatGPT**: in [Skills](https://chatgpt.com/skills), select **Create** >
  **Upload from your computer** and choose `<plugin>-<version>-chatgpt.zip`.

## Invoke a skill

A skill installed through a plugin is named `plugin-name:skill-name`, where the
skill name is the one the catalog below lists. Each client has its own sigil
for invoking it:

- **Claude Code**: type `/prose:unslop`.
- **Codex**: type `$prose:unslop`. Codex also lists every installed skill when
  you run `/skills` and inserts the mention for the one you pick.

A skill installed on its own with the skills CLI has no plugin prefix, so the
same skill is:

- **Claude Code**: `/unslop`.
- **Codex**: `$unslop`.

## Plugins

### `writing`

#### [prose](./plugins/prose/README.md)

Revise prose for clarity and busy readers, add sourced footnotes, strip
references the reader cannot see, cut AI tells from any writing, and lint
Markdown with Vale.

- **[writing-revision](./plugins/prose/skills/writing-revision/SKILL.md)**
  (skill) - Makes text clear, scannable, and action-oriented for busy
  readers.
- **[Auto-cite Factual Claims](./plugins/prose/skills/auto-cite-factual-claims/SKILL.md)**
  (skill) - Finds web sources for the factual claims a document rests
  on and adds them as Markdown footnotes.
- **[standalone](./plugins/prose/skills/standalone/SKILL.md)** (skill) -
  Strips references the reader cannot see - "as discussed", "the old
  handler" - from prose and code comments.
- **[unslop](./plugins/prose/skills/unslop/SKILL.md)** (skill) - Cuts AI
  tells from any writing and adds human voice.
- **Vale lint** (hook) - Runs [Vale](https://vale.sh/) on Markdown files
  after Claude writes or edits them. Requires the `vale` CLI.

#### [norsk](./plugins/norsk/README.md)

Write and revise documentation in controlled technical Norwegian -
klarspråk per NS-ISO 24495-1 with ASD-STE100 principles.

- **[Kontrollert norsk](./plugins/norsk/skills/kontrollert-norsk/SKILL.md)**
  (skill) - Writes or revises documentation in controlled technical
  Norwegian (klarspråk per NS-ISO 24495-1 with ASD-STE100 principles).

#### [plain-language](./plugins/plain-language/README.md)

Restate a message in plain human language, or ask for a re-pitch when it
does not make sense.

- **[bro](./plugins/plain-language/skills/bro/SKILL.md)** (skill) -
  Restates the last message in plain human language, with no jargon.
- **[wait-what](./plugins/plain-language/skills/wait-what/SKILL.md)**
  (skill) - Asks for a re-pitch of the last message, in Simplified
  Technical English and the project's own domain terms.

<!-- vale Vale.Terms = NO -->
<!-- `vale` and `vale-alerts` below are the plugin and skill names. -->

#### [vale](./plugins/vale/README.md)

Act on Vale alerts like an editor: rewrite the sentence or suppress the one
rule, and keep the vocabulary to real spelling needs.

- **[vale-alerts](./plugins/vale/skills/vale-alerts/SKILL.md)** (skill) -
  Gives each [Vale](https://vale.sh/) alert a verdict - rewrite or suppress -
  and separates spelling allowlist entries from terms that belong in
  backticks.

<!-- vale Vale.Terms = YES -->

#### [slack](./plugins/slack/README.md)

Write Slack messages in Slack's own markup: single-asterisk bold, hyphen lists,
and no headings or tables.

- **[slack-messages](./plugins/slack/skills/slack-messages/SKILL.md)** (skill) -
  Writes a message to paste into Slack, in Slack's markup instead of standard
  Markdown, inside one code block to copy.

### `dev`

#### [pull-requests](./plugins/pull-requests/README.md)

Open a GitHub pull request from the repository's own template, manage stacked
branches and pull requests with gh-stack, and attach images and videos to
issues and pull requests.

- **[create-pr](./plugins/pull-requests/skills/create-pr/SKILL.md)**
  (skill) - Opens a GitHub pull request with `gh`, filling the skill's PR
  template.
- **[gh-attach](./plugins/pull-requests/skills/gh-attach/SKILL.md)** (skill) -
  Uploads an image or video with the `gh --attach` flag and places it where it
  should render in the body of an issue or pull request, or in one of their
  comments.
- **[gh-stack](./plugins/pull-requests/skills/gh-stack/SKILL.md)**
  (skill) - Manages stacked branches and pull requests with the
  [gh-stack](https://github.com/github/gh-stack) GitHub CLI extension: create,
  view, push, submit, sync, rebase, merge, and check out a stack.
- **pr-create guard** (hook) - Blocks a direct
  `gh pr create` and tells Claude to invoke the create-pr skill
  instead. Other `git` and `gh` commands are untouched.
- **AI-assistance notice** (hook) - Requires the body of a `gh pr create`,
  `gh pr edit`, `gh issue create`, or `gh issue edit` to end with the line
  `**<sub>AI assisted 🤖</sub>**`. Denies the call and
  quotes the line until the body has it. The create-pr skill adds it for
  you.

#### [conventional-comments](./plugins/conventional-comments/README.md)

Post inline review comments on a GitHub pull request in the
[Conventional Comments](https://conventionalcomments.org) format, with
`suggestion` blocks for concrete replacements.

- **[conventional-comments](./plugins/conventional-comments/skills/conventional-comments/SKILL.md)**
  (skill) - Writes each comment as a label, a decoration, a subject, and a
  sourced discussion with a `suggestion` block.

#### [github-actions](./plugins/github-actions/README.md)

Run GitHub Actions workflow steps in parallel, replace repeated workflow
configuration with YAML anchors, and name every workflow, job, and step.

- **[parallel-steps](./plugins/github-actions/skills/parallel-steps/SKILL.md)**
  (skill) - Makes GitHub Actions workflow steps run in parallel with the
  `background`, `wait`, `cancel`, and `parallel` keywords, written in ASD-STE100
  Simplified Technical English.
- **[yaml-anchors](./plugins/github-actions/skills/yaml-anchors/SKILL.md)**
  (skill) - Finds the configuration a workflow writes twice in the same file and
  replaces the identical copies with YAML anchors and aliases.
- **[workflow-names](./plugins/github-actions/skills/workflow-names/SKILL.md)**
  (skill) - Checks that every GitHub Actions workflow, job, and step has a
  name, and writes the missing ones in imperative, sentence-case style.

#### [pinact](./plugins/pinact/README.md)

Pin every GitHub Actions reference to a commit SHA with pinact after the agent
writes or edits a workflow file.

- **pinact** (hook) - Runs [pinact](https://github.com/suzuki-shunsuke/pinact)
  on a workflow or action file after Claude writes or edits it. It also updates
  every action to its latest release. Requires the `pinact` CLI.

#### [dependencies](./plugins/dependencies/README.md)

Harden how dependencies arrive with cooldowns, Renovate, frozen installs, and
denied install scripts, and adopt barely used ones into the repo.

- **[dependency-cooldown](./plugins/dependencies/skills/dependency-cooldown/SKILL.md)**
  (skill) - Sets up a minimum release age across the package managers and
  update bots a project uses, so a compromised release is caught before it
  resolves. Per-ecosystem references from
  [cooldowns.dev](https://cooldowns.dev/).
- **[Renovate setup](./plugins/dependencies/skills/renovate-setup/SKILL.md)**
  (skill) - Configures Renovate with a minimum release age of seven days and
  immutable updates through lock files, integrity hashes, action SHAs, and
  image digests.
- **[frozen-install](./plugins/dependencies/skills/frozen-install/SKILL.md)**
  (skill) - Rewrites resolving install commands as frozen ones
  (`npm ci`, `uv sync --locked`) at every site meant to
  reproduce a lockfile - CI, image builds, task runners, docs -
  and proves the lockfile check fails when the lockfile drifts.
- **[install-scripts](./plugins/dependencies/skills/install-scripts/SKILL.md)**
  (skill) - Denies dependency install scripts by default
  (`ignore-scripts`, `uv sync --no-build`), then allowlists by
  name the packages that build something, and proves a fresh install runs
  nothing else.
- **[adopt-small-dependencies](./plugins/dependencies/skills/adopt-small-dependencies/SKILL.md)**
  (skill) - Finds dependencies the repo uses for a function or two, then
  copies that code in with its source and licence, keeping the same interface
  so calling code stays the same, and drops the dependency.

#### [toolchain](./plugins/toolchain/README.md)

Pin a project's tools to a mise toolchain, and run Git hooks with prek.

- **[mise-setup](./plugins/toolchain/skills/mise-setup/SKILL.md)**
  (skill) - Inventories the tools a project already uses across CI,
  containers, task runners, and per-language version files, then pins each one
  to a [mise](https://mise.jdx.dev/) backend and version in a committed
  `mise.toml` with a lockfile.
- **[prek](./plugins/toolchain/skills/prek/SKILL.md)** (skill) - Sets up
  and runs Git hooks with [prek](https://prek.j178.dev/), the Rust drop-in
  alternative to pre-commit: workspace mode, built-in hooks, and shared
  toolchains.

#### [grilling](./plugins/grilling/README.md)

Grill a plan until its design tree holds, and write the outcome up as domain
terms and architecture decisions.

- **[grilling](./plugins/grilling/skills/grilling/SKILL.md)** (skill) -
  Interviews you about a plan, decision, or idea, mapping it as a design tree
  and attacking each branch until the thinking holds.
- **[grill-me](./plugins/grilling/skills/grill-me/SKILL.md)** (skill) -
  Starts a grilling session on the plan or design at hand.
- **[grill-with-docs](./plugins/grilling/skills/grill-with-docs/SKILL.md)**
  (skill) - Starts a grilling session that writes the outcome up as ADRs
  and domain terms while it runs.
- **[domain-modeling](./plugins/grilling/skills/domain-modeling/SKILL.md)**
  (skill) - Pins down the words a project uses for its domain in a
  `CONTEXT.md`, and records the decisions behind them as ADRs.

#### [fresh-eyes](./plugins/fresh-eyes/README.md)

<!-- vale Skills.WeakVerbs = NO -->
<!-- "look at ... with fresh eyes" is the skill's own idiom. -->

Look at a module with fresh eyes and keep the simplest redesigns that survive
its constraints.

<!-- vale Skills.WeakVerbs = YES -->

- **[fresh-eyes](./plugins/fresh-eyes/skills/fresh-eyes/SKILL.md)**
  (skill) - Ignores how a module, config, workflow, or design currently
  works, proposes the simplest design that could serve the same purpose, and
  keeps the proposals that survive the constraints that shaped the current one.

#### [polish-ui](./plugins/polish-ui/README.md)

Review a UI for visual polish and fix the alignment, spacing, grouping,
typography, emphasis, and colour issues it finds.

- **[polish-ui](./plugins/polish-ui/skills/polish-ui/SKILL.md)** (skill) -
  Checks a page, component, or screenshot against a list of visual-polish
  criteria, from alignment and overflow to visual weight and the squint test,
  then names and fixes each issue.

#### [power-prompts](./plugins/power-prompts/README.md)

One-sentence prompts that change how the agent attacks a problem, each a skill
you invoke by name.

<!-- vale ai-tells.FillerIntensifier = NO -->
<!-- The prompts are quoted verbatim. -->

- **[abstract-thinking](./plugins/power-prompts/skills/abstract-thinking/SKILL.md)**
  (skill) - "Exercise abstract thinking when considering this task."
- **[irreducible-constraints](./plugins/power-prompts/skills/irreducible-constraints/SKILL.md)**
  (skill) - "Reduce this problem to its irreducible constraints and rebuild it
  from zero."
- **[principal-architect](./plugins/power-prompts/skills/principal-architect/SKILL.md)**
  (skill) - "What would a principal architect immediately rewrite before even
  starting this?"
- **[day-one-test](./plugins/power-prompts/skills/day-one-test/SKILL.md)**
  (skill) - "Design the single test that breaks this design on day one."
- **[make-it-disappear](./plugins/power-prompts/skills/make-it-disappear/SKILL.md)**
  (skill) - "What higher-level abstraction would make this entire problem
  disappear?"
- **[implicit-state-machines](./plugins/power-prompts/skills/implicit-state-machines/SKILL.md)**
  (skill) - "Find all of the implicit state machines in this app."
- **[unenforced-invariants](./plugins/power-prompts/skills/unenforced-invariants/SKILL.md)**
  (skill) - "Find every invariant this app relies on but doesn't explicitly
  enforce."
- **[deep-modules](./plugins/power-prompts/skills/deep-modules/SKILL.md)**
  (skill) - Hides behavior behind small interfaces. It merges away modules
  that add nothing and moves each concept into the module that owns it. Then
  it cuts every interface down to one obvious way to call it.
- **[deeper-not-bigger](./plugins/power-prompts/skills/deeper-not-bigger/SKILL.md)**
  (skill) - Rewrites a prompt to ask for more depth at the same scope.
  First it asks what a top expert would add and which raw material they would
  start from. Then it names their methods and tools, and an outside check that
  would show the result is right.

<!-- vale ai-tells.FillerIntensifier = YES -->

#### [browser](./plugins/browser/README.md)

Drive Chrome, web apps, and Electron apps from the command line with the
agent-browser CLI.

- **[agent-browser](./plugins/browser/skills/agent-browser/SKILL.md)**
  (skill) - Drives Chrome, web apps, and Electron apps from the command line
  with [agent-browser](https://github.com/vercel-labs/agent-browser) to open
  pages, fill forms, click, take screenshots, and extract data.

#### [show-me](./plugins/show-me/README.md)

Explain the topic at hand visually with diagrams, code-shape sketches, and
focused HTML.

- **[show-me](./plugins/show-me/skills/show-me/SKILL.md)** (skill) - Picks
  the smallest view that makes the point - pseudocode, a call tree, a
  component tree, a file tree, a Mermaid diagram, a diff, or one focused HTML
  file - and places it next to short prose.

#### [defuddle](./plugins/defuddle/README.md)

Extract clean Markdown from web pages with the Defuddle CLI, without the
navigation, ads, and clutter.

- **[defuddle](./plugins/defuddle/skills/defuddle/SKILL.md)** (skill) - Reads
  a web page with [Defuddle](https://github.com/kepano/defuddle) instead of a
  plain fetch, so the agent gets the page's content as Markdown, or one
  metadata field, for fewer tokens.

#### [no-org-internals](./plugins/no-org-internals/README.md)

Keep organization-internal names, hosts, tickets, and people out of a public
repository by telling the agent at session start that everything it writes is
world-readable.

- **public repository notice** (hook) - Asks `gh` for the visibility of the
  repository at session start. Unless the answer is private or internal, it
  tells the agent that the repository is public and that internal repositories,
  systems, hostnames, ticket IDs, people, and data stay out of everything it
  writes. An unknown visibility counts as public. Requires the `gh` CLI and
  `jq`.

#### [upgrade-path](./plugins/upgrade-path/README.md)

Work toward the next major framework upgrade in small, bounded steps with the
Mikado Method, tracked in `UPGRADE-PATH.md`.

- **[upgrade-path](./plugins/upgrade-path/skills/upgrade-path/SKILL.md)**
  (skill) - Each run either explores, attempting the upgrade and recording each
  breakage as a blocker in a Mikado graph before reverting, or executes, fixing
  one leaf blocker and committing it on a green build.

#### [presenterm-walkthrough](./plugins/presenterm-walkthrough/README.md)

Give talk-style code walkthroughs as presenterm terminal slides, with code
highlighted step by step and a deck another agent can advance.

- **[presenterm-walkthrough](./plugins/presenterm-walkthrough/skills/presenterm-walkthrough/SKILL.md)**
  (skill) - Writes a presenterm deck that walks through code one highlighted
  line range at a time, with pauses and speaker notes, then runs it in a Rex
  tab and advances it with `rex send-key`.

### `ai`

#### [skill-authoring](./plugins/skill-authoring/README.md)

Write documents for agents, analyze a skill, prune the prose that does not
change behavior, split broad references into focused files, and keep skills lean as
they change.

- **[writing-for-agents](./plugins/skill-authoring/skills/writing-for-agents/SKILL.md)**
  (skill) - Guides writing skills, agent instructions, and documents
  reached through context pointers.
- **[skill-analyzer](./plugins/skill-authoring/skills/skill-analyzer/SKILL.md)**
  (skill) - Splits a skill into scriptable and judgment work: classifies
  each step as deterministic or LLM, proposes a script interface and a
  simplified SKILL.md.
- **[prune-no-ops](./plugins/skill-authoring/skills/prune-no-ops/SKILL.md)**
  (skill) - Deletes the sentences in a skill that don't change behavior:
  asides, justification, emphasis, and restated defaults.
- **[progressive-disclosure](./plugins/skill-authoring/skills/progressive-disclosure/SKILL.md)**
  (skill) - Refactors a skill to load only relevant guidance by splitting
  broad references and mapping concrete project markers to focused files.
- **[skill-diet](./plugins/skill-authoring/skills/skill-diet/SKILL.md)** (skill) - Keeps a
  skill short while it is edited or while the code it describes changes. A
  bloated skill gets rewritten, with agent test runs before and after. Vendored
  from [nicobailon/skill-diet](https://github.com/nicobailon/skill-diet).

#### [retro](./plugins/retro/README.md)

Retrospect on a coding session to improve the environment the next one runs
in.

<!-- vale ai-tells.VerbTricolon = NO -->
<!-- The list has four items; the rule reads only the first three. -->

- **[retro](./plugins/retro/skills/retro/SKILL.md)** (skill) - Reviews a
  coding session and ranks the changes that would make the next one go better:
  navigation pointers, automated checks, coding standards, and tool economy.

<!-- vale ai-tells.VerbTricolon = YES -->

#### [spin-off-side-task](./plugins/spin-off-side-task/README.md)

Hand a side task found in an agent's thread to a new agent in its own Herdr
worktree, with a brief that gives it the thread's context.

- **[spin-off-side-task](./plugins/spin-off-side-task/skills/spin-off-side-task/SKILL.md)**
  (skill) - Writes a brief with the task, evidence, decisions, and scope from
  the current thread, creates a Herdr worktree for it, and starts a new agent of
  the same kind there with the brief.

#### [control-room](./plugins/control-room/README.md)

Hand a side task found in an agent's thread to the Rex control room in one
message that points back to the thread.

- **[control-room](./plugins/control-room/skills/control-room/SKILL.md)**
  (skill) - Sends the control room one line with the task, the target repo, and
  the ID of the block that asked, so the control room can read the thread for
  context and start the work.

#### [herdr](./plugins/herdr/README.md)

Control Herdr, a terminal multiplexer for coding agents, to inspect and drive
its panes, tabs, workspaces, and the agents running in them.

- **[herdr](./plugins/herdr/skills/herdr/SKILL.md)** (skill) - Drives the
  [Herdr](https://github.com/herdrdev/herdr) session the agent runs in through
  the `herdr` CLI. It reads neighboring panes and waits on the commands and
  agents it starts. It acts only when the user names Herdr.

#### [in-your-own-words](./plugins/in-your-own-words/README.md)

Restate in your own words what the agent thinks the user's goals are and what
problem they are solving, before it starts work.

- **[in-your-own-words](./plugins/in-your-own-words/skills/in-your-own-words/SKILL.md)**
  (skill) - Has the agent restate the user's goals and the problem behind them,
  so a misunderstanding shows up before any work is done. It runs only when you
  invoke `/in-your-own-words`.

### `other`

#### [flashcards](./plugins/flashcards/README.md)

Turn text, notes, code, or images into Anki flashcards built on Andy
Matuschak's prompt-writing principles.

- **[anki-flashcards](./plugins/flashcards/skills/anki-flashcards/SKILL.md)**
  (skill) - Creates concise Anki flashcards from text, documents, or
  images for spaced repetition learning.

#### [nerd-consensus](./plugins/nerd-consensus/README.md)

Find what enthusiast communities agree on, argue about, and warn against for a
product, tool, or product category.

- **[nerd-consensus](./plugins/nerd-consensus/skills/nerd-consensus/SKILL.md)**
  (skill) - Researches the forums, subreddits, and wikis of the communities
  that obsess over a product or category, and reports the consensus, the
  contested points, and the known flaws, with sources.

#### [brew-cleanup](./plugins/brew-cleanup/README.md)

Find Homebrew casks to remove from a Mac - duplicates, overlapping apps, and
apps not opened in months - and uninstall the ones you pick.

- **[brew-cleanup](./plugins/brew-cleanup/skills/brew-cleanup/SKILL.md)**
  (skill) - Suggests casks to remove, ranked by duplicate cask names, apps
  that do the same job, and apps not opened in a long time, then uninstalls
  the ones you name and checks for leftovers.

## Repo layout

- Each directory under `plugins/` is one marketplace entry.
- A plugin's `category` groups it in the catalog above. Plugins share
  categories, and a category is not a directory name.

## Development

Install [mise](https://mise.jdx.dev/) and the Claude Code CLI, then install the
repository tools from the locked configuration:

```bash
mise trust
mise install --locked
```

Use mise shell activation or prefix repository-tool commands with
`mise exec --`.

The repository's [Git hook manager](https://prek.j178.dev/) reads
`prek.toml`. Install the pre-commit and commit-message hooks:

```bash
mise exec -- prek install --hook-type pre-commit --hook-type commit-msg
```

Run all pre-commit checks against tracked files:

```bash
mise exec -- prek run --all-files
```

## License

MIT
