---
name: code-tour
description: Give a guided code walkthrough in Neovim from a CodeTour file
  (`.tours/*.tour`), played step by step in an editor pane. Use when the user
  asks for a tour or walkthrough of code, or to write or play a `.tour` file.
---

# code-tour

A tour is a CodeTour JSON file in `.tours/` at the project root. A player,
[`play.lua`](play.lua) in this skill's directory, opens each step's file in
Neovim, dims every line outside the step, and shows the step's description in
a floating markdown card. Tab goes to the next step, Shift-Tab back, q quits.

## 1. Write the tour

Read the code first, then write `.tours/<name>.tour`:

```json
{
  "$schema": "https://aka.ms/codetour-schema",
  "title": "How a request is handled",
  "steps": [
    {
      "title": "Entry point",
      "file": "src/server.py",
      "selection": {
        "start": { "line": 12, "character": 1 },
        "end": { "line": 18, "character": 1 }
      },
      "description": "Every request starts here. `handle()` parses the body, then hands it to the **router**."
    },
    {
      "title": "Your turn",
      "description": "Add a route and run the tests. Press **q** to leave the tour."
    }
  ]
}
```

- `file` is relative to the project root. Lines are 1-based. Use `line` for
  one line and `selection` for a range. A step without `file` is a note over
  whatever is open.
- Order steps the way a reader meets the code: entry point first, then each
  piece in the order it runs.
- Keep each step to one idea and its description to four short lines or
  fewer: the card is at most 64 columns wide. Explain why the lines matter,
  not what they say.
- Check every range against the file, so the highlight covers the lines the
  description talks about.

The step is done when every range points at the lines its description names.

## 2. Play it

From the project root:

```sh
nvim -c 'luafile <skill-dir>/play.lua'                        # first tour in .tours/
nvim -c 'let g:tour="name"' -c 'luafile <skill-dir>/play.lua' # .tours/name.tour
```

`g:tour` also takes a path to a `.tour` file. In a running Neovim, `:luafile`
the player directly.

## 3. Drive Neovim from a Rex tab

Start Neovim in its own pane (`rex split` or `rex run`), then drive it with
`rex send-key`, one key name per argument:

```sh
rex send-key -b "$nvim_block" tab          # next step
rex send-key -b "$nvim_block" shift+tab    # previous step
rex send-key -b "$nvim_block" q            # end the tour
rex capture -b "$nvim_block" --trim        # read what the user sees
```

Use `send-key` for every key, never `rex send`: `send` pastes, and Neovim in
Normal mode inserts a paste into the buffer as text. Letter names are
lowercase, so `G` is `shift+g`. Punctuation takes a physical key name: `:` is
`shift+[Semicolon]`, so `:qa!` is `shift+[Semicolon] q a shift+1 enter`.

Capture the pane after each move to confirm the card shows the step you
expect.
