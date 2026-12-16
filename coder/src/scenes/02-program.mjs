// 02 · One program, one database. The name, what it is, and the place the whole film happens in:
// the program as a house (its workers' hall still shut), the database as the vault under it. Each
// is named on its word. Then the workspace we follow, as a tag on a line from 08:59 to 18:28.

import { worldCss, world, hands, at, HOUSE, SHUT, VAULT } from "./_world.mjs";

const SHOW = [...HOUSE, ...SHUT, ...VAULT];

export default {
  id: "02",
  css: `${worldCss("#s02", SHOW)}
#s02 .wm { position: absolute; left: 104px; top: 196px; width: 700px; height: 300px; }
#s02 .wm svg { width: 100%; height: 100%; overflow: visible; }
#s02 .wm text { font-family: var(--display); font-weight: var(--display-w); font-size: 262px; fill: var(--ink); stroke: var(--ink); stroke-width: 1.4; stroke-dasharray: 2600; paint-order: stroke; }
#s02 .what { position: absolute; left: 122px; top: 492px; font: italic var(--serif-w) 37px/1.32 var(--serif); color: var(--ink2); white-space: nowrap; }
#s02 .one { position: absolute; font: var(--display-w) 50px/1 var(--display); color: var(--link); white-space: nowrap; }
#s02 .one1 { left: 872px; top: 268px; }
#s02 .one2 { right: 1090px; top: 634px; }
#s02 .sep { position: absolute; right: 1090px; top: 700px; text-align: right; font: 500 16px/1.5 "JetBrains Mono", monospace; letter-spacing: 2.5px; color: var(--muted); white-space: nowrap; }
#s02 .day { position: absolute; left: 122px; top: 770px; width: 640px; height: 92px; }
#s02 .day .l { position: absolute; left: 0; top: 56px; width: 545px; height: 2px; background: var(--ink); transform-origin: 0 50%; }
#s02 .day .e { position: absolute; top: 48px; width: 2px; height: 18px; background: var(--ink); }
#s02 .day .t { position: absolute; top: 72px; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); }
#s02 .tag { position: absolute; left: 0; top: 0; height: 42px; padding: 0 18px; border-radius: 8px; background: var(--link); color: var(--surface); font: 500 25px/42px "JetBrains Mono", monospace; }
#s02 .tag::after { content: ""; position: absolute; left: 0; top: 36px; width: 3px; height: 21px; background: var(--link); }
`,
  html(ctx) {
    const [h, m] = at(8, 59, 40);
    return `${world(ctx, "s02", `<g class="hands">${hands("s02", h, m)}</g>`, SHOW)}
<div class="wm" id="s02-wm"><svg viewBox="0 0 700 300"><text x="10" y="232" data-layout-allow-overlap>Coder</text></svg></div>
<div class="what"><div id="s02-a">open source software</div><div id="s02-b">that teams run on their own servers</div></div>
<div class="one one1" id="s02-p">one program</div>
<div class="one one2" id="s02-d">one database</div>
<div class="sep" id="s02-sep">POSTGRES,<br>A PROGRAM OF ITS OWN</div>
<div class="day" id="s02-day"><i class="e" style="left:0"></i><i class="e" style="left:543px"></i><div class="l" id="s02-line"></div><div class="t" style="left:0">08:59</div><div class="t" style="left:466px">18:28</div><div class="tag" id="s02-tag">my-ws</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const svg = $(".plate-svg");
    const on = (key, at, dur = 0.6, spread = 0.4) => {
      const g = svg.querySelector(".K-" + key);
      tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, at);
      const els = Array.from(g.querySelectorAll("path,rect,circle,line,ellipse"));
      const solid = els.filter((e) => e.getAttribute("fill") === "currentColor");
      if (solid.length) tl.fromTo(solid, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.3, ease: "none" }, at + dur + spread * 0.6);
      k.draw(els, at, dur, spread);
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, at + dur * 0.5);
    };
    // the sheet, with the house on the right: 02's camera is [645, 204, 0.98]
    tl.fromTo($("#s02-w"), { x: 535, y: 22, scale: 0.98 }, { x: 535, y: 12, scale: 0.98, duration: 1.6, ease: "expo.out" }, S);
    const text = $("#s02-wm text");
    tl.fromTo(text, { strokeDashoffset: 2600, fillOpacity: 0 }, { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut" }, S + 0.02);
    tl.fromTo(text, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, S + 0.85);
    k.rise($("#s02-a"), w("open") - 0.1, { y: 12, dur: 0.5 });
    k.rise($("#s02-b"), w("teams") - 0.1, { y: 12, dur: 0.5 });
    // the house goes up while the line says what it is
    on("house", S + 0.35, 0.9, 1.5);
    on("housed", S + 1.1, 0.7, 1.4);
    on("bell", S + 1.7, 0.5, 0.3); on("dial", S + 1.6, 0.6, 0.2); on("diald", S + 1.9, 0.5, 0.2);
    tl.fromTo($(".hands"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S + 2.3);
    on("desk", S + 1.9, 0.6, 0.4); on("deskd", S + 2.3, 0.4, 0.3);
    [1, 2, 3].forEach((n) => { on("shut" + n, S + 2.0 + n * 0.2, 0.5, 0); on("shutd" + n, S + 2.2 + n * 0.2, 0.5, 0.1); });
    // the vault under it waits empty; its tables come with "their own servers"
    const v = w("own") - 0.5;
    on("vault", S + 2.3, 0.9, 0.3); on("vaultd", S + 2.7, 0.6, 0.2); on("pipes", S + 3.0, 0.7, 0.5);
    [1, 2, 3].forEach((n) => { on("t" + n, v + 0.4 + n * 0.18, 0.6, 0.2); on("td" + n, v + 0.7 + n * 0.18, 0.5, 0); on("old" + n, v + 0.9 + n * 0.18, 0.5, 0.2); });
    on("old3b", v + 1.5, 0.3, 0.2);
    // named on the word, with a pulse of the accent along the outline
    k.rise($("#s02-p"), w("one") - 0.08, { y: 14, dur: 0.5 });
    k.rise($("#s02-d"), w("one", 1) - 0.08, { y: 14, dur: 0.5 });
    k.rise($("#s02-sep"), w("database") + 0.35, { y: 8, dur: 0.5 });
    k.pulseMeter(w("one") - 0.1, 2.6);
    // the day we follow
    const d = w("Let's") - 0.1;
    tl.fromTo($("#s02-day"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, d);
    tl.fromTo($("#s02-line"), { scaleX: 0 }, { scaleX: 1, duration: 1.0, ease: "expo.inOut" }, d);
    k.pop($("#s02-tag"), w("my-ws") - 0.1, { from: 0.7 });
    tl.fromTo($("#s02-tag"), { x: 0 }, { x: 542, duration: 1.0, ease: "power2.inOut" }, w("for") + 0.05);
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.seg.start + 0.3, vol: 0.14 },
      { name: "tick", at: ctx.word("one"), vol: 0.16 },
      { name: "tick", at: ctx.word("one", 1), vol: 0.16 },
      { name: "tick", at: ctx.word("my-ws"), vol: 0.2 },
    ];
  },
};
