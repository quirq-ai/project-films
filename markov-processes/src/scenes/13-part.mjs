// 13  Same page, different futures.  The past comes back at full strength: two readers on the
// leopard page, one ribbon to the tiger and one to the cheetah. The table gives both the same row.
// Both press Back, and the two rows drift apart. The one row is struck out: the bet loses.
import { CATS, DATA, GHOST, TB, backKey, cellX, head, kitCss, mapPages, nowOn, pointer, r1, ribbon, table, tableLabel, way } from "./_kit.mjs";

const T1 = { ...TB }, T2 = { ...TB, y: 506 }, RULE_R = r1(TB.x + TB.hw + 5 * TB.cw - 8), X0 = 966;
const ROW = DATA.ahead["1"].table[2], two = (b) => DATA.twenty.find((r) => r.here === 2 && r.before === b).row, A = two(0), B = two(4);
// the ribbon of the one who came from the tiger, and its mirror image for the other
const RA = "M530,540L215,540L215,470C215,384 318,396 300,312S190,246 148,300";
const RB = "M530,540L845,540L845,470C845,384 742,396 760,312S870,246 912,300";
const line = (y) => `<path class="tb-l" d="M${X0},${y}H${RULE_R}"/>`;
const pair = (id, before, y) => `<div id="${id}">${head({ k: before, x: X0 + 26, y, size: 60 })}<svg class="ov"><path class="pr" d="M${X0 + 57},${y}H${X0 + 65}"/></svg>${head({ k: "leopard", x: X0 + 95, y, size: 60 })}</div>`;

export default {
  id: "13",
  css: `${kitCss("#s13")}
#s13-dim { opacity: .4; }
#s13 .pr { stroke: var(--ink); stroke-width: 9; stroke-linecap: butt; }
#s13 .sl { position: absolute; top: 452px; }
#s13-both { left: ${X0}px; top: 440px; font-size: 32px; }
#s13-diff { left: ${X0}px; top: 440px; font-size: 32px; color: var(--link); }
#s13 .bx { position: absolute; top: ${T2.y + 7}px; width: 138px; height: ${2 * T2.rh - 14}px; border: 3.4px solid var(--link); border-radius: 12px; box-shadow: 0 0 0 5px color-mix(in oklab, var(--link) 14%, transparent); }
#s13-st { position: absolute; left: ${X0 - 6}px; top: ${T1.y + T1.rh / 2 - 2}px; width: ${RULE_R - X0 + 12}px; height: 4px; background: var(--ink); transform-origin: 0 50%; }
#s13-src { left: ${X0}px; top: 744px; width: 840px; }
#s13-l1 { left: 124px; top: 668px; font-size: 92px; }
#s13-l2 { left: 124px; top: 758px; font-size: 92px; color: var(--link); }
`,
  html: (ctx) => `${ctx.fig(8, "TWO READERS, ONE PAGE")}
<svg class="ov">${ribbon({ id: "s13-ra", d: RA, W: 24 })}${ribbon({ id: "s13-rb", d: RB, W: 24 })}</svg>
${mapPages("s13")}<div id="s13-on">${nowOn("s13", "leopard")}</div><div id="s13-onA">${nowOn("s13-a", "tiger")}</div><div id="s13-onB">${nowOn("s13-b", "cheetah")}</div>
<svg class="ov"><g id="s13-ka">${backKey({ id: "s13-keya", x: 372, y: 630, r: 34 })}</g><g id="s13-kb">${backKey({ id: "s13-keyb", x: 688, y: 630, r: 34 })}</g><g id="s13-pa">${pointer({ id: "s13-ca", s: 1.6 })}</g><g id="s13-pb">${pointer({ id: "s13-cb", s: 1.6 })}</g>${line(T1.y)}${line(T1.y + T1.rh)}${line(T2.y)}${line(T2.y + T2.rh)}${line(T2.y + 2 * T2.rh)}</svg>
${tableLabel("s13-tl", T1, "THE NEXT PAGE, IN A HUNDRED")}<div id="s13-one">${table("s13a", T1, { rows: ["leopard"], values: [ROW] })}</div><i id="s13-st"></i>
<div class="it" id="s13-both">one row, for both readers</div><div class="it" id="s13-diff">with Back counted in</div>
${pair("s13-ha", "tiger", T2.y + T2.rh / 2)}${pair("s13-hb", "cheetah", T2.y + 1.5 * T2.rh)}<div id="s13-two">${table("s13b", T2, { rows: ["leopard", "leopard"], values: [ROW, ROW], cols: false, heads: false })}</div>
<div class="bx" id="s13-b0" style="left:${cellX(T2, 0) - 9}px"></div><div class="bx" id="s13-b4" style="left:${cellX(T2, 4) - 9}px"></div>
<div class="src" id="s13-src">LOCAL RUN. Our sum: 13 in 100 of their moves are Back, as in the logs. The&nbsp;rest&nbsp;go by the table.</div>
<div class="dis" id="s13-l1" data-layout-allow-overlap>The bet</div><div class="dis" id="s13-l2" data-layout-allow-overlap>loses.</div>
<div id="s13-data" hidden data-from="${JSON.stringify(ROW)}" data-to="${JSON.stringify([A, B])}"></div>`,
  motion(tl, S, T, k, seg, el) {
    const w = (x, n) => k.word(seg, x, n), $ = (q) => el.querySelector(q), $$ = (q) => [...el.querySelectorAll(q)];
    const to = (els, at, from, t, d = 0.3) => tl.fromTo(els, { opacity: from }, { opacity: t, duration: d, ease: "none", immediateRender: false }, at);
    const PX = 1.75, FULL = 60, clamp = (v) => Math.max(0, Math.min(1, v)), ease = (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
    // the map, and what the table says for the leopard page
    k.fade($$("#s13-p-tiger, #s13-p-leopard, #s13-p-cheetah"), S, 0.3);
    k.fade($$("#s13-p-lion, #s13-p-jaguar"), S + 0.1, 0.3, 0, 0.36);
    k.fade($$("#s13-tl, #s13a-ch-0, #s13a-ch-1, #s13a-ch-2, #s13a-ch-3, #s13a-ch-4, .tb-l"), S + 0.1, 0.35);
    k.rise($("#s13-one"), S + 0.3, { y: 12, dur: 0.45 });
    // two people on the leopard page
    const p = w("two") - 0.15;
    tl.fromTo($("#s13-pa"), { x: 430, y: 690 }, { x: 486, y: 588, duration: 0.6, ease: "power3.out" }, p);
    tl.fromTo($("#s13-pb"), { x: 630, y: 690 }, { x: 560, y: 588, duration: 0.6, ease: "power3.out" }, p + 0.1);
    k.fade($("#s13-ca"), p, 0.25); k.fade($("#s13-cb"), p + 0.1, 0.25);
    tl.fromTo($("#s13-on"), { opacity: 0, scale: 1.08, transformOrigin: "530px 540px" }, { opacity: 1, scale: 1, duration: 0.45, ease: "power3.out" }, w("leopard") - 0.1);
    // one from the tiger, one from the cheetah: each has a past of their own
    [["#s13-ra-m", "tiger", 0], ["#s13-rb-m", "cheetah", 1]].forEach(([m, cat, r]) => {
      const at = w("one", r) + 0.1, row = ["w", "n"].flatMap((q) => [0, 1, 2, 3, 4].map((c) => $(`#s13b-${q}-${r}-${c}`)));
      tl.fromTo($(m), { strokeDashoffset: 101 }, { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut" }, at);
      tl.fromTo($("#s13-p-" + cat), { scale: 1 }, { scale: 1.08, duration: 0.22, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, at + 0.5);
      k.rise($(r ? "#s13-hb" : "#s13-ha"), at + 0.35, { y: -14, dur: 0.4 });
      tl.fromTo(row, { opacity: 0, y: -(506 - 314 + r * 107) }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.inOut" }, at + 0.4);
    });
    k.rise($("#s13-both"), w("cheetah") + 0.45, { y: 8, dur: 0.35 }); // when both rows are in: they pass over its place
    // both press Back, and they part
    const b = w("Both") - 0.15, d = w("Back") - 0.02, g = w("part") - 0.28;
    tl.fromTo($("#s13-ka"), { opacity: 0, scale: 0.5, svgOrigin: "372 630" }, { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(1.8)" }, b);
    tl.fromTo($("#s13-kb"), { opacity: 0, scale: 0.5, svgOrigin: "688 630" }, { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(1.8)" }, b + 0.08);
    tl.fromTo($("#s13-pa"), { x: 486, y: 588 }, { x: 378, y: 634, duration: 0.4, ease: "power2.inOut", immediateRender: false }, b + 0.15);
    tl.fromTo($("#s13-pb"), { x: 560, y: 588 }, { x: 694, y: 634, duration: 0.4, ease: "power2.inOut", immediateRender: false }, b + 0.15);
    tl.fromTo($$("#s13-keya-cap, #s13-keyb-cap"), { y: 0 }, { y: 5, duration: 0.09, ease: "power2.in" }, d);
    tl.fromTo($$("#s13-keya-cap, #s13-keyb-cap"), { y: 5 }, { y: 0, duration: 0.3, ease: "back.out(2)", immediateRender: false }, d + 0.16);
    tl.fromTo($("#s13-pa"), { x: 378, y: 634 }, { x: 238, y: 588, duration: 0.65, ease: "power3.inOut", immediateRender: false }, g);
    tl.fromTo($("#s13-pb"), { x: 694, y: 634 }, { x: 868, y: 588, duration: 0.65, ease: "power3.inOut", immediateRender: false }, g);
    to($("#s13-on"), g + 0.1, 1, 0, 0.3);
    k.fade($$("#s13-onA, #s13-onB"), g + 0.4, 0.3);
    // same page, different futures: the two rows drift apart
    const D = $("#s13-data").dataset, from = JSON.parse(D.from), goal = JSON.parse(D.to), m = w("Same") + 0.1, cell = [];
    for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++) cell.push({ r, c, bar: $(`#s13b-b-${r}-${c}`), num: $(`#s13b-n-${r}-${c}`) });
    const render = (t) => cell.forEach(({ r, c, bar, num }) => {
      const v = from[c] + (goal[r][c] - from[c]) * ease(clamp((t - m) / 1.1));
      bar.style.transform = `translateX(${(-(FULL - v) * PX).toFixed(2)}px)`;
      num.style.marginLeft = `${((v - from[c]) * PX).toFixed(2)}px`;
      num.textContent = String(Math.round(v));
    });
    tl.fromTo({ v: 0 }, { v: 0 }, { v: 1, duration: T, ease: "none", onUpdate: () => render(tl.time()) }, S);
    render(S);
    to($("#s13-both"), m - 0.1, 1, 0, 0.25);
    k.rise($("#s13-diff"), m + 0.1, { y: 8, dur: 0.4 });
    k.fade($("#s13-src"), w("Back") + 0.05, 0.45); // up while they press it: the sum is about Back
    tl.fromTo($("#s13-p-leopard"), { scale: 1 }, { scale: 1.08, duration: 0.22, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, w("page", 1));
    tl.fromTo($$("#s13-b0, #s13-b4"), { opacity: 0, scale: 1.06 }, { opacity: 1, scale: 1, duration: 0.4, ease: "power3.out", stagger: 0.18 }, w("different") - 0.05);
    // the bet loses
    const z = w("bet") - 0.1;
    k.rise($("#s13-l1"), z, { y: 14, dur: 0.4 });
    k.rise($("#s13-l2"), w("loses") - 0.08, { y: 14, dur: 0.4 });
    tl.fromTo($("#s13-st"), { scaleX: 0 }, { scaleX: 1, duration: 0.45, ease: "power3.inOut" }, w("loses") - 0.2);
    to($$("#s13a-rh-0, #s13-one .barw, #s13-one .nu"), w("loses") + 0.15, 1, 0.4, 0.4);
  },
  sfx: (ctx) => [
    { name: "page", at: ctx.word("one", 0) + 0.2, vol: 0.2 },
    { name: "page", at: ctx.word("one", 1) + 0.2, vol: 0.2 },
    { name: "lock", at: ctx.word("Back"), vol: 0.34 },
    { name: "pencil", at: ctx.word("loses") - 0.2, vol: 0.2 },
  ],
};
