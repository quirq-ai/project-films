// The key: a table with two columns, in its own pixels (570 x 668, the same height as the plan).
export const KW = 570, KH = 668, KM = 11;
export const HEAD = 84, RH = 84, SPLIT = 322;
export const ROWS = ["tree", "bench", "toilets", "building", "fence", "cgate"];
export const rowY = (id) => KM + HEAD + RH * ROWS.indexOf(id);
export const FOOT = KM + HEAD + RH * ROWS.length; // the small print goes below this
export const LABEL = {
  tree: ["tree", "natural=tree"],
  bench: ["bench", "amenity=bench"],
  toilets: ["toilets", "amenity=toilets"],
  building: ["building", "building=..."],
  fence: ["gate", "barrier=gate"],
  cgate: ["ceremonial gate", "man_made=ceremonial_gate"],
};
export const DRAW_X = (SPLIT + KW - KM) / 2; // the middle of the right column
