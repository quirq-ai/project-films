// 05 · Nothing in it ever changes. The same desk, without a cut: three more messages land behind
// ours, each stamped with the next number. Pins hold every one where it is on "never moved", and
// the three things said about the list add up to its name, a log.

import { NEAR } from "../../assets/plates/src/world.mjs";
import { worldCss, ov, cell, stamp, midOf } from "./_world.mjs";
import { cellAt } from "../../assets/plates/src/world.mjs";

const at = midOf(NEAR, 1);
const pin = (i) => {
  const [a, , , d] = cellAt(NEAR, i).quad, x = d[0] + 26, y = d[1] + 24;
  return `<g id="s05-p${i}" class="pin"><circle cx="${x}" cy="${y}" r="10"/><circle class="hi" cx="${x - 3}" cy="${y - 3}" r="3"/></g>`;
};

export default {
  id: "05",
  css: `${worldCss("#s05")}
#s05 .pin circle { fill: var(--link); stroke: var(--bg); stroke-width: 2.5; }
#s05 .pin .hi { fill: var(--bg); stroke: none; }
#s05 .t1 { left: 130px; top: 212px; }
#s05 .t2 { left: 130px; top: 290px; }
#s05 .t3 { left: 130px; top: 368px; color: var(--link); }
#s05 .ex { left: 393px; top: 794px; }
`,
  html(ctx) {
    return `${ctx.fig(2, "THE LIST, FROM CLOSE BY")}
<div class="pw" id="s05-pw">${ctx.plate("near")}
${ov(`${cell(NEAR, 0, { me: true, text: "hello-wire" })}${[1, 2, 3].map((i) => cell(NEAR, i, { id: "s05-c" + i, ruled: true })).join("")}${[0, 1, 2, 3].map(pin).join("")}${stamp({ id: "s05-st", x: at[0], y: at[1] + 14, s: 2, ns: [1, 2, 3, 4] })}`)}</div>
<div class="ttl t1" id="s05-t1">Added only at the end.</div>
<div class="ttl t2"><span id="s05-t2">Never moved.</span> <span id="s05-t2b">Never changed.</span></div>
<div class="ttl t3" id="s05-t3">Called a log.</div>
<div class="lab ex" id="s05-x">OLD ONES ARE DELETED, AFTER 7 DAYS BY DEFAULT</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    el.querySelectorAll("#s05-t2, #s05-t2b").forEach((e) => (e.style.display = "inline-block"));
    // three more, each behind the last: the stamp comes down, moves on and shows the next number
    const hits = [w("ever") + 0.05, w("at") + 0.05, w("end") + 0.15], from = [0, 112, 224];
    tl.fromTo($("#s05-st"), { x: 0, y: -22 }, { x: 0, y: -30, duration: 0.5, ease: "sine.inOut" }, S + 0.02);
    hits.forEach((h, i) => {
      tl.fromTo($("#s05-st"), { x: from[i], y: -24 }, { x: from[i], y: 0, duration: 0.14, ease: "power3.in", immediateRender: false }, h - 0.14);
      tl.fromTo($("#s05-c" + (i + 1)), { opacity: 0 }, { opacity: 1, duration: 0.06, ease: "none" }, h);
      tl.fromTo($("#s05-st"), { x: from[i], y: 0 }, { x: from[i] + 112, y: -24, duration: 0.34, ease: "power2.inOut", immediateRender: false }, h + 0.07);
      tl.fromTo($("#s05-st-n" + i), { opacity: 1 }, { opacity: 0, duration: 0.04, ease: "none", immediateRender: false }, h + 0.2);
      tl.fromTo($("#s05-st-n" + (i + 1)), { opacity: 0 }, { opacity: 1, duration: 0.04, ease: "none" }, h + 0.2);
    });
    k.rise($("#s05-t1"), w("only") - 0.15, { y: 16, dur: 0.5 });
    // fixed where they are
    [0, 1, 2, 3].forEach((i) => tl.fromTo($("#s05-p" + i), { opacity: 0, y: -26 }, { opacity: 1, y: 0, duration: 0.22, ease: "power3.in" }, w("never") - 0.1 + i * 0.11));
    k.rise($("#s05-t2"), w("never") - 0.1, { y: 16, dur: 0.5 });
    k.rise($("#s05-t2b"), w("changed") - 0.15, { y: 16, dur: 0.5 });
    k.rise($("#s05-x"), w("changed") + 0.35, { y: 8, dur: 0.4 });
    k.rise($("#s05-t3"), w("called") - 0.05, { y: 16, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "seal", at: ctx.word("ever") + 0.05, vol: 0.22 },
      { name: "seal", at: ctx.word("at") + 0.05, vol: 0.2 },
      { name: "seal", at: ctx.word("end") + 0.15, vol: 0.22 },
      { name: "tick", at: ctx.word("moved") - 0.2, vol: 0.2 },
    ];
  },
};
