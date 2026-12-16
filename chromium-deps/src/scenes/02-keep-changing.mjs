// 02 · They keep changing. The morning of 3 December 2026, sped up: every new version lands at its
// real time, as it reached Chromium's file. Two people each take the newest of everything, one at
// 08:55 and one at 09:05. Two of the eight changed in those ten minutes, so the browsers differ.

import { look } from "./_look.mjs";
import { FIRST, LEFT, RIGHT, ROW } from "../../assets/plates/src/pair-geo.mjs";

// [name, [minute of the day, version], ...]: from Chromium's own list of changes (FACTS.md)
const LIST = [
  ["PDFium", [0, "5a24338b9bbe"]],
  ["Skia", [0, "13196c6e3f81"], [23, "4e9f3c7c71f0"], [215, "df431bca21d5"], [258, "744dfb28065c"], [315, "9f3a3ea04cb2"], [387, "b56e14ec041a"], [465, "915b45c4169e"]],
  ["V8", [0, "5dc979d1da5f"], [65, "74fb3e7b6e1d"], [232, "8f98a4a7e44b"]],
  ["FFmpeg", [0, "e9ffac384ab5"], [3, "69fcec9338cd"]],
  ["HarfBuzz", [0, "c8f3caa93552"]],
  ["SQLite", [0, "c6879888f792"]],
  ["ANGLE", [0, "67024f7466b2"], [289, "12b392255f9d"], [417, "ec571b0bb94a"], [537, "77cc8c06111f"]],
  ["WebRTC", [0, "708ca7197f32"], [419, "309ae8b420be"], [541, "c49996bc3fdf"]],
];
const BREAK = 535; // 08:55: later versions belong to the second person
const rows = (side, x) =>
  LIST.map(([name, ...all], n) => {
    const first = all.filter((v) => v[0] < BREAK), later = all.filter((v) => v[0] >= BREAK);
    const show = side === "a" ? first : [first[first.length - 1], ...later];
    return `<div class="row${later.length ? " moved" : ""}" style="left:${x + 26}px;top:${FIRST + n * ROW}px"><b>${name}${later.length && side === "b" ? `<u data-layout-allow-overlap>${name}</u>` : ""}</b><span class="cell" data-layout-allow-overflow><span class="reel" data-layout-allow-overflow data-at="${show.slice(1).map((v) => v[0]).join(",")}">${show.map((v) => `<i class="v">${v[1]}</i>`).join("")}</span></span></div>`;
  }).join("");

export default {
  id: "02",
  css: `${look("#s02")}
#s02 .row { position: absolute; width: 588px; height: ${ROW}px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--line); }
#s02 .row:last-child, #s02 .row.last { border-bottom: 0; }
#s02 .row b { font: var(--display-w) 34px/1 var(--display); color: var(--ink); }
#s02 .cell { display: block; height: 34px; overflow: hidden; }
#s02 .reel { display: block; }
#s02 .v { display: block; font: 400 25px/34px "JetBrains Mono", monospace; font-style: normal; color: var(--ink2); text-align: right; }
#s02 .rowsB .moved .v:last-child { color: var(--link); font-weight: 600; }
#s02 .row b { position: relative; }
#s02 .row u { position: absolute; left: 0; top: 0; text-decoration: none; color: var(--link); background: var(--surface); }
#s02 .time { position: absolute; top: 218px; font: var(--display-w) 104px/1 var(--display); color: var(--ink); font-variant-numeric: tabular-nums; }
#s02 .who { top: 222px; letter-spacing: 2px; }
#s02 .day { position: absolute; left: 800px; top: 198px; width: 320px; text-align: center; }
#s02 .day b { display: block; font: var(--display-w) 112px/1 var(--display); color: var(--ink); }
#s02 .day span { display: block; margin-top: 8px; font: 500 18px/1.5 "JetBrains Mono", monospace; letter-spacing: 1.6px; color: var(--ink2); white-space: nowrap; }
#s02 .cmp { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
#s02 .cmp path { fill: none; stroke: var(--muted); stroke-width: 2.6; stroke-linecap: round; stroke-dasharray: 100 110; }
#s02 .cmp .ne path { stroke: var(--link); stroke-width: 4; }
`,
  html(ctx) {
    const marks = LIST.map(([, ...all], n) => {
      const y = FIRST + n * ROW + ROW / 2, ne = all.some((v) => v[0] >= BREAK), p = (d) => `<path pathLength="100" d="${d}"/>`;
      return `<g class="${ne ? "ne" : "eq"}">${p(`M${LEFT + 662} ${y}H932`)}${p(`M988 ${y}H${RIGHT - 22}`)}${p(`M944 ${y - 6}H976`)}${p(`M944 ${y + 6}H976`)}${ne ? p(`M972 ${y - 19}L948 ${y + 19}`) : ""}</g>`;
    }).join("");
    return `<div class="pl">${ctx.plate("pair")}</div>
<div class="time" id="s02-ta" style="left:${LEFT + 142}px">08:55</div><div class="sm who" id="s02-wa" style="left:${LEFT + 364}px">ONE PERSON<br>STARTS</div>
<div class="time" id="s02-tb" style="left:${RIGHT + 142}px">09:05</div><div class="sm who" id="s02-wb" style="left:${RIGHT + 364}px">ANOTHER, TEN<br>MINUTES LATER</div>
<div class="sm who" id="s02-fast" style="left:${LEFT + 364}px">3 DEC 2026 (UTC),<br>SPED UP</div>
<div class="rowsA" id="s02-ra">${rows("a", LEFT)}</div>
<div class="rowsB" id="s02-rb">${rows("b", RIGHT)}</div>
<svg class="cmp" viewBox="0 0 1920 1080">${marks}</svg>
<div class="day" id="s02-day"><b>171</b><span>NEW VERSIONS THAT DAY,<br>ONE EVERY 8 MINUTES</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const g = (key) => $(".K-" + key), hhmm = (v) => { const m = Math.floor(v + 0.001); return String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"); };
    const H = 34, run0 = S + 0.4, run1 = w("If") - 0.15, END = 535;
    const flip = (reel, n, at) => tl.fromTo(reel, { y: -H * (n - 1) }, { y: -H * n, duration: 0.2, ease: "power2.inOut", immediateRender: false }, at);
    // the first person's window, filling and changing as the morning runs
    tl.fromTo([g("winA"), g("manA")], { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, S);
    k.draw(g("winA"), S + 0.02, 0.6, 0.3);
    k.draw(g("manA"), S + 0.1, 0.5, 0.4);
    k.rise($$("#s02-ra .row"), S + 0.12, { y: 12, dur: 0.35, stagger: 0.04 });
    k.fade($("#s02-ta"), S + 0.1, 0.25);
    const o = { v: 0 }, ta = $("#s02-ta");
    ta.textContent = hhmm(0);
    tl.fromTo(o, { v: 0 }, { v: END, duration: run1 - run0, ease: "none", onUpdate: () => (ta.textContent = hhmm(o.v)) }, run0);
    $$("#s02-ra .reel").forEach((r) => r.dataset.at.split(",").filter(Boolean).forEach((m, i) => flip(r, i + 1, run0 + (Number(m) / END) * (run1 - run0))));
    k.fade($("#s02-fast"), S + 0.2, 0.3);
    tl.fromTo($("#s02-fast"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, run1 + 0.05);
    k.rise($("#s02-wa"), run1 + 0.2, { y: 10, dur: 0.4 });
    k.rise($("#s02-day"), w("changing") - 0.15, { y: 18, dur: 0.6 });
    // the second person's window waits, empty, then fills ten minutes later
    tl.fromTo(g("winB"), { opacity: 0 }, { opacity: 0.4, duration: 0.5, ease: "none" }, S + 0.5);
    k.draw(g("winB"), S + 0.5, 0.8, 0.6);
    const two = w("two");
    tl.fromTo(g("winB"), { opacity: 0.4 }, { opacity: 1, duration: 0.4, ease: "none", immediateRender: false }, two - 0.1);
    tl.fromTo(g("manB"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, two - 0.1);
    k.draw(g("manB"), two - 0.1, 0.5, 0.4);
    k.rise($$("#s02-rb .row"), two + 0.1, { y: 12, dur: 0.35, stagger: 0.04 });
    k.fade($("#s02-tb"), two + 0.1, 0.3);
    const ten = w("ten"), tb = $("#s02-tb"), q = { v: END };
    tb.textContent = hhmm(END);
    tl.fromTo(q, { v: END }, { v: END + 10, duration: 1.0, ease: "power1.inOut", onUpdate: () => (tb.textContent = hhmm(q.v)) }, ten);
    $$("#s02-rb .reel").forEach((r) => r.dataset.at.split(",").filter(Boolean).forEach((m, i) => flip(r, i + 1, ten + 0.1 + ((Number(m) - END) / 10) * 1.0)));
    tl.fromTo($$("#s02-rb u"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none", stagger: 0.4 }, ten + 0.35);
    k.rise($("#s02-wb"), w("minutes"), { y: 10, dur: 0.4 });
    // the same, or not
    const cmp = $$(".cmp .eq path"), ne = $$(".cmp .ne path");
    k.draw(cmp, w("would") - 0.1, 0.3, 0.6);
    k.draw(ne, w("different") - 0.1, 0.35, 0.35);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.seg.start + 1.2, vol: 0.12 }, { name: "tick", at: ctx.seg.start + 2.2, vol: 0.12 }, { name: "tick", at: ctx.word("ten") + 0.3, vol: 0.16 }, { name: "seal", at: ctx.word("different"), vol: 0.2 }];
  },
};
