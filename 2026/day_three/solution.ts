import fs from 'fs';
import { inBounds } from '../utilities.js';
import {
  canonicalSquareKey,
  parseTreeCoordKey,
  squareCornersFromInterval,
  treeCoordKey,
  treesFormSquareAtInterval,
} from './squareIntervalUtility.js';

// const input = fs.readFileSync('input.txt', 'utf8').trim();
// const input = fs.readFileSync('test_input.txt', 'utf8').trim();

const input = fs
  .readFileSync('input.txt', 'utf8')
  .trim()
  .split('\n');

// const input = fs
//   .readFileSync('test_input.txt', 'utf8')
//   .trim()
//   .split('\n');

const rowCount = input.length;
const colCount = input[0].length;

let squareCount = 0;

for (let topRow = 0; topRow < rowCount; topRow++) {
  for (let leftCol = 0; leftCol < colCount; leftCol++) {
    for (let side = 1; ; side++) {
      const bottomRow = topRow + side;
      const rightCol = leftCol + side;

      if (!inBounds(bottomRow, rightCol, rowCount, colCount)) {
        break;
      }

      const topLeft = input[topRow][leftCol];
      const topRight = input[topRow][rightCol];
      const bottomLeft = input[bottomRow][leftCol];
      const bottomRight = input[bottomRow][rightCol];

      if (
        topLeft === '#' &&
        topRight === '#' &&
        bottomLeft === '#' &&
        bottomRight === '#'
      ) {
        squareCount += 1;
      }
    }
  }
}

console.log(squareCount);

// part two

const treeSet = new Set<string>();

for (let row = 0; row < rowCount; row++) {
  for (let col = 0; col < colCount; col++) {
    if (input[row][col] === '#') {
      treeSet.add(treeCoordKey(row, col));
    }
  }
}

const foundSquareKeys = new Set<string>();

for (const anchorKey of treeSet) {
  const [anchorRow, anchorCol] = parseTreeCoordKey(anchorKey);

  for (const otherKey of treeSet) {
    if (otherKey === anchorKey) {
      continue;
    }

    const [otherRow, otherCol] = parseTreeCoordKey(otherKey);

    const rowStep = otherRow - anchorRow;
    const colStep = otherCol - anchorCol;

    const formsSquare = treesFormSquareAtInterval(
      treeSet,
      anchorRow,
      anchorCol,
      rowStep,
      colStep,
    );

    if (!formsSquare) {
      continue;
    }

    const corners = squareCornersFromInterval(
      anchorRow,
      anchorCol,
      rowStep,
      colStep,
    );

    const squareKey = canonicalSquareKey(corners);
    foundSquareKeys.add(squareKey);
  }
}

console.log(foundSquareKeys.size);
