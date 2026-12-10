// 08 · Go online. `lan up` on both sides, from the LOCAL RUN: alice shares web and assets on
// "each", bob connects to both on "runs"; each roster then shows the other online, direct.
// Beside them the process plate: the node with WireGuard inside the program (the accent) on
// "WireGuard", what the process serves on "itself", root and a system VPN struck on "root"
// and "VPN" (README.md:11).

import { PL } from "./_mount.mjs";
import { termCss, termCard } from "./_term.mjs";
import { log } from "./_run.mjs";

const T = { font: 19, lh: 31, pad: 20, padX: 26, gap: 14 };
const a = log("alice-up"), b = log("bob-up");
const A = { x: 120, y: 206, w: 800, lines: [["c", "lan up --port web=3000 --dir assets=./build"], ["o", a[0]], ["o", a[1]], ["o", a[4]], ["o", a[5]]] };
const B = { x: 120, y: 500, w: 800, lines: [["c", "lan up --connect alice/web=8080 --connect alice/assets=8081"], ["o", b[0]], ["o", b[1]], ["o", b[2]], ["o", b[3]], ["o", b[4]]] };

export default {
  id: "08",
  css: `${termCss("#s08", T)}
#s08 .pw { position: absolute; left: ${PL.x}px; top: ${PL.y}px; width: ${PL.w}px; height: ${PL.h}px; }
#s08 .plate-svg .K { color: var(--ink); }
#s08 .plate-svg .K text { fill: var(--ink2); }
#s08 .plate-svg .K-wg { color: var(--link); }
#s08 .plate-svg .K-wg text { fill: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(3, "INSIDE lan up · LOCAL RUN")}
<div class="pw" id="s08-pw">${ctx.plate("process")}</div>
${termCard(ctx, "s08-a", { ...A, label: "LOCAL RUN · ALICE", under: { 1: "(100.64.0.1)", 4: "direct" } })}
${termCard(ctx, "s08-b", { ...B, label: "LOCAL RUN · BOB", under: { 5: "direct" } })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.7, mainSpread: 0.1, detSpread: 0.12 });
    tl.fromTo($("#s08-pw"), { scale: 1.015, transformOrigin: "75% 50%" }, { scale: 1, duration: T, ease: "none" }, S);
    tl.fromTo([$("#s08-a"), $("#s08-b")], { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out", stagger: 0.12 }, S + 0.05);
    const fade = (els, at, st = 0.08) => tl.fromTo(els, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: st }, at);
    // alice's lan up types at once, bob's as "each of them" is said
    const each = k.word(seg, "each");
    k.typeOn($("#s08-a-c0"), S + 0.15, 0.6);
    fade([$("#s08-a-l1"), $("#s08-a-l2")], S + 0.85);
    const runs = k.word(seg, "runs");
    k.typeOn($("#s08-b-c0"), each - 0.1, 0.7);
    fade([$("#s08-b-l1"), $("#s08-b-l2"), $("#s08-b-l3")], runs + 0.3);
    // the rosters: each sees the other, direct
    const up = k.word(seg, "up");
    fade([$("#s08-a-l3"), $("#s08-a-l4"), $("#s08-b-l4"), $("#s08-b-l5")], up + 0.2, 0.06);
    const G = (key) => svg.querySelector(".K-" + key);
    const show = (key, at, dur = 0.6, spread = 0.15) => {
      const g = G(key);
      const strokes = Array.from(g.querySelectorAll("path,circle,rect,line"));
      if (strokes.length) k.draw(strokes, at, dur, spread, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", stagger: 0.06 }, at + 0.2);
    };
    const wg = k.word(seg, "WireGuard");
    show("wg", wg - 0.2, 0.7, 0.15);
    k.strike($("#s08-a-u1"), wg + 0.3, 0.4, 0);
    show("parts", k.word(seg, "itself") - 0.3, 0.5, 0.1);
    k.strike([$("#s08-a-u4"), $("#s08-b-u5")], k.word(seg, "itself") + 0.2, 0.4, 0.1);
    show("root", k.word(seg, "root") - 0.05, 0.35, 0);
    show("vpn", k.word(seg, "VPN") - 0.05, 0.35, 0);
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.seg.start + 0.15, vol: 0.26 },
      { name: "keys", at: ctx.word("each") - 0.1, vol: 0.26 },
      { name: "tick", at: ctx.word("root"), vol: 0.16 },
      { name: "tick", at: ctx.word("VPN"), vol: 0.16 },
    ];
  },
};
