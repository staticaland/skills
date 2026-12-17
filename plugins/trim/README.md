# trim

Cut the current diff down to net less code in one pass.

## Install

```text
/plugin marketplace add staticaland/skills
/plugin install trim@staticaland-skills
```

## Skills

- **[trim](./skills/trim/SKILL.md)** (skill) - Runs by hand after a change:
  one pass through the current diff that deletes overdefensive validation,
  narrows overgeneralised functions, inlines one-time helpers, and drops
  low-value tests, then reports one line per cut.

## License

MIT
