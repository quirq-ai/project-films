// 01 · Two plain windows, large: the folder the projects are in, with one dropped in, and a terminal with
// an agent started in it. They step aside for the app's real page, opened afterwards: the folder, the
// agent and the files are on it. Between left and right there is nothing. So the title asks again.
import { SHOPS } from "../../assets/plates/src/square-geo.mjs";
import { withKit } from "./_motion.mjs";
import { clip, listCss } from "./_papers.mjs";

const W = { x: 118, w: 560 }, F = { y: 274, h: 290 }, C = { y: 600, h: 280 };
// before the page comes, the two windows stand large, side by side
const BIG = 1.42, TOP0 = 352, WIDE = { fy: TOP0 - F.y, cx: 1802 - W.w * BIG - W.x, cy: TOP0 - C.y };
const PG = { x: 846, y: 274, w: 956, h: 606 }; // where the page stands again in 09
const FAR = 0.606, NEAR = 1.55, SX = 236, SY = 394; // the whole page, then its rows, as in 09
const NAMES = SHOPS.map((s) => s.name).sort();
const ICON = `<svg viewBox="0 0 32 26"><path d="M2 4C2 3 3 2 4 2H12L15 6H28C29 6 30 7 30 8V22C30 23 29 24 28 24H4C3 24 2 23 2 22Z"/><path d="M2 10H30"/></svg>`;
const mark = (id, i, x, y, w, h) => `<div class="mk" id="${id}${i}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"></div>`;
const MARKS = [[346, 415, 64], [354, 514, 64], [354, 612, 64], [376, 710, 64]].map(([x, y, w], i) => mark("s01-kf", i, x, y, w, 21)).join("")
  + [463, 561, 659, 733].map((y, i) => mark("s01-ka", i, 271, y, 79, 21)).join("")
  + [[439, 67], [538, 57], [636, 67]].map(([y, w], i) => mark("s01-kw", i, 271, y, w, 21)).join("");
const MID = (W.x + W.w + PG.x) / 2, ASK = [F.y + F.h / 2, C.y + C.h / 2];
const cross = (y) => `<path class="w" pathLength="100" d="M${MID - 18} ${y - 18}L${MID + 18} ${y + 18}"/><path class="w" pathLength="100" d="M${MID + 18} ${y - 18}L${MID - 18} ${y + 18}"/>`;

export default {
  id: "01",
  css: `${listCss("#s01")}
#s01 .ttl { position: absolute; left: 118px; top: 194px; font: var(--display-w) 56px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s01 .sm { position: absolute; font: 400 18px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink2); white-space: nowrap; }
#s01 .win { position: absolute; left: ${W.x}px; width: ${W.w}px; box-sizing: border-box; border: 2px solid var(--ink); background: var(--surface); }
#s01 .win .hd { height: 44px; padding: 0 18px; border-bottom: 2px solid var(--ink); font: 500 18px/44px "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink); background: color-mix(in oklab, var(--ink) 7%, var(--bg)); }
#s01 .fo { position: absolute; display: flex; align-items: center; gap: 14px; height: 36px; width: 250px; font: 500 23px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s01 .fo svg { flex: none; width: 32px; height: 26px; }
#s01 .fo svg path { fill: color-mix(in oklab, var(--ink) 9%, var(--bg)); stroke: var(--ink); stroke-width: 1.8; stroke-linejoin: round; }
#s01 .slot { position: absolute; width: 246px; height: 40px; box-sizing: border-box; border: 1.6px dashed var(--con); }
#s01 #s01-new .bg { position: absolute; left: -8px; top: -2px; width: 246px; height: 40px; box-sizing: border-box; border: 2px solid var(--ink); background: var(--surface); }
#s01 #s01-new svg, #s01 #s01-new span { position: relative; }
#s01 .term { background: var(--ink); }
#s01 .term .hd { background: var(--ink); color: var(--bg); border-bottom: 1.6px solid color-mix(in oklab, var(--bg) 32%, var(--ink)); }
#s01 .term .ln { position: absolute; left: 22px; font: 400 21.5px/1.3 "JetBrains Mono", monospace; color: var(--bg); white-space: pre; }
#s01 .term .ln i { font-style: normal; color: color-mix(in oklab, var(--bg) 62%, var(--ink)); }
#s01 .term .cur { position: absolute; width: 13px; height: 27px; background: var(--bg); }
#s01 .two { position: absolute; inset: 0; }
#s01 .two > div { transform-origin: 0 0; }
#s01 .ways { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; }
#s01 .ways .w { fill: none; stroke: var(--ink); stroke-width: 2.4; stroke-dasharray: 100 110; stroke-linecap: round; }
#s01 .ways .ul { fill: none; stroke: var(--ink); stroke-width: 3.2; stroke-dasharray: 100 110; stroke-linecap: round; }
#s01 .nev { position: absolute; left: ${W.x + W.w}px; width: ${PG.x - W.x - W.w}px; text-align: center; font: italic var(--serif-w) 31px/1 var(--serif); color: var(--ink); white-space: nowrap; }`,
  html(ctx) {
    const at = (i) => `left:${26 + Math.floor(i / 5) * 268}px;top:${44 + 12 + (i % 5) * 45}px`;
    return `<div class="fig"><span>LOCAL RUN</span><i></i><span>THE SHOPS ARE MADE UP</span></div>
<div class="ttl" id="s01-ttl">How does the screen know?</div>
<div class="two" id="s01-two"><div class="win" id="s01-f" style="top:${F.y}px;height:${F.h}px"><div class="hd">YOUR PROJECTS</div>
${NAMES.slice(0, 9).map((n, i) => `<div class="fo" style="${at(i)}">${ICON}<span>${n}</span></div>`).join("")}
<div class="slot" id="s01-slot" style="left:${26 + 268 - 8}px;top:${44 + 12 + 4 * 45 - 2}px"></div>
<div class="fo" id="s01-new" style="${at(9)}"><div class="bg"></div>${ICON}<span>${NAMES[9]}</span></div></div>
<div class="win term" id="s01-c" style="top:${C.y}px;height:${C.h}px"><div class="hd">TERMINAL</div>
<div class="ln" style="top:70px" id="s01-l0"><i>tea-shop $</i></div><div class="ln" style="top:70px;left:${22 + 11 * 12.9}px" id="s01-l1">claude -p "Put our menu on</div><div class="ln" style="top:108px" id="s01-l2">a page, and the cakes, and the opening</div><div class="ln" style="top:146px" id="s01-l3">hours." ...</div>
<div class="cur" id="s01-cur" style="left:${22 + 11 * 12.9}px;top:71px"></div></div></div>
<div class="sm" style="left:${PG.x}px;top:244px" id="s01-pl">THE SCREEN</div>
<div class="sm" style="right:118px;top:244px" id="s01-set">NEITHER WAS TOLD ABOUT THE OTHER</div>
${clip(ctx, "s01-pg", { ...PG, s: FAR, sx: 0, sy: 0, src: "again-day", inner: MARKS })}
<svg class="ways" viewBox="0 0 1920 1080"><path class="ul" id="s01-ul" pathLength="100" d="M120 259C240 254 400 262 628 256"/>${ASK.map((y, i) => `<path class="w" id="s01-a${i}" pathLength="100" d="M${W.x + W.w + 10} ${y}H${PG.x - 10}"/><g id="s01-x${i}">${cross(y)}</g>`).join("")}</svg>
<div class="nev" id="s01-nev" style="top:${(ASK[0] + ASK[1]) / 2 - 16}px">never told</div>`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G, $, $$, w) {
    const drop = w("new") - 0.15, start = w("start") + 0.1, open = w("open") + 0.05, zoom = w("there") - 0.45, no = w("Nobody") - 0.1;
    k.rise($("#s01-ttl"), S + 0.1, { y: 14, dur: 0.5 });
    tl.fromTo($("#s01-two"), { opacity: 0, y: 34 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.12);
    // large and side by side at first; they step aside for the page
    const aside = w("Then") - 0.1;
    tl.fromTo($("#s01-f"), { x: 0, y: G.WIDE.fy, scale: G.BIG }, { x: 0, y: 0, scale: 1, duration: 0.75, ease: "power3.inOut" }, S + aside);
    tl.fromTo($("#s01-c"), { x: G.WIDE.cx, y: G.WIDE.cy, scale: G.BIG }, { x: 0, y: 0, scale: 1, duration: 0.75, ease: "power3.inOut" }, S + aside);
    k.fade($("#s01-pl"), S + open + 0.1, 0.35);
    // one more folder
    tl.fromTo($("#s01-new"), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, S + drop);
    tl.fromTo($("#s01-new"), { y: -150, rotation: -5 }, { y: 0, rotation: 0, duration: 0.6, ease: "bounce.out" }, S + drop);
    H.to($("#s01-slot"), { opacity: 1 }, { opacity: 0 }, S + drop + 0.45, 0.1, "none");
    // an agent in it: the command, typed, and a cursor that waits
    const L = [["#s01-l1", 26, 0], ["#s01-l2", 38, 1], ["#s01-l3", 11, 2]], per = 0.021, cur = $("#s01-cur"), ask = $("#s01-l0"), inn = drop + 0.6;
    H.run((t) => {
      let n = Math.max(0, Math.floor((t - start) / per)), row = 0, col = 11;
      L.forEach((l) => {
        const c = Math.max(0, Math.min(l[1], n));
        $(l[0]).style.clipPath = "inset(0 " + (100 - (100 * c) / l[1]).toFixed(2) + "% 0 0)";
        if (c || l[2] === 0) { row = l[2]; col = c + (l[2] ? 0 : 11); }
        n -= l[1];
      });
      const done = n >= 0;
      if (done) { row = 3; col = 0; }
      // no prompt of the new folder's before there is a new folder
      ask.style.opacity = t < inn ? 0 : 1;
      if (t < inn) col = 0;
      cur.style.left = 22 + col * 12.9 + "px";
      cur.style.top = 71 + row * 38 + "px";
      cur.style.opacity = (done || t < start) && Math.floor(t * 1.8) % 2 ? 0 : 1;
    });
    // the page, whole, and then its rows
    tl.fromTo($("#s01-pg"), { opacity: 0, x: 60 }, { opacity: 1, x: 0, duration: 0.55, ease: "power3.out" }, S + open);
    tl.fromTo($("#s01-pg-sh"), { x: 0, y: 0, scale: G.FAR }, { x: -G.SX * G.NEAR, y: -G.SY * G.NEAR, scale: G.NEAR, duration: 0.8, ease: "power3.inOut" }, S + zoom);
    [["s01-kf", "folder", 4, 1], ["s01-ka", "agent", 4, 1], ["s01-kw", "files", 3, 0]].forEach((m) => {
      for (let i = 0; i < m[2]; i++) tl.fromTo($("#" + m[0] + i), { opacity: 0 }, { opacity: 1, duration: 0.22, ease: "none" }, S + w(m[1], m[3]) - 0.1 + i * 0.07);
    });
    // the count in the corner starts with these three files
    k.counter(S, "CHANGES NOTED", 0, 0.01);
    k.counter(S + w("files") - 0.1, "CHANGES NOTED", 3, 0.9);
    // and nothing in between
    [0, 1].forEach((i) => {
      k.draw([$("#s01-a" + i)], S + no + i * 0.12, 0.4, 0);
      k.draw($$("#s01-x" + i + " path"), S + w("told") + i * 0.12, 0.2, 0.4);
    });
    k.rise($("#s01-nev"), S + w("told") + 0.1, { y: 8, dur: 0.35 });
    k.fade($("#s01-set"), S + w("told") + 0.3, 0.4);
    k.draw([$("#s01-ul")], S + w("how") - 0.1, 0.7, 0);
  }, { FAR, NEAR, SX, SY, BIG, WIDE }),
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("new") + 0.1, vol: 0.24 }, { name: "keys", at: ctx.word("start") + 0.1, vol: 0.2 }, { name: "page", at: ctx.word("open") + 0.05, vol: 0.2 }, { name: "pencil", at: ctx.word("Nobody"), vol: 0.18 }, { name: "pencil", at: ctx.word("how") - 0.1, vol: 0.18 }];
  },
};
