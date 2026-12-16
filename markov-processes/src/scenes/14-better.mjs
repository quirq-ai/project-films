// 14  Describe now better.  The picture of frame 13 goes on. The ring of now grows along the ribbon
// and takes in the page before: one ring for each reader. In the same place in the table each of
// the five rows splits into four, one for each page they can have come from, and the two readers
// stand on two different rows. The bet is on again.
import { CARD, CATS, DATA, POS, TB, cellX, head, kitCss, mapPages, pointer, r1, ribbon, rowY, table, tableLabel, tableRules } from "./_kit.mjs";

const T = { ...TB }, V = DATA.ahead["1"].table, H = T.rh / 4;
const RA = "M530,540L215,540L215,470C215,384 318,396 300,312S190,246 148,300";
const RB = "M530,540L845,540L845,470C845,384 742,396 760,312S870,246 912,300";
// the rows in the order of the table: the page that is open, then the four they can have come from
const ROWS = CATS.flatMap((_, here) => CATS.map((_, before) => before).filter((b) => b !== here).map((before, j) => ({ here, before, j, row: DATA.twenty.find((r) => r.here === here && r.before === before).row })));
const MINE = [ROWS.findIndex((r) => r.here === 2 && r.before === 0), ROWS.findIndex((r) => r.here === 2 && r.before === 4)];
const yOf = (i) => T.y + (i + 0.5) * H;

export default {
  id: "14",
  css: `${kitCss("#s14")}
#s14 .sl { position: absolute; overflow: hidden; width: ${T.full * T.px}px; height: 15px; }
#s14 .sl i { position: absolute; inset: 0; background: repeating-linear-gradient(90deg, color-mix(in oklab, var(--pc) 60%, var(--bg)) 0 5px, color-mix(in oklab, var(--pc) 44%, var(--bg)) 5px 7px); border-right: 3px solid var(--pc); }
#s14 .r4 { stroke: var(--line); stroke-width: 1.1; }
#s14 .ring { position: absolute; border: 3.6px solid var(--link); border-radius: 15px; box-shadow: 0 0 0 5px color-mix(in oklab, var(--link) 14%, transparent); }
#s14 .mine { position: absolute; left: ${T.x - 42}px; width: ${T.hw + 5 * T.cw + 36}px; height: ${r1(H + 3)}px; border: 3.2px solid var(--link); border-radius: 8px; background: color-mix(in oklab, var(--link) 9%, transparent); }
#s14 .nm { position: absolute; font: 600 19px/1 "JetBrains Mono", monospace; color: var(--ink); }
#s14 .tx { left: 124px; font-size: 92px; }
#s14-run { left: ${T.x - 36}px; top: 863px; }
`,
  html: (ctx) => `${ctx.fig(9, "THIS PAGE, AND THE ONE BEFORE IT")}
<svg class="ov">${ribbon({ id: "s14-ra", d: RA, W: 24 })}${ribbon({ id: "s14-rb", d: RB, W: 24 })}${ribbon({ id: "s14-la", d: "M470,540L270,540", W: 24, cls: "lit", tail: false })}${ribbon({ id: "s14-lb", d: "M590,540L790,540", W: 24, cls: "lit", tail: false })}</svg>
${mapPages("s14")}
<div class="ring" id="s14-ga"></div><div class="ring" id="s14-gb"></div>
<div class="tag" id="s14-t0" style="left:530px;top:433px;transform:translateX(-50%)" data-layout-allow-overlap>NOW</div><div class="tag" id="s14-t1" style="left:372px;top:433px;transform:translateX(-50%)" data-layout-allow-overlap>NOW</div><div class="tag" id="s14-t2" style="left:688px;top:426px;transform:translateX(-50%)" data-layout-allow-overlap>NOW</div>
<svg class="ov">${tableRules(T)}${ROWS.filter((r) => r.j > 0).map((r) => `<path class="r4" d="M${T.x - 36},${r1(T.y + (r.here * 4 + r.j) * H)}H${T.x + T.hw + 5 * T.cw - 8}"/>`).join("")}</svg>
${MINE.map((i, j) => `<div class="mine" id="s14-m${j}" style="top:${r1(yOf(i) - H / 2 - 4.6)}px" data-layout-allow-overlap></div>`).join("")}
${tableLabel("s14-tl", T, "THE NEXT PAGE, IN A HUNDRED")}${table("s14", T, { values: V })}
${ROWS.map((r, i) => head({ id: `s14-hb${i}`, k: CATS[r.before], x: T.x - 18, y: yOf(i), size: 25, sw: 1.4 })).join("")}
${ROWS.map((r, i) => CATS.map((c, n) => `<div class="sl ${c}" id="s14-s-${i}-${n}" style="left:${cellX(T, n)}px;top:${r1(yOf(i) - 7.5)}px"><i></i></div>`).join("")).join("")}
${MINE.map((i, j) => ROWS[i].row.map((v, n) => `<div class="nm nm${j}" style="left:${r1(cellX(T, n) + v * T.px + 9)}px;top:${r1(yOf(i) - 9.5)}px">${Math.round(v)}</div>`).join("")).join("")}
<svg class="ov"><g id="s14-pa">${pointer({ id: "s14-ca", s: 1.6 })}</g><g id="s14-pb">${pointer({ id: "s14-cb", s: 1.6 })}</g></svg>
<div class="dis tx" id="s14-o1" data-layout-allow-overlap style="top:668px">The bet</div><div class="dis tx blue" id="s14-o2" data-layout-allow-overlap style="top:758px">loses.</div>
<div class="dis tx" id="s14-n1" data-layout-allow-overlap style="top:668px">The bet is</div><div class="dis tx blue" id="s14-n2" data-layout-allow-overlap style="top:758px">on again.</div>
<div class="lab" id="s14-run">LOCAL RUN: THE SAME SUM, FOR ALL FIVE PAGES</div>
<div id="s14-data" hidden data-v="${JSON.stringify(V)}" data-rows="${JSON.stringify(ROWS.map((r) => [r.here, r.j, ...r.row]))}"></div>`,
  motion(tl, S, T, k, seg, el) {
    const w = (x, n) => k.word(seg, x, n), $ = (q) => el.querySelector(q), $$ = (q) => [...el.querySelectorAll(q)];
    const to = (els, at, from, t, d = 0.3) => tl.fromTo(els, { opacity: from }, { opacity: t, duration: d, ease: "none", immediateRender: false }, at);
    const PX = 1.75, FULL = 60, RH = 107, clamp = (v) => Math.max(0, Math.min(1, v)), ease = (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
    const D = $("#s14-data").dataset, V = JSON.parse(D.v), R = JSON.parse(D.rows);
    // both readers are on the leopard page again, and the table is the one that lost
    tl.set($$("#s14-ra-m, #s14-rb-m"), { strokeDashoffset: 0 }, S);
    tl.set($$("#s14-p-lion, #s14-p-jaguar"), { opacity: 0.36 }, S);
    tl.fromTo($("#s14-pa"), { x: 486, y: 588 }, { x: 484, y: 588, duration: 0.2, ease: "none" }, S);
    tl.fromTo($("#s14-pb"), { x: 560, y: 588 }, { x: 562, y: 588, duration: 0.2, ease: "none" }, S);
    k.fade($$("#s14-ch-0, #s14-ch-1, #s14-ch-2, #s14-ch-3, #s14-ch-4, #s14-tl"), S, 0.2);
    to($$("#s14-o1, #s14-o2"), w("Unless") + 0.1, 1, 0, 0.5);
    // now: this page, and the one before it. One ring for each reader
    const n = w("now") - 0.1, b = w("before") - 0.35, split = w("become") - 0.1;
    const ga = $("#s14-ga"), gb = $("#s14-gb");
    const ring = (e, x0, x1, gap, o) => { e.style.left = `${(x0 - gap).toFixed(1)}px`; e.style.width = `${(x1 - x0 + 2 * gap).toFixed(1)}px`; e.style.top = `${(461 - gap).toFixed(1)}px`; e.style.height = `${(158 + 2 * gap).toFixed(1)}px`; e.style.opacity = o; };
    const slices = R.map((r, i) => [0, 1, 2, 3, 4].map((c) => ({ box: $(`#s14-s-${i}-${c}`), bar: $(`#s14-s-${i}-${c} i`), r, c })));
    const render = (t) => {
      const g = ease(clamp((t - b) / 0.75)), pulse = 1 + 0.5 * Math.max(0, Math.sin(Math.PI * clamp((t - w("this") + 0.05) / 0.5)));
      ring(ga, 455 - 315 * g, 605, 9 * (1 + (pulse - 1) * (1 - g)), 1);
      ring(gb, 455, 605 + 315 * g, 9 + 7 * g, clamp((t - b) / 0.2));
      // five rows become twenty: the bars part, then each takes its own odds
      const open = ease(clamp((t - split) / 0.6)), own = ease(clamp((t - split - 0.45) / 0.7)), on = clamp((t - split + 0.05) / 0.06);
      for (const row of slices) for (const { box, bar, r, c } of row) {
        const j = r[1], v = V[r[0]][c] + (r[2 + c] - V[r[0]][c]) * own;
        const y0 = (j - 1.5) * 12.5 - (j - 1.5) * (RH / 4);
        box.style.opacity = on.toFixed(2);
        box.style.transform = `translateY(${(y0 * (1 - open)).toFixed(2)}px)`;
        bar.style.transform = `translateX(${(-(FULL - v) * PX).toFixed(2)}px)`;
      }
    };
    tl.fromTo({ v: 0 }, { v: 0 }, { v: 1, duration: T, ease: "none", onUpdate: () => render(tl.time()) }, S);
    render(S);
    to($("#s14-t0"), b, 1, 0, 0.2);
    tl.fromTo($$("#s14-t1, #s14-t2"), { opacity: 0, xPercent: -50, x: 0, y: 8 }, { opacity: 1, xPercent: -50, x: 0, y: 0, duration: 0.3, ease: "power3.out" }, b + 0.45);
    tl.fromTo($$("#s14-la-m, #s14-lb-m"), { strokeDashoffset: 101 }, { strokeDashoffset: 0, duration: 0.7, ease: "power2.inOut" }, b + 0.05);
    tl.fromTo($$("#s14-p-tiger, #s14-p-cheetah"), { scale: 1 }, { scale: 1.05, duration: 0.2, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, b + 0.5);
    // five rows, then twenty
    const five = w("Five") - 0.05;
    tl.fromTo([0, 1, 2, 3, 4].map((i) => $("#s14-rh-" + i)), { scale: 1 }, { scale: 1.14, duration: 0.16, ease: "power2.out", yoyo: true, repeat: 1, stagger: 0.08, immediateRender: false }, five);
    to($$(".barw"), split, 1, 0, 0.06);
    to($$("[id^='s14-n-']"), split - 0.05, 1, 0, 0.25);
    k.fade($$(".r4"), split + 0.25, 0.35);
    k.fade($("#s14-run"), split + 0.5, 0.4);
    const heads = R.map((_, i) => $("#s14-hb" + i));
    tl.fromTo(heads, { opacity: 0, x: 14 }, { opacity: 1, x: 0, duration: 0.3, ease: "power3.out", stagger: 0.022 }, split + 0.2);
    k.counter(w("twenty"), "ROWS", 20, 0.7);
    // those two no longer share one
    const q = w("those") - 0.1;
    k.fade($("#s14-m0"), q, 0.25); k.fade($("#s14-m1"), q + 0.18, 0.25);
    k.fade($$(".nm0"), q + 0.1, 0.3); k.fade($$(".nm1"), q + 0.28, 0.3);
    tl.fromTo($("#s14-pa"), { x: 484, y: 588 }, { x: 944, y: 536, duration: 0.75, ease: "power3.inOut", immediateRender: false }, q - 0.1);
    tl.fromTo($("#s14-pb"), { x: 562, y: 588 }, { x: 944, y: 618, duration: 0.75, ease: "power3.inOut", immediateRender: false }, q + 0.1);
    tl.fromTo($$("#s14-m0, #s14-m1"), { scaleY: 1 }, { scaleY: 1.18, duration: 0.18, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, w("one", 1) - 0.05);
    // the bet is on again
    k.rise($("#s14-n1"), w("the", 1) - 0.05, { y: 14, dur: 0.4 });
    k.rise($("#s14-n2"), w("on") - 0.08, { y: 14, dur: 0.4 });
    k.pulseMeter(w("on"), 1.8);
  },
  sfx: (ctx) => [
    { name: "whoosh", at: ctx.word("before") - 0.3, vol: 0.14 },
    { name: "page", at: ctx.word("become"), vol: 0.24 },
    { name: "tick", at: ctx.word("two"), vol: 0.2 },
    { name: "seal", at: ctx.word("on"), vol: 0.24 },
  ],
};
