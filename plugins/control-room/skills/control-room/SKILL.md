---
name: control-room
description: Hand a side task found in the current thread to the Rex control room in one message that points back to this thread. Use when the user asks to send, hand off, or spin off work to the control room, while this session keeps its own task.
---

# Hand a side task to the control room

A **side task** is work this thread found but does not own: a slow CI job spotted while reviewing a PR, a bug next
to the one being fixed. The control room is the Rex session labelled `Control room`. Send it one line and it
starts the work on its own branch with a fresh agent, so this session's branch and focus stay untouched.

Run it as one tool call, so the hand-off costs this session one short turn:

```sh
block=$(rex session inspect 'Control room' --json |
  jq -r '.windows[] | select(.label=="Control room") | .focused_block_id // empty') &&
  [ "$(printf '%s\n' "$block" | grep -c .)" -eq 1 ] &&
  rex send -s "$block" -b "$block" 'Side task from <REX_BLOCK> in <repo path>: <the task>' &&
  rex send-key -s "$block" -b "$block" enter
```

The session has a pane for each tab, so the lookup takes the focused pane of the tab labelled `Control room`.
Rex looks for a block in the caller's own session unless `-s` names another one. A full block ID also names the
session that holds it, so pass it as both.

- `<REX_BLOCK>` is this session's block ID from the environment. The control room reads this thread for context
  with `rex capture -s <REX_BLOCK> -b <REX_BLOCK>`.
- `<repo path>` is the checkout the side task belongs in, usually this one.
- `<the task>` says what to change, in one to three sentences on one line. Add what a reader skimming this thread
  would miss, such as "open a PR" when the user asked for one.

If the lookup doesn't give exactly one block, stop before sending: show the user the message and say the control
room did not get it because the `Control room` tab was not found exactly once. Do the same if a command fails.
Otherwise tell the user in one line that the side task went to the control room, then go back to this session's
own task.
