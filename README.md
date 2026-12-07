# advent-of-code-ts

Advent of Code — TypeScript

- [Advent of Code](https://adventofcode.com/)
- **2025** — last year's solutions (`2025/day_*`)
- **2026** — current year, **12 days** Dec 1–12 (`2026/day_one` … `day_twelve`)

## Layout

```
utilities.ts          # optional repo-wide helpers (empty for now)
2025/utilities.ts     # year module (YEAR, MAX_DAY)
2026/utilities.ts     # grid helpers (neighbors, inBounds)
2026/day_one/
  puzzle.md           # puzzle text (when fetched)
  test_input.txt      # examples from the puzzle (optional)
  input.txt           # your personalized input
  solution.ts
```

Run a solution from its day directory (needs your input file):

```bash
cd 2026/day_one
npx tsx solution.ts
```

### Zed

- **Run:** **F5** (global: **Run TypeScript (tsx, cwd=file dir)**) or `task: spawn` → **AoC: run solution (tsx)**. Uses the day folder as `cwd` so `input.txt` works.
- **Debug:** breakpoints in the gutter → **F4** → **AoC: debug solution (tsx)**.
- **`Cmd+.`** only works when Zed has code actions (e.g. tests with gutter ▶). Plain `solution.ts` has none—that is expected.

## Fetching inputs

Personalized inputs require a logged-in session cookie.

1. Copy `.env.example` to `.env` and set `AOC_SESSION` (browser devtools → Application → Cookies → `session` on adventofcode.com).
2. Fetch published days (defaults to all of 2026):

```bash
set -a && source .env && set +a
./scripts/fetch-inputs.sh 2026 5
```

The event has **12** puzzle days; use `12` as the second argument once they're all published.