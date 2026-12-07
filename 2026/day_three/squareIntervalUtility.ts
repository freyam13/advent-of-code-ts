import type { GridCoord } from '../utilities.js';

export function treeCoordKey(row: number, col: number): string {
  return `${row},${col}`;
}

export function parseTreeCoordKey(key: string): GridCoord {
  const commaIndex = key.indexOf(',');
  const row = Number(key.slice(0, commaIndex));
  const col = Number(key.slice(commaIndex + 1));
  return [row, col];
}

export function hasTreeAt(
  treeSet: Set<string>,
  row: number,
  col: number,
): boolean {
  return treeSet.has(treeCoordKey(row, col));
}

export function squareCornersFromInterval(
  anchorRow: number,
  anchorCol: number,
  rowStep: number,
  colStep: number,
): GridCoord[] {
  const cornerTwoRow = anchorRow + rowStep;
  const cornerTwoCol = anchorCol + colStep;

  const perpRowStep = colStep;
  const perpColStep = -rowStep;

  const cornerThreeRow = cornerTwoRow + perpRowStep;
  const cornerThreeCol = cornerTwoCol + perpColStep;

  const cornerFourRow = anchorRow + perpRowStep;
  const cornerFourCol = anchorCol + perpColStep;

  const cornerOne: GridCoord = [anchorRow, anchorCol];
  const cornerTwo: GridCoord = [cornerTwoRow, cornerTwoCol];
  const cornerThree: GridCoord = [cornerThreeRow, cornerThreeCol];
  const cornerFour: GridCoord = [cornerFourRow, cornerFourCol];

  return [cornerOne, cornerTwo, cornerThree, cornerFour];
}

export function treesFormSquareAtInterval(
  treeSet: Set<string>,
  anchorRow: number,
  anchorCol: number,
  rowStep: number,
  colStep: number,
): boolean {
  if (rowStep === 0 && colStep === 0) {
    return false;
  }

  const corners = squareCornersFromInterval(
    anchorRow,
    anchorCol,
    rowStep,
    colStep,
  );

  for (const [row, col] of corners) {
    if (!hasTreeAt(treeSet, row, col)) {
      return false;
    }
  }

  return true;
}

export function canonicalSquareKey(corners: GridCoord[]): string {
  const cornerKeys: string[] = [];

  for (const [row, col] of corners) {
    cornerKeys.push(treeCoordKey(row, col));
  }

  cornerKeys.sort();

  return cornerKeys.join('|');
}
