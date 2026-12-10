// elements: FILE ELEMENTS. Quirqy's fileAtomKind (molecule-layout.js:12-19) as a sieve: the
// file's name is tested for data, then documents, then images, media and fonts; anything
// else is code. Each kind is a keyed row (K-code, K-data, K-doc, K-asset) that the scene
// draws on the word that names it, with the kind's element, colour and display radius from
// FILE_ATOM_KINDS (molecule-layout.js:5-10). Atom circles are drawn at 44 px per radius unit.
// The hatching is engraving texture only: the real colours are the hex values beside it.
//
//   node assets/plates/src/elements.mjs

import { W, H, line, circle, path_, centreLine, hatchCircle, register, mono, note, display, writePlate, P, arrowHead, file } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const AX = 612; // atom centres
const SX = 512; // the sieve
const U = 44; // px per radius unit
const ROWS = [
  // key, y, element, title, line, extension lines, test order
  ["code", 262, "N", "CODE & OTHER FILES", "nitrogen · #729be8 · radius 1.20", ["anything the three tests do not match:", ".js .ts .py .go .sh .css .html, Makefile …"], "OTHERWISE", 1.2],
  ["data", 428, "O", "DATA & CONFIGURATION", "oxygen · #e97d78 · radius 1.15", [".json .jsonc .json5 .yaml .yml .toml .ini .conf", ".config .csv .tsv .sql .xml .env .lock"], "1ST TEST", 1.15],
  ["doc", 594, "H", "DOCUMENTS", "hydrogen · #ede7dc · radius 0.75", [".md .mdx .markdown .txt .rst .pdf .adoc .rtf .doc .docx .odt", "and README, LICENSE, LICENCE, CHANGELOG, AUTHORS, COPYING, NOTICE"], "2ND TEST", 0.75],
  ["asset", 760, "S", "IMAGES, MEDIA & FONTS", "sulfur · #e8cc74 · radius 1.40", [".png .jpg .jpeg .gif .svg .webp .avif .ico .bmp .tif .tiff · .mp3 .mp4 .m4a", ".wav .ogg .flac .webm .mov · .ttf .otf .woff .woff2 .eot · .glb .gltf .obj .fbx"], "3RD TEST", 1.4],
];

// ---------------------------------------------------------------- construction
con.push(centreLine(AX, 170, AX, 850));
for (const [, y] of ROWS) con.push(centreLine(AX - 86, y, AX + 86, y, [10, 5, 3, 5]));
con.push(line(680, 196, 1572, 196));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- the file that goes in
main.push(file(SX - 22, 96, 44, 56));
det.push(path_(`M${P(SX - 13, 120)}L${P(SX + 13, 120)}M${P(SX - 13, 130)}L${P(SX + 13, 130)}M${P(SX - 13, 140)}L${P(SX + 5, 140)}`));

// ---------------------------------------------------------------- L-acc: the sieve
acc.push(path_(`M${P(SX, 166)}L${P(SX, ROWS[3][1])}`));
for (const [, y, , , , , , r] of ROWS) {
  const x2 = AX - r * U - 12;
  acc.push(path_(`M${P(SX, y)}L${P(x2, y)}` + arrowHead(x2, y, 0, 11)));
}

// ---------------------------------------------------------------- labels
lbl.push(mono(680, 126, "THE FILE'S NAME PICKS ITS ELEMENT", { size: 24, ls: 4 }));
lbl.push(note(680, 172, "the code tests O, then H, then S; anything left is N", { size: 22 }));

writePlate("elements", "File elements: the file's name picks its element", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- the four kinds (keyed)
function texture(key, cx, cy, r) {
  if (key === "code") return [hatchCircle(cx, cy, r - 5, 9, 0)];
  if (key === "data") return [hatchCircle(cx, cy, r - 5, 9, 90)];
  if (key === "asset") {
    let d = "";
    for (let y = cy - r + 10; y < cy + r - 6; y += 11) for (let x = cx - r + 10; x < cx + r - 6; x += 11) {
      if (Math.hypot(x - cx, y - cy) < r - 9) d += `M${P(x - 0.6, y)}L${P(x + 0.6, y)}`;
    }
    return [path_(d)];
  }
  return [];
}

const groups = {};
for (const [key, y, el, title, sub, ext, order, r] of ROWS) {
  const R = r * U;
  groups[key] = {
    tone: "main",
    items: [circle(AX, y, R), ...texture(key, AX, y, R)],
    texts: [
      display(AX, y + 17, el, { anchor: "middle", size: 50 }),
      mono(704, y - 30, title, { size: 25, ls: 3 }),
      mono(1572, y - 30, order, { anchor: "end", size: 16, ls: 3 }),
      note(704, y + 4, sub, { size: 25 }),
      mono(704, y + 36, ext[0], { size: 16, ls: 0.6 }),
      mono(704, y + 60, ext[1], { size: 16, ls: 0.6 }),
    ],
  };
}
appendKeyed("elements", groups);
