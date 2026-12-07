export type GridCoord = [row: number, col: number];

export function inBounds(
  row: number,
  col: number,
  rowCount: number,
  colCount: number,
): boolean {
  if (row < 0) {
    return false;
  }
  if (row >= rowCount) {
    return false;
  }
  if (col < 0) {
    return false;
  }
  if (col >= colCount) {
    return false;
  }
  return true;
}

/** Up, down, left, right. */
export function neighbors4(
  row: number,
  col: number,
  rowCount: number,
  colCount: number,
): GridCoord[] {
  const result: GridCoord[] = [];

  let nextRow = row - 1;
  let nextCol = col;
  if (inBounds(nextRow, nextCol, rowCount, colCount)) {
    result.push([nextRow, nextCol]);
  }

  nextRow = row + 1;
  nextCol = col;
  if (inBounds(nextRow, nextCol, rowCount, colCount)) {
    result.push([nextRow, nextCol]);
  }

  nextRow = row;
  nextCol = col - 1;
  if (inBounds(nextRow, nextCol, rowCount, colCount)) {
    result.push([nextRow, nextCol]);
  }

  nextRow = row;
  nextCol = col + 1;
  if (inBounds(nextRow, nextCol, rowCount, colCount)) {
    result.push([nextRow, nextCol]);
  }

  return result;
}

/** All eight adjacent cells (cardinals + diagonals). */
export function neighbors8(
  row: number,
  col: number,
  rowCount: number,
  colCount: number,
): GridCoord[] {
  const result: GridCoord[] = [];

  for (let rowOffset = -1; rowOffset <= 1; rowOffset++) {
    for (let colOffset = -1; colOffset <= 1; colOffset++) {
      if (rowOffset === 0 && colOffset === 0) {
        continue;
      }
      const nextRow = row + rowOffset;
      const nextCol = col + colOffset;
      if (inBounds(nextRow, nextCol, rowCount, colCount)) {
        result.push([nextRow, nextCol]);
      }
    }
  }

  return result;
}