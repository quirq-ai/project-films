// Where each drawer of the cabinet plate is, so scenes can point at one.
export const X0 = 290, Y0 = 170, DW = 64, DH = 44;
const HEX = "0123456789abcdef";
/** [x, y, w, h] of a drawer in plate units, from a pair of hex digits. */
export const drawer = (h) => [X0 + HEX.indexOf(h[1]) * DW, Y0 + HEX.indexOf(h[0]) * DH, DW, DH];
/** Drawers filled by each step of the lab (lab/out.txt, step 9). */
export const FIRST = ["ce", "31", "76", "9b", "91"]; // README, main.c, src, the root list, the commit
export const SECOND = ["80", "d3", "7d"];
export const BRANCHES = ["9e", "30", "68", "9d", "df", "db"]; // and 913c, in a drawer already used
export const MERGE = ["c2", "1c"];
export const USED = [...FIRST, ...SECOND, ...BRANCHES, ...MERGE];
