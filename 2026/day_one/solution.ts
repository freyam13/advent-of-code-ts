import fs from 'fs';

const input = fs.readFileSync('input.txt', 'utf8').trim().split('\n');
// const input = fs.readFileSync('test_input.txt', 'utf8').split('\n');
const inputCount: Record<string, number> = {};

// part 1

for (const value of input) {
  const count = inputCount[value] || 0;
  const newCount = count + 1;
  inputCount[value] = newCount;
  console.log(value);
  console.log(inputCount);
}

const topThree = Object.entries(inputCount)
  .sort((a, b) => b[1] - a[1])
  .slice(0, 3)
  .map(([id]) => id);

console.log(topThree);
g
const product = topThree.map(Number).reduce((a, b) => a * b, 1);
console.log(product);

// part 2

const bottomThree = Object.entries(inputCount)
  .sort((a, b) => b[1] - a[1])
  .slice(-3)
  .map(([id]) => id);

console.log(bottomThree);

const secondProduct = bottomThree.map(Number).reduce((a, b) => a * b, 1);
console.log(secondProduct);
