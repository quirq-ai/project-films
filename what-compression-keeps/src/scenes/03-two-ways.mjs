// 03 · Two ways to get smaller. Two small strips, ruled instead of written, because they stand for
// the two ways and not yet for the night. The left one folds and the right one tears, and the two
// names under them differ in the middle only. On "undone" the left one opens again.

import { P, paperCss, strip, stub, rag, clear, ghost, ov, motion } from "./_paper.mjs";

const s = 0.7, n = 6, Y = 100, XL = 352 - (P.w * s) / 2, XR = 1248 - (P.w * s) / 2, edge = clear(rag(P.w, { seed: 5, amp: 13 }), 5);
const rule = [null, null, null];

export default {
  id: "03",
  css: `${paperCss("#s03")}
#s03 .mid { position: absolute; left: 960px; top: 212px; width: 2px; height: 650px; background: var(--line); transform-origin: 50% 0; }
#s03 .side { position: absolute; top: 626px; width: 760px; text-align: center; }
#s03 .l { left: 177px; } #s03 .r { left: 983px; }
#s03 .nm { position: relative; font: var(--display-w) 124px/1 var(--display); color: var(--ink); letter-spacing: -0.005em; white-space: nowrap; }
#s03 .nm .over { position: absolute; inset: 0; color: transparent; }
#s03 .nm .over b { font-weight: inherit; color: var(--link); }
#s03 .nm .base { display: inline-block; }
#s03 .ln { margin-top: 12px; font: italic var(--serif-w) 47px/1.15 var(--serif); color: var(--ink2); white-space: nowrap; }
#s03 .un { margin-top: 22px; font: 600 22px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); white-space: nowrap; }
#s03 .un.k { color: var(--link); }
`,
  html() {
    const name = (id, a, b, c) => `<div class="nm" id="${id}"><span class="base" data-layout-allow-overlap>${a}${b}${c}</span><span class="over" id="${id}-o" data-layout-allow-overlap aria-hidden="true">${a}<b data-layout-allow-overlap>${b}</b>${c}</span></div>`;
    return `<div class="pw">${ov(`
${ghost({ id: "s03-ga", x: XL, y: Y, s, n })}${ghost({ id: "s03-gb", x: XR, y: Y, s, n })}
${strip({ id: "s03-a", x: XL, y: Y, s, panels: Array(n).fill(rule), holes: false })}
<g class="paper" id="s03-both">${stub({ id: "s03-c", x: XR, y: Y + (n - 1) * P.h * s, s, lines: rule, holes: false, edge })}
${strip({ id: "s03-b", x: XR, y: Y, s, panels: Array(n - 1).fill(rule), holes: false, torn: edge })}</g>`)}</div>
<div class="mid" id="s03-mid"></div>
<div class="side l">${name("s03-n1", "comp", "ress", "ion")}<div class="ln" id="s03-l1">loses nothing</div><div class="un k" id="s03-u1">CAN BE UNDONE</div></div>
<div class="side r">${name("s03-n2", "comp", "act", "ion")}<div class="ln" id="s03-l2">keeps almost nothing</div><div class="un" id="s03-u2">CANNOT BE UNDONE</div></div>`;
  },
  motion: motion(function ($, w) {
    const at = (x, n) => w(x, n) - S;
    tl.fromTo($("#s03-mid"), { scaleY: 0 }, { scaleY: 1, duration: 0.8, ease: "expo.inOut" }, S + 0.05);
    k.rise([$("#s03-a-m")], S + 0.02, { y: 30, dur: 0.45 });
    const shut = at("compression") - 0.1, tear = at("shrink") - 0.05, undo = at("undone") - 0.15;
    const b = $("#s03-b-m"), c = $("#s03-c-m"), rags = el.querySelectorAll(".rag, .rim");
    clock((t) => {
      lay($("#s03-a"), ramp(t, shut, shut + 0.95) - (t > undo ? back(t, undo, undo + 1.0, 0.9) : 0));
      $("#s03-ga").style.opacity = ramp(t, shut + 0.1, shut + 0.5).toFixed(3);
      $("#s03-gb").style.opacity = ramp(t, tear + 0.1, tear + 0.5).toFixed(3);
      $("#s03-both").classList.toggle("paper", t < tear);
      // the right one waits pale, and tears from left to right before it falls
      const wait = 0.32 + 0.68 * ramp(t, at("another") - 0.15, at("another") + 0.25);
      c.style.opacity = wait.toFixed(3);
      const r = ramp(t, tear, tear + 0.34), g = Math.max(0, t - tear - 0.3), y = 900 * g * g - 60 * g;
      b.setAttribute("transform", `translate(${(16 * r + 60 * g).toFixed(1)} ${(-13 * r + Math.max(-20, y)).toFixed(1)}) rotate(${(3.2 * r + 17 * g).toFixed(2)} 330 540)`);
      rags.forEach((e) => (e.style.opacity = ramp(t, tear, tear + 0.12).toFixed(3)));
      b.style.opacity = (wait * (1 - ramp(g, 0.35, 0.72))).toFixed(3);
    });
    k.rise($("#s03-n1"), w("compression") - 0.15, { y: 22, dur: 0.5 });
    k.rise($("#s03-l1"), w("lost") - 0.1, { y: 12, dur: 0.45 });
    k.rise($("#s03-n2"), w("nearly") - 0.1, { y: 22, dur: 0.5 });
    k.fade([$("#s03-n1-o"), $("#s03-n2-o")], w("same") - 0.05, 0.4);
    k.rise($("#s03-l2"), w("keeps") - 0.05, { y: 12, dur: 0.45 });
    k.rise($("#s03-u1"), w("Only") - 0.05, { y: 10, dur: 0.4 });
    k.rise($("#s03-u2"), w("one") + 0.2, { y: 10, dur: 0.4 });
  }),
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("compression") - 0.05, vol: 0.26 },
      { name: "page", at: ctx.word("shrink") - 0.08, vol: 0.36 },
      { name: "whoosh", at: ctx.word("shrink") + 0.12, vol: 0.14 },
      { name: "page", at: ctx.word("undone") - 0.12, vol: 0.26 },
    ];
  },
};
