// 06 · Three more. The same sheet, panned left (the seam is a pan): the README changes on its
// word, the command is typed, and the new file, list and note are stored one by one. The src list
// did not change, so the accent arrow from the new list lands on the old one (lab/out.txt, step
// 2: both root lists hold the row `src 76ccf78`).

import { PL, box } from "./_mount.mjs";

export default {
  id: "06",
  css: `
#s06 .pw { position: absolute; ${box(PL)}; }
#s06 .plate-svg .K { color: var(--ink); }
#s06 .plate-svg .K text { fill: var(--ink); }
#s06 .plate-svg .K-same { color: var(--link); }
#s06 .plate-svg .K-same text { fill: var(--link); }
#s06 .plate-svg .K-parent { display: none; }
#s06 .ov { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; fill: none; stroke: var(--link); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
#s06 .ov rect { stroke-dasharray: 100 110; }
#s06 .cmd { position: absolute; left: 1130px; top: 262px; font: 400 25px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: pre; }
#s06 .cmd i { font-style: normal; color: var(--link); }
`,
  html(ctx) {
    const p = `pathLength="100"`;
    const cmd = 'git commit -a -m "Second commit"';
    return `${ctx.fig(3, "LOCAL RUN · THE SECOND COMMIT")}
<div class="pw" id="s06-pw">${ctx.plate("commits")}
  <svg class="ov" viewBox="0 0 1600 1000"><rect ${p} id="s06-src" x="608" y="496" width="384" height="112" rx="16"/><rect ${p} id="s06-r1" x="1082" y="417" width="376" height="34" rx="6"/><rect ${p} id="s06-r2" x="142" y="417" width="376" height="34" rx="6"/></svg></div>
<div class="cmd" id="s06-cmd"><i>$</i> <span id="s06-c" data-text="${ctx.esc(cmd).replace(/"/g, "&quot;")}">${ctx.esc(cmd)}</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = $(".plate-svg");
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($("#s06-pw"), { x: 300 }, { x: 0, duration: 1.3, ease: "power3.inOut" }, S);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    const g = (key) => svg.querySelector(".K-" + key);
    const draw = (key, at, dur = 0.55, spread = 0.35) => k.draw(Array.from(g(key).querySelectorAll("path,rect,circle,line")), at, dur, spread);
    const show = (els, at, st = 0.05) => tl.fromTo(els, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: st }, at);
    // the changed file: its sheet now, its name once it is stored
    const rt = Array.from(g("readme2").querySelectorAll("text"));
    const nm = rt.filter((t) => t.textContent === "8048f6b"), other = rt.filter((t) => !nm.includes(t));
    draw("readme2", w("README") - 0.1);
    show(other, w("README") + 0.2);
    // the command
    const c = w("commit") - 0.1;
    tl.fromTo($("#s06-cmd"), { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none" }, c - 0.05);
    k.typeOn($("#s06-c"), c, 0.8);
    tl.fromTo($("#s06-cmd"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, w("note") - 0.65);
    // three more
    show(nm, w("file") - 0.2);
    k.counter(w("file"), "OBJECTS", 6, 0.3);
    draw("root2", w("list") - 0.35);
    show(Array.from(g("root2").querySelectorAll("text")), w("list") - 0.15);
    k.counter(w("list") + 0.05, "OBJECTS", 7, 0.3);
    draw("c2", w("note") - 0.35);
    show(Array.from(g("c2").querySelectorAll("text")), w("note") - 0.15);
    k.counter(w("note") + 0.05, "OBJECTS", 8, 0.3);
    // the folder that did not change
    k.draw([$("#s06-src")], w("source") - 0.05, 0.6, 0, "power2.out");
    k.draw([$("#s06-r2"), $("#s06-r1")], w("change", 1) - 0.1, 0.5, 0.3, "power2.out");
    draw("same", w("points") - 0.2, 0.7, 0.1);
    show(Array.from(g("same").querySelectorAll("text")), w("points") + 0.05);
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("commit") - 0.05, vol: 0.22 },
      { name: "tick", at: ctx.word("file"), vol: 0.15 },
      { name: "tick", at: ctx.word("list"), vol: 0.15 },
      { name: "tick", at: ctx.word("note"), vol: 0.15 },
      { name: "seal", at: ctx.word("points") + 0.35, vol: 0.2 },
    ];
  },
};
