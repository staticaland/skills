---
name: trim
description: Pass through the current diff and cut it down to net less code.
disable-model-invocation: true
---

# trim

Do one pass through the diff and simplify it. Each change you make should leave the diff with less code than before. The diff is the work in this conversation: uncommitted changes plus the branch's commits since it left the base branch.

Look for four kinds of cut:

- **Overdefensive validation**: a check for something already asserted earlier, or for a failure that already raises a clear error further down. Delete the check: the earlier assertion or the downstream error already covers the case.
- **Overgeneralised functions**: parameters, options or branches that only one caller uses. Narrow the function to what its callers need.
- **One-time helpers**: a small function called from one place. Inline it.
- **Low-value tests**: a test that repeats what another test already covers, or one that checks too little to be worth keeping. Delete it.

Make the cuts, then run the tests that cover the code you touched. The pass is finished when every hunk in the diff has been checked against all four kinds.

Report each cut in one line, with the lines saved. There may be nothing to cut. If so, say that in one line and leave the code as it is.
