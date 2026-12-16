// 04 · Three rows, and nothing built. The camera steps back until you and an empty plot are in the
// picture. The click goes in at the desk; three rows come out of the pipes and land in the three
// tables, each on its word; the answer goes back to you. The plot stays empty.
// Frame 15 is this frame again, in the evening: keep the landing the same in both.

import { worldCss, world, hands, at, HOUSE, SHUT, VAULT, GROUND, YOU, PLOT } from "./_world.mjs";

const SHOW = [...GROUND, ...HOUSE, ...SHUT, ...VAULT, ...YOU, ...PLOT, "r1", "r2", "r3", "r3p", "r3e", "n-program", "n-database", "n-you", "n-box"];

export default {
  id: "04",
  css: `${worldCss("#s04", SHOW)}
#s04 .time { position: absolute; left: 118px; top: 214px; font: var(--display-w) 76px/1 var(--display); color: var(--ink); font-variant-numeric: tabular-nums; }
#s04 .pill rect { fill: var(--link); stroke: none; }
#s04 .pill text { fill: var(--surface); stroke: none; font: 500 15px "JetBrains Mono", monospace; }
#s04 .flow { color: var(--link); }
#s04 .empty { position: absolute; left: 1402px; top: 446px; width: 284px; text-align: center; font: italic var(--serif-w) 33px/1.15 var(--serif); color: var(--link); }
#s04 .also { position: absolute; left: 1402px; top: 640px; font: 500 16px/1.62 "JetBrains Mono", monospace; letter-spacing: 1.6px; color: var(--muted); white-space: nowrap; }
`,
  html(ctx) {
    const [h, m] = at(8, 59, 40);
    const over = `
<g class="hands">${hands("s04", h, m)}</g>
<g class="flow" stroke-width="4.6">
  <path pathLength="100" id="s04-f0" d="M340,352V369"/>
  <path pathLength="100" id="s04-f1" d="M340,369H370V404"/>
  <path pathLength="100" id="s04-f2" d="M340,369H680V404"/>
  <path pathLength="100" id="s04-f3" d="M340,369H990V404"/>
</g>
<g class="pill" id="s04-click"><rect pathLength="100" x="-38" y="-14" width="76" height="28" rx="14"/><text x="0" y="5" text-anchor="middle">Create</text></g>
<g class="pill" id="s04-answer"><rect pathLength="100" x="-66" y="-14" width="132" height="28" rx="14"/><text x="0" y="5" text-anchor="middle">201 Created</text></g>`;
    return `${ctx.fig(1, "RUN ON THIS MAC · CODER'S OWN TABLES, NO CODER SERVER")}
${world(ctx, "s04", over, SHOW)}
<div class="time" id="s04-time">08:59</div>
<div class="empty" id="s04-empty">nothing here yet</div>
<div class="also" id="s04-also">MORE ROWS IF THE TEMPLATE<br>ASKS QUESTIONS. PREMIUM CAN<br>HAND OVER ONE BUILT AHEAD.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const svg = $(".plate-svg");
    const g = (key) => svg.querySelector(".K-" + key);
    const on = (key, at, dur = 0.6, spread = 0.4) => {
      const els = Array.from(g(key).querySelectorAll("path,rect,circle,line,ellipse"));
      tl.fromTo(g(key), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, at);
      k.draw(els, at, dur, spread);
      const tx = Array.from(g(key).querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, at + dur * 0.5);
    };
    // from 02's place on the sheet to the whole of it
    tl.fromTo($("#s04-w"), { x: 535, y: 12, scale: 0.98 }, { x: 10, y: 8, scale: 1.05, duration: 1.5, ease: "power3.inOut" }, S);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    k.rise($("#s04-time"), S + 0.5, { y: 14, dur: 0.6 });
    on("groundl", S + 0.7, 0.6, 0); on("groundld", S + 0.9, 0.6, 0); on("groundr", S + 0.6, 0.8, 0); on("groundrd", S + 0.8, 0.7, 0);
    on("you", S + 0.8, 0.6, 0.3); on("youd", S + 1.1, 0.4, 0.2); on("table", S + 0.7, 0.5, 0.2); on("laptop", S + 1.0, 0.4, 0.1);
    on("plot", S + 0.9, 0.9, 0.3); on("pegs", S + 0.8, 0.5, 0.3);
    ["n-program", "n-database", "n-you", "n-box"].forEach((n, i) => k.fade(g(n), S + 0.9 + i * 0.12, 0.4));
    // the click: from the laptop, through the slot, into the funnel
    const c = $("#s04-click"), a = w("click");
    tl.fromTo(c, { x: 140, y: 248, opacity: 0, scale: 0.6, transformOrigin: "50% 50%" }, { x: 140, y: 214, opacity: 1, scale: 1, duration: 0.3, ease: "back.out(1.8)" }, a - 0.3);
    tl.fromTo(c, { x: 140, y: 214 }, { x: 239, y: 243, duration: 0.4, ease: "power1.in", immediateRender: false }, a + 0.1);
    tl.fromTo(c, { x: 239, y: 243 }, { x: 340, y: 236, duration: 0.34, ease: "power1.out", immediateRender: false }, a + 0.5);
    tl.fromTo(c, { y: 236, scale: 1, opacity: 1 }, { y: 300, scale: 0.4, opacity: 0, duration: 0.36, ease: "power2.in", immediateRender: false }, a + 0.9);
    // nothing is built
    k.rise($("#s04-empty"), w("nothing") - 0.1, { y: 12, dur: 0.5 });
    tl.fromTo(g("plot"), { opacity: 1 }, { opacity: 0.35, duration: 0.24, ease: "sine.inOut", yoyo: true, repeat: 3, immediateRender: false }, w("nothing") + 0.05);
    k.rise($("#s04-also"), w("program") - 0.1, { y: 10, dur: 0.5 });
    // it writes: the pipes fill, then a row lands on each word
    const wr = w("writes") - 0.1;
    k.draw([$("#s04-f0")], wr, 0.16, 0, "none");
    k.draw([$("#s04-f1")], wr + 0.16, 0.2, 0, "none");
    k.draw([$("#s04-f2")], wr + 0.16, 0.65, 0, "none");
    k.draw([$("#s04-f3")], wr + 0.16, 1.2, 0, "none");
    const land = (key, t) => {
      tl.fromTo(g(key), { y: -104, opacity: 0 }, { y: 0, opacity: 1, duration: 0.46, ease: "power2.in" }, t - 0.4);
      tl.fromTo(g(key), { scale: 1, transformOrigin: "50% 50%" }, { scale: 1.045, duration: 0.11, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, t + 0.06);
    };
    land("r1", w("workspace")); land("r2", w("build")); land("r3", w("job"));
    tl.fromTo(g("r3p"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, w("job") + 0.15);
    // the empty place where somebody's name will go
    k.pop(g("r3e"), w("somebody") - 0.1, { from: 0.5 });
    k.counter(w("build"), "BUILDS", 1, 0.4);
    tl.fromTo([$("#s04-f0"), $("#s04-f1"), $("#s04-f2"), $("#s04-f3")], { opacity: 1 }, { opacity: 0, duration: 0.6, ease: "none", immediateRender: false }, w("job") + 0.3);
    // and answers
    const r = $("#s04-answer"), b = w("answers") + 0.1;
    tl.fromTo(r, { x: 340, y: 240, opacity: 0, scale: 0.5, transformOrigin: "50% 50%" }, { x: 239, y: 243, opacity: 1, scale: 0.8, duration: 0.42, ease: "power1.in" }, b);
    tl.fromTo(r, { x: 239, y: 243, scale: 0.8 }, { x: 100, y: 140, scale: 1, duration: 0.5, ease: "power2.out", immediateRender: false }, b + 0.42);
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("click") - 0.1, vol: 0.2 },
      { name: "seal", at: ctx.word("workspace"), vol: 0.2 },
      { name: "seal", at: ctx.word("build"), vol: 0.2 },
      { name: "seal", at: ctx.word("job"), vol: 0.24 },
      { name: "tick", at: ctx.word("answers") + 0.9, vol: 0.2 },
    ];
  },
};
