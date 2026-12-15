// Two lists of results from close by, 27 places each: a paper that runs on to its roll, and a
// plain sheet. The same lean as every desk in the film.
import { view } from "./engrave.mjs";
export const T = { ox: -30, kafka: 430, file: 716, cell: 49, D: 150, n: 27, sheet: 1339, roll: 1395 };
export const pt = (row, X, Y, Z = 0) => view(T.ox, T[row], 1)(X, Y, Z);
export const cellT = (row, i) => {
  const a = i * T.cell, b = a + T.cell;
  return { quad: [pt(row, a, 0), pt(row, b, 0), pt(row, b, T.D), pt(row, a, T.D)], mid: pt(row, (a + b) / 2, T.D / 2) };
};
