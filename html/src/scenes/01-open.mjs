// 01 · Five mistakes, and it opens. First the program: the lab's own line, its bracket falls out and
// Chrome's own words say why it stops (lab 8). Then the film's file, whole and readable, sells its
// kettle; the five mistakes get their numbers, once and for good; and the page opens beside it:
// Chrome's real screen of the file as it is.

import { AT, BAD, FILE, OF, code, disc, discCss, screen, washCss } from "./_page.mjs";

const PROG = 'document.title = ("On sale");', FS = 74, CW = FS * 0.6, PX = 960 - (PROG.length * CW) / 2, PY = 384;
const CX = 366, CY = 252, LH = 50, PAD = 24, CWD = 1188, CH = LH * 11 + PAD * 2;

export default {
  id: "01",
  css: `
#s01 .prog { position: absolute; inset: 0; }
#s01 .lab { position: absolute; font: 500 21px/1 "JetBrains Mono", monospace; letter-spacing: 7px; color: var(--muted); white-space: nowrap; }
#s01 .pl { position: absolute; left: ${PX}px; top: ${PY}px; font: 500 ${FS}px/1.2 "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: pre; }
#s01 .pl .br { display: inline-block; color: var(--link); font-weight: 700; }
#s01 .ov { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 3.2; stroke-linecap: round; stroke-linejoin: round; }
#s01 .ov path { stroke-dasharray: 100 110; }
#s01 .err { position: absolute; left: ${PX + 84}px; top: 590px; font: 500 56px/1.2 "JetBrains Mono", monospace; color: var(--link); white-space: pre; }
#s01 .file { position: absolute; left: ${CX}px; top: ${CY}px; width: ${CWD}px; height: ${CH}px; transform-origin: 0 50%; }
#s01 .sheet { position: absolute; inset: 0; box-sizing: border-box; background: var(--surface); border: 2.4px solid var(--ink); border-radius: 4px; box-shadow: 0 50px 80px -50px rgba(28,27,24,.5); }
#s01 .hd { position: absolute; left: 4px; right: 4px; top: -42px; display: flex; justify-content: space-between; font: 500 23px/1 "JetBrains Mono", monospace; letter-spacing: .5px; color: var(--ink2); white-space: nowrap; }
#s01 .row { position: absolute; left: 0; height: ${LH}px; width: 100%; font: 500 31px/${LH}px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: pre; }
#s01 .row .no { position: absolute; left: 38px; width: 46px; text-align: right; font-size: 21px; color: var(--muted); }
#s01 .row .t { position: absolute; left: 112px; }
#s01 .kt { position: absolute; left: ${112 + 4 * 18.6}px; top: ${PAD + LH * 4 - 6}px; width: ${18 * 18.6}px; height: 3.5px; background: var(--ink); transform-origin: 0 50%; }
${discCss("#s01")}${washCss("#s01")}
#s01 .opens { position: absolute; left: 1124px; top: 280px; font: 500 21px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
`,
  html(ctx) {
    const at = PROG.indexOf(")"), bx = PX + at * CW;
    const box = [[bx + 3, PY + 4, bx + CW - 3, PY + 4], [bx + CW - 3, PY + 4, bx + CW - 3, PY + 86], [bx + CW - 3, PY + 86, bx + 3, PY + 86], [bx + 3, PY + 86, bx + 3, PY + 4]]
      .map(([x1, y1, x2, y2]) => { const n = x1 === x2 ? 5 : 3, out = []; for (let i = 0; i < n; i++) { const a = i / n + 0.06, b = (i + 1) / n - 0.06; out.push(`M${(x1 + (x2 - x1) * a).toFixed(1)} ${(y1 + (y2 - y1) * a).toFixed(1)}L${(x1 + (x2 - x1) * b).toFixed(1)} ${(y1 + (y2 - y1) * b).toFixed(1)}`); } return out.join(""); }).join("");
    const rows = FILE.map((l, i) => {
      const n = OF[i + 1];
      return `<div class="row" style="top:${PAD + i * LH}px"><span class="no">${i + 1}</span><span class="t">${code(i + 1, n ? [[BAD[n], "bad", `s01-u${n}`]] : [])}</span></div>`;
    }).join("");
    const discs = Object.entries(AT).map(([n, l]) => disc(n, `s01-d${n}`, 0, PAD + (l - 0.5) * LH, 46)).join("");
    return `<div class="prog" id="s01-a">
<div class="lab" id="s01-la" style="left:${PX}px;top:${PY - 62}px">A PROGRAM</div>
<div class="pl" id="s01-p">${ctx.esc(PROG.slice(0, at))}<span class="br" id="s01-br">)</span>${ctx.esc(PROG.slice(at + 1))}</div>
<svg class="ov" viewBox="0 0 1920 1080"><path pathLength="100" id="s01-bx" d="${box}"/><path pathLength="100" id="s01-x" d="M${PX + 6} 604l40 40M${PX + 46} 604l-40 40"/></svg>
<div class="err" id="s01-e">Unexpected token ';'</div><div class="lab" id="s01-el" style="left:${PX + 87}px;top:682px;letter-spacing:4px">CHROME 159, LOCAL RUN</div></div>
<div class="file" id="s01-b"><div class="sheet"></div><div class="hd"><span>kettle.html</span><span>312 bytes</span></div>${rows}<div class="kt" id="s01-kt"></div>${discs}</div>
<div class="opens" id="s01-o">OPENED IN CHROME 159</div>
${screen(ctx, "s01-c", "chrome-kettle", { x: 1124, y: 336, w: 668, crop: [0, 0, 330, 222] })}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    // the program, and its bracket
    k.rise($("#s01-la"), S + 0.1, { y: 10, dur: 0.4 });
    tl.fromTo($("#s01-p"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.75, ease: "power1.inOut" }, S + 0.02);
    const b = w("bracket") - 0.05;
    tl.fromTo($("#s01-br"), { y: 0, rotation: 0, opacity: 1 }, { y: 190, rotation: 38, opacity: 0, duration: 0.75, ease: "power2.in" }, b + 0.1);
    k.draw([$("#s01-bx")], b + 0.2, 0.5, 0);
    const r = w("it") - 0.05;
    k.draw([$("#s01-x")], r, 0.3, 0);
    k.rise($("#s01-e"), r + 0.05, { y: 16, dur: 0.4 });
    k.rise($("#s01-el"), r + 0.15, { y: 10, dur: 0.4 });
    const b2 = w("This") - 0.05;
    tl.fromTo($("#s01-a"), { opacity: 1, y: 0 }, { opacity: 0, y: -60, duration: 0.4, ease: "power2.in" }, b2);
    // the file
    tl.fromTo($("#s01-b"), { opacity: 0, y: 90 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, b2 + 0.22);
    k.strike($("#s01-kt"), w("kettle") - 0.1, 0.5);
    const m = w("five") - 0.02;
    for (let i = 1; i <= 5; i++) {
      k.pop($("#s01-d" + i), m + (i - 1) * 0.17, { from: 0.2, dur: 0.45 });
      tl.fromTo($("#s01-u" + i), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, m + (i - 1) * 0.17 + 0.08);
    }
    // and it opens
    const o = w("opens") - 0.3;
    tl.fromTo($("#s01-b"), { x: 0, scale: 1 }, { x: -214, scale: 0.76, duration: 0.75, ease: "power3.inOut", immediateRender: false }, o - 0.4);
    tl.fromTo($("#s01-c"), { opacity: 0, x: 130, scale: 0.94 }, { opacity: 1, x: 0, scale: 1, duration: 0.6, ease: "power3.out" }, o + 0.08);
    k.rise($("#s01-o"), o + 0.2, { y: 10, dur: 0.4 });
  },
  sfx(ctx) {
    const m = ctx.word("five");
    return [
      { name: "keys", at: ctx.seg.start + 0.05, vol: 0.14 },
      { name: "seal", at: ctx.word("it"), vol: 0.22 },
      { name: "page", at: ctx.word("This") - 0.05, vol: 0.2 },
      ...[0, 1, 2, 3, 4].map((i) => ({ name: "tick", at: m + i * 0.17, vol: 0.14 })),
      { name: "page", at: ctx.word("opens") - 0.25, vol: 0.24 },
    ];
  },
};
