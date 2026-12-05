#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
YEAR="${1:-2026}"
END_DAY="${2:-12}"

if [[ -f "$ROOT/.env" ]]; then
  set -a
  # shellcheck source=/dev/null
  source "$ROOT/.env"
  set +a
fi

if [[ -z "${AOC_SESSION:-}" ]]; then
  echo "Set AOC_SESSION to your adventofcode.com session cookie." >&2
  echo "Find it in browser devtools after logging in (cookie name: session)." >&2
  exit 1
fi

for day in $(seq 1 "$END_DAY"); do
  folder="$ROOT/$YEAR/$(bash "$ROOT/scripts/day-folder-name.sh" "$day")"
  mkdir -p "$folder"
  url="https://adventofcode.com/$YEAR/day/$day/input"
  out="$folder/input.txt"
  code=$(curl -s -w "%{http_code}" -o "$out" \
    -H "Cookie: session=$AOC_SESSION" \
    "$url")
  if [[ "$code" != "200" ]]; then
    rm -f "$out"
    echo "day $day: HTTP $code (skipped or not published)" >&2
    continue
  fi
  echo "day $day: saved $(wc -c <"$out" | tr -d ' ') bytes"
done