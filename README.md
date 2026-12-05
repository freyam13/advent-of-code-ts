# advent-of-code-ts

Advent of Code — TypeScript

- [Advent of Code](https://adventofcode.com/)
- **2025** — last year's solutions (`2025/day_*`)
- **2026** — current year (`2026/day_*`)

## Layout

```
utilities.ts          # shared helpers (repo-wide)
2025/utilities.ts     # year module
2026/utilities.ts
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

## Fetching inputs

Personalized inputs require a logged-in session cookie.

1. Copy `.env.example` to `.env` and set `AOC_SESSION` (browser devtools → Application → Cookies → `session` on adventofcode.com).
2. Fetch published days (defaults to all of 2026):

```bash
set -a && source .env && set +a
./scripts/fetch-inputs.sh 2026 5
```

Increase the day argument as new puzzles unlock (e.g. `25` in December).