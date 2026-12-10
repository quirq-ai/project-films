// index: ONE LIST. How the index is put together (README.md 2.2 and 6; index.html at main
// 97f869c, the file the live site serves since the redeploy of 10 Dec 2026): the manifest,
// one fetch, and the page it renders: a search box and topic chips that write ?q=, ?topic=
// and ?kind= to the address (index.html:1149-1155), the featured lead, then the rows sorted
// by published date, newest first (:1322-1324). On the right, the search index: built ahead
// by tools/build-search-index.py, one word list per post, fetched only when the search box
// is first used (:1095-1098, :1263-1271; README.md:205-208). Keyed groups, drawn on their
// words:
//   K-1 the fetch of posts.json ("fetch"), K-2 search-index.json and its own fetch
//   ("search"), K-3 "only on first use" in the accent ("first").
//
//   node assets/plates/src/index.mjs

import { W, H, line, circle, rect, path_, hatch, ticks, writing, register, mono, note, writePlate, P, file, arrowHead } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- construction
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
con.push(ticks(100, 830, 1500, 830, 56, 5, 4, 1));

// ---------------------------------------------------------------- posts.json
const MX = 100, MY = 200, MW = 270, MH = 500;
main.push(file(MX, MY, MW, MH, 0.14));
lbl.push(mono(MX, MY - 24, "posts.json", { size: 22, ls: 1 }));
for (let i = 0; i < 6; i++) {
  const y = MY + 64 + i * 70;
  det.push(path_(`M${P(MX + 30, y)}L${P(MX + 40, y)}L${P(MX + 40, y + 48)}L${P(MX + 30, y + 48)}`));
  det.push(writing(MX + 56, y + 10, 170, 2, 22, 3 + i));
}
lbl.push(note(MX, MY + MH + 44, "one entry per post:", { size: 24 }));
lbl.push(mono(MX, MY + MH + 80, "slug · title · published", { size: 18, ls: 1 }));
lbl.push(mono(MX, MY + MH + 108, "kind · topics · featured", { size: 18, ls: 1 }));

// ---------------------------------------------------------------- the page it renders
const PX0 = 580, PY0 = 160, PW = 380, PH = 640;
main.push(rect(PX0, PY0, PW, PH, 12));
lbl.push(mono(PX0, PY0 - 24, "index.html", { size: 22, ls: 1 }));
// the search box: a magnifier and a line of placeholder
const SBY = PY0 + 26, SBH = 34, SCY = SBY + SBH / 2;
main.push(rect(PX0 + 22, SBY, PW - 44, SBH, 17));
det.push(circle(PX0 + 44, SCY - 2, 7));
det.push(path_(`M${P(PX0 + 49, SCY + 3)}L${P(PX0 + 55, SCY + 9)}`));
det.push(writing(PX0 + 68, SCY, 150, 1, 18, 7));
// topic chips, one row, then "+ more"
{
  let x = PX0 + 22;
  const y = PY0 + 76;
  for (const w of [60, 74, 52, 66]) { det.push(rect(x, y, w, 24, 12)); x += w + 10; }
  det.push(path_(`M${P(x + 4, y + 12)}L${P(x + 16, y + 12)}M${P(x + 10, y + 6)}L${P(x + 10, y + 18)}`));
}
const AX = PX0 + PW + 24;
det.push(path_(`M${P(PX0 + PW - 12, PY0 + 88)}L${P(AX - 10, PY0 + 88)}`));
lbl.push(mono(AX, PY0 + 94, "?q=  ?topic=  ?kind=", { size: 18, ls: 1 }));
// the featured lead
main.push(rect(PX0 + 22, PY0 + 124, PW - 44, 132, 8));
det.push(writing(PX0 + 40, PY0 + 158, 160, 3, 24, 9));
det.push(rect(PX0 + 232, PY0 + 136, 114, 108, 6));
det.push(hatch(PX0 + 232, PY0 + 136, 114, 108, 12, -35));
det.push(path_(`M${P(PX0 + PW - 22, PY0 + 190)}L${P(AX - 10, PY0 + 190)}`));
lbl.push(mono(AX, PY0 + 196, "FEATURED", { size: 19, ls: 3 }));
// the rows, newest first
for (let i = 0; i < 5; i++) {
  const y = PY0 + 300 + i * 64;
  det.push(line(PX0 + 22, y - 16, PX0 + PW - 22, y - 16));
  det.push(path_(`M${P(PX0 + 38, y + 8)}L${P(PX0 + 88, y + 8)}`));
  det.push(writing(PX0 + 110, y + 8, 230, 2, 20, 20 + i));
}
main.push(path_(`M${P(PX0 - 26, PY0 + 294)}L${P(PX0 - 26, PY0 + 604)}` + arrowHead(PX0 - 26, PY0 + 604, Math.PI / 2, 12)));
det.push(path_(`M${P(PX0 + PW - 22, PY0 + 428)}L${P(AX - 10, PY0 + 428)}`));
lbl.push(mono(AX, PY0 + 434, "NEWEST FIRST", { size: 19, ls: 3 }));
lbl.push(note(AX, PY0 + 470, "dates sort as text", { size: 24 }));

writePlate("index", "One list: posts.json, one fetch, and the index it renders; search loads its word list on first use", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed parts
const SX = 1250, SY = 150, SW = 230, SH = 290;
const groups = {
  // K-1: the one fetch, manifest to page
  1: {
    w: 2.8,
    items: [
      path_(`M${P(MX + MW + 14, 330)}L${P(PX0 - 14, 330)}` + arrowHead(PX0 - 14, 330, 0, 13)),
      mono((MX + MW + PX0) / 2, 310, "fetch(\"posts.json\")", { anchor: "middle", size: 17, ls: 0 }),
    ],
  },
  // K-2: the search index, a word list per post, and its own fetch into the search box
  2: {
    w: 2.4,
    items: [
      file(SX, SY, SW, SH, 0.16),
      ...Array.from({ length: 5 }, (_, i) => writing(SX + 30, SY + 56 + i * 48, 170, 2, 18, 30 + i)),
      path_(`M${P(SX - 14, SCY)}L${P(PX0 + PW + 14, SCY)}` + arrowHead(PX0 + PW + 14, SCY, Math.PI, 13)),
      mono(SX, SY - 24, "search-index.json", { size: 22, ls: 1 }),
      mono((SX - 14 + PX0 + PW + 14) / 2, SCY - 18, "fetch(\"search-index.json\")", { anchor: "middle", size: 16, ls: 0 }),
      note(SX, SY + SH + 44, "a word list per post", { size: 24 }),
    ],
  },
  // K-3: when it is fetched, the accent
  3: {
    w: 2.4,
    items: [
      path_(`M${P(SX, SY + SH + 102)}L${P(SX + 236, SY + SH + 102)}`),
      mono(SX, SY + SH + 88, "ONLY ON FIRST USE", { size: 19, ls: 3 }),
    ],
  },
};
appendKeyed("index", groups);
