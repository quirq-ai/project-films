// 06 · It was said ten minutes ago. Fig. 3. The same line, and above it the place ten minutes
// earlier that zip copies from. The fourteen letters are the zip's own: they begin at the 2 and run
// over the line's end into the next line, so both places are drawn with the line after them, and
// the cells are numbered 1 to 14. The note comes up with its blanks, and the voice fills them in.

import { DRAWN, minute, paperCss, cellsCss, cells, ov, motion } from "./_paper.mjs";

const W = 60, X = -88, A = 152, B = 580;
const [, one, note] = DRAWN.lines["02:12 lamp lit"]; // the new letter, then the note
const rows = [["a", A, minute("02:02")[0]], ["a2", A + W, minute("02:02")[1]], ["b", B, minute("02:12")[0]], ["b2", B + W, minute("02:12")[1]]];
const from = note.from, n1 = 15 - from, n2 = note.letters - n1; // 11 in the line, 3 in the next
// the outline of the fourteen, like a selection that runs over a line's end
const sel = (y) => `M${X + from * W} ${y}H${X + 15 * W}V${y + W}H${X + n2 * W}V${y + 2 * W}H${X}V${y + W}H${X + from * W}Z`;
const inSel = (row, i) => (row.endsWith("2") ? i < n2 : i >= from && i < 15);

export default {
  id: "06",
  css: `${paperCss("#s06")}${cellsCss("#s06")}
#s06 .cell.sel rect { fill: color-mix(in oklab, var(--link) 12%, var(--surface)); }
#s06 .cell.dim { opacity: .42; }
#s06 .sl { stroke: var(--link); stroke-width: 3.4; stroke-dasharray: 100 110; }
#s06 .arc { stroke: var(--link); stroke-width: 4; stroke-dasharray: 100 110; }
#s06 .ov text.ix { fill: var(--link); font-size: 20px; font-weight: 600; }
#s06 .new { stroke: var(--link); stroke-width: 4; fill: none; stroke-dasharray: 100 110; }
#s06 #s06-b-c3n rect { fill: var(--link); stroke: var(--link); } #s06 #s06-b-c3n text { fill: var(--surface); }
#s06 .ov text.it { font-size: 38px; }
#s06 .ov text.tg { font-size: 21px; font-weight: 600; letter-spacing: 4px; fill: var(--link); }
#s06 .ov text.sm { font-size: 20px; letter-spacing: 1.5px; fill: var(--muted); }
#s06 .slip { position: absolute; left: 1248px; top: 352px; width: 552px; height: 372px; box-sizing: border-box; background: var(--surface); border: 2.4px solid var(--link); border-radius: 10px; box-shadow: 0 26px 54px -30px rgba(28,27,24,.5); }
#s06 .wait { position: absolute; left: 1248px; top: 352px; width: 552px; height: 372px; box-sizing: border-box; border: 2px dashed var(--ink2); border-radius: 10px; opacity: .45; }
#s06 .slip .h { position: absolute; left: 32px; top: 28px; font: 600 19px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s06 .slip .r { position: absolute; left: 32px; right: 30px; display: flex; align-items: baseline; justify-content: space-between; font: italic var(--serif-w) 48px/1 var(--serif); color: var(--ink); white-space: nowrap; }
#s06 .slip .v { position: relative; width: 190px; height: 92px; border-bottom: 3px solid var(--line); }
#s06 .slip .v b { position: absolute; right: 0; bottom: 4px; font: var(--display-w) 112px/0.8 var(--display); color: var(--link); font-variant-numeric: tabular-nums; }
`,
  html(ctx) {
    const row = ([id, y, text]) => cells({ id: `s06-${id}`, x: X, y, text: text + "\n", w: W, z: 38, cls: (i) => (inSel(id, i) ? "sel" : id.endsWith("2") ? "dim" : "") });
    const ix = Array.from({ length: note.letters }, (_, i) => { const low = i >= n1, c = low ? i - n1 : from + i; return `<text class="ix" id="s06-i${i}" x="${X + c * W + W / 2}" y="${low ? B + 2 * W + 24 : B - 10}" text-anchor="middle">${i + 1}</text>`; }).join("");
    const end = X + 15 * W;
    return `${ctx.fig(3, "ONE NOTE, AS IT STANDS IN THE ZIP")}
<div class="pw">${ov(`
<g id="s06-ga">${row(rows[0])}${row(rows[1])}</g>
<text class="tg" id="s06-ten" x="${X}" y="${A - 20}">TEN MINUTES EARLIER</text>
<g id="s06-dots" fill="var(--muted)" stroke="none">${[0, 1, 2].map((i) => `<circle cx="${X + 7.5 * W}" cy="${A + 2 * W + 88 + i * 24}" r="4.4"/>`).join("")}</g>
<g id="s06-gb">${row(rows[2])}${row(rows[3])}</g>
<g class="cell" id="s06-b-c3n"><rect x="${X + 3 * W}" y="${B}" width="${W}" height="${W}"/><text data-layout-allow-overlap x="${X + 3.5 * W}" y="${B + W / 2 + 13.3}" text-anchor="middle" font-size="38">${one.text}</text></g>
<path class="sl" id="s06-sa" pathLength="100" d="${sel(A)}"/><path class="sl" id="s06-sb" pathLength="100" d="${sel(B)}"/>
${ix}
<path class="arc" id="s06-arc" pathLength="100" d="M${end + 14} ${B + W / 2}C${end + 210} ${B + W / 2 - 30} ${end + 210} ${A + W / 2 + 70} ${end + 18} ${A + W / 2}"/><path class="arc" id="s06-hd" pathLength="100" d="M${end + 44} ${A + W / 2 - 8}L${end + 16} ${A + W / 2}L${end + 38} ${A + W / 2 + 22}"/>
<path class="new" id="s06-nr" pathLength="100" d="M${X + 3.5 * W} ${B - 12}V${B - 58}H${X + 3.5 * W + 22}"/>
<text class="it k" id="s06-nt" x="${X + 3.5 * W + 34}" y="${B - 47}">the only new letter</text>
<text class="sm" id="s06-sm" x="${X + 4 * W}" y="${B + 2 * W + 62}">THE THREE BEFORE IT CAME WITH THE NOTE BEFORE</text>`)}</div>
<div class="wait"></div>
<div class="slip" id="s06-slip"><div class="h">THE NOTE</div>
  <div class="r" style="top:86px"><span>go back</span><span class="v"><b id="s06-v1">450</b></span></div>
  <div class="r" style="top:222px"><span>copy</span><span class="v"><b id="s06-v2">14</b></span></div></div>`;
  },
  motion: motion(function ($, w) {
    const at = (x, n) => w(x, n) - S;
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    k.rise([$("#s06-gb")], S, { y: 22, dur: 0.5 });
    k.rise([$("#s06-ga")], S + 0.25, { y: -22, dur: 0.6 });
    k.fade([$("#s06-dots")], S + 0.5, 0.4);
    k.draw([$("#s06-sb")], w("most") - 0.05, 0.7, 0);
    k.draw([$("#s06-sa")], w("already") - 0.05, 0.7, 0);
    k.rise([$("#s06-ten")], w("ten") - 0.1, { y: 10, dur: 0.4 });
    // the note comes, and the letters it stands for go
    const lets = [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map((i) => $("#s06-b-t" + i)).concat([0, 1, 2].map((i) => $("#s06-b2-t" + i)));
    const leave = at("note") - 0.1, copy = at("fourteen") - 0.15;
    k.pop([$("#s06-slip")], w("note") - 0.15, { from: 0.92, dur: 0.45 });
    k.draw([$("#s06-arc")], w("back") - 0.1, 1.0, 0);
    k.draw([$("#s06-hd")], w("back") + 0.8, 0.3, 0, "power2.out");
    k.rise([$("#s06-v1")], w("four") - 0.1, { y: 16, dur: 0.4 });
    k.rise([$("#s06-v2")], w("fourteen") - 0.12, { y: 16, dur: 0.4 });
    const ix = lets.map((_, i) => $("#s06-i" + i));
    clock((t) => {
      lets.forEach((e, i) => {
        const c = copy + i * 0.07;
        e.style.opacity = (1 - 0.94 * ramp(t, leave + i * 0.02, leave + 0.25 + i * 0.02) + 0.94 * ramp(t, c, c + 0.16)).toFixed(3);
        ix[i].style.opacity = ramp(t, c, c + 0.16).toFixed(3);
      });
      // the letters before the new one came with an earlier note
      ["#s06-b-c0", "#s06-b-c1", "#s06-b-c2"].forEach((id) => ($(id).style.opacity = (1 - 0.6 * ramp(t, at("only") - 0.1, at("only") + 0.3)).toFixed(3)));
    });
    k.fade([$("#s06-b-c3n")], w("new") - 0.05, 0.25);
    k.draw([$("#s06-nr")], w("only") - 0.05, 0.4, 0);
    k.rise([$("#s06-nt")], w("only") + 0.05, { y: 8, dur: 0.4 });
    k.fade([$("#s06-sm")], w("The") - 0.3, 0.3);
  }),
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("note") - 0.1, vol: 0.22 },
      { name: "pencil", at: ctx.word("back") - 0.05, vol: 0.16 },
      { name: "keys", at: ctx.word("fourteen") - 0.1, vol: 0.16 },
      { name: "seal", at: ctx.word("one"), vol: 0.2 },
    ];
  },
};
