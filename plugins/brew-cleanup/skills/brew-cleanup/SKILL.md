---
name: brew-cleanup
description: Suggest Homebrew casks to remove from a Mac, then uninstall the ones you pick.
disable-model-invocation: true
argument-hint: "[number of suggestions, default 5]"
---

# brew-cleanup

Find casks the user can remove, then uninstall the ones they name. Scope is
casks and the apps in `/Applications`. Formulae are out of scope.

`$ARGUMENTS` is N, the number of suggestions. Default to 5 when it is empty.

## 1. Take inventory

Run `brew list --cask` and `ls /Applications`. An app in `/Applications` with
no matching cask was installed outside Homebrew. Keep it in the inventory,
because it can overlap with a cask. The step is done when every app is in one
list, marked cask or non-brew.

## 2. Find candidates

Collect candidates in this order, strongest first:

1. **Duplicate casks** - two cask names for one app, such as `etcher` and
   `balenaetcher`, or `docker` and `docker-desktop`. A renamed cask keeps its
   old name as an alias, so both names can show up. `brew info --cask NAME`
   shows which `.app` each one installs.
2. **Overlap groups** - apps that do the same job: dictation apps, terminals,
   window managers, diff tools, keep-awake utilities, launchers. Count
   non-brew apps in the group too.
3. **Stale apps** - apps not opened in a long time, from
   `mdls -raw -name kMDItemLastUsedDate "/Applications/Name.app"`. Spotlight
   can return `(null)` or an error instead of a date. When it fails for more
   than five apps, tell the user last-used dates are unavailable and rank by
   overlap alone.

## 3. Suggest

List N items, each with a one-line reason. An overlap group is one item: name
the apps in it, and the user keeps the one they use. After the N items, list
any remaining groups in one line each. Then ask which to remove.

## 4. Uninstall

Remove only the apps the user names for removal. When the user remarks that
"X doesn't give me much", ask whether to remove X.

Uninstall in one loop, recording success or failure for each app:

1. Quit the app if it runs: `osascript -e 'quit app "Name"'`.
2. Run `brew uninstall --cask NAME`. When Homebrew answers with a different
   cask name (a renamed cask), say so once so the output makes sense.
3. When the uninstall asks for `sudo`, it fails without a terminal for the
   password prompt. Give the user the command to run themselves, prefixed
   with `!`: `! brew uninstall --cask NAME`. Homebrew refuses to run as root,
   so leave `sudo` off the command.

Then check each removed app for leftovers:

- The `.app` still in `/Applications`.
- Old copies installed outside brew, such as "Microsoft Teams classic" next to
  the `microsoft-teams` cask.
- Shell-command symlinks pointing into the deleted app, such as
  `/usr/local/bin/cursor`. Find them with
  `find /usr/local/bin /opt/homebrew/bin -lname '*Name.app*'`.
- CLI tools from vendor install scripts, outside brew, such as
  `~/.local/bin/cursor-agent` and `~/.local/share/cursor-agent`. Remove these
  directly when the user asked to remove that product.

Remove user-owned leftovers yourself. For root-owned ones, give the user the
`!`-prefixed command.

## 5. Report

Report in five lines or fewer:

- What was removed, and what failed.
- Commands the user still has to run.
- Settings stay in `~/Library`. `brew uninstall --zap --cask NAME` removes
  them too.
- When a launcher that may hold ⌘Space was removed (Raycast, Alfred): turn
  Spotlight's shortcut back on in System Settings → Keyboard → Keyboard
  Shortcuts → Spotlight.
