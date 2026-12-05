---
name: verify
description: Full check of changes before saying they are done: scripts/check.sh (tests, types, linter, layers) plus the extra checks from docs/development.md that apply to what changed.
---

# Checking changes

1. Run all checks:
   ```bash
   ./scripts/check.sh
   ```
   If it says the checks are not set up yet, say so: nothing was verified.
2. Read "Проверки" in `docs/development.md`. For each extra check whose condition matches the
   change (for example "the parser changed — compare the digest with the reference"), run it.
   Reference outputs must be saved before the change; if they were not, say so.
3. Report: what was checked, what passed, what failed (with the output), what was skipped and
   why. Do not say "done" if a step failed or was skipped.
