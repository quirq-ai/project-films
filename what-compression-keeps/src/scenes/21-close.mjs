// 21 · Nothing, or the past. Dawn. The first frame again: the strip gets smaller, nobody sees how, and
// the question stands over it. Then it becomes two, and each shows how it got small. The left one is
// folded, opens once more on "says the same", and folds. The right one is torn, and its past falls.

import { P, FOLDED, paperCss, strip, stub, ghost, ov, motion } from "./_paper.mjs";
import { FILE, EDGE } from "./_shore.mjs";
import { closeCss, closeHtml } from "./_close.mjs";

const s = 0.6, n = FILE.length, Y = 206, H = P.h * n * s, W = P.w * s, XL = 62, XR = 876, TX = W + 50;

export default {
  id: "21",
  css: `${paperCss("#s21")}
#s21 .ov text.q { font-family: var(--display); font-weight: var(--display-w); font-size: 150px; letter-spacing: -0.01em; }
#s21 .ov .q .k { fill: var(--link); stroke: none; }
#s21 .ov text.nm { font-family: var(--display); font-weight: var(--display-w); font-size: 64px; }
#s21 .ov text.an { font-family: var(--display); font-weight: var(--display-w); font-size: 148px; fill: var(--link); letter-spacing: -0.005em; }
#s21 .ov text.ln { font-family: var(--serif); font-style: italic; font-weight: var(--serif-w); font-size: 45px; fill: var(--ink2); }
#s21 .ov text.ct { font-size: 23px; font-weight: 600; letter-spacing: 3.4px; fill: var(--muted); }
#s21 .ov text.ct .n { fill: var(--ink); }
${closeCss("#s21")}`,
  html() {
    const side = (c, name, ans, line, lost) => `<text class="nm" id="s21-${c}n" x="${TX}" y="62">${name}</text><text class="an" id="s21-${c}a" data-layout-allow-overlap x="${TX - 5}" y="202">${ans}</text><text class="ln" id="s21-${c}l" x="${TX}" y="279">${line}</text><text class="ct" id="s21-${c}c" x="${TX}" y="${H - 4}">LETTERS LOST <tspan class="n">${lost}</tspan></text>`;
    const place = (c, id, body) => `<g id="s21-${c}" data-mid="${800 - W / 2}" data-x="${c === "a" ? XL : XR}" data-y="${Y}">${ghost({ id, x: 0, y: 0, s, n })}<g id="s21-${c}z" data-cx="${W / 2}" data-cy="${H}" data-k="${Math.sqrt(FOLDED).toFixed(4)}">${body}</g>`;
    return `<div class="pw">${ov(`
<text class="q" x="800" y="142" text-anchor="middle"><tspan id="s21-q1">What </tspan><tspan id="s21-q2">did </tspan><tspan id="s21-q3">it </tspan><tspan class="k" id="s21-q4">lose?</tspan></text>
${place("b", "s21-gb", `<g class="paper" id="s21-both">${stub({ id: "s21-c", x: 0, y: P.h * (n - 1) * s, s, lines: FILE[n - 1], edge: EDGE })}${strip({ id: "s21-t", x: 0, y: 0, s, panels: FILE.slice(0, n - 1), torn: EDGE })}</g>`)}${side("b", "compacted", "the past", "only the present is left", "43,289")}</g>
${place("a", "s21-ga", strip({ id: "s21-f", x: 0, y: 0, s, panels: FILE }))}${side("a", "compressed", "nothing", "the same, in fewer bits", "0")}</g>`)}</div>
${closeHtml("s21")}`;
  },
  motion: motion(function ($, w) {
    const at = (x, n) => w(x, n) - S;
    const A = $("#s21-a"), B = $("#s21-b"), az = $("#s21-az"), bz = $("#s21-bz"), f = $("#s21-f"), up = $("#s21-t-m"), rags = el.querySelectorAll(".rag, .rim"), ghosts = [$("#s21-ga"), $("#s21-gb")];
    const K = +az.dataset.k, cx = +az.dataset.cx, cy = +az.dataset.cy, mid = +A.dataset.mid, xa = +A.dataset.x, xb = +B.dataset.x, y = +A.dataset.y;
    const G = 1.45, Y0 = 98, come = at("What") - 0.4; // large and alone at first, as in frame 01
    const go = at("got") - 0.05, small = at("smaller") + 0.55, part = at("If") - 0.1, fold = at("compressed") - 0.1, open = at("says") - 0.05, shut = at("fewer") - 0.15, grow = at("was", 2) - 0.1, tear = at("past") - 0.12;
    const scale = (e, z) => e.setAttribute("transform", "translate(" + (cx * (1 - z)).toFixed(2) + " " + (cy * (1 - z)).toFixed(2) + ") scale(" + z.toFixed(4) + ")");
    clock((t) => {
      const less = 1 + (K - 1) * ramp(t, go, small), m = ramp(t, part, part + 0.75), rise = 1 - out(t, 0, 0.55);
      const c = ramp(t, come, come + 0.7), g0 = G + (1 - G) * c;
      A.setAttribute("transform", "translate(" + (mid + (xa - mid) * m - cx * (g0 - 1)).toFixed(2) + " " + (Y0 + (y - Y0) * c + 40 * rise).toFixed(2) + ") scale(" + g0.toFixed(4) + ")");
      B.setAttribute("transform", "translate(" + (mid + (xb - mid) * m).toFixed(2) + " " + y + ")");
      A.style.opacity = ramp(t, 0, 0.35).toFixed(3);
      B.style.visibility = m > 0 ? "visible" : "hidden";
      ghosts.forEach((g) => (g.style.opacity = ramp(t, go + 0.1, go + 0.4).toFixed(3)));
      // the left one: near again, folded, open once, folded
      scale(az, less + (1 - K) * ramp(t, fold, fold + 0.6));
      lay(f, ramp(t, fold, fold + 0.7) - ramp(t, open, open + 0.6) + ramp(t, shut, shut + 0.6), "bottom");
      // the right one waits small, and is torn
      $("#s21-both").classList.toggle("paper", t < tear);
      scale(bz, less + (1 - K) * ramp(t, grow, grow + 0.5));
      const r = ramp(t, tear, tear + 0.36), g = Math.max(0, t - tear - 0.3), d = 1000 * g * g - 70 * g;
      rags.forEach((e) => (e.style.opacity = ramp(t, tear, tear + 0.12).toFixed(3)));
      up.setAttribute("transform", "translate(" + (-14 * r - 80 * g).toFixed(1) + " " + (-12 * r + Math.max(-20, d)).toFixed(1) + ") rotate(" + (-2.6 * r - 15 * g).toFixed(2) + " 0 540)");
      up.style.opacity = (1 - ramp(g, 0.36, 0.74)).toFixed(3);
    });
    [["#s21-q1", "What"], ["#s21-q2", "did"], ["#s21-q3", "it"], ["#s21-q4", "lose"]].forEach(([id, x]) => k.fade([$(id)], w(x) - 0.1, 0.3));
    k.rise([$("#s21-an")], w("compressed") - 0.1, { y: 12, dur: 0.4 });
    k.rise([$("#s21-aa")], w("nothing") - 0.12, { y: 26, dur: 0.5 });
    k.rise([$("#s21-al")], w("same") - 0.1, { y: 12, dur: 0.45 });
    k.rise([$("#s21-ac")], w("bits") - 0.1, { y: 10, dur: 0.4 });
    // each side has its own count now, so the one in the corner steps back
    tl.to([document.querySelector("#hud-lab"), document.querySelector("#hud-val")], { opacity: 0, duration: 0.4, ease: "none" }, S + part);
    // the right name waits pale in its place, so the frame is never half empty
    tl.fromTo($("#s21-bn"), { opacity: 0 }, { opacity: 0.34, duration: 0.4, ease: "none" }, w("compressed") + 0.1);
    tl.to($("#s21-bn"), { opacity: 1, duration: 0.3, ease: "none" }, w("compacted") - 0.15);
    k.rise([$("#s21-ba")], w("past") - 0.12, { y: 26, dur: 0.5 });
    k.rise([$("#s21-bl")], w("present") - 0.25, { y: 12, dur: 0.45 });
    k.rise([$("#s21-bc")], w("left") - 0.1, { y: 10, dur: 0.4 });
    const end = seg.voStart + seg.vo.duration;
    k.rise($("#s21-more"), end + 0.1, { y: 16, dur: 0.7 });
    k.rise($("#s21-url"), end + 0.35, { y: 16, dur: 0.7 });
    k.rise($("#s21-credit"), end + 0.8, { y: 12, dur: 0.8 });
  }),
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("got"), vol: 0.22 },
      { name: "page", at: ctx.word("compressed") - 0.05, vol: 0.26 },
      { name: "page", at: ctx.word("fewer") - 0.1, vol: 0.24 },
      { name: "page", at: ctx.word("past") - 0.12, vol: 0.38 },
      { name: "seal", at: ctx.word("left"), vol: 0.2 },
    ];
  },
};
