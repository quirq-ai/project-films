// 14 · The same question, once a minute. Left, the server's own clock and, under it, the one
// table it asks. Right, one mark for every look that day, an hour a line: 567 times the answer
// is not yours, and at 18:28 it is (lab/out.txt, step 7: Coder's query, run 568 times with our
// clock). As in 13, one function of time sets the hands, the cell, the marks and the count.

import { worldCss, world, hands, at, HOUSE, VAULT, GROUND, WORKERS } from "./_world.mjs";
import { codeCss, codeCard } from "./_code.mjs";

const SHOW = [...GROUND, ...WORKERS, ...HOUSE, ...VAULT.filter((v) => !/^(pipes|t1|t3|td1|td3|old1|old3|old3b)$/.test(v)), "r2", "r2z"];
const VIEW14 = { x: 110, y: 192, w: 664, h: 690 };

// the chart: x of minute 0, y of the first line, minute pitch, line pitch, mark height
export const C = { x: 908, y: 438, p: 15, l: 43, h: 27 };
const HOURS = [9, 10, 11, 12, 13, 14, 15, 16, 17, 18];
const LOOKS = (h) => (h === 9 ? [1, 59] : h === 18 ? [0, 28] : [0, 59]); // 59 + 8 x 60 + 29 = 568

export const chartCss = (sc) => `
${sc} :is(.bd, .ln) { position: absolute; height: ${C.h}px; background: repeating-linear-gradient(90deg, var(--mk) 0 3px, transparent 3px ${C.p}px); }
${sc} .bd { --mk: color-mix(in oklab, var(--ink) 13%, var(--bg)); }
${sc} .ln { --mk: color-mix(in oklab, var(--ink) 50%, var(--bg)); }
${sc} .hl { position: absolute; left: ${C.x - 46}px; font: 400 17px/${C.h}px "JetBrains Mono", monospace; color: var(--muted); }
${sc} .ym { position: absolute; left: ${C.x + 28 * C.p - 2}px; top: ${C.y + 9 * C.l - 8}px; width: 7px; height: ${C.h + 13}px; border-radius: 2px; background: var(--link); transform-origin: 50% 100%; }
${sc} .qq { position: absolute; left: 862px; top: 200px; font: var(--display-w) 88px/1 var(--display); color: var(--ink); white-space: nowrap; }
${sc} .no7 { position: absolute; left: 1528px; top: 208px; white-space: nowrap; }
${sc} .no7 b { display: block; font: var(--display-w) 168px/0.86 var(--display); color: var(--ink); font-variant-numeric: tabular-nums; }
${sc} .no7 i { display: block; margin-top: 12px; font: italic var(--serif-w) 36px/1.1 var(--serif); color: var(--ink2); }
${sc} .y1 { position: absolute; left: ${C.x + 29.4 * C.p}px; top: ${C.y + 9 * C.l - 16}px; display: flex; align-items: baseline; gap: 20px; white-space: nowrap; color: var(--link); }
${sc} .y1 b { font: var(--display-w) 62px/1 var(--display); }
${sc} .y1 i { font: italic var(--serif-w) 44px/1 var(--serif); }
`;
/** The right half of the frame: the question, the line of the query, the count and the chart. */
export const chartHtml = (ctx, id) => {
  const rows = HOURS.map((h, i) => {
    const [a, b] = LOOKS(h), y = C.y + i * C.l, n = b - a + 1, no = h === 18 ? n - 1 : n;
    const box = (c, w, more = "") => `<div class="${c}" ${more} style="left:${C.x + a * C.p}px;top:${y}px;width:${w * C.p}px"></div>`;
    return `<div class="hl hr" style="top:${y}px">${String(h).padStart(2, "0")}</div>${box("bd hr", n)}${box("ln", no, `id="${id}-ln${h}" data-first="${i * 60 + a}" data-n="${no}"`)}`;
  }).join("");
  return `<div class="qq" id="${id}-qq">Whose time is up?</div>
${codeCard(ctx, id + "-q", { label: "queries/workspaces.sql · v2.40.2", lines: ["workspace_builds.deadline < @now :: timestamptz"], style: "left:862px;top:302px;width:622px;height:104px" })}
<div class="no7" id="${id}-no7"><b id="${id}-n" data-layout-allow-overlap>567</b><i>look<span id="${id}-s">s</span><span id="${id}-ni">: not yours</span></i></div>
${rows}<div class="ym" id="${id}-yes"></div>
<div class="y1" id="${id}-y1"><b>18:28</b><i>yours</i></div>`;
};
export const askCss = (sc) => `
${sc} .pipe2 { color: var(--ink); } ${sc} .q2 { color: var(--link); }
${sc} .ring2 { color: var(--link); }
`;
export const askOver = (id) => `
<g class="pipe2" id="${id}-pipe" stroke-width="1.8"><path pathLength="100" d="M523,349V376H673V402"/><path pathLength="100" d="M537,349V362H687V402"/><rect pathLength="100" x="518" y="351" width="24" height="7" rx="1.5" fill="var(--bg)"/><rect pathLength="100" x="668" y="386" width="24" height="7" rx="1.5" fill="var(--bg)"/></g>
<rect class="ring2" id="${id}-ring" pathLength="100" x="700" y="521" width="118" height="30" rx="5" stroke-width="3.4"/>`;

export default {
  id: "14",
  css: `${worldCss("#s14", SHOW, VIEW14, 40)}
${codeCss("#s14", { font: 20, lh: 34, padY: 8, padX: 22 })}
${askCss("#s14")}${chartCss("#s14")}`,
  html(ctx) {
    const [h, m] = at(9, 0);
    const over = `<g class="hands">${hands("s14", h, m)}</g>${askOver("s14")}
<path class="q2" id="s14-go" pathLength="100" d="M530,214V369H680V408" stroke-width="4.6"/>`;
    return `${ctx.fig(9, "RUN ON THIS MAC · CODER'S QUERY, OUR CLOCK")}
${world(ctx, "s14", over, SHOW)}
<div id="s14-c" data-c='${JSON.stringify(C)}'>${chartHtml(ctx, "s14")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const svg = $(".plate-svg");
    const g = (key) => svg.querySelector(".K-" + key);
    const C = JSON.parse($("#s14-c").dataset.c);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    tl.fromTo($("#s14-w"), { x: -300, y: -10, scale: 1.1 }, { x: -321, y: 6, scale: 1.07, duration: 1.0, ease: "expo.out" }, S);
    // after hours nobody in the hall is busy: lamps out, heads down
    [670, 850, 1030].forEach((bx, i) => {
      tl.fromTo([g("cone" + (i + 1)), g("bulb" + (i + 1))], { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
      tl.fromTo(g("head" + (i + 1)), { y: 13, rotation: 15, svgOrigin: `${bx} 246` }, { y: 13, rotation: 15, svgOrigin: `${bx} 246`, duration: 0.01 }, S);
    });

    // ------------------------------------------------------------ the looks
    // seven at walking pace, then the rest of the day, then the one at 18:28
    const t1 = S + 0.75, EACH = 0.6, SLOW = 7, f0 = w("more") - 0.1, f1 = f0 + 2.4, last = w("twenty-eight") + 0.42;
    const looksAt = (t) => {
      if (t < t1) return 0;
      if (t < f0) return Math.min(SLOW, Math.floor((t - t1) / EACH) + 1);
      if (t < last) { const u = Math.min(1, (t - f0) / (f1 - f0)); return SLOW + (567 - SLOW) * (1 - (1 - u) * (1 - u)); }
      return 568;
    };
    const sec = (h, m, s = 0) => h * 3600 + m * 60 + s;
    const two = (n) => String(n).padStart(2, "0");
    const hms = (s) => `${two(Math.floor(s / 3600))}:${two(Math.floor(s / 60) % 60)}:${two(Math.round(s) % 60)}`;
    const cellAt = (now) => { const a = sec(16, 3, 30); return now < a ? sec(17, 0) : a + Math.min(24, Math.floor((now - a) / 210)) * 210 + 3600; };
    const hh = $("#s14-h"), mh = $("#s14-m"), cell = g("r2z").querySelector("text"), num = $("#s14-n"), plural = $("#s14-s");
    const rows = [9, 10, 11, 12, 13, 14, 15, 16, 17, 18].map((h) => $("#s14-ln" + h));
    const o = { t: S };
    const draw = () => {
      const n = looksAt(o.t), whole = Math.floor(n + 1e-6), now = sec(9, 0) + (o.t < f0 || o.t >= f1 ? whole : n) * 60;
      hh.setAttribute("transform", `rotate(${(((now / 3600) % 12) * 30).toFixed(2)} 530 174)`);
      mh.setAttribute("transform", `rotate(${(((now / 60) % 60) * 6).toFixed(2)} 530 174)`);
      cell.textContent = hms(cellAt(now));
      num.textContent = String(Math.min(567, whole));
      plural.style.opacity = whole === 1 ? 0 : 1;
      // look number n is minute n after nine; each line shows its part of them
      rows.forEach((r) => {
        const all = +r.dataset.n, done = Math.max(0, Math.min(all, whole - +r.dataset.first + 1));
        r.style.clipPath = `inset(0px ${(all - done) * C.p}px 0px 0px)`;
      });
    };
    draw();
    tl.fromTo(o, { t: S }, { t: S + T, duration: T, ease: "none", onUpdate: draw }, S);

    // the chart's bed: where the marks will go
    k.fade(Array.from(el.querySelectorAll(".hr")), S + 0.15, 0.5);
    // the question goes down from the clock to the cell, once a look
    const go = $("#s14-go");
    const ask = (t, d) => {
      tl.fromTo(go, { strokeDashoffset: 101 }, { strokeDashoffset: 0, duration: d, ease: "none", immediateRender: false }, t);
      tl.fromTo(go, { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, t + d);
    };
    tl.fromTo(go, { strokeDashoffset: 101 }, { strokeDashoffset: 101, duration: 0.01 }, S);
    for (let i = 0; i < SLOW; i++) ask(t1 + i * EACH, 0.3);
    k.rise($("#s14-no7"), t1 - 0.35, { y: 18, dur: 0.5 });
    k.draw([$("#s14-ring")], w("database") + 0.1, 0.4, 0, "power2.inOut");
    k.rise($("#s14-qq"), w("whose") - 0.12, { y: 22, dur: 0.55 });
    tl.fromTo($("#s14-q"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, w("time") - 0.1);
    tl.fromTo($("#s14-q-b0"), { scaleX: 0 }, { scaleX: 1, duration: 0.4, ease: "power2.out" }, w("up") - 0.05);
    // more than five hundred times: not yours
    k.fade($("#s14-ni"), w("isn't") - 0.1, 0.35);
    // at 18:28 it is
    ask(last - 0.42, 0.42);
    tl.fromTo($("#s14-yes"), { scaleY: 0 }, { scaleY: 1, duration: 0.28, ease: "power3.out" }, w("it", 1) - 0.12);
    k.rise($("#s14-y1"), w("it", 1) - 0.05, { y: 14, dur: 0.4 });
    tl.fromTo([g("r2"), g("r2z"), $("#s14-ring")], { scale: 1, svgOrigin: "680 536" }, { scale: 1.07, svgOrigin: "680 536", duration: 0.16, ease: "power2.out", yoyo: true, repeat: 1 }, w("is", 1));
  },
  sfx(ctx) {
    const t0 = ctx.seg.start + 0.75;
    return [
      ...Array.from({ length: 7 }, (_, i) => ({ name: "tick", at: t0 + i * 0.6, vol: 0.15 })),
      ...Array.from({ length: 8 }, (_, i) => ({ name: "tick", at: ctx.word("more") + 0.1 + i * 0.26, vol: 0.07 })),
      { name: "tick", at: ctx.word("twenty-eight") + 0.42, vol: 0.2 },
      { name: "lock", at: ctx.word("it", 1) - 0.02, vol: 0.2 },
    ];
  },
};
