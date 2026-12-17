# brew-cleanup

Find Homebrew casks to remove from a Mac - duplicates, overlapping apps, and
apps not opened in months - and uninstall the ones you pick.

## Install

```text
/plugin marketplace add staticaland/skills
/plugin install brew-cleanup@staticaland-skills
```

## Skills

- **[brew-cleanup](./skills/brew-cleanup/SKILL.md)** (skill) - Suggests
  casks to remove, ranked by duplicate cask names, apps that do the same job,
  and apps not opened in a long time, then uninstalls the ones you name and
  checks for leftovers. Takes the number of suggestions as an argument
  (default 5).

## License

MIT
