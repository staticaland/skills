# control-room

Hand a side task found in an agent's thread to the Rex control room in one
message that points back to the thread.

The control room is one agent session that starts work for the others. A
session that spots a side task tells the control room about it and keeps
working on its own task.

## Install

```text
/plugin marketplace add staticaland/skills
/plugin install control-room@staticaland-skills
```

## Skills

- **[control-room](./skills/control-room/SKILL.md)** (skill) - Sends the
  control room one line with the task, the target repo, and the ID of the block
  that asked, so the control room can read the thread for context and start the
  work. Requires the `rex` CLI, `jq`, and a Rex session labelled
  `Control room` with an agent in its tab labelled `Control room`.

## License

MIT
