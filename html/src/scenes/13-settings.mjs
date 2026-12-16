// 13 · 480 settings nobody wrote. The page's line 4 says what the heading is and nothing about how it
// looks: five of the open questions, beside a cabinet of empty places. Chrome fills it, row by row,
// and five drawers open to answer the five. Names, values and the count are Chrome's own for this
// heading (lab/h1-settings.txt, lab 6), and so is the heading at the end.

import fs from "node:fs";
import { box, keyedCss } from "./_mount.mjs";
import { FILE, screen } from "./_page.mjs";
import { CAB, OUT } from "../../assets/plates/src/cabinet-geo.mjs";

const M = { s: 0.9, x: 380, y: 114 };
const HELD = fs.readFileSync(new URL("../../lab/h1-settings.txt", import.meta.url), "utf8").trim().split("\n").map((l) => [l.slice(0, l.indexOf(": ")), l.slice(l.indexOf(": ") + 2)]);
const ASK = ["font-size", "font-weight", "color", "font-family", "margin-top"];
const VAL = ASK.map((n) => { const h = HELD.find((x) => x[0] === n); if (!h) throw new Error(n + " is not among Chrome's settings"); return h[1]; });
if (HELD.length !== CAB.cols * CAB.rows) throw new Error("the cabinet has the wrong number of drawers");

const rowY = (i) => M.y + M.s * (CAB.y + (OUT[i][1] + 0.5) * CAB.ch);
const outX = (i) => M.x + M.s * (CAB.x + OUT[i][0] * CAB.cw - 7);
const VX = 420, LX = 668; // where the answers stand, and where their lines begin
const SL = { x: 1246, y: 372, w: 478, h: 316 }; // the slip, enlarged

export default {
  id: "13",
  css: `
#s13 .pw { position: absolute; ${box(M)}; }
${keyedCss("#s13", ["o0", "o1", "o2", "o3", "o4"])}
${[0, 1, 2, 3, 4].map((i) => `#s13 .plate-svg .K-o${i} rect`).join(", ")} { fill: color-mix(in oklab, var(--link) 16%, var(--bg)); }
#s13 .cd { position: absolute; left: 122px; top: 222px; width: 738px; height: 114px; box-sizing: border-box; background: var(--surface); border: 2px solid var(--line); border-radius: 6px; box-shadow: 0 30px 50px -34px rgba(28,27,24,.45); }
#s13 .cd span { position: absolute; top: 0; line-height: 110px; font-family: "JetBrains Mono", monospace; font-variant-ligatures: none; white-space: pre; }
#s13 .cd .no { left: 20px; width: 34px; text-align: right; font-size: 24px; color: var(--muted); }
#s13 .cd .co { left: 80px; font-size: 38px; font-weight: 500; color: var(--ink); }
#s13 .q, #s13 .v, #s13 .u { position: absolute; white-space: nowrap; }
#s13 .q { left: 122px; font: 500 29px/40px "JetBrains Mono", monospace; color: var(--ink); }
#s13 .v { left: ${VX}px; font: 700 29px/40px "JetBrains Mono", monospace; color: var(--link); }
#s13 .u { left: ${VX}px; font: var(--display-w) 52px/40px var(--display); color: var(--link); }
#s13 .ul { position: absolute; left: ${VX}px; height: 3px; background: var(--link); transform-origin: 0 50%; }
#s13 .ov { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 2.4; }
#s13 .ov path { stroke-dasharray: 100 110; }
#s13 .n { position: absolute; left: 110px; top: 682px; font: var(--display-w) 232px/.86 var(--display); letter-spacing: -0.015em; color: var(--ink); white-space: nowrap; font-variant-numeric: tabular-nums; }
#s13 .nt { position: absolute; left: 432px; top: 708px; font: var(--display-w) 54px/1.04 var(--display); color: var(--ink); white-space: nowrap; }
#s13 .ns { position: absolute; left: 434px; top: 836px; font: 500 21px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink2); white-space: nowrap; }
#s13 .sl { position: absolute; left: ${SL.x}px; top: ${SL.y}px; width: ${SL.w}px; height: ${SL.h}px; box-sizing: border-box; background: var(--surface); border: 3px solid var(--link); border-radius: 6px; box-shadow: 0 50px 70px -40px rgba(28,27,24,.6); transform-origin: 0 0; }
#s13 .sl .k { position: absolute; left: 40px; top: 38px; font: 500 34px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s13 .sl .k b { font-weight: 700; color: var(--link); }
#s13 .sl .r { position: absolute; left: 40px; right: 40px; top: 96px; height: 2px; background: var(--line); }
#s13 .sl .w { position: absolute; left: 36px; top: 118px; font: var(--display-w) 164px/1 var(--display); color: var(--link); white-space: nowrap; }
`,
  html(ctx) {
    const rows = ASK.map((n, i) => {
      const y = rowY(i);
      return `<div class="q" id="s13-q${i}" style="top:${(y - 20).toFixed(1)}px" data-layout-allow-overlap>${n}</div><div class="u" id="s13-u${i}" style="top:${(y - 21).toFixed(1)}px" data-layout-allow-overlap>?</div><div class="v" id="s13-v${i}" style="top:${(y - 20).toFixed(1)}px" data-layout-allow-overlap>${ctx.esc(VAL[i])}</div><div class="ul" id="s13-l${i}" style="top:${(y + 19).toFixed(1)}px;width:${(VAL[i].length * 17.4).toFixed(0)}px"></div>`;
    }).join("");
    const lines = ASK.map((_, i) => `<path pathLength="100" id="s13-p${i}" d="M${outX(i).toFixed(1)} ${rowY(i).toFixed(1)}H${LX}"/>`).join("");
    const dx = outX(0) - SL.x, dy = rowY(0) - 20 - SL.y;
    return `${ctx.fig(ctx.seg.fig, "LOCAL RUN · CHROME 159, 2026")}
<div class="pw" id="s13-pw">${ctx.plate("cabinet")}</div>
<div class="cd" id="s13-cd"><span class="no">4</span><span class="co">${ctx.esc(FILE[3])}</span></div>
${screen(ctx, "s13-h", "chrome-kettle", { x: 122, y: 222, w: 738, crop: [0, 19.4, 260, 40.2] })}
${rows}
<svg class="ov" viewBox="0 0 1920 1080">${lines}</svg>
<div class="n" id="s13-n" data-n="${HELD.length}" data-layout-allow-overlap>${HELD.length}</div>
<div class="nt" id="s13-nt">settings for<br>this one heading</div>
<div class="ns" id="s13-ns">0 style sheets on the page</div>
<div class="sl" id="s13-sl" data-x="${dx.toFixed(1)}" data-y="${dy.toFixed(1)}"><div class="k">${ASK[0]} <b>${VAL[0]}</b></div><div class="r"></div><div class="w" id="s13-w">default</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const svg = $("#s13-pw .plate-svg"), K = (n) => Array.from(svg.querySelectorAll(".K-" + n + " path, .K-" + n + " rect"));
    const five = [0, 1, 2, 3, 4];
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    // the gaps: an empty cabinet, and a line that says nothing about looks
    k.drawPlate($("#s13-pw"), S + 0.02, 2.2, { mainSpread: 0.25, detSpread: 0.32 });
    k.rise($("#s13-cd"), S + 0.3, { y: 18, dur: 0.5 });
    k.rise(five.map((i) => $("#s13-q" + i)), w("never") - 0.1, { y: 12, dur: 0.4, stagger: 0.13 });
    tl.fromTo(five.map((i) => $("#s13-u" + i)), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.3, ease: "power3.out", stagger: 0.13 }, w("heading") - 0.1);
    // Chrome fills them: the rows, the count, and the five answers
    const f = w("fills") - 0.15, each = (w("hundred") + 0.15 - f) / 20, n = $("#s13-n"), o = { v: 0 };
    for (let r = 0; r < 20; r++) k.draw(K("r" + r), f + r * each, 0.2, 0.05, "none");
    k.rise(n, f, { y: 18, dur: 0.4 });
    tl.fromTo(o, { v: 0 }, { v: +n.dataset.n, duration: 20 * each, ease: "none", onUpdate: () => (n.textContent = Math.round(o.v)) }, f);
    for (const i of five) {
      const t = f + 0.1 + i * 0.16, g = svg.querySelector(".K-o" + i);
      tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, t);
      k.draw(K("o" + i), t, 0.3, 0.1);
      k.draw([$("#s13-p" + i)], t + 0.12, 0.28, 0);
      tl.fromTo($("#s13-u" + i), { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none", immediateRender: false }, t + 0.25);
      tl.fromTo($("#s13-v" + i), { opacity: 0, x: 24 }, { opacity: 1, x: 0, duration: 0.3, ease: "power3.out" }, t + 0.3);
    }
    const s = w("settings") - 0.1;
    k.rise($("#s13-nt"), s, { y: 14, dur: 0.45 });
    k.rise($("#s13-ns"), s + 0.3, { y: 10, dur: 0.4 });
    tl.fromTo($("#s13-h"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.6, ease: "power2.inOut" }, s + 0.1);
    // and the name for a ready answer
    k.strike(five.map((i) => $("#s13-l" + i)), w("Each") - 0.05, 0.35, 0.12);
    const c = w("answer") + 0.1, sl = $("#s13-sl");
    tl.fromTo(sl, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, c);
    tl.fromTo(sl, { x: +sl.dataset.x, y: +sl.dataset.y, scale: 0.07 }, { x: 0, y: 0, scale: 1, duration: 0.6, ease: "power3.out" }, c);
    k.rise($("#s13-w"), w("default") - 0.1, { y: 24, dur: 0.4 });
  },
  sfx(ctx) {
    const f = ctx.word("fills") - 0.15;
    return [
      { name: "keys", at: f, vol: 0.18 },
      ...[0, 2, 4].map((i) => ({ name: "tick", at: f + 0.2 + i * 0.16, vol: 0.12 })),
      { name: "page", at: ctx.word("answer") + 0.1, vol: 0.18 },
      { name: "seal", at: ctx.word("default"), vol: 0.22 },
    ];
  },
};
