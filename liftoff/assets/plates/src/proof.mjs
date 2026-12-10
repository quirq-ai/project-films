// proof: THE PROOF. The verify step (src/pipeline.js:372-396, src/registry.js:114-131): after
// the push, Liftoff asks the registry what the tag points to now, HEAD
// /v2/<repo>/manifests/<tag> signed in as the same push account (a pull token where the
// registry uses tokens, registry.js:62-95, 118-120), and compares the answer's Docker-Content-Digest (or the SHA-256 of the manifest,
// registry.js:123-129) with the digest docker push reported (pipeline.js:351-353). Only the
// same digest is "Verified"; another digest or no tag fails the deploy at verify; a registry
// that will not answer leaves it "Pushed, not confirmed" (pipeline.js:377-394, README:176,
// public/app.js:184, 188).
//
// The digests are the local run's deploy #8 of the made-up app my-app (11 Dec 2026), checked
// against the stand-in registry: pushed and served sha256:0cd91d70e25c... (logs/cli-deploy-8).
//
//   node assets/plates/src/proof.mjs

import { W, H, line, circle, rect, path_, centreLine, ticks, arrow, register, mono, note, writePlate, P } from "./lib.mjs";
import { appendKeyed } from "./keyed.mjs";

const con = [], main = [], det = [], lbl = [];
const LX = 220, RX = 1380;
const D8 = "sha256:0cd91d70e25c…";

// ---------------------------------------------------------------- construction
con.push(centreLine(346, 300, 1254, 300));
con.push(ticks(110, 646, 1490, 646, 46, 5, 5, 1));
for (const [x, y] of [[40, 40], [W - 40, 40], [40, H - 40], [W - 40, H - 40]]) con.push(register(x, y, 14));

// ---------------------------------------------------------------- Liftoff (a console)
main.push(rect(LX - 110, 222, 220, 140, 10));
main.push(path_(`M${P(LX - 18, 362)}L${P(LX - 26, 388)}M${P(LX + 18, 362)}L${P(LX + 26, 388)}M${P(LX - 60, 388)}L${P(LX + 60, 388)}`));
det.push(line(LX - 110, 246, LX + 110, 246));
for (const dx of [-94, -82, -70]) det.push(circle(LX + dx, 234, 3.6));
det.push(path_(`M${P(LX - 80, 280)}L${P(LX - 64, 294)}L${P(LX - 80, 308)}`));
det.push(line(LX - 54, 310, LX + 10, 310));
det.push(line(LX - 80, 332, LX + 60, 332));
lbl.push(mono(LX, 204, "LIFTOFF", { anchor: "middle", size: 22, ls: 4, weight: 600 }));
lbl.push(mono(LX, 430, "DOCKER PUSH REPORTED", { anchor: "middle", size: 14, ls: 2 }));
lbl.push(mono(LX, 462, D8, { anchor: "middle", size: 20, ls: 0 }));

// ---------------------------------------------------------------- the registry (a rack)
main.push(rect(RX - 110, 222, 220, 150, 8));
for (let i = 1; i < 3; i++) main.push(line(RX - 110, 222 + i * 50, RX + 110, 222 + i * 50));
for (let i = 0; i < 3; i++) det.push(rect(RX - 20, 240 + i * 50, 40, 12, 3));
for (let i = 0; i < 3; i++) det.push(circle(RX + 84, 247 + i * 50, 4));
lbl.push(mono(RX, 204, "REGISTRY", { anchor: "middle", size: 22, ls: 4, weight: 600 }));
lbl.push(mono(RX, 430, "DOCKER-CONTENT-DIGEST", { anchor: "middle", size: 14, ls: 2 }));

writePlate("proof", "The proof: ask the registry what the tag points to now, and compare digests", { con, main, det, acc: [], lbl });

// ---------------------------------------------------------------- keyed groups
const groups = {};

// K-ask: the question, over the wire
groups.ask = {
  w: 2.6,
  items: [
    arrow(LX + 130, 274, RX - 130, 274, 13),
    mono(800, 254, "HEAD /v2/my-app-xo-abc123/app/manifests/latest", { anchor: "middle", size: 18, ls: 0 }),
    note(800, 214, "signed in as the same push account", { anchor: "middle", size: 22 }),
  ],
};
// K-tag: the tag on the rack
{
  const x = RX - 150, y = 330;
  groups.tag = {
    w: 2.2,
    items: [
      path_(`M${P(RX - 110, 322)}L${P(x + 32, y)}`),
      path_(`M${P(x + 32, y)}L${P(x + 18, y - 14)}L${P(x - 54, y - 14)}L${P(x - 54, y + 14)}L${P(x + 18, y + 14)}Z`),
      circle(x + 14, y, 4),
      mono(x - 20, y + 6, "latest", { anchor: "middle", size: 15, ls: 0 }),
    ],
  };
}
// K-answer: what it points to now
groups.answer = {
  w: 2.6,
  items: [
    arrow(RX - 130, 352, LX + 130, 352, 13),
    mono(800, 384, "200 · Docker-Content-Digest", { anchor: "middle", size: 18, ls: 0 }),
    mono(RX, 462, D8, { anchor: "middle", size: 20, ls: 0 }),
  ],
};
// K-cmp: the two digests, brought together
groups.cmp = {
  w: 2.2,
  items: [
    path_(`M${P(LX, 480)}L${P(LX, 530)}L${P(752, 530)}`),
    path_(`M${P(RX, 480)}L${P(RX, 530)}L${P(848, 530)}`),
    mono(800, 541, "=", { anchor: "middle", size: 34, ls: 0, weight: 600 }),
  ],
};
// K-pushed: the one it pushed
groups.pushed = { w: 3.2, items: [line(LX - 118, 476, LX + 118, 476)] };
// K-seal: verified
{
  const cx = 800, cy = 530, r = 44;
  let d = "";
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2, r0 = r + 6, r1 = r + (i % 4 === 0 ? 15 : 11);
    d += `M${P(cx + r0 * Math.cos(a), cy + r0 * Math.sin(a))}L${P(cx + r1 * Math.cos(a), cy + r1 * Math.sin(a))}`;
  }
  groups.seal = {
    w: 3.2,
    items: [circle(cx, cy, r), path_(d), mono(cx, 616, "VERIFIED", { anchor: "middle", size: 24, ls: 6, weight: 600 })],
  };
}
// K-out: every answer and what it makes of the deploy
{
  const rows = [
    ["another digest", "FAILED AT VERIFY", "something else pushed to this tag in between"],
    ["no such tag", "FAILED AT VERIFY", "the tag does not exist, right after the push"],
    ["cannot read it back", "PUSHED, NOT CONFIRMED", "the push itself still counts"],
  ];
  const items = [mono(160, 690, "THE REGISTRY SAYS", { size: 14, ls: 3 }), mono(560, 690, "THE DEPLOY", { size: 14, ls: 3 })];
  rows.forEach(([a, b, c], i) => {
    const y = 730 + i * 42;
    items.push(note(160, y, a, { size: 23 }));
    items.push(mono(560, y, b, { size: 17, ls: 2, weight: 600 }));
    items.push(note(940, y, c, { size: 21 }));
  });
  groups.out = { w: 1.2, items };
}

appendKeyed("proof", groups);
