// catalog: THE CATALOG. How the site's list of films is built, from the series' own files
// (FACTS.md): each project's entry in projects.json (name, category, tagline, live link, and a
// source link unless the repository is private), each film's BRIEF.md message (the
// description), the frames and chapter cards in its film.mjs (the chapter list, with their
// times), and its finished video, captions and poster (length and frame size read by ffprobe).
// Names only, no paths. The
// catalog feeds the home page, a page per film, the JSON catalog, two sizes of thumbnail and
// the share image (nine posters, 3 by 3, 1200 by 630).
//
// Drawn at full size: keep the drawing inside x 20 to 1580, y 190 to 840. Keyed groups land on
// the narrator's words: series, entry, brief, chapters.

import { W, H, line, circle, rect, path_, P, centreLine, ticks, writing, hatch, file, folder, arrowHead, register, mono, note, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const K = {};
const key = (name, tone = "main") => (K[name] = K[name] || { tone, items: [], texts: [] });

// ---------------------------------------------------------------- construction
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
con.push(line(600, 200, 600, 836));
con.push(line(1060, 200, 1060, 836));
con.push(ticks(600, 836, 1060, 836, 23, 5, 5, -1));

// the rows: one per source, the catalog's fields at the same heights
const ROW = { entry: 310, brief: 446, chapters: 582, files: 718 };

// ---------------------------------------------------------------- the series (left)
{
  const g = key("series", "det");
  // a folder: a short tab on the left, then the body
  g.items.push(path_(`M${P(30, 236)}L${P(30, 830)}L${P(578, 830)}L${P(578, 236)}L${P(214, 236)}L${P(196, 214)}L${P(44, 214)}Q${P(30, 214)} ${P(30, 228)}Z`));
  g.texts.push(mono(52, 230, "THE SERIES", { size: 15, ls: 4 }));
}
const SRC = [
  ["entry", "projects.json", "one entry per project:", "name, category, tagline, links"],
  ["brief", "BRIEF.md", "message: the film", "in one sentence"],
  ["chapters", "film.mjs", "every frame and chapter card,", "with the time it starts"],
];
for (const [k, name, a, b] of SRC) {
  const y = ROW[k], g = key(k, k === "chapters" ? "acc" : "main");
  g.items.push(file(64, y - 50, 74, 96));
  g.items.push(writing(78, y - 16, 44, 4, 14, y));
  g.texts.push(mono(160, y - 18, name, { size: 20, ls: 0 }));
  g.texts.push(note(160, y + 14, a, { size: 21 }));
  g.texts.push(note(160, y + 40, b, { size: 21 }));
  // into the catalog
  g.items.push(path_(`M${P(470, y - 10)}L${P(676, y - 10)}` + arrowHead(676, y - 10, 0, 12)));
}
// the delivered files: always there, drawn with the plate
{
  const y = ROW.files;
  for (let i = 0; i < 3; i++) main.push(file(56 + i * 14, y - 50 + i * 8, 58, 76));
  lbl.push(mono(160, y - 18, "THE FINISHED FILM", { size: 17, ls: 2 }));
  lbl.push(note(160, y + 14, "its video, captions, poster;", { size: 21 }));
  lbl.push(note(160, y + 40, "ffprobe reads length and frame size", { size: 21 }));
  main.push(path_(`M${P(470, y - 10)}L${P(676, y - 10)}` + arrowHead(676, y - 10, 0, 12)));
}

// ---------------------------------------------------------------- the catalog (middle)
main.push(rect(690, 214, 340, 616, 14));
main.push(line(690, 262, 1030, 262));
lbl.push(mono(710, 246, "THE CATALOG", { size: 17, ls: 4 }));
lbl.push(mono(1012, 246, "41 FILMS", { anchor: "end", size: 15, ls: 2 }));
const FIELDS = {
  entry: ["id · name · category", "tagline · live · source"],
  brief: ["description"],
  chapters: ["chapters: [", "  { time, title }, … ]"],
  files: ["video · captions · poster", "duration · width · height"],
};
for (const [k, rows] of Object.entries(FIELDS)) {
  const y = ROW[k];
  rows.forEach((r, i) => {
    const t = mono(712 + (r.startsWith("  ") ? 19 : 0), y - 4 + i * 26 - (rows.length - 1) * 8, r.trim(), { size: 17, ls: 0 });
    if (k === "chapters") key("chapters", "acc").texts.push(t);
    else lbl.push(t);
  });
}
for (const y of [370, 510, 650]) det.push(path_(`M${P(706, y)}L${P(1014, y)}`));

// ---------------------------------------------------------------- what it feeds (right)
const OUT = [
  ["the home page: search, categories", 290],
  ["a page for every film", 380],
  ["/api/films.json", 470],
  ["thumbnails, 400 and 800 wide", 560],
  ["a share image: nine posters, 3 × 3", 650],
];
for (const [what, y] of OUT) {
  main.push(path_(`M${P(1040, y)}L${P(1100, y)}` + arrowHead(1100, y, 0, 10)));
  lbl.push(note(1116, y + 7, what, { size: 21 }));
}
// small sketches under the list: the share image's 3 by 3 grid of posters, 1200 by 630
{
  const x0 = 1120, y0 = 686, cw = 92, ch = 48.3;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) det.push(rect(x0 + c * cw, y0 + r * ch, cw - 6, ch - 6, 3));
  lbl.push(mono(x0 + 3 * cw + 14, y0 + 78, "1200 × 630", { size: 14, ls: 1 }));
}

writePlate("catalog", "The catalog: read from the series itself", { con, main, det, acc, lbl });
appendKeyed("catalog", K);
