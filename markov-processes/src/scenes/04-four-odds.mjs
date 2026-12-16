// 04  One page, four odds.  The map for the first time: five pages in the places they keep.
// Clicks run from the tiger page as bands as wide as they are many, and become the table's first row.
import { CARD, CATS, DATA, GHOST, MID, TB, band, cellX, chip, kitCss, mapPages, nowOn, ribbon, rowY, table, tableLabel, tableRules, way } from "./_kit.mjs";

const N = DATA.clicks[0], SUM = N.reduce((a, b) => a + b, 0), T = { ...TB };
const to = [1, 2, 3, 4]; // the four odds start at almost 0: a true 0 is a page that never opens itself, and is grey

export default {
  id: "04",
  css: `${kitCss("#s04")}
#s04-ghost { opacity: .15; }
#s04 .slot { position: absolute; border: 2.2px dashed var(--muted); border-radius: 3px; }
#s04-big { left: ${T.x - 6}px; top: 480px; font-size: 214px; letter-spacing: -0.01em; }
#s04-l1 { left: ${T.x}px; top: 462px; }
#s04-l2 { left: ${T.x}px; top: 700px; font-size: 35px; }
#s04-src { left: ${T.x}px; top: 766px; width: 780px; }
`,
  html: (ctx) => `${ctx.fig(1, "NOVEMBER 2026, THESE FOUR PAGES ONLY")}
<svg class="ov"><g id="s04-ghost">${ribbon({ id: "s04-r", d: GHOST, W: 22 })}</g>${to.map((i) => band({ id: `s04-b${i}`, k: CATS[i], d: way("tiger", CATS[i]), w: Math.max(4, N[i] * 0.052) })).join("")}${tableRules(T, 1)}</svg>
${mapPages("s04")}${nowOn("s04", "tiger")}
${to.map((i) => chip({ id: `s04-c${i}`, k: CATS[i], at: MID[`tiger-${CATS[i]}`], txt: N[i] })).join("")}
${tableLabel("s04-tl", T)}${to.map((i) => `<div class="slot" id="s04-s${i}" style="left:${cellX(T, i)}px;top:${rowY(T, 0) + (T.rh - T.bh) / 2}px;width:${50 * T.px}px;height:${T.bh}px"></div>`).join("")}${table("s04", T, { rows: ["tiger"], values: [[0, 1e-9, 1e-9, 1e-9, 1e-9]] })}
<div class="lab" id="s04-l1" data-layout-allow-overlap>CLICKS COUNTED</div><div class="dis" id="s04-big" data-layout-allow-overlap>0</div>
<div class="it" id="s04-l2" data-layout-allow-overlap>from the tiger page to these four, in a month</div>
<div class="src" id="s04-src">Wikipedia's own count. To every article together, the tiger page sent ${DATA.tiger_to_every_article.toLocaleString("en-US")}; the film follows these five pages only.</div>`,
  motion(tl, S, T, k, seg, el) {
    const w = (x, n) => k.word(seg, x, n), $ = (q) => el.querySelector(q), $$ = (q) => [...el.querySelectorAll(q)];
    const PX = 1.75, FULL = 60, N = [0, 853, 484, 486, 77], P = [0, 44.8947, 25.4737, 25.5789, 4.0526];
    tl.set($("#s04-r-m"), { strokeDashoffset: 0 }, S);
    // the places
    tl.fromTo($$(".pg"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out", stagger: 0.09 }, S + 0.05);
    tl.fromTo($("#s04-ghost"), { opacity: 0 }, { opacity: 0.15, duration: 0.6, ease: "none" }, S + 0.4);
    tl.fromTo($("#s04-now"), { opacity: 0, scale: 1.1 }, { opacity: 1, scale: 1, duration: 0.5, ease: "power3.out" }, S + 0.35);
    tl.fromTo($("#s04-now-t"), { opacity: 0, xPercent: -50, x: 0 }, { opacity: 1, xPercent: -50, x: 0, duration: 0.4, ease: "none" }, S + 0.5);
    // the row that waits for its odds comes on that word, the counter on "count"
    const o = w("odds") - 0.3;
    k.fade($("#s04-tl"), o, 0.35);
    tl.fromTo($$("#s04-ch-0, #s04-ch-1, #s04-ch-2, #s04-ch-3, #s04-ch-4"), { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out", stagger: 0.07 }, o + 0.05);
    k.fade($$("#s04-rh-0, .tb-l"), o + 0.15, 0.35);
    k.fade($$("#s04-n-0-0"), o + 0.3, 0.3);
    $$(".slot").forEach((e, i) => k.fade(e, o + 0.35 + i * 0.09, 0.3));
    k.counter(w("odds"), "ROWS", 1, 0.01);
    k.fade($("#s04-l1"), w("count") - 0.1, 0.35);
    k.rise($("#s04-big"), w("count") - 0.05, { y: 14, dur: 0.45 });
    // count: the clicks run, the number climbs
    const a = w("November") - 0.1, b = w("these") + 0.35;
    k.countUp($("#s04-big"), a, b - a, 0, 1900);
    k.rise($("#s04-l2"), w("tiger") - 0.1, { y: 12, dur: 0.45 });
    k.fade($("#s04-src"), w("sent"), 0.5);
    [1, 2, 3, 4].forEach((i) => {
      const g = $("#s04-b" + i), at = a + 0.35 + (i - 1) * 0.42;
      tl.fromTo([...g.querySelectorAll(".dr")], { strokeDashoffset: 101 }, { strokeDashoffset: 0, duration: 1.5, ease: "power2.inOut" }, at);
      tl.fromTo(g.querySelector(".tp"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, at + 1.2);
      tl.fromTo($("#s04-c" + i), { opacity: 0, scale: 0.7, xPercent: -50, yPercent: -50, x: 0, y: 0 }, { opacity: 1, scale: 1, xPercent: -50, yPercent: -50, x: 0, y: 0, duration: 0.4, ease: "back.out(1.7)" }, at + 1.15);
    });
    // in a hundred
    const fill = (i, at, d = 0.8) => {
      tl.fromTo($("#s04-s" + i), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, at);
      tl.fromTo($(`#s04-b-0-${i}`), { x: -FULL * PX }, { x: -(FULL - P[i]) * PX, duration: d, ease: "power3.out" }, at);
      tl.fromTo($(`#s04-n-0-${i}`), { x: 0 }, { x: P[i] * PX, duration: d, ease: "power3.out" }, at);
      k.countUp($(`#s04-n-0-${i}`), at, d * 0.8, 0, P[i]);
      k.fade($(`#s04-n-0-${i}`), at, 0.2);
    };
    const f = w("Forty-five"), c = w("four", 1);
    fill(1, f - 0.1, 1.0); fill(2, w("lion") + 0.2); fill(3, w("lion") + 0.4); fill(4, c - 0.05, 0.5);
    const dim = (els, at, from, to) => tl.fromTo(els, { opacity: from }, { opacity: to, duration: 0.35, ease: "none", immediateRender: false }, at);
    dim($$("#s04-b2, #s04-b3, #s04-b4"), f - 0.1, 1, 0.3);
    dim($$("#s04-b2, #s04-b3"), w("lion") + 0.2, 0.3, 1);
    dim($("#s04-b4"), c - 0.1, 0.3, 1);
    tl.fromTo($("#s04-p-lion"), { scale: 1 }, { scale: 1.07, duration: 0.25, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, w("lion"));
    tl.fromTo($("#s04-p-cheetah"), { scale: 1 }, { scale: 1.07, duration: 0.25, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, w("cheetah"));
  },
  sfx: (ctx) => [
    { name: "pencil", at: ctx.word("November") + 0.2, vol: 0.2 },
    { name: "tick", at: ctx.word("these") + 0.35, vol: 0.28 },
    { name: "tick", at: ctx.word("Forty-five"), vol: 0.22 },
    { name: "tick", at: ctx.word("four", 1), vol: 0.22 },
  ],
};
