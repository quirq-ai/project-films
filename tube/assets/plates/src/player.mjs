// player: THE PLAYER, ALONE. What a page that frames a qtube film can do with it, from the
// player's own script as the site serves it (FACTS.md): the options read from the address
// (autoplay=1 plays muted, muted=1, loop=1, start=90 or t=1m30s, captions=1, controls=0), the
// messages a page sends (play, pause, mute, unmute, seek with a time) and the ones the player
// answers with (ready, play, pause, ended, each with id, time and duration), and captions off by
// default because every film already shows each spoken line on screen.
//
// Drawn at full size (the scene mounts it at scale 1): keep the drawing inside x 20 to 1580,
// y 190 to 840. Keyed groups land on the narrator's words: opt, send, hear, cap.
//
//   node assets/plates/src/player.mjs

import { W, H, line, circle, rect, path_, P, centreLine, ticks, writing, hatch, arrowHead, register, mono, note, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const K = {
  opt: { tone: "det", items: [], texts: [] },
  send: { tone: "main", items: [], texts: [] },
  hear: { tone: "main", items: [], texts: [] },
  cap: { tone: "acc", items: [], texts: [] },
};

// ---------------------------------------------------------------- construction
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
con.push(centreLine(30, 560, 1570, 560));
con.push(centreLine(300, 350, 300, 820));
con.push(centreLine(1270, 350, 1270, 700));
con.push(ticks(570, 820, 990, 820, 21, 5, 5, -1));

// ---------------------------------------------------------------- the address and its options
const ADDR = "tube.quirq.dev/embed/<id>?autoplay=1&muted=1&loop=1&start=90&captions=1&controls=0";
const FS = 24, CW = FS * 0.6; // JetBrains Mono advances 0.6 em
const AX = Math.round((W - ADDR.length * CW) / 2), AY = 232;
lbl.push(mono(AX, AY, ADDR, { size: FS, ls: 0 }));
// the options, each underlined, with a leader down to what it does (two rows of notes)
const OPTS = [
  ["autoplay=1", "plays at once, muted", 0],
  ["muted=1", "starts muted", 1],
  ["loop=1", "plays again", 0],
  ["start=90", "from 1:30, or t=1m30s", 1],
  ["captions=1", "captions on", 0],
  ["controls=0", "a click plays and pauses", 1],
];
for (const [opt, what, row] of OPTS) {
  const i = ADDR.indexOf(opt);
  const x1 = AX + i * CW, x2 = AX + (i + opt.length) * CW, cx = (x1 + x2) / 2;
  const ny = row ? 330 : 296;
  K.opt.items.push(path_(`M${P(x1 + 2, AY + 12)}L${P(x2 - 2, AY + 12)}`));
  K.opt.items.push(path_(`M${P(cx, AY + 16)}L${P(cx, ny - 24)}`));
  K.opt.items.push(circle(cx, ny - 24, 2.6));
  K.opt.texts.push(note(cx, ny, what, { anchor: "middle", size: 21 }));
}
lbl.push(mono(AX, AY - 40, "OPTIONS, READ FROM THE ADDRESS", { size: 15, ls: 3 }));
det.push(path_(`M${P(AX, AY - 30)}L${P(AX + ADDR.length * CW, AY - 30)}`));
det.push(ticks(AX, AY - 30, AX + ADDR.length * CW, AY - 30, ADDR.length, 4, 5, 1));

// ---------------------------------------------------------------- any page, with the iframe in it
const PG = { x: 40, y: 380, w: 520, h: 390 };
main.push(rect(PG.x, PG.y, PG.w, PG.h, 12));
main.push(line(PG.x, PG.y + 34, PG.x + PG.w, PG.y + 34));
for (const dx of [20, 36, 52]) det.push(circle(PG.x + dx, PG.y + 17, 4.2));
det.push(rect(PG.x + 76, PG.y + 9, 300, 16, 8));
det.push(writing(PG.x + 40, PG.y + 66, 300, 2, 18, 4));
const IF = { x: PG.x + 40, y: PG.y + 106, w: 440, h: 247.5 };
main.push(rect(IF.x, IF.y, IF.w, IF.h, 6));
det.push(hatch(IF.x + 6, IF.y + 6, IF.w - 12, IF.h - 12, 14, -38));
det.push(circle(IF.x + IF.w / 2, IF.y + IF.h / 2, 26));
det.push(path_(`M${P(IF.x + IF.w / 2 - 8, IF.y + IF.h / 2 - 13)}L${P(IF.x + IF.w / 2 + 14, IF.y + IF.h / 2)}L${P(IF.x + IF.w / 2 - 8, IF.y + IF.h / 2 + 13)}Z`));
lbl.push(mono(PG.x, PG.y - 18, "ANY PAGE", { size: 18, ls: 4 }));
lbl.push(mono(IF.x + IF.w / 2, IF.y + IF.h + 26, '<iframe src="…/embed/<id>">', { anchor: "middle", size: 15, ls: 0 }));
lbl.push(mono(PG.x, PG.y + PG.h + 32, "ANY SITE MAY FRAME IT", { size: 15, ls: 3 }));

// ---------------------------------------------------------------- the player alone (16:9)
const PL = { x: 1010, y: 380, w: 540, h: 303.75 };
main.push(rect(PL.x, PL.y, PL.w, PL.h, 8));
// its bar: the q mark, the film's name, the site
det.push(rect(PL.x + 16, PL.y + 14, 26, 26, 6));
det.push(path_(`M${P(PL.x + 54, PL.y + 27)}L${P(PL.x + 230, PL.y + 27)}`));
lbl.push(mono(PL.x + PL.w - 16, PL.y + 32, "QTUBE", { anchor: "end", size: 13, ls: 2 }));
// the big play button
det.push(circle(PL.x + PL.w / 2, PL.y + 150, 38));
det.push(path_(`M${P(PL.x + PL.w / 2 - 11, PL.y + 132)}L${P(PL.x + PL.w / 2 + 19, PL.y + 150)}L${P(PL.x + PL.w / 2 - 11, PL.y + 168)}Z`));
// the film's own line, burned in near the bottom, as in every film
const CAPY = PL.y + 262;
det.push(path_(`M${P(PL.x + 150, CAPY)}L${P(PL.x + 392, CAPY)}`));
det.push(path_(`M${P(PL.x + 196, CAPY + 14)}L${P(PL.x + 346, CAPY + 14)}`));
lbl.push(mono(PL.x, PL.y - 18, "THE PLAYER · /embed/<id>", { size: 18, ls: 4 }));

// ---------------------------------------------------------------- the messages
// the page sends: one long arrow, then what it can say
const SX1 = PG.x + PG.w + 14, SX2 = PL.x - 14, SY = 440;
K.send.items.push(path_(`M${P(SX1, SY)}L${P(SX2, SY)}` + arrowHead(SX2, SY, 0, 14)));
K.send.texts.push(mono(SX1 + 10, SY - 16, "THE PAGE SENDS", { size: 15, ls: 3 }));
const SENDS = ["{ quirqtube: 'play' }", "'pause'   'mute'   'unmute'", "{ quirqtube: 'seek', time: 42 }"];
SENDS.forEach((s, i) => K.send.texts.push(mono(SX1 + 10, SY + 34 + i * 27, s, { size: 16, ls: 0 })));
// the player answers
const HY = 590;
K.hear.items.push(path_(`M${P(SX2, HY)}L${P(SX1, HY)}` + arrowHead(SX1, HY, Math.PI, 14)));
K.hear.texts.push(mono(SX2 - 10, HY - 16, "THE PLAYER ANSWERS", { anchor: "end", size: 15, ls: 3 }));
const HEARS = ["'ready'   'play'   'pause'   'ended'", "each with id, time, duration"];
HEARS.forEach((s, i) => K.hear.texts.push(mono(SX2 - 10, HY + 34 + i * 27, s, { anchor: "end", size: 16, ls: 0 })));

// ---------------------------------------------------------------- captions: off by default
K.cap.items.push(rect(PL.x + 132, CAPY - 16, 278, 46, 12));
K.cap.items.push(path_(`M${P(PL.x + 271, CAPY + 30)}L${P(PL.x + 271, 748)}`));
K.cap.items.push(circle(PL.x + 271, 748, 3));
K.cap.texts.push(note(PL.x + 271, 782, "every film already shows each spoken line", { anchor: "middle", size: 23 }));
K.cap.texts.push(mono(PL.x + 271, 818, "SO CAPTIONS START OFF · captions=1 TURNS THEM ON", { anchor: "middle", size: 14, ls: 1.5 }));

writePlate("player", "The player alone: its options, its messages, and captions off by default", { con, main, det, acc, lbl });
appendKeyed("player", K);
