// routes: THE ADDRESSES. The site's public addresses as it serves them (FACTS.md): the watch
// page (?t=90 starts at 1:30, /<id> leads there) with its Open Graph card, the player alone
// for an iframe (any site may frame it), the media files with byte ranges (a Range request
// answered 206 Partial Content, open to any site), the catalog as JSON, and oEmbed.
//
// Drawn at full size (the scene mounts it at scale 1): keep the drawing inside x 20 to 1580,
// y 190 to 840. The addresses draw first; each row's sketch and note is a keyed group that
// lands on its word: watch, card, embed, media, range, json, oembed.

import { W, H, line, circle, rect, path_, P, centreLine, ticks, writing, hatch, arrow, arrowHead, register, mono, note, writePlate } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];
const K = {};
const key = (name, tone = "main") => (K[name] = K[name] || { tone, items: [], texts: [] });

// ---------------------------------------------------------------- construction
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
const ROWS = [262, 392, 522, 652, 782];
for (const y of ROWS.slice(1)) con.push(centreLine(30, y - 65, 1570, y - 65, [10, 8]));
con.push(line(580, 200, 580, 840));
con.push(line(1120, 200, 1120, 840));
con.push(ticks(580, 200, 580, 840, 32, 5, 4, -1));

// ---------------------------------------------------------------- the addresses (the spine)
const ADDRS = ["/watch/<id>", "/embed/<id>", "/media/<id>.mp4 .vtt .jpg", "/api/films.json", "/oembed?url=<watch link>"];
const SUBS = ["?t=90 starts at 1:30, and /<id> leads here", "the player alone", "the video, its captions, its poster", "and /api/films/<id>.json for one film", "JSON that embeds the player"];
ADDRS.forEach((a, i) => {
  const y = ROWS[i];
  lbl.push(mono(40, y - 4, a, { size: 23, ls: 0 }));
  lbl.push(note(40, y + 28, SUBS[i], { size: 20 }));
  det.push(circle(560, y - 12, 4));
});

// ---------------------------------------------------------------- 1. the watch page, and the card a shared link makes
{
  const y = ROWS[0], g = key("watch");
  g.items.push(rect(600, y - 52, 270, 104, 8));
  g.items.push(rect(612, y - 42, 150, 84.4, 4));
  g.items.push(path_(`M${P(676, y - 14)}L${P(700, y)}L${P(676, y + 14)}Z`));
  for (let i = 0; i < 4; i++) g.items.push(rect(776, y - 42 + i * 22, 30, 16.9, 2));
  g.items.push(path_([0, 1, 2, 3].map((i) => `M${P(814, y - 36 + i * 22)}L${P(856, y - 36 + i * 22)}`).join("")));
  g.texts.push(note(1140, y - 6, "one film's page, its chapters, what plays next", { size: 21 }));
  const c = key("card", "acc");
  c.items.push(rect(900, y - 52, 200, 104, 10));
  c.items.push(rect(910, y - 44, 180, 56, 4));
  c.items.push(hatch(912, y - 42, 176, 52, 9, -40));
  c.items.push(path_(`M${P(910, y + 24)}L${P(1040, y + 24)}M${P(910, y + 40)}L${P(1000, y + 40)}`));
  c.texts.push(note(1140, y + 24, "and a card with its poster, wherever it's shared", { size: 21 }));
}

// ---------------------------------------------------------------- 2. the player alone
{
  const y = ROWS[1], g = key("embed");
  let d = "";
  const dash = (ax, ay, bx, by) => {
    const L = Math.hypot(bx - ax, by - ay), ux = (bx - ax) / L, uy = (by - ay) / L;
    for (let t = 0; t < L; t += 14) {
      const e = Math.min(L, t + 8);
      d += `M${P(ax + ux * t, ay + uy * t)}L${P(ax + ux * e, ay + uy * e)}`;
    }
  };
  dash(600, y - 52, 870, y - 52); dash(870, y - 52, 870, y + 52); dash(870, y + 52, 600, y + 52); dash(600, y + 52, 600, y - 52);
  g.items.push(path_(d));
  g.items.push(rect(655, y - 45, 160, 90, 4));
  g.items.push(circle(735, y, 18));
  g.items.push(path_(`M${P(729, y - 9)}L${P(743, y)}L${P(729, y + 9)}Z`));
  g.texts.push(mono(900, y + 5, "ANY PAGE", { size: 13, ls: 2 }));
  g.texts.push(note(1140, y - 6, "for an iframe on any page:", { size: 21 }));
  g.texts.push(note(1140, y + 24, "any site may frame it", { size: 21 }));
}

// ---------------------------------------------------------------- 3. the files, by byte range
{
  const y = ROWS[2], g = key("media");
  g.items.push(rect(600, y - 20, 500, 40, 4));
  let sp = "";
  for (let x = 612; x < 1092; x += 20) sp += `M${P(x, y - 14)}L${P(x + 8, y - 14)}M${P(x, y + 14)}L${P(x + 8, y + 14)}`;
  g.items.push(path_(sp));
  for (let x = 650; x < 1100; x += 75) g.items.push(line(x, y - 8, x, y + 8));
  g.texts.push(note(1140, y - 6, "they seek without the whole file,", { size: 21 }));
  g.texts.push(note(1140, y + 24, "and load on any site", { size: 21 }));
  const r = key("range", "acc");
  r.items.push(rect(800, y - 27, 150, 54, 6));
  r.items.push(hatch(803, y - 24, 144, 48, 8, -45));
  r.texts.push(mono(875, y - 38, "Range: bytes=…", { anchor: "middle", size: 15, ls: 0 }));
  r.texts.push(mono(875, y + 50, "206 Partial Content", { anchor: "middle", size: 15, ls: 0.5 }));
}

// ---------------------------------------------------------------- 4. the catalog
{
  const y = ROWS[3], g = key("json");
  const J = [[0, '{ "count": 41,'], [2, '"films": [ { "id", "name", "chapters",'], [4, '"watch", "embed", "video", … } ] }']];
  J.forEach(([ind, s], i) => g.texts.push(mono(614 + ind * 9.6, y - 22 + i * 26, s, { size: 16, ls: 0 })));
  g.items.push(path_(`M${P(600, y - 46)}L${P(600, y + 46)}`));
  g.texts.push(note(1140, y - 6, "every film and every link,", { size: 21 }));
  g.texts.push(note(1140, y + 24, "in one file for any program", { size: 21 }));
}

// ---------------------------------------------------------------- 5. oEmbed
{
  const y = ROWS[4], g = key("oembed");
  g.texts.push(mono(604, y + 6, "…/watch/<id>", { size: 16, ls: 0 }));
  g.items.push(rect(596, y - 18, 138, 34, 17));
  g.items.push(path_(`M${P(748, y)}L${P(880, y)}` + arrowHead(880, y, 0, 12)));
  g.texts.push(mono(814, y - 14, "type: video", { anchor: "middle", size: 13, ls: 0.5 }));
  g.texts.push(mono(814, y + 26, "html: <iframe>", { anchor: "middle", size: 13, ls: 0.5 }));
  g.items.push(rect(900, y - 45, 160, 90, 4));
  g.items.push(circle(980, y, 18));
  g.items.push(path_(`M${P(974, y - 9)}L${P(988, y)}L${P(974, y + 9)}Z`));
  g.texts.push(note(1140, y - 6, "paste a watch link into a page", { size: 21 }));
  g.texts.push(note(1140, y + 24, "that knows oEmbed: it plays", { size: 21 }));
}

writePlate("routes", "The addresses: watch, embed, media with byte ranges, the catalog, oEmbed", { con, main, det, acc, lbl });
appendKeyed("routes", K);
