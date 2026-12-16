// 04 · Cut into forty-one words. The file's 97 characters, spaces and line ends included, leave
// their six lines on "row" and stand in one; on "cut" the row is cut where clang's lexer cut it,
// and the 41 pieces (lab/out.txt, step 2) come back to their lines, each in the shape of its kind.

import { run } from "./_mount.mjs";
import { FILE, WORDS } from "./_lab.mjs";

const KEY = new Set(["int", "for", "return"]);
const kind = (w) => (KEY.has(w) ? "kw" : /^\d/.test(w) ? "nu" : /^[A-Za-z_]/.test(w) ? "na" : "sg");
const X0 = 700, Y0 = 372, LH = 78, CH = 24; // the six lines: 40px type
const RX = 126, RY = 232, RW = 17.2, RH = 52; // the row: 97 cells

// every character with its place in the lines and in the row
const CHARS = [];
FILE.forEach((l, r) => [...l, "\n"].forEach((c, i) => CHARS.push({ c, x: X0 + i * CH, y: Y0 + r * LH })));
if (CHARS.length !== 97) throw new Error("the row has " + CHARS.length + " cells");
// every word with its first cell in the row and its place in the lines
const PIECES = [];
{
  let at = 0, n = 0;
  FILE.forEach((l, r) => {
    let x = X0 + (l.length - l.trimStart().length) * 20, i = 0;
    while (i < l.length) {
      if (l[i] === " ") { i++; continue; }
      const w = WORDS[n++], width = w.length * CH + 24;
      if (l.slice(i, i + w.length) !== w) throw new Error("word " + w + " is not where the lexer says");
      PIECES.push({ w, cell: at + i, x, y: Y0 + r * LH - 6, width });
      x += width + 9;
      i += w.length;
    }
    at += l.length + 1;
  });
}

export default {
  id: "04",
  css: `
#s04 .card { position: absolute; left: ${X0 - 46}px; top: ${Y0 - 44}px; width: 1010px; height: ${6 * LH + 52}px; border: 2px solid var(--ink); border-radius: 12px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 40px 80px -30px rgba(28,27,24,.35); }
#s04 .rd { position: absolute; left: ${X0}px; height: 4px; background: var(--link); transform-origin: 0 50%; }
#s04 .chr { position: absolute; width: ${CH}px; height: 52px; display: grid; place-items: center; font: 500 40px/1 "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); transform-origin: 0 0; }
#s04 .chr.sp { color: var(--muted); }
#s04 .row { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--ink2); stroke-width: 1.3; }
#s04 .row path, #s04 .row rect { stroke-dasharray: 100 110; }
#s04 .row .cut { stroke: var(--link); stroke-width: 3; }
#s04 .pc { position: absolute; height: 60px; box-sizing: border-box; border: 2.4px solid var(--ink); border-radius: 8px; background: var(--surface); display: grid; place-items: center; font: 500 40px/1 "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); transform-origin: 0 0; }
#s04 .pc.kw, #s04 .key .kw { background: var(--ink); color: var(--surface); }
#s04 .pc.nu, #s04 .key .nu { border-color: var(--link); color: var(--link); }
#s04 .pc.sg, #s04 .key .sg { border-color: var(--line); color: var(--ink2); background: transparent; }
#s04 .cap { width: 460px; bottom: 268px; }
#s04 .gh { position: absolute; left: ${X0}px; font: 500 40px/${LH}px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: pre; opacity: 0; }
#s04 .cap .cap-big { font-size: 230px; }
#s04 .key { position: absolute; left: 120px; top: 786px; width: 480px; display: grid; grid-template-columns: 220px 220px; gap: 14px 20px; }
#s04 .key div { display: flex; align-items: center; gap: 14px; font: 500 21px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink2); white-space: nowrap; }
#s04 .key i { font-style: normal; display: grid; place-items: center; min-width: 46px; height: 36px; border: 2px solid var(--ink); border-radius: 6px; font: 600 21px/1 "JetBrains Mono", monospace; color: var(--ink); letter-spacing: 0; }
`,
  html(ctx) {
    const p = `pathLength="100"`;
    let cells = "";
    for (let i = 1; i < 97; i++) cells += `M${(RX + i * RW).toFixed(1)} ${RY}V${RY + RH}`;
    const ends = [...new Set(PIECES.flatMap((q) => [q.cell, q.cell + q.w.length]))].sort((a, b) => a - b);
    const cuts = ends.map((c) => `<path ${p} class="cut" d="M${(RX + c * RW).toFixed(1)} ${RY - 12}V${RY + RH + 12}"/>`).join("");
    const chars = CHARS.map((q, i) => `<span class="chr${/\s/.test(q.c) ? " sp" : ""}" id="s04-c${i}" data-x="${q.x}" data-y="${q.y}" style="left:${(RX + i * RW).toFixed(1)}px;top:${RY}px">${q.c === " " ? "·" : q.c === "\n" ? "↵" : ctx.esc(q.c)}</span>`).join("");
    const pieces = PIECES.map((q, i) => `<div class="pc ${kind(q.w)}" id="s04-p${i}" data-cell="${q.cell}" data-n="${q.w.length}" style="left:${q.x}px;top:${q.y}px;width:${q.width}px">${ctx.esc(q.w)}</div>`).join("");
    const ghost = FILE.map((l, r) => `<div class="gh" style="top:${Y0 + r * LH + 26 - LH / 2}px">${ctx.esc(l)}</div>`).join("");
    const reads = FILE.map((l, r) => `<div class="rd" id="s04-r${r}" style="top:${Y0 + r * LH + 52}px;width:${l.length * CH}px"></div>`).join("");
    const n = (k) => PIECES.filter((q) => kind(q.w) === k).length;
    if ([n("kw"), n("na"), n("nu"), n("sg")].join() !== "7,12,2,20") throw new Error("kinds");
    return `${ctx.fig(2, run("-dump-tokens"))}
<svg class="row" viewBox="0 0 1920 1080"><rect ${p} id="s04-box" x="${RX}" y="${RY}" width="${(97 * RW).toFixed(1)}" height="${RH}" rx="5"/><path ${p} id="s04-cells" d="${cells}"/><g id="s04-cuts">${cuts}</g></svg>
<div class="card" id="s04-card"></div>${reads}
<div data-layout-ignore>${ghost}${chars}</div>
${pieces}
${ctx.cap("s04", { big: "97", unit: "CHARACTERS", title: "Six lines", line: "spaces and line ends count too" })}
<div class="key" id="s04-key"><div><i class="kw">7</i>KEYWORDS</div><div><i class="na">12</i>NAMES</div><div><i class="nu">2</i>NUMBERS</div><div><i class="sg">20</i>SIGNS</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const RW = 17.2, RX = 126, RY = 232, small = 0.5;
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    tl.fromTo($("#s04-card"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, S);
    const chars = $$(".chr");
    tl.fromTo(chars, { opacity: 0 }, { opacity: (i, e) => (e.classList.contains("sp") ? 0 : 1), duration: 0.2, ease: "none", stagger: 0.003 }, S + 0.1);
    k.capBlock("s04", S + 0.1);
    // the compiler reads, line by line
    for (let i = 0; i < 6; i++) {
      const a = w("compiler") - 0.1 + i * 0.28;
      tl.fromTo($("#s04-r" + i), { scaleX: 0, opacity: 1 }, { scaleX: 1, opacity: 1, duration: 0.3, ease: "power1.inOut" }, a);
      tl.fromTo($("#s04-r" + i), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, a + 0.36);
    }
    // six lines become one row
    const t0 = w("only") - 0.35;
    chars.forEach((c, i) => {
      const dx = +c.dataset.x - (RX + i * RW), dy = +c.dataset.y - RY;
      tl.fromTo(c, { x: dx, y: dy, scale: 1 }, { x: 2.6, y: 13, scale: small, duration: 0.75, ease: "power3.inOut" }, t0 + i * 0.0075);
      if (c.classList.contains("sp")) tl.fromTo(c, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", immediateRender: false }, t0 + 0.5 + i * 0.0075);
    });
    tl.fromTo($("#s04-card"), { opacity: 1 }, { opacity: 0.4, duration: 0.6, ease: "none", immediateRender: false }, t0 + 0.4);
    tl.fromTo($$(".gh"), { opacity: 0 }, { opacity: 0.13, duration: 0.5, ease: "none", stagger: 0.08 }, t0 + 0.35);
    k.draw([$("#s04-box")], t0 + 0.1, 1.0, 0);
    k.draw([$("#s04-cells")], t0 + 0.5, 0.9, 0);
    // the cut
    k.draw($$("#s04-cuts path"), w("cut") - 0.12, 0.22, 0.6, "power2.out");
    tl.fromTo(chars.filter((c) => c.classList.contains("sp")), { opacity: 1 }, { opacity: 0.22, duration: 0.3, ease: "none", immediateRender: false }, w("cut") + 0.3);
    const p0 = w("words") - 0.15;
    tl.fromTo([$("#s04-card"), ...$$(".gh")], { opacity: (i) => (i ? 0.13 : 0.4) }, { opacity: 0, duration: 0.5, ease: "none", immediateRender: false }, p0 + 0.15);
    $$(".pc").forEach((p, i) => {
      const cell = +p.dataset.cell, n = +p.dataset.n, x = parseFloat(p.style.left), y = parseFloat(p.style.top), wd = parseFloat(p.style.width);
      const s0 = (n * RW) / wd;
      tl.fromTo(p, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, p0 + i * 0.022);
      tl.fromTo(p, { x: RX + cell * RW - x, y: RY + 6 - y, scale: s0 }, { x: 0, y: 0, scale: 1, duration: 0.7, ease: "power3.inOut" }, p0 + i * 0.022);
    });
    tl.fromTo([...chars, $("#s04-cells"), $("#s04-box")], { opacity: (i, e) => (e.classList && e.classList.contains("sp") ? 0.22 : 1) }, { opacity: (i, e) => (e.classList && e.classList.contains("sp") ? 0.1 : 0.34), duration: 0.6, ease: "none", immediateRender: false }, p0 + 0.9);
    // the count
    const c = w("forty-one") - 0.1;
    const big = $("#s04-big"), unit = $("#s04-unit"), title = $("#s04-title"), line = $("#s04-line");
    const now = { v: 0 }, row = w("row") - t0;
    const say = () => {
      const v = now.v, n = v >= c - t0 ? 2 : v >= row ? 1 : 0;
      big.textContent = n === 2 ? "41" : "97";
      unit.textContent = n === 2 ? "WORDS AND SIGNS" : "CHARACTERS";
      title.textContent = ["Six lines", "One row", "Cut into pieces"][n];
    };
    tl.fromTo(now, { v: 0 }, { v: c - t0 + 0.1, duration: c - t0 + 0.1, ease: "none", onUpdate: say }, t0);
    tl.fromTo(line, { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, p0 + 0.5);
    k.counter(c, "WORDS AND SIGNS", 41, 0.3);
    tl.fromTo($$(".key div"), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.35, ease: "power2.out", stagger: 0.09 }, p0 + 0.85);
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("compiler"), vol: 0.14 },
      { name: "whoosh", at: ctx.word("only") - 0.2, vol: 0.12 },
      { name: "keys", at: ctx.word("cut") - 0.1, vol: 0.26 },
      { name: "seal", at: ctx.word("forty-one"), vol: 0.2 },
    ];
  },
};
