// 15 · The stop is a row too. Frame 04 again, in the evening: the same window, the same pipes, the
// same landing with the same time between the beats (1.36 s, then 0.88 s). In the morning three
// rows fell; now the workspace's row is there already, so it only lights, and two new ones fall.
// They are down, and "stop" can be read, before the voice says it. Then 05 and 06 again: the
// bell, the same worker, the job up and the name down in the same 1.08 s.

import { worldCss, world, hands, at, HOUSE, VAULT, GROUND, WORKERS, BOX, DISK, PLOT } from "./_world.mjs";
import { codeCss } from "./_code.mjs";
import { chartCss, chartHtml, askCss, askOver } from "./14-minute.mjs";

const SHOW = [...GROUND, ...WORKERS, ...HOUSE, ...VAULT, ...PLOT, ...BOX, ...DISK, "disk2", "table", "r1", "r2", "r2z", "r3", "r3s", "r3b", "r4", "r5", "r5p", "r5r", "r5s", "r5e", "r5b", "ask", "n-program", "n-database", "n-box", "n-disk"];

export default {
  id: "15",
  css: `${worldCss("#s15", SHOW)}
${codeCss("#s15", { font: 20, lh: 34, padY: 8, padX: 22 })}
${askCss("#s15")}${chartCss("#s15")}
#s15 .code .cl > u { transform: none; }
#s15 .plate-day .K-disk2 { color: var(--link); }
#s15 .time { position: absolute; left: 118px; top: 214px; font: var(--display-w) 76px/1 var(--display); color: var(--ink); font-variant-numeric: tabular-nums; }
#s15 .flow { color: var(--link); }
#s15 .copy rect { fill: var(--link); stroke: none; }
#s15 .copy text { fill: var(--surface); stroke: none; font: 500 17px "JetBrains Mono", monospace; }
#s15 .hook { color: var(--ink); }
#s15 .on { position: absolute; left: 1402px; top: 296px; font: italic var(--serif-w) 40px/1.1 var(--serif); color: var(--link); white-space: nowrap; }
#s15 .also { position: absolute; left: 1402px; top: 812px; font: 500 16px/1.62 "JetBrains Mono", monospace; letter-spacing: 1.6px; color: var(--muted); white-space: nowrap; }
`,
  html(ctx) {
    const [h, m] = at(18, 28);
    const over = `
<g class="hands">${hands("s15", h, m)}</g>
<g class="was">${askOver("s15")}</g>
<g class="flow" stroke-width="4.6">
  <path pathLength="100" id="s15-f0" d="M340,352V369"/>
  <path pathLength="100" id="s15-f2" d="M340,369H680V404"/>
  <path pathLength="100" id="s15-f3" d="M340,369H990V404"/>
</g>
<g class="flow"><rect id="s15-stop" pathLength="100" x="582" y="557" width="62" height="30" rx="5" stroke-width="3.4"/></g>
<g class="copy" id="s15-copy"><rect pathLength="100" x="-44" y="-13" width="88" height="26" rx="5"/><text x="0" y="6" text-anchor="middle">build 2</text></g>
<g class="hook" id="s15-hook"><path pathLength="100" d="M1380,-420V122" stroke-width="2.6"/><rect pathLength="100" x="1366" y="120" width="28" height="22" rx="3" fill="var(--bg)" stroke-width="2"/><path pathLength="100" d="M1380,142V152A8.5,8.5 0 1 1 1371.5,160.5" stroke-width="2.6"/></g>`;
    return `${ctx.fig(10, "RUN ON THIS MAC · CODER'S OWN TABLES, NO CODER SERVER")}
${world(ctx, "s15", over, SHOW)}
<div class="was">${chartHtml(ctx, "s15")}</div>
<div class="time" id="s15-time">18:28</div>
<div class="on" id="s15-on">still running</div>
<div class="also" id="s15-also">FILES OUTSIDE /home/coder<br>GO WITH THE CONTAINER.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const svg = $(".plate-svg");
    const g = (key) => svg.querySelector(".K-" + key);
    const show = (els, t, d = 0.3) => tl.fromTo(els, { opacity: 0 }, { opacity: 1, duration: d, ease: "none" }, t);
    const hide = (els, t, d = 0.3) => tl.fromTo(els, { opacity: 1 }, { opacity: 0, duration: d, ease: "none", immediateRender: false }, t);

    // ------------------------------------------------------------ from 14's corner to the whole sheet
    tl.fromTo($("#s15-w"), { x: -321, y: 6, scale: 1.07 }, { x: 10, y: 8, scale: 1.05, duration: 1.15, ease: "power3.inOut" }, S);
    tl.fromTo($("#s15-wv"), { clipPath: "inset(0px 1036px 0px 0px)" }, { clipPath: "inset(0px 0px 0px 0px)", duration: 0.9, ease: "power3.inOut" }, S + 0.05);
    tl.fromTo($$(".was"), { opacity: 1 }, { opacity: 0, duration: 0.28, ease: "none" }, S);
    tl.fromTo(["pipes", "t1", "td1", "old1", "t3", "td3", "old3", "old3b", "r1", "r3", "r3s", "r3b"].map(g), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, S + 0.15);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    show(["n-program", "n-database", "n-box"].map(g), S + 0.7, 0.4);
    k.rise($("#s15-time"), S + 0.5, { y: 14, dur: 0.6 });
    [670, 850, 1030].forEach((bx, i) => {
      const n = i + 1, up = { y: 0, rotation: 0, svgOrigin: `${bx} 246` }, down = { y: 13, rotation: 15, svgOrigin: `${bx} 246` };
      const wake = w("job") + 0.42 + i * 0.12;
      tl.fromTo(g("head" + n), down, { ...up, duration: 0.34, ease: "back.out(2)" }, wake);
      const light = [g("cone" + n), g("bulb" + n)];
      tl.fromTo(light, { opacity: 0 }, { opacity: 1, duration: 0.16, ease: "none" }, wake);
      // as in the morning, the one on the right takes it; the other two go back to sleep
      if (n < 3) { hide(light, w("picks"), 0.4); tl.fromTo(g("head" + n), up, { ...down, duration: 0.5, ease: "power2.inOut", immediateRender: false }, w("picks") + 0.1); }
    });

    // ------------------------------------------------------------ nothing is turned off
    k.rise($("#s15-on"), w("turned") - 0.15, { y: 12, dur: 0.5 });
    tl.fromTo([g("prompt"), g("winfill")], { opacity: 1 }, { opacity: 0.3, duration: 0.22, ease: "sine.inOut", yoyo: true, repeat: 3 }, w("off") - 0.05);

    // ------------------------------------------------------------ the landing of 04
    const a = w("server") + 0.04, b = a + 1.36, c = b + 0.88, wr = a - 0.6;
    k.draw([$("#s15-f0")], wr, 0.16, 0, "none");
    k.draw([$("#s15-f2")], wr + 0.16, 0.65, 0, "none");
    k.draw([$("#s15-f3")], wr + 0.16, 1.2, 0, "none");
    hide([$("#s15-f0"), $("#s15-f2"), $("#s15-f3")], c + 0.3, 0.6);
    const beat = (key, t) => tl.fromTo(g(key), { scale: 1, transformOrigin: "50% 50%" }, { scale: 1.045, duration: 0.11, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, t + 0.06);
    const land = (key, t) => {
      tl.fromTo(g(key), { y: -104, opacity: 0 }, { y: 0, opacity: 1, duration: 0.46, ease: "power2.in" }, t - 0.4);
      beat(key, t);
    };
    tl.fromTo(g("r1"), { opacity: 1 }, { opacity: 0.35, duration: 0.12, ease: "none", yoyo: true, repeat: 1, immediateRender: false }, a - 0.14);
    beat("r1", a); land("r4", b); land("r5", c);
    show(g("r5p"), c + 0.15, 0.25);
    k.pop(g("r5e"), c + 0.35, { from: 0.5 });
    k.counter(b, "BUILDS", 2, 0.4);
    // now the voice says what has landed
    beat("r4", w("build"));
    k.draw([$("#s15-stop")], w("stop") - 0.1, 0.4, 0, "power2.inOut");
    beat("r5", w("job"));

    // ------------------------------------------------------------ the bell of 05, the worker of 06
    const pivot = "530 85", r = w("job") + 0.2;
    tl.fromTo(g("bell"), { rotation: 0, svgOrigin: pivot }, { rotation: 17, svgOrigin: pivot, duration: 0.13, ease: "sine.out" }, r);
    [[17, -15], [-15, 12], [12, -9], [-9, 6], [6, 0]].forEach(([f, t], i) => tl.fromTo(g("bell"), { rotation: f, svgOrigin: pivot }, { rotation: t, svgOrigin: pivot, duration: 0.24, ease: "sine.inOut", immediateRender: false }, r + 0.13 + i * 0.24));
    const t0 = w("picks") + 0.06, t1 = t0 + 1.08, cp = $("#s15-copy");
    tl.fromTo(g("ask"), { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, w("worker") - 0.02);
    k.draw(Array.from(g("ask").querySelectorAll("path")), w("worker") - 0.02, 0.36, 0, "power2.out");
    hide(g("ask"), t0, 0.3);
    tl.fromTo(cp, { x: 948, y: 572, opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, t0 - 0.1);
    tl.fromTo(cp, { x: 948, y: 572 }, { x: 1030, y: 271, duration: t1 - t0, ease: "power2.inOut", immediateRender: false }, t0);
    const bd = g("r5b");
    tl.fromTo(bd, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, t0 - 0.1);
    tl.fromTo(bd, { x: 153, y: -332, scale: 1.9, transformOrigin: "50% 50%" }, { x: 0, y: 0, scale: 1, duration: t1 - t0, ease: "power2.inOut" }, t0);
    hide(g("r5e"), t1 - 0.12, 0.14);
    hide(g("r5p"), t1 + 0.15, 0.14); show(g("r5r"), t1 + 0.28, 0.2);

    // ------------------------------------------------------------ the container goes, the disk stays
    const up = w("goes") - 0.1, hook = $("#s15-hook"), box = ["box", "boxd", "win", "eye"].map(g);
    tl.fromTo(hook, { y: -190 }, { y: 0, duration: 0.75, ease: "power2.out" }, w("container") - 0.65);
    hide($("#s15-on"), w("morning") + 0.05, 0.3);
    hide([g("prompt"), g("winfill")], w("container") + 0.1, 0.2);
    hide(g("cable"), up - 0.25, 0.25);
    tl.fromTo([...box, hook], { y: 0 }, { y: -400, duration: 1.15, ease: "power2.in", immediateRender: false }, up);
    hide(g("n-box"), w("container") - 0.65, 0.3); // out of the hook's way
    show(["plot", "pegs"].map(g), up + 0.55, 0.5);
    hide(g("r5r"), up + 0.95, 0.12); show(g("r5s"), up + 1.07, 0.2);
    tl.fromTo([g("disk"), g("diskd"), g("disk2")], { scale: 1, transformOrigin: "50% 50%" }, { scale: 1.05, duration: 0.16, ease: "power2.out", yoyo: true, repeat: 1 }, w("disk") - 0.05);
    show(g("disk2"), w("disk") - 0.05, 0.25);
    show(g("n-disk"), w("files") - 0.15, 0.3);
    k.rise($("#s15-also"), w("files") + 0.05, { y: 8, dur: 0.4 });
  },
  sfx(ctx) {
    const a = ctx.word("server") + 0.04;
    return [
      { name: "seal", at: a, vol: 0.14 },
      { name: "seal", at: a + 1.36, vol: 0.2 },
      { name: "seal", at: a + 2.24, vol: 0.24 },
      { name: "bell", at: ctx.word("job") + 0.2, vol: 0.3 },
      { name: "tick", at: ctx.word("worker"), vol: 0.16 },
      { name: "seal", at: ctx.word("picks") + 1.14, vol: 0.22 },
      { name: "whoosh", at: ctx.word("goes") - 0.05, vol: 0.18 },
    ];
  },
};
