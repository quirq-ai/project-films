// 07 · Twelve ask, none collide. First the rule: four servers' workers ask at once, and each line
// hops over the rows that are held. Then the lab's run: 300 squares, a mark each time a job was
// taken, with Coder's rule and with the rule taken out.

import { ASK, TB, SLOT, FLOOR, rowTop } from "../../assets/plates/src/ask-geo.mjs";
import { codeCss, codeCard } from "./_code.mjs";

export default {
  id: "07",
  css: `
${codeCss("#s07", { font: 27, lh: 42, padY: 14, padX: 34 })}
#s07 .pw { position: absolute; left: 160px; top: 108px; width: 1600px; height: 1000px; }
#s07 .plate-svg .K { color: var(--ink); }
#s07 .plate-svg .K text { fill: currentColor; }
#s07 .plate-svg :is(.K-halld, .K-crewd, .K-tbld) { color: var(--ink2); }
#s07 .plate-svg [class*="K-slot"] { color: var(--ink2); }
#s07 .plate-svg [class*="K-job"] { color: color-mix(in oklab, var(--ink) 24%, var(--bg)); }
#s07 .plate-svg :is(.K-gA, .K-gB) { color: color-mix(in oklab, var(--ink) 34%, var(--bg)); }
#s07 .plate-svg :is(.K-p0, .K-p1, .K-p2, .K-p3, .K-p4, .K-p5) { color: var(--muted); }
#s07 .plate-svg :is(.K-h0, .K-h1, .K-h2, .K-h3, .K-held0, .K-held1, .K-held2, .K-held3, .K-m0, .K-m1, .K-m2, .K-m3) { color: var(--link); }
#s07 .plate-svg :is(.K-h0, .K-h1, .K-h2, .K-h3) rect { fill: color-mix(in oklab, var(--link) 12%, transparent); }
#s07 .plate-svg :is([class*="K-way"], [class*="K-hop"], [class*="K-lit"]) { color: var(--link); }
#s07 .plate-svg :is([class*="K K-a"], [class*="K K-b"]) { color: var(--link); }
#s07 .cone { opacity: 0.16; }
#s07 .where { position: absolute; left: 122px; top: 452px; font: 500 18px/1.7 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); white-space: nowrap; }
#s07 .held { position: absolute; left: 118px; top: 630px; font: var(--display-w) 60px/1.08 var(--display); color: var(--ink); white-space: nowrap; }
#s07 .held div:last-child { color: var(--link); }
#s07 .lg { position: absolute; top: 374px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 1.6px; color: var(--muted); white-space: nowrap; }
#s07 .res { position: absolute; top: 780px; display: flex; align-items: center; gap: 26px; white-space: nowrap; }
#s07 .res b { font: var(--display-w) 124px/0.9 var(--display); color: var(--link); }
#s07 .res i { display: block; font: italic var(--serif-w) 40px/1.15 var(--serif); color: var(--ink); }
#s07 .res u { display: block; margin-top: 10px; text-decoration: none; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 1.6px; color: var(--muted); }
`,
  html(ctx) {
    const geo = { row: TB.row, top: rowTop(0), slot: SLOT.x, dy: SLOT.dy, floor: FLOOR + 8, left: TB.x, right: TB.x + TB.w, ask: ASK };
    return `${ctx.fig(4, "CODER'S OWN QUERY, RUN ON THIS MAC · OUR LOOPS ASKED, NO CODER SERVER")}
<div class="pw" id="s07-pw" data-geo='${JSON.stringify(geo)}'>${ctx.plate("ask")}</div>
<div class="where" id="s07-where">MANY WORKERS: MORE SERVERS,<br>OR WORKERS OF YOUR OWN (PREMIUM).<br>ONE SERVER'S THREE TAKE TURNS.</div>
<div class="held"><div id="s07-h1">Held already?</div><div id="s07-h2">Take the next one.</div></div>
${codeCard(ctx, "s07-q", { label: "provisionerjobs.sql · v2.40.2", lines: ["FOR UPDATE", "SKIP LOCKED", "LIMIT", "  1"], style: "left:1310px;top:452px;width:484px;height:250px" })}
<div class="lg" id="s07-la" style="left:121px">ONE SQUARE, ONE JOB. ONE MARK, ONE WORKER THAT TOOK IT.</div>
<div class="lg" id="s07-lb" style="left:1051px">OUR EDIT: THE RULE TAKEN OUT. MARKS DRAWN EVENLY.</div>
<div class="res" id="s07-ra" style="left:118px"><b>0</b><span><i>taken twice</i><u>CODER'S QUERY. FIVE RUNS, 300 OF 300 EACH TIME</u></span></div>
<div class="res" id="s07-rb" style="left:1048px"><b>5</b><span><i>workers took each job, on average</i><u>720 ASKS, 149 JOBS. FIVE RUNS: 4.8 TO 5.1 A JOB</u></span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const svg = $(".plate-svg");
    const g = (key) => svg.querySelector(".K-" + key);
    const shapes = (key) => Array.from(g(key).querySelectorAll("path,rect,circle,line,ellipse"));
    const on = (key, at, dur = 0.6, spread = 0.4) => {
      const els = shapes(key), solid = els.filter((e) => e.getAttribute("fill") === "currentColor");
      tl.fromTo(g(key), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, at);
      if (solid.length) tl.fromTo(solid, { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.2, ease: "none" }, at + dur * 0.6);
      k.draw(els, at, dur, spread);
      const tx = Array.from(g(key).querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, at + dur * 0.5);
    };
    const out = (els, at, dur = 0.35) => tl.fromTo(els, { opacity: 1 }, { opacity: 0, duration: dur, ease: "none", immediateRender: false }, at);
    const lit = (n, at, show = true) => tl.fromTo(g("lit" + n), { opacity: show ? 0 : 1 }, { opacity: show ? 1 : 0, duration: 0.2, ease: "none", immediateRender: show }, at);
    const G = JSON.parse($("#s07-pw").dataset.geo);

    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    // four halls, and the one table under them
    on("hall", S + 0.05, 0.7, 0.7); on("halld", S + 0.5, 0.5, 0.6);
    on("crew", S + 0.4, 0.5, 1.2); on("crewd", S + 0.9, 0.4, 1.0);
    on("tbl", S + 0.3, 0.6, 0.2); on("tbld", S + 0.6, 0.5, 0);
    for (let i = 0; i < 6; i++) { on("slot" + i, S + 0.75 + i * 0.07, 0.3, 0); on("job" + i, S + 0.85 + i * 0.07, 0.3, 0); k.fade(g("p" + i), S + 0.95 + i * 0.07, 0.3); }
    k.rise($("#s07-where"), w("many") - 0.1, { y: 14, dur: 0.6 });

    // four ask at once
    const a0 = w("ask") - 0.1;
    const badge = (j) => g("m" + j);
    G.ask.forEach((a, j) => {
      const slotY = G.top + a.row * G.row + G.dy, dx = (x) => x - G.slot, dy = (y) => y + 21 - slotY; // a badge's middle on the line
      const n = a.hall * 3 + 2, m = badge(j);
      lit(n, a0 - 0.2);
      const mid = G.top + G.row / 2, edge = a.side < 0 ? G.left : G.right;
      // the way down: the badge is the pen's tip
      const pts = [[a.from, G.floor], [a.from, a.turn], [a.lane, a.turn], [a.lane, a.row ? G.top : mid]];
      if (!a.row) pts.push([edge, mid]);
      const len = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])), sum = len.reduce((x, y) => x + y, 0);
      const D = a.row ? 0.95 + j * 0.03 : 0.95;
      tl.fromTo(m, { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, a0);
      k.draw(shapes("way" + j), a0, D, 0, "none");
      let t = a0;
      len.forEach((l, i) => {
        const d = (l / sum) * D, p = pts[i], q = pts[i + 1];
        tl.fromTo(m, { x: dx(p[0]), y: dy(p[1]) }, { x: dx(q[0]), y: dy(q[1]), duration: d, ease: "none", immediateRender: i === 0 }, t);
        t += d;
      });
      const land = (at) => {
        const from = a.side < 0 ? dx(G.left) : dx(G.right);
        tl.fromTo(m, { x: from, y: dy(G.top + a.row * G.row + G.row / 2) }, { x: 0, y: 0, duration: a.side < 0 ? 0.16 : 0.26, ease: "power2.out", immediateRender: false }, at);
        const h = at + (a.side < 0 ? 0.12 : 0.22);
        out(g("slot" + a.row), h, 0.1); out(g("p" + a.row), h, 0.1);
        tl.fromTo(g("h" + j), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, h);
        tl.fromTo(g("held" + j), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, h + 0.06);
      };
      if (!a.row) { land(t); return; }
      // the hops: half a turn round every row that is held
      const at0 = w("skips") - 0.18 + (j - 1) * 0.2, hop = 0.36, r = G.row / 2;
      const tail = 0.12, total = a.row * hop + tail;
      let u = at0;
      for (let i = 0; i < a.row; i++) {
        tl.fromTo(m, { y: dy(G.top + i * G.row) }, { y: dy(G.top + (i + 1) * G.row), duration: hop, ease: "sine.inOut", immediateRender: false }, u);
        tl.fromTo(m, { x: dx(a.lane) }, { x: dx(a.lane + a.side * r), duration: hop / 2, ease: "sine.out", immediateRender: false }, u);
        tl.fromTo(m, { x: dx(a.lane + a.side * r) }, { x: dx(a.lane), duration: hop / 2, ease: "sine.in", immediateRender: false }, u + hop / 2);
        u += hop;
      }
      k.draw(shapes("hop" + j), at0, total, 0, "none");
      land(u + 0.04);
    });
    k.rise($("#s07-q"), w("So") - 0.3, { y: 20, dur: 0.6 });
    tl.fromTo($("#s07-q-b1"), { scaleX: 0 }, { scaleX: 1, duration: 0.3, ease: "power2.out" }, w("skips") - 0.05);
    k.rise($("#s07-h1"), w("skips") - 0.05, { y: 16, dur: 0.5 });
    k.rise($("#s07-h2"), w("somebody") - 0.05, { y: 16, dur: 0.5 });
    tl.fromTo([0, 1, 2, 3].map((j) => g("h" + j)), { opacity: 1 }, { opacity: 0.3, duration: 0.15, ease: "sine.inOut", yoyo: true, repeat: 1, immediateRender: false }, w("holds") + 0.05);

    // the run
    const c = w("We") - 0.35;
    const table = ["tbl", "tbld", "slot4", "slot5", "p4", "p5", "job0", "job1", "job2", "job3", "job4", "job5"].map(g);
    const gone = [0, 1, 2, 3].flatMap((j) => ["h" + j, "held" + j, "m" + j, "way" + j].map(g)).concat([1, 2, 3].map((j) => g("hop" + j)));
    out([...table, ...gone, $("#s07-where"), $("#s07-h1"), $("#s07-h2"), $("#s07-q")], c, 0.35);
    out([g("hall"), g("halld")], c, 0.5);
    for (let n = 1; n <= 12; n++) if (![2, 5, 8, 11].includes(n)) lit(n, w("twelve") - 0.1 + n * 0.03);
    // the same 300 jobs, twice, drawn as the table goes: the second sheet waits, pale, for its turn
    on("gA", c + 0.22, 0.8, 0.3);
    on("gB", c + 0.4, 0.8, 0.3);
    tl.fromTo(g("gB"), { opacity: 1 }, { opacity: 0.45, duration: 0.5, ease: "none", immediateRender: false }, w("three"));
    k.fade($("#s07-la"), w("three") - 0.1, 0.4);
    for (let r = 0; r < 12; r++) k.draw(shapes("a" + r), w("jobs") - 0.1 + r * 0.055, 0.22, 0, "power1.out");
    k.rise($("#s07-ra"), w("none") - 0.08, { y: 18, dur: 0.5 });
    // and without the rule
    tl.fromTo(g("gB"), { opacity: 0.45 }, { opacity: 1, duration: 0.4, ease: "none", immediateRender: false }, w("Without") - 0.15);
    k.fade($("#s07-lb"), w("Without") + 0.05, 0.4);
    for (let p = 0; p < 5; p++) for (let r = 0; r < 6; r++) k.draw(shapes("b" + p + r), w("each", 1) - 0.1 + p * 0.27 + r * 0.03, 0.2, 0, "power1.out");
    k.rise($("#s07-rb"), w("five") - 0.1, { y: 18, dur: 0.45 });
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.seg.start + 0.2, vol: 0.14 },
      { name: "tick", at: ctx.word("skips") + 0.18, vol: 0.2 },
      { name: "tick", at: ctx.word("skips") + 0.56, vol: 0.18 },
      { name: "tick", at: ctx.word("skips") + 0.95, vol: 0.18 },
      { name: "tick", at: ctx.word("skips") + 1.35, vol: 0.18 },
      { name: "seal", at: ctx.word("none"), vol: 0.24 },
      { name: "seal", at: ctx.word("five"), vol: 0.24 },
    ];
  },
};
