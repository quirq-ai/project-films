// 17 · Forty names, fourteen places. The forty named values of the finished list (lab step 8) hang
// on their lines; the chip has 63 numbered places (places.mjs). Who lives where was read from the 41
// instructions of lab step 9, by hand: 27 of the names get a place, and 13 (tests, addresses and
// counters) end up inside another instruction. Several values use one place, one after another; they
// are listed in the order the running code writes them.

import { keyedCss, run } from "./_mount.mjs";
import { NAMES, PLACES } from "./_lab.mjs";
import { MOUNT, cell, token } from "../../assets/plates/src/places-geo.mjs";

const HOME = {
  x0: ["a", "s.0.lcssa"], x1: ["n"], x8: ["9", "s.05.ph", "s.05", "add"], x9: ["wide.trip.count"], x10: ["n.vec", "indvars.iv.ph", "10"], x11: ["arrayidx"],
  v0: ["vec.phi", "4", "bin.rdx", "bin.rdx14", "bin.rdx15"], v1: ["vec.phi8", "5"], v2: ["vec.phi9", "6"], v3: ["vec.phi10", "7"],
  v4: ["wide.load"], v5: ["wide.load11"], v6: ["wide.load12"], v7: ["wide.load13"],
};
const placed = Object.entries(HOME).flatMap(([p, l]) => l.map((n, i) => ({ n, p, i })));
if (Object.keys(HOME).join(" ") !== PLACES.join(" ")) throw new Error("17: the fourteen places");
if (placed.length !== 27 || new Set(placed.map((t) => t.n)).size !== 27 || placed.some((t) => !NAMES.includes(t.n))) throw new Error("17: the names");
const seat = [...placed].sort((a, b) => a.i - b.i || Object.keys(HOME).indexOf(a.p) - Object.keys(HOME).indexOf(b.p)).map((t) => t.n);
const order = [...seat, ...NAMES.filter((n) => !seat.includes(n))]; // the waiting column: by turn, then the 13

const G = { w: 148, h: 36, s: 1.34 };
const at1 = (i) => [120 + 105 + (i % 8) * 210, 300 + Math.floor(i / 8) * 124]; // forty on five lines
const at2 = (i) => [120 + G.w / 2 + (i % 3) * 155, 252 + Math.floor(i / 3) * 42]; // the column beside the rack
const X8 = cell("x8");

export default {
  id: "17",
  css: `${keyedCss("#s17")}
#s17 .pw { position: absolute; left: ${MOUNT.x}px; top: ${MOUNT.y}px; width: 1600px; height: 1000px; }
#s17 .tag { position: absolute; left: ${-G.w / 2}px; top: ${-G.h / 2}px; width: ${G.w}px; height: ${G.h}px; box-sizing: border-box; border: 1.8px solid var(--ink); border-radius: 6px 5px 5px 6px; background: var(--surface); padding-left: 20px; font: 500 12.6px/${G.h - 4}px "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s17 .tag::before { content: ""; position: absolute; left: 7px; top: ${G.h / 2 - 5.5}px; width: 7px; height: 7px; box-sizing: border-box; border: 1.6px solid var(--ink); border-radius: 50%; }
#s17 .ov { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
#s17 .ov .r { stroke-dasharray: 100 110; }
#s17 .ov .str { stroke: var(--ink2); stroke-width: 1.5; }
#s17 .ov .lit { stroke: var(--link); stroke-width: 3.6; }
#s17 .ov .all { stroke: var(--link); stroke-width: 3; }
#s17 .ov .tk { stroke: var(--ink); stroke-width: 1.8; }
#s17 .ov .tf { fill: var(--ink); stroke: none; }
#s17 .ov .ln { stroke: var(--link); stroke-width: 2.8; stroke-dasharray: 100 110; }
#s17 .hd { position: absolute; left: 120px; top: 202px; font: 500 20px/26px "JetBrains Mono", monospace; letter-spacing: 1.5px; color: var(--ink2); white-space: nowrap; }
#s17 .hd b { color: var(--link); font-weight: 700; }
#s17 .tn { position: absolute; left: 122px; font: 500 28px/38px "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s17 .n14 { position: absolute; left: 118px; top: 424px; font: var(--display-w) 190px/170px var(--display); color: var(--link); font-variant-numeric: lining-nums; white-space: nowrap; }
#s17 .n14 span { font: 500 21px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink2); margin-left: 16px; }
#s17 .nt { position: absolute; left: 120px; top: 828px; font: 400 17.5px/24px "JetBrains Mono", monospace; letter-spacing: .4px; color: var(--ink2); white-space: nowrap; }
`,
  html(ctx) {
    const p = `pathLength="100"`, M = MOUNT;
    const rods = [0, 1, 2, 3, 4].map((r) => { const y = at1(r * 8)[1] - 58; return `<path ${p} class="r" id="s17-rd${r}" d="M112 ${y}H1808"/><path ${p} class="r str" id="s17-st${r}" d="${Array.from({ length: 8 }, (_, c) => { const x = at1(c)[0] - (G.w / 2 - 10.5) * G.s; return `M${x} ${y}V${y + 58 - 4}`; }).join("")}"/>`; }).join("");
    const box = (n, cls, id) => { const c = cell(n); return `<rect class="${cls}" id="${id}" x="${M.x + c.x}" y="${M.y + c.y}" width="${c.w}" height="${c.h}" rx="4"/>`; };
    const names = [...Array.from({ length: 31 }, (_, i) => "x" + i), ...Array.from({ length: 32 }, (_, i) => "v" + i)];
    const toks = placed.map((t) => { const k = token(t.p, t.i), r = `x="${(M.x + k.x).toFixed(1)}" y="${M.y + k.y}" width="${k.w}" height="${k.h}" rx="2"`; return `<rect class="tk" id="s17-k${order.indexOf(t.n)}" ${r}/><rect class="tf" id="s17-f${order.indexOf(t.n)}" ${r}/>`; }).join("");
    return `${ctx.fig(13, run("-O2"))}
<div class="pw" id="s17-pw">${ctx.plate("places")}</div>
<svg class="ov" viewBox="0 0 1920 1080"><g id="s17-rods">${rods}</g><g id="s17-all">${names.map((n) => box(n, "all", "s17-c" + n)).join("")}</g>${PLACES.map((n) => box(n, "lit", "s17-l" + n)).join("")}${toks}<path ${p} class="ln" id="s17-ln" d="M300 318H${M.x - 14}Q${M.x + 8} 318 ${M.x + 8} 340V${(M.y + X8.y + X8.h / 2 - 22).toFixed(1)}Q${M.x + 8} ${(M.y + X8.y + X8.h / 2).toFixed(1)} ${M.x + 30} ${(M.y + X8.y + X8.h / 2).toFixed(1)}H${M.x + X8.x - 5}"/></svg>
<div data-layout-ignore>${NAMES.map((n, i) => {
      const j = order.indexOf(n), t = placed.find((q) => q.n === n), a = at1(i), b = at2(j), k = t ? token(t.p, t.i) : null;
      return `<div style="position:absolute;left:0;top:0" class="tw" id="s17-t${j}" data-i="${i}" data-a="${a.join(",")}" data-b="${b.join(",")}"${t ? ` data-c="${(M.x + k.x + k.w / 2).toFixed(1)},${M.y + k.y + k.h / 2}" data-turn="${t.i}" data-place="${t.p}"` : ""}><div class="tag">%${n}</div></div>`;
    }).join("")}</div>
<div class="hd" id="s17-h">40 NAMES IN THE FINISHED LIST</div><div class="hd" id="s17-h8"><b>x8</b>, IN TURN</div>
${HOME.x8.map((n, i) => `<div class="tn" id="s17-n${i}" style="top:${238 + i * 41}px">%${n}</div>`).join("")}
<div class="n14" id="s17-n14" data-layout-allow-overlap>14<span>OF 63 PLACES</span></div>
<div class="nt" id="s17-nt">13 NAMES END UP INSIDE AN INSTRUCTION</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n), xy = (s) => s.split(",").map(Number);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    // forty names on their lines
    const tags = $$(".tw").sort((a, b) => a.dataset.i - b.dataset.i);
    [0, 1, 2, 3, 4].forEach((r) => k.draw([$("#s17-rd" + r), $("#s17-st" + r)], S + r * 0.14, 0.5, 0.3));
    tags.forEach((t, i) => {
      const [x, y] = xy(t.dataset.a);
      tl.set(t, { x, y, scale: 1.34 }, S);
      tl.fromTo(t, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, S + 0.35 + i * 0.034);
    });
    k.fade($("#s17-h"), w("forty") - 0.1, 0.35);
    // a chip has no names, only numbered places
    const m = w("A") - 0.15;
    tl.fromTo($("#s17-rods"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, m);
    tags.forEach((t) => {
      const [x, y] = xy(t.dataset.a), [x2, y2] = xy(t.dataset.b);
      tl.fromTo(t, { x, y, scale: 1.34 }, { x: x2, y: y2, scale: 1, duration: 0.75, ease: "power3.inOut", immediateRender: false }, m + t.dataset.i * 0.004);
    });
    k.drawPlate($(".plate-places"), m + 0.25, 1.6, { lbl: 1.0, lblSpan: 0.9 });
    const all = $$(".all");
    tl.fromTo(all, { opacity: 0 }, { opacity: 1, duration: 0.14, ease: "none", stagger: 0.016, yoyo: true, repeat: 1, repeatDelay: 0.05 }, w("few") - 0.1);
    // the values take turns: each flies to its place, and the one before makes room
    const go = { 0: w("So") + 0.1, 1: w("take"), 2: w("turns") - 0.06, 3: w("turns") + 0.2, 4: w("turns") + 0.44 };
    tl.fromTo(tags.filter((t) => !t.dataset.c), { opacity: 1 }, { opacity: 0.42, duration: 0.3, ease: "none", immediateRender: false }, go[0]);
    tl.fromTo($("#s17-h"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, go[0]);
    tl.fromTo([...$$(".lit"), ...$$(".tk"), ...$$(".tf")], { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    const last = {};
    tags.filter((t) => t.dataset.c).sort((a, b) => a.id.slice(5) - b.id.slice(5)).forEach((t, q) => {
      const [x, y] = xy(t.dataset.b), [x2, y2] = xy(t.dataset.c), turn = +t.dataset.turn, at = go[turn] + (turn === 0 ? q * 0.035 : 0), id = t.id.slice(5), land = at + 0.42;
      tl.fromTo(t, { x, y, scale: 1 }, { x: x2, y: y2, scale: 0.12, duration: 0.45, ease: "power2.in", immediateRender: false }, at);
      tl.fromTo(t, { opacity: 1 }, { opacity: 0, duration: 0.1, ease: "none", immediateRender: false }, land - 0.08);
      tl.fromTo([$("#s17-k" + id), $("#s17-f" + id)], { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none", immediateRender: false }, land - 0.03);
      if (turn === 0) tl.fromTo($("#s17-l" + t.dataset.place), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none", immediateRender: false }, land);
      else tl.fromTo($("#s17-f" + last[t.dataset.place]), { opacity: 1 }, { opacity: 0, duration: 0.12, ease: "none", immediateRender: false }, land);
      last[t.dataset.place] = id;
    });
    k.fade($("#s17-h8"), go[1] - 0.05, 0.25);
    [0, 1, 2, 3].forEach((i) => tl.fromTo($("#s17-n" + i), { opacity: 0, x: -12 }, { opacity: 1, x: 0, duration: 0.25, ease: "power2.out" }, i ? go[i] + 0.3 : go[1]));
    k.draw([$("#s17-ln")], go[1] + 0.1, 0.5, 0);
    k.rise($("#s17-n14"), w("fourteen") - 0.05, { y: 18, dur: 0.5 });
    tl.fromTo($$(".lit"), { strokeWidth: 3.6 }, { strokeWidth: 6.4, duration: 0.2, ease: "power2.out", yoyo: true, repeat: 1, stagger: 0.02, immediateRender: false }, w("fourteen"));
    k.fade($("#s17-nt"), w("fourteen") + 0.25, 0.35);
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("list"), vol: 0.14 },
      { name: "page", at: ctx.word("A") - 0.1, vol: 0.16 },
      { name: "tick", at: ctx.word("few"), vol: 0.14 },
      { name: "keys", at: ctx.word("So") + 0.5, vol: 0.2 },
      ...[0, 1, 2, 3].map((i) => ({ name: "tick", at: [ctx.word("take"), ctx.word("turns") - 0.06, ctx.word("turns") + 0.2, ctx.word("turns") + 0.44][i] + 0.4, vol: 0.18 })),
      { name: "seal", at: ctx.word("fourteen"), vol: 0.18 },
    ];
  },
};
