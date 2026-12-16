// 13 What a lost change costs. On the desk, a pair of scales: a count of visitors against her
// umbrella. One visitor less moves nothing.
import { deskCss, deskPlate, gone } from "./_desk.mjs";
import { SC, beam, pan, stand, tally, weight, weightTag } from "./_scales.mjs";
import { at, base } from "./_mount.mjs";
import { TIMED } from "./_room.mjs";

const over = (inner, id = "") => `<svg class="over"${id ? ` id="${id}"` : ""} viewBox="0 0 1920 1080">${inner}</svg>`;
export default {
  id: "13",
  css: `${base("#s13")}${deskCss("#s13")}
#s13 .plate-desk .K-cal { opacity: 0; }
#s13 .side { position: absolute; width: 320px; text-align: center; top: 662px; }
#s13 .side .lab { position: static; text-indent: 3px; color: var(--ink2); } #s13 .side .note { position: static; font-size: 34px; color: var(--ink); margin-top: 4px; }
#s13 .minus { position: absolute; left: ${SC.x - SC.L + 56}px; top: 406px; font: 600 34px/1 "JetBrains Mono", monospace; color: var(--ink); }
#s13 #s13-sm { font-size: 27px; line-height: 1.32; }`,
  html(ctx) {
    return `<div class="win"><div class="pw">${deskPlate(ctx, "13")}</div>${over(gone("s13"))}
${over(`${stand()}${pan("s13-pl", SC.x - SC.L, tally("s13-t", 2038))}${pan("s13-pr", SC.x + SC.L, weight("s13-u"), weightTag("s13-ut"))}${beam("s13-b")}`, "s13-sc")}</div>
<div class="minus" id="s13-m">-1</div>
<div class="side" style="left:${SC.x - SC.L - 160}px"><div class="lab" id="s13-l0">A COUNT OF VISITORS</div><div class="note" id="s13-l1">could stay in a file</div></div>
<div class="side" style="left:${SC.x + SC.L - 160}px"><div class="lab" id="s13-r0">HER UMBRELLA</div><div class="note" id="s13-r1">can't</div></div>
<div class="note c" id="s13-sm" ${at(546, 193, 840)}>A power cut can take a change too. Waiting for the disk costs a file<br>and a database about the same: 5 and 4 thousandths of a second.</div>
<div class="ttl c" id="s13-ans" style="left:62px;width:1795px;top:821px;font-size:54px">Second: what can't you lose?</div>
${ctx.fig(9, `LOCAL RUN · PYTHON 3.13.0, SQLITE 3.47.0 · ${TIMED}`)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => k.$(s, el), w = (x, n) => k.word(seg, x, n), off = { immediateRender: false };
    const count = w("count"), vis = w("visitors"), lose = w("lose"), umb = w("umbrella"), cant = w("can't"), second = w("second");
    tl.fromTo($(".fall"), { x: 26, y: -120 }, { x: -34, y: 70, duration: T, ease: "none" }, S);
    k.fade($(".fig"), S + 0.1, 0.4);
    k.fade($("#s13-sc"), S + 0.1, 0.35);
    tl.fromTo($(".pw"), { opacity: 1 }, { opacity: 0.42, duration: 0.6, ease: "none" }, S + 0.1);
    // the beam and its two pans move as one: deg to the right
    const tip = (a, b, t, d, ease, first) => {
      const y = (g) => 236 * Math.sin((g * Math.PI) / 180), x = (g) => 236 * (1 - Math.cos((g * Math.PI) / 180)), o = first ? {} : off;
      tl.fromTo($("#s13-b"), { rotation: a, svgOrigin: "960 326" }, { rotation: b, svgOrigin: "960 326", duration: d, ease, ...o }, t);
      tl.fromTo($("#s13-pl"), { x: x(a), y: -y(a) }, { x: x(b), y: -y(b), duration: d, ease, ...o }, t);
      tl.fromTo($("#s13-pr"), { x: -x(a), y: y(a) }, { x: -x(b), y: y(b), duration: d, ease, ...o }, t);
    };
    // the counter, and three more visitors
    tl.fromTo($("#s13-t"), { y: -90, opacity: 0 }, { y: 0, opacity: 1, duration: 0.34, ease: "power2.in" }, count - 0.3);
    tip(0, -5.5, count + 0.03, 0.6, "back.out(2.2)", true);
    k.fade($("#s13-l0"), count + 0.1, 0.3);
    const o = { v: 2038 }, show = () => [...String(Math.round(o.v))].forEach((c, i) => ($(`#s13-t-d${i}`).textContent = c));
    tl.fromTo(o, { v: 2038 }, { v: 2041, duration: 1.2, ease: "steps(3)", onUpdate: show }, vis - 0.05);
    k.rise($("#s13-l1"), w("stay") - 0.05, { y: 10, dur: 0.35 });
    k.fade($("#s13-sm"), w("file") + 0.1, 0.45);
    // one less
    const p = { v: 2041 };
    tl.fromTo(p, { v: 2041 }, { v: 2040, duration: 0.02, ease: "none", ...off, onUpdate: () => ($("#s13-t-d3").textContent = p.v > 2040.5 ? "1" : "0") }, lose + 0.3);
    tl.fromTo($("#s13-m"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.2, ease: "power2.out" }, lose + 0.24);
    tl.fromTo($("#s13-m"), { opacity: 1, y: 0 }, { opacity: 0, y: -18, duration: 0.8, ease: "power1.in", ...off }, lose + 1.1);
    // her umbrella
    tl.fromTo([$("#s13-u"), $("#s13-ut")], { y: -170, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: "power2.in" }, umb - 0.34);
    tip(-5.5, 8.6, umb + 0.05, 0.85, "back.out(1.9)");
    k.fade($("#s13-r0"), umb + 0.1, 0.3);
    k.rise($("#s13-r1"), cant - 0.05, { y: 10, dur: 0.3 });
    k.rise($("#s13-ans"), second - 0.15, { y: 18, dur: 0.5 });
  },
  sfx: (ctx) => [{ name: "seal", at: ctx.word("count") + 0.04, vol: 0.18 }, { name: "tick", at: ctx.word("visitors") + 0.35, vol: 0.22 }, { name: "tick", at: ctx.word("visitors") + 0.75, vol: 0.22 }, { name: "tick", at: ctx.word("visitors") + 1.15, vol: 0.22 }, { name: "tick", at: ctx.word("lose") + 0.3, vol: 0.2 }, { name: "seal", at: ctx.word("umbrella") + 0.05, vol: 0.34 }, { name: "seal", at: ctx.word("second"), vol: 0.2 }],
};
