---
name: presenterm-walkthrough
description: Give a talk-style code walkthrough as presenterm terminal slides, with code highlighted line by line. Use when the user wants code explained as slides or a presenterm deck, or wants a deck run in a Rex pane and advanced from another agent.
---

# presenterm walkthrough

Give the walkthrough as a talk. Each slide makes one point, and the highlight moves
through the code in the order the speaker explains it. The syntax below matches
presenterm 0.16. Check `presenterm --version`; for a different version, confirm
the syntax with `presenterm --list-comment-commands` and the
[docs](https://mfontanini.github.io/presenterm/).

## 1. Plan the talk

List the points in speaking order, then the code excerpt each one needs. Keep
an excerpt to about 20 lines of under 70 characters, because a long line wraps
and breaks the line numbers. The plan is done when every point has a slide and
every slide's highlight steps follow the narration.

## 2. Write the deck

Write one Markdown file. This example covers each feature a walkthrough needs:

````markdown
---
title: A retry helper
sub_title: Walking through retry.py
author: Example Speaker
---

What it does
===

<!-- incremental_lists: true -->

- Calls a function until it succeeds
- Waits longer after each failure

<!-- speaker_note: Keep this short and move to the code. -->

<!-- end_slide -->

The loop
===

```python +line_numbers {4|5|6-7|8-11|all}
import time


def retry(fn, attempts=3, delay=0.5):
    for attempt in range(1, attempts + 1):
        try:
            return fn()
        except Exception:
            if attempt == attempts:
                raise
            time.sleep(delay * 2 ** (attempt - 1))
```

<!--
speaker_note: |
  Step 1: the signature.
  Step 4: the last attempt re-raises.
-->

<!-- end_slide -->

From the source file
===

```file +line_numbers {9-10|11}
path: retry.py
language: python
```

<!-- pause -->

The delay doubles after each failure.

<!-- end_slide -->

<!-- jump_to_middle -->

Questions?
===
````

- Front matter makes the title slide. A heading underlined with `===` is a
  slide title.
- `<!-- end_slide -->` ends a slide. A `---` thematic break does not.
- `{4|5|6-7|all}` after the language steps the highlight: each `|` starts
  a new step, and each step takes one press of next. `all` highlights every
  line. A brace list without `|`, such as `{1,3-5}`, is a fixed highlight.
  Pair it with `+line_numbers` so the speaker can say "line 6".
- A `file` block shows lines from a real source file, with the same
  highlighting, so the slide shows the code as it is now. `path` is relative
  to the deck. Add `start_line` and `end_line` to show part of the file. The
  excerpt is numbered from 1, and highlight ranges count within it.
- `<!-- pause -->` and `<!-- incremental_lists: true -->` reveal content one
  press at a time.
- A `speaker_note` shows only in a listener instance (step 3).
- `<!-- jump_to_middle -->` before a title makes a section divider.

The deck is done when it opens without errors in step 3 and each highlight
step covers the lines its point needs.

## 3. Run it in a Rex tab

Run `rex skill show` for how Rex targets sessions, tabs, and panes. Open the
deck in its own tab, from the deck's directory so `file` paths resolve:

```sh
rex window new Slides -c "$deck_dir" --focus=false --json -- presenterm walkthrough.md
```

Save `.block_ids[0]` as `slides`. Without `--present`, presenterm reloads the
deck on save and jumps to the edited slide, which suits drafting. Add
`--present` for the talk itself.

For speaker notes, start the deck with `--publish-speaker-notes` and split a
listener beside it, which follows the main deck:

```sh
rex split -b "$slides" --split=right --ratio 35 --focus=false -c "$deck_dir" --json -- presenterm --listen-speaker-notes walkthrough.md
```

On macOS only one listener can run at a time.

## 4. Advance it from another agent

Drive the deck with `rex send-key` only. presenterm reads every byte as a key,
so text from `rex send` becomes a burst of navigation: `hello` steps back once
and forward twice, and a `q` anywhere in the text quits.

| Action                                         | Key                               |
| ---------------------------------------------- | --------------------------------- |
| Next step: highlight, pause, or slide          | `rex send-key -b "$slides" right` |
| Previous step                                  | `rex send-key -b "$slides" left`  |
| Next or previous slide, skipping steps         | `n`, `p`                          |
| First or last slide                            | `g g`, `shift+g`                  |
| Quit (closes a pane that runs only presenterm) | `q`                               |

After each key, confirm the position with
`rex capture -b "$slides" --trim`, which shows the slide and its `n / total`
counter. A plain capture drops colour, so it cannot show which lines are
highlighted. Count steps instead, or capture with `--format=html` and compare
line colours.
