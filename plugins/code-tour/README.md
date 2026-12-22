# code-tour

Give guided code walkthroughs in Neovim from CodeTour files, with a small Lua
player that highlights each step and shows its note in a floating card.

## Install

```text
/plugin marketplace add staticaland/skills
/plugin install code-tour@staticaland-skills
```

## Skills

- **[code-tour](./skills/code-tour/SKILL.md)** (skill) - Writes a
  `.tours/*.tour` file for the code at hand and plays it in Neovim with the
  bundled `play.lua`: each step dims everything but its lines and shows its
  markdown note in a floating card. Tab and Shift-Tab move between steps, q
  quits. Covers driving the editor from a Rex tab with `rex send-key`.

## License

MIT
