// 16 · Instructions this chip really has. The finished list (lab step 8, 46 steps) in front of this
// chip with its window open. Its last block, the loop that adds one number at a time, comes close:
// eight steps, four instructions of this chip (lab step 9). Then the same step for another chip: the
// same file compiled with -target x86_64 (lab step 10), where one instruction reads and adds.

import { keyedCss, run } from "./_mount.mjs";
import { CODE, INTEL, LAST, bare } from "./_lab.mjs";
import { CORE } from "../../assets/plates/src/core-geo.mjs";

const STEPS = LAST.steps.map(bare), LOOP = LAST.blocks[LAST.blocks.length - 1];
if (LOOP.name !== "for.body" || LOOP.steps.length !== 8) throw new Error("16: the loop");
const cut = (s) => s.replace(/ <.*>$/, ""); // the disassembler's own note after a jump
const code = (list, from, to) => list.filter((c) => c.at >= from && c.at <= to).map((c) => cut(c.text));
const ARM = code(CODE, 0x8c, 0x98), X86 = code(INTEL, 0x80, 0x89);
if (ARM[1] !== "add w8, w10, w8" || ARM.length !== 4 || X86[0] !== "addl (%rdi,%rdx,4), %eax" || X86.length !== 4) throw new Error("16: the instructions");
if (!/= add nsw i32/.test(bare(LOOP.steps[4]))) throw new Error("16: the add");

const SH = { x: 120, y: 240, w: 750 };
const y1 = (i) => SH.y + 12 + (i + 0.5) * 12.2, y2 = (j) => SH.y + 12 + (j + 0.5) * 66;
const A0 = { x: 1400, y: 530 }, A1 = { x: 500, y: 572 }, B = { x: 1420, y: 572 }; // the chips' middles
const PINS = A0.x - CORE.s / 2 - 34;
const iy = (j) => (j - 1.5) * 84; // an instruction's height from the middle of its chip
const GROUPS = [[0, 1, -1], [2, 3, 0], [4, 4, 1], [5, 6, 2], [7, 7, 3]]; // steps from, to, instruction
const TOPY = 232;

export default {
  id: "16",
  css: `${keyedCss("#s16")}
#s16 .hd { position: absolute; top: 202px; font: 500 20px/26px "JetBrains Mono", monospace; letter-spacing: 1.5px; color: var(--ink2); white-space: nowrap; }
#s16 .sheet { position: absolute; left: ${SH.x}px; top: ${SH.y}px; width: ${SH.w}px; height: 100px; box-sizing: border-box; border: 2px solid var(--ink); border-radius: 10px; background: var(--surface); }
#s16 .rw { position: absolute; left: ${SH.x + 18}px; top: 0; width: 1180px; height: 34px; margin-top: -17px; overflow: hidden; text-overflow: ellipsis; font: 400 18.6px/34px "JetBrains Mono", monospace; font-variant-ligatures: none; white-space: pre; color: var(--ink); transform-origin: 0 50%; }
#s16 .rw.key { font-weight: 600; color: var(--link); }
#s16 .cp { position: absolute; width: 1600px; height: 1000px; }
#s16 .in { position: absolute; left: ${CORE.c - CORE.win / 2 + 14}px; width: ${CORE.win - 28}px; height: 52px; margin-top: -26px; font: 500 25px/52px "JetBrains Mono", monospace; font-variant-ligatures: none; white-space: pre; color: var(--ink); }
#s16 .in.key { font-weight: 700; color: var(--link); }
#s16 .sl { position: absolute; left: ${CORE.c - CORE.win / 2 + 12}px; width: ${CORE.win - 24}px; height: 1.5px; background: var(--con); transform-origin: 0 50%; }
#s16 .ov { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }
#s16 .ov path { stroke-dasharray: 100 110; }
#s16 .ov .key { stroke: var(--link); stroke-width: 3.6; }
#s16 .no { position: absolute; left: 904px; top: ${(y2(0) + y2(1)) / 2 - 34}px; font: italic var(--serif-w) 29px/34px var(--serif); color: var(--ink2); white-space: nowrap; }
#s16 .md { position: absolute; left: 810px; width: 300px; top: 530px; text-align: center; font: 400 18px/30px "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink2); white-space: nowrap; }
#s16 .tg { position: absolute; left: 1240px; top: 198px; font: 500 20px/24px "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; }
`,
  html(ctx) {
    const p = `pathLength="100"`, n0 = STEPS.length - 8;
    const chip = (id, m, plate, list, key) => `<div class="cp" id="s16-${id}" style="left:${m.x - CORE.c}px;top:${m.y - CORE.c}px">${ctx.plate(plate)}${[0, 1, 2, 3].map((j) => `<div class="sl" id="s16-${id}s${j}" style="top:${CORE.c + iy(j) + 30}px"></div>`).join("")}${list.map((t, j) => `<div class="in${j === key ? " key" : ""}" id="s16-${id}${j}" style="top:${CORE.c + iy(j)}px">${ctx.esc(t)}</div>`).join("")}</div>`;
    const links = GROUPS.map(([a, b, j], g) => {
      const ya = y2(a) - 24, yb = y2(b) + 24, m = (y2(a) + y2(b)) / 2, to = A0.y + iy(Math.max(j, 0)), x0 = SH.x + SH.w + 8;
      const br = `<path ${p} id="s16-g${g}"${j === 1 ? ' class="key"' : ""} d="M${x0} ${ya}H${x0 + 12}V${yb}H${x0}"/>`;
      return j < 0 ? br : `${br}<path ${p} id="s16-k${g}"${j === 1 ? ' class="key"' : ""} d="M${x0 + 12} ${m}C${x0 + 110} ${m} ${x0 + 90} ${to} ${PINS} ${to}"/><path ${p} id="s16-h${g}"${j === 1 ? ' class="key"' : ""} d="M${PINS - 12} ${to - 7}L${PINS} ${to}L${PINS - 12} ${to + 7}"/>`;
    }).join("");
    const side = (x, d) => `<path ${p} class="key" id="s16-f${d > 0 ? 1 : 0}" d="M${960 + d * 276} ${TOPY}H${x - d * 22}Q${x} ${TOPY} ${x} ${TOPY + 22}V${B.y - CORE.s / 2 - 36}M${x - 7} ${B.y - CORE.s / 2 - 47}L${x} ${B.y - CORE.s / 2 - 36}L${x + 7} ${B.y - CORE.s / 2 - 47}"/>`;
    return `${ctx.fig(12, run("-O2"))}
<div class="hd" id="s16-t0" style="left:${SH.x}px">THE FINISHED LIST: 46 STEPS</div><div class="hd" id="s16-t1" style="left:${SH.x}px" data-layout-allow-overlap>ITS LOOP FOR ONE NUMBER AT A TIME: 8 STEPS</div><div class="hd" id="s16-t2" style="left:${A0.x - CORE.s / 2}px">41 INSTRUCTIONS IN ALL</div>
${chip("a", A0, "core-arm", ARM, 1)}${chip("b", B, "core-x86", X86, 0)}
<div class="sheet" id="s16-sheet"></div>
<div data-layout-ignore>${STEPS.map((s, i) => `<div class="rw${i === n0 + 4 ? " key" : ""}" id="s16-r${i}" data-y1="${y1(i).toFixed(1)}" data-y2="${i >= n0 ? y2(i - n0) : ""}">${ctx.esc(s)}</div>`).join("")}</div>
<svg class="ov" viewBox="0 0 1920 1080">${links}${side(A1.x, -1)}${side(B.x, 1)}</svg>
<div class="no" id="s16-no">no instruction<br>needed</div>
<div class="tg" id="s16-tg">-target x86_64</div>
<div class="md" id="s16-md">THE OTHER LOOP:<br>16 TOTALS HERE<span id="s16-m1">,<br>8 THERE</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const out = (els, at, dur = 0.25) => tl.fromTo(els, { opacity: 1 }, { opacity: 0, duration: dur, ease: "none", immediateRender: false }, at);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    // the whole list, and the chip with its window open
    const rows = $$(".rw"), loop = rows.slice(-8), rest = rows.slice(0, -8), sheet = $("#s16-sheet");
    k.drawPlate($("#s16-a"), S + 0.1, 2.2, { lbl: 1.4, lblSpan: 0.2 });
    tl.fromTo(sheet, { height: 0, opacity: 0 }, { height: 46 * 12.2 + 24, opacity: 1, duration: 0.8, ease: "power2.inOut" }, S);
    rows.forEach((r, i) => {
      tl.set(r, { y: +r.dataset.y1, scale: 0.62 }, S);
      tl.fromTo(r, { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, S + 0.1 + i * 0.016);
    });
    k.fade($("#s16-t0"), S + 0.3, 0.4);
    tl.fromTo($$("#s16-a .sl"), { scaleX: 0 }, { scaleX: 1, duration: 0.4, ease: "power2.out", stagger: 0.12 }, w("fit") - 0.1);
    // its last loop comes close
    const z = w("Each") - 0.3;
    out(rest, z, 0.3);
    out($("#s16-t0"), z, 0.2);
    k.fade($("#s16-t1"), z + 0.3, 0.3);
    tl.fromTo(sheet, { height: 46 * 12.2 + 24 }, { height: 8 * 66 + 24, duration: 0.7, ease: "power3.inOut", immediateRender: false }, z);
    loop.forEach((r) => {
      tl.fromTo(r, { y: +r.dataset.y1, scale: 0.62 }, { y: +r.dataset.y2, scale: 1, duration: 0.7, ease: "power3.inOut", immediateRender: false }, z);
      tl.fromTo(r, { width: 1180 }, { width: 714, duration: 0.3, ease: "none", immediateRender: false }, z);
    });
    // each step is swapped for what the chip has
    const t0 = w("is") - 0.1, gap = (w("instructions") + 0.4 - t0) / 4;
    const draw = (g, at) => k.draw(["g", "k", "h"].map((c) => $("#s16-" + c + g)).filter(Boolean), at, 0.3, 0.28);
    [1, 2, 3, 4].forEach((g, i) => {
      draw(g, t0 + i * gap);
      tl.fromTo($("#s16-a" + i), { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: 0.28, ease: "power2.out" }, t0 + i * gap + 0.36);
    });
    draw(0, t0 + 4 * gap);
    k.rise($("#s16-no"), t0 + 4 * gap + 0.15, { y: 8, dur: 0.35 });
    k.counter(w("instructions"), "INSTRUCTIONS", 41, 0.4);
    k.fade($("#s16-t2"), w("instructions") + 0.25, 0.35);
    // another chip, other instructions
    const c = w("An") + 0.05, key = loop[4];
    out([...loop.filter((r) => r !== key), sheet, $("#s16-t1"), $("#s16-t2"), $("#s16-no")], c, 0.25);
    out(["g0", "g1", "g2", "g3", "g4", "k1", "k2", "k3", "k4", "h1", "h2", "h3", "h4"].map((i) => $("#s16-" + i)), c, 0.2);
    tl.fromTo($("#s16-a"), { x: 0, y: 0 }, { x: -900, y: 42, duration: 0.85, ease: "power3.inOut" }, c);
    // up first, then across: it clears the chip that comes the other way
    tl.fromTo(key, { y: +key.dataset.y2 }, { y: 232, duration: 0.32, ease: "power2.inOut", immediateRender: false }, c + 0.1);
    tl.fromTo(key, { x: 0, scale: 1 }, { x: 699 - 138, scale: 1.613, duration: 0.8, ease: "power3.inOut", immediateRender: false }, c);
    k.drawPlate($("#s16-b"), c + 0.45, 1.3, { lbl: 0.8, lblSpan: 0.1 });
    tl.fromTo($$("#s16-b .sl"), { scaleX: 0 }, { scaleX: 1, duration: 0.3, ease: "power2.out", stagger: 0.06 }, c + 0.9);
    k.draw([$("#s16-f0")], c + 0.75, 0.4, 0);
    k.draw([$("#s16-f1")], w("would") - 0.15, 0.4, 0);
    k.fade($("#s16-tg"), w("would") - 0.15, 0.3);
    [0, 1, 2, 3].forEach((j) => tl.fromTo($("#s16-b" + j), { opacity: 0, x: -24 }, { opacity: 1, x: 0, duration: 0.28, ease: "power2.out" }, w("would") + 0.1 + j * 0.12));
    k.fade($("#s16-md"), w("chip", 2), 0.3);
    k.fade($("#s16-m1"), w("get"), 0.3);
  },
  sfx(ctx) {
    const t0 = ctx.word("is") - 0.1, gap = (ctx.word("instructions") + 0.4 - t0) / 4;
    return [
      { name: "page", at: ctx.word("Each") - 0.2, vol: 0.16 },
      ...[0, 1, 2, 3].map((i) => ({ name: "tick", at: t0 + i * gap + 0.4, vol: 0.18 })),
      { name: "whoosh", at: ctx.word("An"), vol: 0.14 },
      { name: "keys", at: ctx.word("would") + 0.1, vol: 0.16 },
    ];
  },
};
