// 17 · A page for right now (FIG. 13, night). The clock is the sky itself: a star wheel over Greenwich that
// turns from 16:00 to 21:00, with the real places of the stars. What the page would say changes all the time
// (Orion rises and climbs the list), so no copy of it can be saved. Then the click: one request makes its
// trip, the old page stands still, and after 120 ms the page for 21:00 is there, with the same list.

import { strip, stripCss, SKY, skyCss, win, winCss, pointer, onPage, withKit } from "./_parts.mjs";
import { height } from "../../lab/site/lib/stars.js";
import { C, DISC, RIM, turn, onSky, onWheel, horizon, MS, CLICK, TRIP } from "../../assets/plates/src/wheel-geo.mjs";

const M = { x: 160, y: 100 };
const X = C.x + M.x, Y = C.y + M.y; // the pole on the screen
const FROM = Date.parse("2026-12-16T16:00:00Z"), MIN = 300; // five hours, to the moment of the lab's picture
const T0 = turn(FROM), ROLL = (360.98564736629 * MIN) / 1440;
const n1 = (v) => v.toFixed(1);

// The order of the page's list for every minute, and then where each row stands every 5 minutes: the order,
// averaged over the 6 minutes before and after, so that two rows glide past each other.
const UP = Array.from({ length: MIN + 1 }, (_, m) => SKY.map((c) => [c.slug, height(c.at, new Date(FROM + m * 60000))]).filter((x) => x[1] > 0).sort((a, b) => b[1] - a[1]).map((x) => x[0]));
const orderAt = (m) => UP[Math.max(0, Math.min(MIN, m))];
const ROWS = SKY.filter((c) => UP.some((u) => u.includes(c.slug)));
const STEP = 2, END = MIN + 6;
const TRACK = ROWS.map((c) => Array.from({ length: END / STEP + 1 }, (_, i) => {
  let y = 0, up = 0;
  for (let m = i * STEP - 6; m <= i * STEP + 6; m++) { const r = orderAt(m).indexOf(c.slug); y += r < 0 ? orderAt(m).length : r; up += r < 0 ? 0 : 1; }
  y /= 13; up /= 13;
  const a = orderAt(i * STEP - 6).indexOf(c.slug), b = orderAt(i * STEP + 6).indexOf(c.slug), mid = 2 * Math.abs(y - Math.round(y));
  return [y.toFixed(2), (up * (a >= 0 && b > a ? 1 - 0.75 * mid : 1)).toFixed(2), (a >= 0 && b >= 0 && b < a ? 30 * mid : 0).toFixed(0)].map(Number);
}));

const P = { x: 690, y: 322, w: 236, row: 43, head: 66 };
const PH = P.head + 8 * P.row + 14;
const W = { x: 1066, y: 200, w: 640, h: 300 };
const [PX, PY] = onPage(W, 264, 41);
const X0 = CLICK + M.x, at = (ms) => X0 + ms * MS;

const dots = (c, extra = "") => {
  const p = onSky(c.slug, T0);
  return `<g ${extra}>${c.lines.map(([a, b]) => `<line x1="${n1(p[a][0])}" y1="${n1(p[a][1])}" x2="${n1(p[b][0])}" y2="${n1(p[b][1])}"/>`).join("")}${p.map(([x, y], i) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${Math.max(1.5, 3.7 - c.stars[i][2] * 0.6).toFixed(1)}"/>`).join("")}</g>`;
};
const svg = (cls, id, r, body) => `<svg class="${cls}" id="${id}" viewBox="${-r} ${-r} ${2 * r} ${2 * r}" style="left:${X - r}px;top:${Y - r}px;width:${2 * r}px;height:${2 * r}px">${body}</svg>`;
const STARS = SKY.map((c) => dots(c)).join("");
const HOURS = Array.from({ length: 48 }, (_, i) => {
  const a = ((i / 2 - 16) * 15.04 * Math.PI) / 180, s = Math.sin(a), c = -Math.cos(a), r0 = i % 2 ? RIM - 7 : DISC + 1, r1 = i % 2 ? RIM : DISC + 7;
  const tick = `<line x1="${n1(s * r0)}" y1="${n1(c * r0)}" x2="${n1(s * r1)}" y2="${n1(c * r1)}"/>`;
  return i % 2 ? tick : `${tick}<text transform="rotate(${((i / 2 - 16) * 15.04).toFixed(2)}) translate(0 ${-(DISC + 14)})" text-anchor="middle">${i / 2}</text>`;
}).join("");
const [ox, oy] = onWheel(SKY.find((c) => c.slug === "orion").at, T0);

export default {
  id: "17",
  css: `${stripCss("#s17")}${skyCss("#s17")}${winCss("#s17")}
#s17 .pw { position: absolute; left: ${M.x}px; top: ${M.y}px; width: 1600px; height: 1000px; }
#s17 .plate-svg .K, #s17 .plate-svg .L-lbl { color: var(--ink); }
#s17 .plate-svg .K-trip rect { fill: color-mix(in oklab, var(--link) 12%, var(--surface)); }
#s17 .plate-svg .K-point { color: var(--link); }
#s17 .plate-svg .K-point path { fill: var(--link); }
#s17 .disc { position: absolute; left: ${X - DISC}px; top: ${Y - DISC}px; width: ${2 * DISC}px; height: ${2 * DISC}px; border-radius: 50%; overflow: hidden; background: color-mix(in oklab, var(--navy) 42%, var(--bg)); }
#s17 .open { position: absolute; inset: 0; background: var(--navy); clip-path: path("${horizon().map(([x, y], i) => `${i ? "L" : "M"}${n1(X + x)} ${n1(Y + y)}`).join("")}Z"); }
#s17 .rot { position: absolute; overflow: visible; fill: var(--star); stroke: none; }
#s17 .rot line { stroke: var(--thread); stroke-width: 1.5; stroke-linecap: round; }
#s17 .rot.low { opacity: .3; }
#s17 .rot.hrs line { stroke: var(--ink2); stroke-width: 1.6; }
#s17 .rot.hrs text { font: 500 17px/1 "JetBrains Mono", monospace; fill: var(--ink2); }
#s17 .rot .om { fill: none; stroke: var(--link); stroke-width: 3; }
#s17 .clock { position: absolute; left: ${P.x - 2}px; top: 204px; width: ${P.w + 4}px; font: var(--display-w) 104px/1 var(--display); color: var(--ink); white-space: nowrap; font-variant-numeric: lining-nums tabular-nums; }
#s17 .now { position: absolute; left: ${P.x}px; top: ${P.y}px; width: ${P.w}px; height: ${PH}px; border: 2.4px dashed var(--ink2); border-radius: 12px; background: var(--surface); overflow: hidden; }
#s17 .now b { position: absolute; left: 20px; top: 18px; font: 600 33px/1 var(--serif); color: var(--ink); }
#s17 .now i, #s17 .now u { position: absolute; left: 20px; top: ${P.head}px; height: ${P.row}px; font: 500 26px/${P.row}px var(--serif); color: var(--ink2); text-decoration: none; white-space: nowrap; }
#s17 .now u { left: 54px; color: var(--ink); }
#s17 .now u.o { color: var(--link); }
#s17 .at { position: absolute; left: ${X - 300}px; width: 600px; top: 768px; text-align: center; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 1.6px; color: var(--ink2); white-space: nowrap; }
#s17 .say { position: absolute; font: italic var(--serif-w) 29px/1.12 var(--serif); color: var(--ink2); white-space: nowrap; }
#s17 .fl { position: absolute; top: 557px; font: 500 20px/1 "JetBrains Mono", monospace; letter-spacing: 0.6px; color: var(--ink); white-space: nowrap; }
#s17 .fl b { color: var(--link); font-weight: 700; }
#s17 .slow { position: absolute; left: ${X0 + 24}px; top: 768px; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 1.4px; color: var(--ink2); white-space: nowrap; }
#s17 .hand { position: absolute; left: ${X0 - 2}px; top: 588px; width: 4px; height: 158px; background: var(--link); }
#s17 .tk path { stroke-width: 4; }
#s17 .wait { position: absolute; left: ${PX - 34}px; top: ${PY - 34}px; width: 68px; height: 68px; overflow: visible; fill: none; stroke-width: 6; z-index: 8; transform: rotate(-90deg); }
#s17 .wait .t { stroke: rgba(28,27,24,.16); }
#s17 .wait .f { stroke: #2446c8; }
#s17 .fade { position: absolute; left: 0; right: 0; bottom: 0; height: 34px; background: linear-gradient(to bottom, rgba(250,247,240,0), #faf7f0 80%); }
`,
  html(ctx) {
    return `${ctx.fig(13, "LOCAL RUN · NEXT.JS 16.5.1 · SERVER 100 MS AWAY, SIMULATED")}
<div class="disc" id="s17-disc">${svg("rot low", "s17-r1", DISC, STARS).replace(/left:[^;]+;top:[^;]+;/, "left:0;top:0;")}</div>
<div class="open" id="s17-open">${svg("rot", "s17-r2", DISC, STARS + `<circle class="om" cx="${n1(ox)}" cy="${n1(oy)}" r="33"/>`)}</div>
${svg("rot hrs", "s17-r3", RIM, HOURS)}
<div class="pw">${ctx.plate("wheel")}</div>
<div class="clock" id="s17-clock">16:00</div>
<div class="now" id="s17-now"><b>Tonight</b>${Array.from({ length: 8 }, (_, i) => `<i id="s17-k${i}" style="transform:translateY(${i * P.row}px)">${i + 1}.</i>`).join("")}${ROWS.map((c, i) => `<u id="s17-u${i}" class="${c.slug === "orion" ? "o" : ""}" data-t="${TRACK[i].map((v) => v.join(" ")).join(",")}">${c.name}</u>`).join("")}</div>
<div class="at" id="s17-at">THE SKY OVER GREENWICH, 16 DECEMBER 2026</div>
${win(ctx, { id: "s17-w", ...W, pages: [["s17-a1", "list-rigel.png", "/"], ["s17-a2", "tonight.png", "/stars/tonight"]] }).replace(/(id="s17-a2"><img[^>]*>)/, `$1<div class="fade" style="top:${Math.round((W.h - 34))}px;bottom:auto"></div>`)}
<svg class="wait" id="s17-wait" viewBox="0 0 68 68"><circle class="t" cx="34" cy="34" r="30"/><path class="f" id="s17-fill" pathLength="100" d="M64 34A30 30 0 1 1 63.99 33.4"/></svg>
${pointer("s17-ptr", PX, PY)}
<svg class="callouts tk" viewBox="0 0 1920 1080"><path pathLength="100" id="s17-m2" d="M${at(120)} 590V746"/></svg>
<div class="hand" id="s17-hand"></div>
<div class="say" id="s17-say" style="left:${at(0) + 14}px;top:552px">the click waits for its answer</div>
<div class="fl" id="s17-f2" style="right:110px"><b>120 MS</b> THE PAGE</div>
<div class="slow" id="s17-slow">20 TIMES SLOWER</div>
<div id="s17-d" data-roll="${ROLL.toFixed(3)}" data-min="${MIN}" data-step="${STEP}" data-row="${P.row}" data-n="${UP.filter((_, m) => m % STEP === 0).map((u) => u.length).join(" ")}"></div>
${strip("s17", { left: ["find"], right: ["ask", "make", "send", "show"], slots: ["ask", "find", "make", "send"], moved: ["make"], small: true })}`;
  },
  motion: withKit("s17", function (tl, S, T, k, seg, el, h) {
    const { $, $$, id, w } = h, L = "STEPS AFTER THE CLICK", d = id("d").dataset;
    const K = (key) => $$(`.K-${key} path, .K-${key} line, .K-${key} rect, .K-${key} circle`);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    k.counter(S, L, 3, 0.2);
    k.drawPlate($(".plate-svg"), S, T, { mainSpread: 0.05, detSpread: 0.05, acc: false, lbl: 0.8, lblSpan: 0.2 });
    tl.fromTo([id("disc"), id("r1"), id("r3")], { opacity: 0 }, { opacity: (i) => [1, 0.3, 1][i], duration: 0.6, ease: "none" }, S + 0.15);
    tl.fromTo(id("open"), { opacity: 0 }, { opacity: 1, duration: 0.7, ease: "none" }, S + 0.35);
    k.draw(K("point"), S + 0.5, 0.4, 0);
    k.rise(id("clock"), S + 0.15, { y: 14, dur: 0.5 });
    k.rise(id("now"), S + 0.3, { y: 18, dur: 0.5 });
    k.rise(id("at"), S + 0.8, { y: 6, dur: 0.4 });
    tl.fromTo(id("w"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.1);
    h.off([id("a2"), id("a2-a")], S, 0.01, 0);

    // the sky turns and the clock runs, up to the moment of the click
    const c = w("ask") + 0.06, t0 = S + 0.3, run = c - t0, MIN = +d.min, STEP = +d.step, ROW = +d.row;
    tl.fromTo([id("r1"), id("r2"), id("r3")], { rotation: 0, transformOrigin: "50% 50%" }, { rotation: -d.roll, duration: run, ease: "none" }, t0);
    const clock = id("clock"), o = { m: 0 };
    tl.fromTo(o, { m: 0 }, { m: MIN, duration: run, ease: "none", onUpdate: () => { const m = Math.floor(o.m / 5 + 1e-6) * 5; clock.textContent = 16 + Math.floor(m / 60) + ":" + String(m % 60).padStart(2, "0"); } }, t0);
    // and the list on the page changes with it
    const rows = $$(".now u").map((e) => [e, e.dataset.t.split(",").map((v) => v.split(" ").map(Number))]);
    const nums = $$(".now i"), count = d.n.split(" ").map(Number), q = { m: 0 }, END = MIN + 6;
    const put = () => {
      const i = Math.min(END / STEP - 1, Math.floor(q.m / STEP)), f = q.m / STEP - i;
      for (const [e, t] of rows) {
        const [y, up, x] = t[i].map((v, n) => v + (t[i + 1][n] - v) * f);
        e.style.transform = `translate(${x.toFixed(1)}px, ${(y * ROW).toFixed(1)}px)`;
        e.style.opacity = Math.max(0, Math.min(1, up * 1.6 - 0.3)).toFixed(2);
      }
      const n = count[Math.min(count.length - 1, i)];
      nums.forEach((e, j) => (e.style.opacity = j < n ? 1 : 0));
    };
    put();
    tl.fromTo(q, { m: 0 }, { m: END, duration: (run * END) / MIN, ease: "none", onUpdate: put }, t0);

    // so it is made only when you ask: "make" goes back behind the click
    const made = w("made");
    h.cross("make", made, { back: true, dur: 0.85 });
    k.counter(made, L, 4, 0.4);

    // the click, twenty times slower: 120 ms are 2.4 s
    const slow = 0.02, ms = 5.5, t2 = c + 120 * slow;
    h.on(id("ptr"), c - 1.5, 0.15);
    h.glide(id("ptr"), [[c - 1.5, 190, 210], [c - 0.2, 0, 0]]);
    h.press(id("ptr"), c);
    h.on(id("hand"), c, 0.03);
    tl.fromTo(id("hand"), { x: 0 }, { x: 120 * ms, duration: 120 * slow, ease: "none" }, c);
    h.off(id("hand"), t2 + 0.1, 0.2);
    k.draw(K("trip"), S, 0.02, 0);
    tl.fromTo($(".K-trip"), { clipPath: "inset(-4px 100% -4px 0)" }, { clipPath: "inset(-4px 0% -4px 0)", duration: 100 * slow, ease: "none" }, c);
    // it waits: a ring around the pointer fills, and the old page stands still
    h.on(id("wait"), c + 0.12, 0.1);
    k.draw([id("fill")], c + 0.12, 120 * slow - 0.12, 0, "none");
    h.off(id("wait"), t2, 0.08);
    k.rise(id("say"), c + 0.2, { y: 6, dur: 0.35 });
    k.rise(id("slow"), c - 0.9, { y: 6, dur: 0.35 });
    h.light("ask", c, 0.5);
    h.light("make", c + 50 * slow, 0.1);
    h.light("send", c + 70 * slow, 0.5);
    h.light("show", t2, 1.6);
    // and then the page for this moment is there
    h.on(id("a2"), t2, 0.04);
    h.off(id("a1-a"), t2, 0.04); h.on(id("a2-a"), t2, 0.04);
    k.draw([id("m2")], t2, 0.2, 0);
    k.rise(id("f2"), t2 + 0.02, { y: 8, dur: 0.3 });
  }),
  sfx(ctx) {
    const s = ctx.seg.start, c = ctx.word("ask") + 0.06, h = (c - s - 0.3) / 5;
    return [{ name: "pencil", at: s + 0.1, vol: 0.14 }, ...[1, 2, 3, 4].map((i) => ({ name: "tick", at: s + 0.3 + i * h, vol: 0.1 })), { name: "tick", at: c, vol: 0.34 }, { name: "page", at: c + 2.4, vol: 0.26 }];
  },
};
