// 06 · A list of thirty-three steps. The tree steps aside (a chip cannot take three branches at
// once); an empty form of 33 rows shows what a chip can follow: one row, the next, sometimes back.
// On "becomes" the tree is poured into the form: clang's first list, whole and unedited but for the
// notes at the ends of lines (lab/out.txt, step 4). Six words of the tree fly to the row they became.

import { box, keyedCss, mount, run } from "./_mount.mjs";
import { FIRST } from "./_lab.mjs";
import { listCss, listHtml, rowsOf } from "./_list.mjs";
import { NODES, node, pos } from "../../assets/plates/src/tree-geo.mjs";

const M = mount(0.595, 84, 244);
const L = { x: 1060, y: 214, w: 700, pitch: 19.9, font: 17, gut: 52 };
const ROWS = rowsOf(FIRST);
const find = (s) => { const i = ROWS.findIndex((r) => r.text.includes(s)); if (i < 0) throw new Error("no row " + s); return i; };
const yOf = (i) => L.y + (i + 0.5) * L.pitch;
// which row a word of the tree became
const BECAME = [["lt", "%cmp = icmp"], ["inc", "%inc = add"], ["add", "%add = add"], ["idx", "%arrayidx = get"], ["ret", "ret i32"], ["for", "br label %for.cond"]].map(([id, s]) => [id, s.startsWith("br label") ? ROWS.findLastIndex((r) => r.text === s) : find(s)]);
const BACK = BECAME.find(([id]) => id === "for")[1], COND = ROWS.findIndex((r) => r.block === "for.cond");
// what four of the rows do, in plain words
const GLOSS = [["%4 = load", "fetch the number"], ["%add = add", "add it to the total"], ["store i32 %add", "put the total back"], ["back", "jump back, and again"]].map(([s, t]) => [s === "back" ? BACK : find(s), t]);

export default {
  id: "06",
  css: `${keyedCss("#s06")}${listCss("#s06", L)}
#s06 .pw { position: absolute; ${box(M)}; transform-origin: 0 0; }
#s06 .plate-tree [class*="K-e"] { color: var(--ink2); }
#s06 .plate-tree .K-adde, #s06 .plate-tree .K-addn, #s06 .plate-tree .K-loop, #s06 .plate-tree .K-again, #s06 .plate-tree .K-kinds { display: none; }
#s06 .band { position: absolute; left: ${L.x + 2}px; top: ${L.y}px; width: ${L.w - 4}px; height: ${L.pitch}px; background: color-mix(in oklab, var(--link) 16%, transparent); }
#s06 .band::before { content: ""; position: absolute; left: -26px; top: ${L.pitch / 2 - 11}px; border: 11px solid transparent; border-left: 18px solid var(--link); }
#s06 .ov { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
#s06 .ov path { stroke-dasharray: 100 110; }
#s06 .ov .ld { stroke: var(--ink2); stroke-width: 1.5; }
#s06 .which { position: absolute; left: 700px; top: 330px; font: italic var(--serif-w) 40px/1 var(--serif); color: var(--link); white-space: nowrap; }
#s06 .gl { position: absolute; left: 572px; width: 400px; text-align: right; font: italic var(--serif-w) 37px/1 var(--serif); color: var(--ink); white-space: nowrap; }
#s06 .fw { position: absolute; width: 120px; margin-left: -60px; margin-top: -14px; text-align: center; font: 600 26px/28px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--link); white-space: pre; }
#s06 .cap { width: 400px; bottom: 262px; }
#s06 .cap .cap-big { font-size: 230px; }
#s06 .ex { position: absolute; left: 120px; top: 858px; font: 400 18px/1 "JetBrains Mono", monospace; letter-spacing: 1.5px; color: var(--muted); white-space: nowrap; }
`,
  html(ctx) {
    const gy = (i) => 560 + i * 66;
    const x = L.x + L.w + 26;
    const words = { lt: "<", inc: "++", add: "+=", idx: "[ ]", ret: "return", for: "for" };
    return `${ctx.fig(4, run("-O2 -disable-llvm-passes"))}
<div class="pw" id="s06-pw">${ctx.plate("tree").replace('class="K K-kinds"', 'data-layout-ignore class="K K-kinds"')}</div>
<div class="which" id="s06-wh">which one first?</div>
${listHtml(ctx, "s06", ROWS, L)}
<div class="band" id="s06-band" data-layout-ignore></div>
<svg class="ov" viewBox="0 0 1920 1080">
  <path pathLength="100" id="s06-back" d="M${L.x + L.gut + 18 * 10.2 + 12} ${yOf(BACK)}H${x - 14}Q${x} ${yOf(BACK)} ${x} ${yOf(BACK) - 14}V${yOf(COND) + 14}Q${x} ${yOf(COND)} ${x - 14} ${yOf(COND)}H${L.x + L.w + 7}"/><path pathLength="100" id="s06-backh" d="M${L.x + L.w + 18} ${yOf(COND) - 9}L${L.x + L.w + 5} ${yOf(COND)}L${L.x + L.w + 18} ${yOf(COND) + 9}"/>
  ${GLOSS.map(([r], i) => `<path class="ld" pathLength="100" id="s06-ld${i}" d="M984 ${gy(i)}H1006L1036 ${yOf(r)}H${L.x - 4}"/>`).join("")}
</svg>
${GLOSS.map(([, t], i) => `<div class="gl" id="s06-gl${i}" style="top:${gy(i) - 20}px">${t}</div>`).join("")}
${BECAME.map(([id, r], i) => { const [px, py] = pos(node(id)); return `<div class="fw" id="s06-fw${i}" data-row="${r}" style="left:${(M.x + px * M.s).toFixed(1)}px;top:${(M.y + py * M.s).toFixed(1)}px" data-x="${(L.x + L.gut + 70 - M.x - px * M.s).toFixed(1)}" data-y="${(yOf(r) - M.y - py * M.s).toFixed(1)}" data-n="${id}" data-layout-allow-overlap>${words[id]}</div>`; }).join("")}
${ctx.cap("s06", { big: "33", unit: "STEPS", title: "A list", line: "one small thing each" })}
<div class="ex" id="s06-ex">NAMES KEPT SO THEY CAN BE READ. CLANG NORMALLY NUMBERS THEM.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const svg = $(".plate-tree"), PITCH = 19.9, N = 33, COND = 11, BACK = 29;
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    // the finished tree, where frame 05 left it, moves aside
    tl.set(Array.from(svg.querySelectorAll("path,rect,circle")), { strokeDashoffset: 0 }, S);
    tl.fromTo($("#s06-pw"), { x: 156, y: -130, scale: 1.5126 }, { x: 0, y: 0, scale: 1, duration: 1.0, ease: "power3.inOut" }, S + 0.05);
    k.rise($("#s06-wh"), w("can't") - 0.05, { y: 12, dur: 0.45 });
    // the form: 33 empty rows
    const sheet = $("#s06-sheet"), rows = Array.from({ length: N }, (_, i) => $("#s06-r" + i)), texts = $$(".rw .tx"), names = $$(".rw .bn");
    tl.fromTo(sheet, { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, S + 0.55);
    tl.fromTo(rows, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none", stagger: 0.02 }, S + 0.85);
    tl.fromTo([...texts, ...names], { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    // what a chip can follow: one row, then the next, then back
    const band = $("#s06-band"), row = { v: 0 };
    tl.fromTo(band, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, w("It") - 0.05);
    const hops = [[w("then") - 0.05, 1], [w("next") - 0.1, 2], [w("next") + 0.3, 3]];
    let from = 0;
    hops.forEach(([t, r]) => { tl.fromTo(band, { y: from * PITCH }, { y: r * PITCH, duration: 0.18, ease: "power3.out", immediateRender: false }, t); from = r; });
    tl.fromTo(band, { y: from * PITCH }, { y: BACK * PITCH, duration: w("jumps") - w("and") - 0.2, ease: "steps(26)", immediateRender: false }, w("and"));
    k.draw([$("#s06-back")], w("jumps") - 0.05, 0.6, 0, "power2.inOut");
    k.draw([$("#s06-backh")], w("back") - 0.05, 0.2, 0);
    tl.fromTo(band, { y: BACK * PITCH }, { y: COND * PITCH, duration: 0.6, ease: "power2.inOut", immediateRender: false }, w("jumps"));
    // the tree is poured into the form
    const p0 = w("tree", 1) + 0.1, fill = 1.25;
    tl.fromTo($("#s06-wh"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, w("It") + 0.2);
    tl.fromTo(band, { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, p0);
    const at = (r) => p0 + 0.35 + (r / (N - 1)) * fill;
    texts.forEach((t, i) => tl.fromTo(t, { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.22, ease: "power2.out", immediateRender: false }, at(i)));
    names.forEach((t) => tl.fromTo(t, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none", immediateRender: false }, at(+t.parentNode.id.slice(5)) + 0.1));
    const order = Array.from(new Set(Array.from(svg.querySelectorAll("[data-n]")).map((e) => e.dataset.n)));
    order.forEach((n, i) => tl.fromTo(Array.from(svg.querySelectorAll('[data-n="' + n + '"]')), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none" }, p0 + 0.1 + (i / order.length) * fill));
    tl.fromTo(svg.querySelector(".L-con"), { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "none" }, p0 + fill);
    $$(".fw").forEach((f) => {
      const end = at(+f.dataset.row) + 0.1, start = Math.max(p0, end - 0.6);
      tl.fromTo(f, { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none" }, start);
      tl.fromTo(f, { x: 0, y: 0, scale: 1 }, { x: +f.dataset.x, y: +f.dataset.y, scale: 0.65, duration: end - start, ease: "power2.inOut" }, start);
      tl.fromTo(f, { opacity: 1 }, { opacity: 0, duration: 0.12, ease: "none", immediateRender: false }, end - 0.04);
    });
    // thirty-three
    k.capBlock("s06", w("list") + 0.15);
    k.counter(w("list"), "STEPS", 33, 0.3);
    [0, 1, 2, 3].forEach((i) => {
      const t = w("thirty-three") + 0.08 + i * 0.13; // once the words have landed
      k.draw([$("#s06-ld" + i)], t + 0.08, 0.35, 0);
      k.rise($("#s06-gl" + i), t, { y: 8, dur: 0.35 });
    });
    k.fade($("#s06-ex"), w("becomes") + 0.1, 0.4);
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("one"), vol: 0.14 },
      { name: "tick", at: ctx.word("then"), vol: 0.14 },
      { name: "tick", at: ctx.word("next"), vol: 0.14 },
      { name: "keys", at: ctx.word("becomes"), vol: 0.26 },
      { name: "seal", at: ctx.word("thirty-three"), vol: 0.18 },
    ];
  },
};
