import fs from 'fs';

const input = fs.readFileSync('input.txt', 'utf8').trim();
// const input = fs.readFileSync('test_input.txt', 'utf8').trim();

// part 1

const waypoints = "roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv";

let pos = 0;
let total = 0;

// const indexes = [...waypoints.matchAll(input)].map((m) => m.index!);

for (const vector of input) {
  let next = pos;
  do {
    next += 1;
    total += 1;
  } while (waypoints[next % waypoints.length] !== vector);
  pos = next;
}

console.log(input)
console.log(total)

// part 2

const bag: Record<string, number> = {};
for (const letter of input) {
  bag[letter] = (bag[letter] || 0) + 1;
}

pos = 0;
total = 0;
const rearranged: string[] = [];

for (let i = 0; i < input.length; i++) {

  let bestLetter = '';
  let bestNext = pos;
  let bestDist = -1;

  for (const letter of 'roygbv') {
    if (!bag[letter]) {
      continue;
    }

    let next = pos;
    let dist = 0;
    do {
      next += 1;
      dist += 1;
    } while (waypoints[next % waypoints.length] !== letter);

    if (dist > bestDist) {
      bestDist = dist;
      bestLetter = letter;
      bestNext = next;
    }
  }

  bag[bestLetter] -= 1;
  rearranged.push(bestLetter);
  total += bestDist;
  pos = bestNext;
}

console.log(rearranged.join(''))
console.log(total)
