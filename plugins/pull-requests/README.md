# pull-requests

Open a GitHub pull request from the repository's own template, merge a
repository's open pull requests one at a time with a recommendation for each,
manage stacked branches and pull requests with gh-stack, and attach images and
videos to issues and pull requests.

## Install

```text
/plugin marketplace add staticaland/skills
/plugin install pull-requests@staticaland-skills
```

## Skills

- **[create-pr](./skills/create-pr/SKILL.md)** (skill) - Opens a GitHub
  pull request with `gh`, filling the skill's PR template.
- **[gh-attach](./skills/gh-attach/SKILL.md)** (skill) - Uploads an image or
  video with the `gh --attach` flag and places it where it should render in
  the body of an issue or pull request, or in one of their comments.
- **[gh-stack](./skills/gh-stack/SKILL.md)** (skill) - Manages stacked
  branches and pull requests with the
  [gh-stack](https://github.com/github/gh-stack) GitHub CLI extension: create,
  view, push, submit, sync, rebase, merge, and check out a stack.
- **[merge-pull-requests](./skills/merge-pull-requests/SKILL.md)** (skill) - Walks through a
  repository's open pull requests one at a time, with a TL;DR and a merge
  recommendation for each, and merges only the ones you say yes to.

## Hooks

- **pr-create guard** (`hooks/pr_create_guard.py`) - Blocks a direct
  `gh pr create` and tells Claude to invoke the create-pr skill
  instead. Other `git` and `gh` commands are untouched.
- **AI-assistance notice** (`hooks/ai_assisted_notice.py`) - Requires the
  body of a `gh pr create`, `gh pr edit`, `gh issue create`, or
  `gh issue edit` to end with the line
  `**<sub>AI assisted 🤖</sub>**`. Denies the call and quotes the
  line until the body has it. The create-pr skill adds it for you.

## License

MIT
