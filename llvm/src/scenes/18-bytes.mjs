// 18 · 164 bytes. One instruction, `add w8, w10, w8`, becomes one number: its 32 bits are split
// into the fields of the chip's own format (ADD, shifted register) and worked out here from the four
// bytes in the file. Then all 41 instructions as they lie in the file (lab step 9), four bytes each,
// sixteen to a row, with the four of frame 02 found again at offset 0x90.

import { keyedCss, run } from "./_mount.mjs";
import { BYTES, CODE } from "./_lab.mjs";

const AT = 0x90, FOUR = BYTES.slice(AT, AT + 4), NUM = FOUR.reduceRight((a, b) => a * 256 + parseInt(b, 16), 0);
const TEXT = CODE.find((c) => c.at === AT).text, BITS = NUM.toString(2).padStart(32, "0");
// the fields, highest bit first: [bits, what it says, centre of its part of the text in characters]
const FIELDS = [[11, "add", 1.5], [5, "8", 14], [6, "0", null], [5, "10", 9.5], [5, "8", 5]];
let o = 0;
const F = FIELDS.map(([n, t, c]) => { const f = { from: o, n, t, c, bits: BITS.slice(o, o + n) }; o += n; return f; });
if (NUM !== 185073992 || F[0].bits !== "00001011000" || [F[1], F[3], F[4]].some((f) => parseInt(f.bits, 2) !== +f.t) || TEXT !== "add w8, w10, w8" || +F[2].bits) throw new Error("18: the fields");

const B = { x: 160, y: 452, p: 50, h: 58 }; // the row of bits
const IN = { x: 672, y: 250, f: 64 }, ch = IN.f * 0.6;
const D = { x: 214, y: 242, px: 56, gap: 20, py: 54 }; // the bytes as they lie in the file
const bx = (i) => D.x + (i % 16) * D.px + Math.floor((i % 16) / 4) * D.gap + 18, by = (i) => D.y + Math.floor(i / 16) * D.py;
const TL = { x: 1264, y: 612, w: 110, h: 84, p: 118 }; // the tiles of frame 02

export default {
  id: "18",
  css: `${keyedCss("#s18")}
#s18 .tx { position: absolute; left: ${IN.x}px; top: ${IN.y - 48}px; font: 600 ${IN.f}px/96px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: pre; }
#s18 .tx b { font-weight: 600; color: var(--link); }
#s18 .bt { position: absolute; top: ${B.y}px; width: ${B.p}px; height: ${B.h}px; text-align: center; font: 500 34px/${B.h}px "JetBrains Mono", monospace; color: var(--ink); }
#s18 .bt.a { color: var(--link); }
#s18 .fl { position: absolute; top: ${B.y - 62}px; width: 120px; margin-left: -60px; text-align: center; font: 600 25px/32px "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s18 .fl.a { color: var(--link); }
#s18 .ov { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }
#s18 .ov path { stroke-dasharray: 100 110; }
#s18 .ov .a { stroke: var(--link); stroke-width: 3.2; }
#s18 .ov .q { stroke: var(--ink2); }
#s18 .ov .form { stroke: var(--ink2); stroke-width: 1.4; opacity: .6; }
#s18 .nm { position: absolute; left: 160px; width: 1600px; top: 690px; text-align: center; font: var(--display-w) 176px/170px var(--display); color: var(--ink); font-variant-numeric: lining-nums; white-space: nowrap; }
#s18 .hx { position: absolute; left: 0; top: 0; width: 120px; margin: -30px 0 0 -60px; text-align: center; font: 600 46px/60px "JetBrains Mono", monospace; color: var(--ink); }
#s18 .of { position: absolute; left: 120px; font: 400 19px/${D.py}px "JetBrains Mono", monospace; color: var(--muted); white-space: nowrap; }
#s18 .by { position: absolute; width: 60px; margin: ${-D.py / 2}px 0 0 -30px; text-align: center; font: 500 29px/${D.py}px "JetBrains Mono", monospace; color: var(--ink); }
#s18 .sum { position: absolute; left: 1258px; top: 226px; font: var(--display-w) 230px/210px var(--display); color: var(--ink); font-variant-numeric: lining-nums tabular-nums; white-space: nowrap; }
#s18 .sl { position: absolute; left: 1264px; top: 438px; font: 500 21px/32px "JetBrains Mono", monospace; letter-spacing: 1.5px; color: var(--ink2); white-space: nowrap; }
#s18 .tl { position: absolute; top: ${TL.y}px; width: ${TL.w}px; height: ${TL.h}px; box-sizing: border-box; border: 2.5px solid var(--link); border-radius: 8px; background: var(--surface); display: grid; place-items: center; font: 600 44px/1 "JetBrains Mono", monospace; color: var(--link); }
#s18 .wt { position: absolute; left: ${TL.x + 2}px; top: 724px; font: 500 30px/40px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: nowrap; }
#s18 .wt i { display: block; font: italic var(--serif-w) 29px/40px var(--serif); color: var(--ink2); }
#s18 .nt { position: absolute; left: 474px; top: 766px; font: 400 17.5px/32px "JetBrains Mono", monospace; letter-spacing: .6px; color: var(--ink2); white-space: nowrap; }
`,
  html(ctx) {
    const p = `pathLength="100"`, mid = (f) => B.x + (f.from + f.n / 2) * B.p, top = B.y - 24;
    const words = TEXT.replace(/^add/, "<b>add</b>");
    const fields = F.map((f, i) => {
      const a = B.x + f.from * B.p + 7, b = B.x + (f.from + f.n) * B.p - 7, m = mid(f), q = i === 0 ? "a" : f.c === null ? "q" : "", fx = f.c === null ? 0 : IN.x + f.c * ch, y0 = IN.y + 38, y1 = B.y - 66;
      return `<path ${p} class="${q}" id="s18-u${i}" d="M${a} ${B.y - 8}V${top}H${b}V${B.y - 8}"/>${f.c === null ? "" : `<path ${p} class="${q}" id="s18-w${i}" d="M${fx} ${y0}C${fx} ${y0 + 46} ${m} ${y1 - 46} ${m} ${y1}"/>`}`;
    }).join("");
    const bytes = [0, 1, 2, 3].map((j) => { const a = B.x + j * 8 * B.p + 7, b = a + 8 * B.p - 14, y = B.y + B.h + 8; return `<path ${p} id="s18-v${j}" d="M${a} ${y}V${y + 16}H${b}V${y}"/>`; }).join("");
    const r = { x: bx(AT) - 34, y: by(AT) - 25, w: bx(AT + 3) - bx(AT) + 68, h: 50 };
    return `${ctx.fig(14, run("-O2"))}
<div id="s18-a"><div class="tx" id="s18-tx">${words}</div>
${[...BITS].map((b, i) => `<div class="bt${i < 11 ? " a" : ""}" id="s18-b${i}" style="left:${B.x + i * B.p}px">${b}</div>`).join("")}
${F.map((f, i) => `<div class="fl${i ? "" : " a"}" id="s18-l${i}" style="left:${mid(f)}px">${f.t}</div>`).join("")}
<svg class="ov" viewBox="0 0 1920 1080"><path ${p} class="form" id="s18-g0" d="M${B.x} ${B.y}H${B.x + 1600}V${B.y + B.h}H${B.x}Z"/>${Array.from({ length: 31 }, (_, i) => `<path ${p} class="form" id="s18-g${i + 1}" d="M${B.x + (i + 1) * B.p} ${B.y}v${B.h}"/>`).join("")}${fields}${bytes}</svg>
<div class="nm" id="s18-nm">${NUM.toLocaleString("en-US")}</div></div>
<div data-layout-ignore>${[3, 2, 1, 0].map((k, j) => `<div class="hx" id="s18-h${k}" data-x="${B.x + (j * 8 + 4) * B.p}" data-y="${B.y + B.h + 62}" data-x2="${bx(AT + k)}" data-y2="${by(AT + k)}">${FOUR[k]}</div>`).join("")}</div>
${Array.from({ length: 11 }, (_, r2) => `<div class="of" id="s18-o${r2}" style="top:${by(r2 * 16) - D.py / 2}px">0x${(r2 * 16).toString(16).padStart(2, "0")}</div>`).join("")}
${BYTES.map((b, i) => `<div class="by${i >= AT && i < AT + 4 ? " me" : ""}" id="s18-y${i}" style="left:${bx(i)}px;top:${by(i)}px">${b}</div>`).join("")}
<svg class="ov" viewBox="0 0 1920 1080"><path ${p} class="a" id="s18-ring" d="M${r.x + 8} ${r.y}H${r.x + r.w - 8}Q${r.x + r.w} ${r.y} ${r.x + r.w} ${r.y + 8}V${r.y + r.h - 8}Q${r.x + r.w} ${r.y + r.h} ${r.x + r.w - 8} ${r.y + r.h}H${r.x + 8}Q${r.x} ${r.y + r.h} ${r.x} ${r.y + r.h - 8}V${r.y + 8}Q${r.x} ${r.y} ${r.x + 8} ${r.y}Z"/><path ${p} class="a" id="s18-ln" d="M${r.x + r.w} ${by(AT) + 8}H${r.x + r.w + 14}Q${r.x + r.w + 24} ${by(AT) + 8} ${r.x + r.w + 24} ${by(AT) + 18}V812Q${r.x + r.w + 24} 826 ${r.x + r.w + 38} 826H1200Q1214 826 1214 812V${TL.y + TL.h / 2 + 12}Q1214 ${TL.y + TL.h / 2} 1226 ${TL.y + TL.h / 2}H${TL.x - 8}"/></svg>
<div class="sum" id="s18-sum" data-layout-allow-overlap>0</div><div class="sl" id="s18-sl"><span id="s18-sc">0</span> INSTRUCTIONS,<br>FOUR BYTES EACH</div>
${FOUR.map((b, i) => `<div class="tl" id="s18-t${i}" style="left:${TL.x + i * TL.p}px">${b}</div>`).join("")}
<div class="wt" id="s18-wt">${ctx.esc(TEXT)}<i>add two numbers</i></div>
<div class="nt" id="s18-nt">IN THE FILE, THE LOWEST BYTE COMES FIRST</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    // one instruction, field by field
    k.rise($("#s18-tx"), S, { y: 24, dur: 0.6 });
    k.draw(Array.from({ length: 32 }, (_, i) => $("#s18-g" + i)), S + 0.1, 0.5, 0.7); // 32 empty places
    const from = [0, 11, 16, 22, 27, 32], t0 = w("each") - 0.15, gap = (w("becomes") + 0.15 - t0) / 5;
    [0, 1, 2, 3, 4].forEach((f, q) => {
      const t = t0 + q * gap, th = $("#s18-w" + f);
      if (th) k.draw([th], t, 0.34, 0);
      k.fade($("#s18-l" + f), t + 0.22, 0.2);
      k.draw([$("#s18-u" + f)], t + 0.26, 0.25, 0);
      tl.fromTo(Array.from({ length: from[f + 1] - from[f] }, (_, i) => $("#s18-b" + (from[f] + i))), { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.16, ease: "power2.out", stagger: 0.015 }, t + 0.3);
    });
    k.rise($("#s18-nm"), w("number") - 0.1, { y: 26, dur: 0.55 });
    // four bytes long
    const hx = [0, 1, 2, 3].map((i) => $("#s18-h" + i));
    [3, 2, 1, 0].forEach((i, j) => {
      const h = hx[i], t = w("four") - 0.05 + j * 0.15;
      k.draw([$("#s18-v" + j)], t, 0.28, 0);
      tl.set(h, { x: +h.dataset.x, y: +h.dataset.y }, S);
      tl.fromTo(h, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, t + 0.12);
    });
    // forty-one of them: the file
    const c = w("Forty-one") - 0.35, by = Array.from({ length: 164 }, (_, i) => $("#s18-y" + i));
    tl.fromTo($("#s18-a"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, c);
    hx.forEach((h, i) => {
      tl.fromTo(h, { x: +h.dataset.x, y: +h.dataset.y, scale: 1 }, { x: +h.dataset.x2, y: +h.dataset.y2, scale: 29 / 46, duration: 0.6, ease: "power3.inOut", immediateRender: false }, c + i * 0.04);
      tl.fromTo(h, { opacity: 1 }, { opacity: 0, duration: 0.01, immediateRender: false }, c + 0.78);
      tl.fromTo(by[144 + i], { opacity: 0 }, { opacity: 1, duration: 0.01 }, c + 0.77);
    });
    const a0 = c + 0.35, a1 = w("sixty-four") + 0.1, sum = $("#s18-sum"), sc = $("#s18-sc"), clock = { v: 0 };
    tl.fromTo([sum, $("#s18-sl")], { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, a0);
    for (let g = 0; g < 41; g++) {
      const t = a0 + (g / 41) * (a1 - a0);
      if (g % 4 === 0) k.fade($("#s18-o" + g / 4), t, 0.2);
      if (g !== 36) tl.fromTo(by.slice(g * 4, g * 4 + 4), { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.16, ease: "power2.out", stagger: 0.012 }, t);
    }
    const show = () => {
      const n = Math.max(0, Math.min(41, Math.ceil(((S + clock.v - a0) / (a1 - a0)) * 41)));
      sum.textContent = String(n * 4);
      sc.textContent = String(n);
    };
    show();
    tl.fromTo(clock, { v: 0 }, { v: T, duration: T, ease: "none", lazy: false, onUpdate: show }, S);
    k.counter(a1, "BYTES", 164, 0.1);
    // the four from the start
    const h0 = w("here") - 0.1;
    tl.fromTo(by.filter((b) => !b.classList.contains("me")), { opacity: 1 }, { opacity: 0.36, duration: 0.4, ease: "none", immediateRender: false }, h0);
    k.draw([$("#s18-ring")], h0 + 0.05, 0.45, 0);
    k.draw([$("#s18-ln")], w("are") + 0.1, 0.55, 0);
    [0, 1, 2, 3].forEach((i) => tl.fromTo($("#s18-t" + i), { opacity: 0, y: -26 }, { opacity: 1, y: 0, duration: 0.35, ease: "back.out(1.6)" }, w("four", 1) + i * 0.1));
    k.rise($("#s18-wt"), w("from"), { y: 10, dur: 0.4 });
    k.fade($("#s18-nt"), c + 0.85, 0.35); // said where it shows: the four have just turned round
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("each"), vol: 0.18 },
      { name: "seal", at: ctx.word("number"), vol: 0.2 },
      ...[0, 1, 2, 3].map((i) => ({ name: "tick", at: ctx.word("four") + i * 0.15, vol: 0.14 })),
      { name: "keys", at: ctx.word("Forty-one"), vol: 0.22 },
      { name: "keys", at: ctx.word("make"), vol: 0.16 },
      { name: "bell", at: ctx.word("start"), vol: 0.14 },
    ];
  },
};
