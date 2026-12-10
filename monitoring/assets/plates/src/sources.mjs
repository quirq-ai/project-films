// sources: ONE SOURCE EACH. README:120-133 ("Only public data, from the repos that own it.
// Nothing is restated here."): state branches and config on main, read raw from
// raw.githubusercontent.com with no token, and the GitHub API with a read-only token
// (lib/github.ts:5-7, GET only). Every read is cut at 10 s (lib/fetch.ts:9-10), cached 2 to 60
// minutes (README:46; the windows in lib/sources/*.ts, 120 s to 3600 s), and comes back as
// one Signal (lib/signal.ts:14-32): a value, or one line saying why not. A read older than
// twice its window is stale (lib/signal.ts:50-60, isStaleRead). Config on main is cached
// 600 s (lib/sources/registry.ts:13, channels-config.ts:12); config/repos.json is this repo's
// own, imported at build (registry.ts:3).
// Keyed groups: K-1 state branches, K-2 config on main, K-3 the GitHub API, K-sig the Signal
// (the accent), each on its word.
//
//   node assets/plates/src/sources.mjs

import { W, H, line, circle, rect, path_, centreLine, ticks, arrow, register, mono, note, writePlate, P, file } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], acc = [], lbl = [];

// ---------------------------------------------------------------- construction
for (const [x, y] of [[W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));
con.push(line(60, 586, 1540, 586));
con.push(ticks(60, 586, 1540, 586, 74, 5, 5, 1));
const COL = [60, 580, 1100];
for (const x of COL) con.push(centreLine(x + 220, 586, x + 220, 640));

// ---------------------------------------------------------------- three columns (outlines)
for (const x of COL) main.push(rect(x, 110, 440, 452, 16));
lbl.push(note(800, 80, "only public data, from the repos that own it", { anchor: "middle", size: 24 }));

// ---------------------------------------------------------------- the Signal box (outline)
main.push(rect(450, 656, 700, 182, 16));
lbl.push(mono(800, 694, "EVERY READ BECOMES ONE SIGNAL", { anchor: "middle", size: 19, ls: 3 }));

// side notes
det.push(path_(`M${P(150, 690)}L${P(150, 802)}`));
lbl.push(mono(170, 716, "10 s", { size: 30, ls: 0 }));
lbl.push(note(170, 750, "per request, whatever the source", { size: 20 }));
lbl.push(note(170, 790, "cached 2 to 60 min", { size: 20 }));
det.push(path_(`M${P(1210, 690)}L${P(1210, 802)}`));
lbl.push(mono(1230, 716, "2×", { size: 30, ls: 0 }));
lbl.push(note(1230, 750, "read more than twice its window", { size: 20 }));
lbl.push(note(1230, 790, "ago: stale, never fresh", { size: 20 }));

writePlate("sources", "Where each value comes from: state branches, config on main, the GitHub API, one Signal", { con, main, det, acc, lbl });

// ---------------------------------------------------------------- keyed: each column's contents
const glyphBranch = (x, y) => [
  path_(`M${P(x, y - 26)}L${P(x, y + 26)}`),
  path_(`M${P(x, y + 6)}Q${P(x, y - 10)} ${P(x + 26, y - 14)}`),
  circle(x, y - 30, 5), circle(x, y + 30, 5), circle(x + 31, y - 15, 5),
];
const glyphFile = (x, y) => [file(x - 20, y - 28, 40, 54), path_(`M${P(x - 11, y - 4)}L${P(x + 11, y - 4)}M${P(x - 11, y + 6)}L${P(x + 11, y + 6)}M${P(x - 11, y + 16)}L${P(x + 5, y + 16)}`)];
const glyphApi = (x, y) => [
  path_(`M${P(x - 14, y - 26)}Q${P(x - 26, y - 26)} ${P(x - 26, y - 14)}L${P(x - 26, y - 6)}Q${P(x - 26, y)} ${P(x - 34, y)}Q${P(x - 26, y)} ${P(x - 26, y + 6)}L${P(x - 26, y + 14)}Q${P(x - 26, y + 26)} ${P(x - 14, y + 26)}`),
  path_(`M${P(x + 14, y - 26)}Q${P(x + 26, y - 26)} ${P(x + 26, y - 14)}L${P(x + 26, y - 6)}Q${P(x + 26, y)} ${P(x + 34, y)}Q${P(x + 26, y)} ${P(x + 26, y + 6)}L${P(x + 26, y + 14)}Q${P(x + 26, y + 26)} ${P(x + 14, y + 26)}`),
  circle(x - 7, y, 2.6), circle(x + 7, y, 2.6),
];
const column = (x, glyph, title, items, foot1, foot2) => {
  const out = [...glyph(x + 220, 168)];
  out.push(mono(x + 220, 242, title, { anchor: "middle", size: 21, ls: 3 }));
  out.push(line(x + 40, 262, x + 400, 262));
  items.forEach((t, j) => {
    out.push(circle(x + 52, 294 + j * 34, 3));
    out.push(mono(x + 66, 300 + j * 34, t, { size: 16, ls: 0.3 }));
  });
  out.push(note(x + 220, 508, foot1, { anchor: "middle", size: 19 }));
  out.push(note(x + 220, 534, foot2, { anchor: "middle", size: 19 }));
  out.push(arrow(x + 220, 566, x + 220, 650, 10));
  return out;
};
appendKeyed("sources", {
  1: { w: 2.4, items: column(COL[0], glyphBranch, "STATE BRANCHES", ["release: release-state", "gardener: tree-status", "test-pipelines: results", "perf: perf-data"], "raw files, no token;", "up to 5 min behind") },
  2: { w: 2.4, items: column(COL[1], glyphFile, "CONFIG ON MAIN", ["infra-config: repos.toml", "infra-config: channels.toml", "gate: settings/github.toml", "monitoring: config/repos.json"], "raw on main, cached 10 min;", "its own repos.json is built in") },
  3: { w: 2.4, items: column(COL[2], glyphApi, "THE GITHUB API", ["PRs and reviews, one search", "check runs, deployments", "the writers' workflow runs", "qq-failure issues", "the org's repo list"], "a read-only token, GET only;", "target: under 500 calls an hour") },
  sig: {
    w: 3,
    items: [
      rect(482, 712, 636, 104, 12),
      mono(800, 754, "source · sourceUrl · fetchedAt · maxAge", { anchor: "middle", size: 18, ls: 0.3 }),
      mono(800, 792, "ok: the value  |  not ok: the reason", { anchor: "middle", size: 18, ls: 0.3 }),
    ],
  },
});
