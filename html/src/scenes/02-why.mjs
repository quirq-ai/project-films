// 02 · Why does it still open? The page stays where frame 01 opened it while the question is put.
// On "Because" it leaves, and the film's two halves take its place: the rule book and the cabinet
// of ready answers, which are the two chapters and come back for the answer in 23.

import { BOOK, DRAWER, iconCss } from "./_icons.mjs";
import { screen } from "./_page.mjs";

const Q = [["Why does", 0], ["a broken", 1], ["web page", 2], ["still open?", 3]];

export default {
  id: "02",
  css: `
#s02 .q { position: absolute; left: 122px; font: var(--display-w) 172px/1 var(--display); letter-spacing: -0.01em; color: var(--ink); white-space: nowrap; }
#s02 .q b { font-weight: inherit; color: var(--link); }
#s02 .opens { position: absolute; left: 1124px; top: 280px; font: 500 21px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
${iconCss("#s02")}
#s02 .rowx { position: absolute; left: 980px; width: 830px; height: 250px; }
#s02 .rowx svg { position: absolute; left: 0; top: 0; width: 262px; height: 220px; }
#s02 .rowx .k { position: absolute; left: 318px; top: 22px; font: 500 21px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--link); white-space: nowrap; }
#s02 .rowx .t { position: absolute; left: 314px; top: 64px; font: var(--display-w) 76px/1.02 var(--display); color: var(--ink); white-space: nowrap; }
#s02 .sep { position: absolute; left: 980px; top: 530px; width: 820px; height: 2px; background: var(--line); transform-origin: 0 50%; }
`,
  html(ctx) {
    return `${Q.map(([t, i]) => `<div class="q" id="s02-q${i}" style="top:${204 + i * 160}px" data-layout-allow-overlap>${i === 3 ? "still <b data-layout-allow-overlap>open?</b>" : t}</div>`).join("")}
<div id="s02-pg"><div class="opens">OPENED IN CHROME 159</div>${screen(ctx, "s02-c", "chrome-kettle", { x: 1124, y: 336, w: 668, crop: [0, 0, 330, 222] })}</div>
<div class="sep" id="s02-sep"></div>
<div class="rowx" id="s02-r1" style="top:250px"><svg class="ic" viewBox="0 0 250 210">${BOOK}</svg><div class="k" id="s02-k1">I · THE MISTAKES</div><div class="t" id="s02-t1">a rule for<br>every mistake</div></div>
<div class="rowx" id="s02-r2" style="top:586px"><svg class="ic" viewBox="0 0 250 210">${DRAWER}</svg><div class="k" id="s02-k2">II · THE GAPS</div><div class="t" id="s02-t2">a ready answer<br>for every gap</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    k.rise($("#s02-q0"), S + 0.1, { y: 40, dur: 0.6 });
    k.rise($("#s02-q1"), w("broken") - 0.35, { y: 40, dur: 0.6 });
    k.rise($("#s02-q2"), w("web") - 0.15, { y: 40, dur: 0.6 });
    k.rise($("#s02-q3"), w("still") - 0.12, { y: 40, dur: 0.6 });
    const b = w("Because") - 0.1;
    tl.fromTo($("#s02-pg"), { opacity: 1, y: 0, scale: 1 }, { opacity: 0, y: -50, scale: 0.97, duration: 0.5, ease: "power2.in" }, b);
    tl.fromTo($("#s02-sep"), { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: "expo.inOut" }, b + 0.5);
    const row = (n, icon, label, text) => {
      k.draw(Array.from($("#s02-r" + n).querySelectorAll("svg path")), icon, 0.6, 0.5);
      k.rise($("#s02-k" + n), label, { y: 8, dur: 0.4 });
      k.rise($("#s02-t" + n), text, { y: 22, dur: 0.6 });
    };
    row(1, b + 0.25, b + 0.6, w("rule") - 0.15);
    row(2, w("and") - 0.25, w("and"), w("ready") - 0.15);
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("Because") + 0.5, vol: 0.14 },
      { name: "tick", at: ctx.word("rule"), vol: 0.16 },
      { name: "pencil", at: ctx.word("and") - 0.2, vol: 0.12 },
      { name: "tick", at: ctx.word("ready"), vol: 0.16 },
    ];
  },
};
