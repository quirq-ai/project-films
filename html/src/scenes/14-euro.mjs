// 14 · The price turns into nonsense. Mistake 3, line 6. The same ten letters three times: as they
// were written, as the numbers in the file, and as the browser reads them back with the old list.
// The numbers and both readings are worked out here from the lab's own bytes. Below, the price as
// Chrome shows it on the page put right, and on ours (lab 2, sharper stills from lab/stills.mjs).

import { FILE, code, mini, miniCss, screen, strip, stripCss } from "./_page.mjs";

const TEXT = FILE[5].replace(/<[^>]+>/g, ""); // Price: €64
const BYTES = [...Buffer.from(TEXT, "utf8")];
const BACK = [...new TextDecoder("windows-1252").decode(Uint8Array.from(BYTES))];
const X0 = 648, CW = 96, mid = (i) => X0 + (i + 0.5) * CW;
const LETTERS = []; // each letter, and the numbers it takes
for (let i = 0, b = 0; i < [...TEXT].length; i++) { const ch = [...TEXT][i], n = Buffer.byteLength(ch); LETTERS.push({ ch, b, n }); b += n; }
const E = LETTERS.find((l) => l.n > 1);
const R1 = 346, R2 = 436, R3 = 528, BH = 54; // the three rows
const CY = 636, CW2 = 560, CH = (CW2 * 26) / 112, LX = 440, RX = 1060; // the two prices

export default {
  id: "14",
  css: `
${miniCss("#s14")}${stripCss("#s14")}
#s14 .l { position: absolute; text-align: center; font: 500 52px/60px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: pre; }
#s14 .l.a { color: var(--link); font-weight: 700; }
#s14 .nb { position: absolute; top: ${R2}px; width: ${CW - 12}px; height: ${BH}px; box-sizing: border-box; background: var(--surface); border: 2px solid var(--ink); border-radius: 5px; text-align: center; font: 600 28px/${BH - 4}px "JetBrains Mono", monospace; color: var(--ink); }
#s14 .h { position: absolute; top: ${R2 - 5}px; height: ${BH + 10}px; box-sizing: border-box; border: 4px solid var(--link); border-radius: 8px; background: color-mix(in oklab, var(--link) 14%, transparent); }
#s14 .nm { position: absolute; left: 440px; font: italic var(--serif-w) 34px/34px var(--serif); color: var(--ink); white-space: nowrap; }
#s14 .ls { position: absolute; left: 440px; font: 500 18px/22px "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; }
#s14 .ls.a { color: var(--link); font-weight: 700; }
#s14 .ov { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--ink2); stroke-width: 1.8; }
#s14 .ov path, #s14 .ov rect { stroke-dasharray: 100 110; }
#s14 .ov .a { stroke: var(--link); stroke-width: 2.6; }
#s14 .wr { position: absolute; border-bottom: 5px solid var(--link); background: color-mix(in oklab, var(--link) 17%, transparent); transform-origin: 0 50%; }
#s14 .hole { position: absolute; left: ${RX}px; top: ${CY}px; width: ${CW2}px; height: ${CH}px; box-sizing: border-box; border: 2.5px dashed var(--con); border-radius: 4px; }
#s14 .ct { position: absolute; font: 500 19px/28px "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; }
#s14 .ct.s { color: var(--ink); font-weight: 600; }
`,
  html(ctx) {
    const p = `pathLength="100"`, f = (v) => v.toFixed(1);
    const cx = (l) => mid(l.b + (l.n - 1) / 2);
    const top = LETTERS.map((l, i) => (l.ch === " " ? "" : `<div class="l${l === E ? " a" : ""}" id="s14-a${i}" style="left:${f(cx(l) - 48)}px;width:96px;top:${R1}px">${l.ch}</div>`)).join("");
    const num = BYTES.map((b, i) => `<div class="nb" id="s14-n${i}" style="left:${f(mid(i) - (CW - 12) / 2)}px">${b}</div>`).join("");
    const back = BACK.map((c, i) => (c === " " ? "" : `<div class="l${i >= E.b && i < E.b + E.n ? " a" : ""}" id="s14-z${i}" style="left:${f(mid(i) - 48)}px;width:96px;top:${R3}px">${c}</div>`)).join("");
    const sp = LETTERS.find((l) => l.ch === " ").b; // the space, as a small open box
    const spc = (y) => `M${f(mid(sp) - 13)} ${y}v9h26v-9`;
    const down = LETTERS.map((l) => Array.from({ length: l.n }, (_, j) => `<path ${p} class="d1${l === E ? " a" : ""}" d="M${f(cx(l))} ${R1 + 62}L${f(mid(l.b + j))} ${R2 - 6}"/>`).join("")).join("");
    const up = BYTES.map((_, i) => `<path ${p} class="d2${i >= E.b && i < E.b + E.n ? " a" : ""}" d="M${f(mid(i))} ${R2 + BH + 6}V${R3 + 2}"/>`).join("");
    const s = CW2 / 112;
    return `${ctx.fig(ctx.seg.fig, "LOCAL RUN · CHROME 159, 2026")}
${mini("s14-m", { now: 3, done: [1, 2] })}
${strip("s14-s", 3, code(6, [["€", "bad", "s14-u"]]))}
<div class="nm" id="s14-k1" style="top:${R1 + 2}px">as written</div><div class="ls" id="s14-j1" style="top:${R1 + 38}px">list: UTF-8</div>
<div class="nm" id="s14-k2" style="top:${R2 - 1}px">in the file</div><div class="ls a" id="s14-j2" style="top:${R2 + 35}px">list: not named</div>
<div class="nm" id="s14-k3" style="top:${R3 + 2}px">as read back</div><div class="ls a" id="s14-j3" style="top:${R3 + 38}px">list: windows-1252</div>
${top}${num}<div class="h" id="s14-h" style="left:${f(mid(E.b) - CW / 2 + 1)}px;width:${f(CW * E.n - 2)}px"></div>${back}
<svg class="ov" viewBox="0 0 1920 1080"><path ${p} id="s14-sp1" d="${spc(R1 + 44)}"/><path ${p} id="s14-sp2" d="${spc(R3 + 44)}"/>${down}${up}</svg>
${screen(ctx, "s14-g", "chrome-meant-price", { x: LX, y: CY, w: CW2, crop: [0, 0, 112, 26], view: 112 })}
<div class="hole" id="s14-ho"></div>
${screen(ctx, "s14-w", "chrome-kettle-price", { x: RX, y: CY, w: CW2, crop: [0, 0, 112, 26], view: 112 })}
<div class="wr" id="s14-rg" style="left:${f(RX + 48.6 * s)}px;top:${f(CY + 4 * s)}px;width:${f(22.2 * s)}px;height:${f(17 * s)}px"></div>
<div class="ct s" id="s14-c0" style="left:${LX}px;top:${CY + CH + 24}px">List named: the price as meant.</div>
<div class="ct s" id="s14-c1" style="left:${RX}px;top:${CY + CH + 24}px">Our copy: no list named, and sent by a server.</div>
<div class="ct" id="s14-c2" style="left:${RX}px;top:${CY + CH + 51}px">Which old list: the reader's language settings decide.</div>
<div class="ct" id="s14-c3" style="left:${RX}px;top:${CY + CH + 78}px">Opened from a disk, Chrome guesses right.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    k.rise([$("#s14-m"), $("#s14-m-nm"), ...[1, 2, 3, 4, 5].map((i) => $("#s14-m-d" + i))], S + 0.02, { y: 18, dur: 0.45 });
    k.draw([$("#s14-m-ld")], S + 0.35, 0.4, 0);
    k.rise([$("#s14-s"), $("#s14-s-d")], S + 0.2, { y: 18, dur: 0.5 });
    // the letters, and the price as meant
    const a = w("file") - 0.1;
    k.rise([$("#s14-k1"), ...$$('[id^="s14-a"]')], a, { y: -16, dur: 0.35, stagger: 0.04 });
    k.draw([$("#s14-sp1")], a + 0.3, 0.2, 0);
    k.rise([$("#s14-g"), $("#s14-c0")], w("stores") - 0.1, { y: 18, dur: 0.5, stagger: 0.1 });
    // as numbers
    const n = w("letters") + 0.05;
    k.draw($$(".d1"), n, 0.2, 0.5);
    k.rise([$("#s14-k2"), ...$$('[id^="s14-n"]')], n + 0.08, { y: -12, dur: 0.3, stagger: 0.045 });
    k.rise($("#s14-j1"), w("list") - 0.15, { y: 8, dur: 0.4 });
    // the page never says which list
    tl.fromTo($("#s14-ho"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, w("stores") + 0.1); // our copy's place waits from the start
    k.rise($("#s14-j2"), w("never") - 0.1, { y: 8, dur: 0.4 });
    k.rise($("#s14-c1"), w("which") - 0.1, { y: 10, dur: 0.4 });
    // an old one: most letters come back the same
    const b = w("takes") - 0.1, e = $$('[id^="s14-z"]'), hot = e.filter((x) => x.classList.contains("a")), same = e.filter((x) => !x.classList.contains("a"));
    k.rise([$("#s14-k3"), $("#s14-j3")], b, { y: 8, dur: 0.4, stagger: 0.25 });
    k.draw($$(".d2:not(.a)"), b + 0.1, 0.2, 0.35);
    k.rise(same, b + 0.2, { y: -12, dur: 0.3, stagger: 0.045 });
    k.draw([$("#s14-sp2")], b + 0.5, 0.2, 0);
    k.rise($("#s14-c2"), w("old") + 0.1, { y: 10, dur: 0.4 });
    // and the euro sign does not
    const u = w("euro") - 0.1;
    tl.fromTo([$("#s14-u"), $("#s14-h")], { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, u);
    const v = w("turns") - 0.15;
    k.draw($$(".d2.a"), v, 0.25, 0.15);
    k.pop(hot, v + 0.12, { from: 0.4, dur: 0.4, stagger: 0.09 });
    tl.fromTo($("#s14-w"), { clipPath: "inset(-16px 103% -16px -16px)" }, { clipPath: "inset(-16px -3% -16px -16px)", duration: 0.5, ease: "power2.inOut" }, v + 0.1);
    const z = w("nonsense") - 0.05;
    k.strike([$("#s14-rg")], z, 0.35);
    k.counter(z + 0.1, seg.counter[0], 3, 0.5);
    tl.fromTo([$("#s14-s-d-f"), $("#s14-m-d3-f")], { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, z + 0.1);
    k.rise($("#s14-c3"), z - 0.25, { y: 10, dur: 0.35 });
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("letters") + 0.1, vol: 0.16 },
      { name: "tick", at: ctx.word("never"), vol: 0.16 },
      { name: "keys", at: ctx.word("takes"), vol: 0.1 },
      { name: "seal", at: ctx.word("nonsense"), vol: 0.26 },
    ];
  },
};
