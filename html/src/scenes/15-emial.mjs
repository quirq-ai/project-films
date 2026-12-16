// 15 · A typo becomes a plain text field. Mistake 4, line 8. The twenty-two words the browser knows
// for this attribute (source, line 50508), none of them "emial", and where any other word ends up.
// Then the real form in Chrome: five real stills of "hello" going in, the answer, and what the lab's
// server was sent (lab 6). Number 4 is dealt with.

import { FILE, code, mini, miniCss, strip, stripCss } from "./_page.mjs";

const KNOWN = "hidden text search tel url email password date month week time datetime-local number range color checkbox radio file submit image reset button".split(" ");
if (KNOWN.length !== 22) throw new Error("twenty-two words");
const LINE = `... ${FILE[7].match(/<input[^>]*>/)[0]} ...`;
const X = 440, W = 1360, CH = 14.4, PAD = 14, GAP = 12, ROW = [380, 432, 484], RH = 42;
const CHIPS = [];
{ let x = X, r = 0; for (const w of KNOWN) { const cw = w.length * CH + 2 * PAD; if (x + cw > X + W) { x = X; r++; } CHIPS.push({ w, x, y: ROW[r], cw }); x += cw + GAP; } }
const LAST = CHIPS[CHIPS.length - 1], OX = LAST.x + LAST.cw + 60;
const FY = 552, K = W / 290; // the form, and its scale against the page
const FLD = { x: X + 50.2 * K, y: FY + 9.9 * K, w: 153 * K, h: 21 * K };

export default {
  id: "15",
  css: `
${miniCss("#s15")}${stripCss("#s15")}
#s15 .hd { position: absolute; left: ${X}px; top: 346px; font: 500 19px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink2); white-space: nowrap; }
#s15 .hd b { color: var(--ink); font-weight: 700; }
#s15 .ch { position: absolute; height: ${RH}px; box-sizing: border-box; border: 2px solid var(--con); border-radius: 5px; background: var(--surface); text-align: center; font: 500 24px/${RH - 5}px "JetBrains Mono", monospace; color: var(--ink); }
#s15 .hit { position: absolute; height: ${RH + 8}px; box-sizing: border-box; border: 3.5px solid var(--link); border-radius: 8px; background: color-mix(in oklab, var(--link) 14%, transparent); }
#s15 .hit.k { border-color: var(--ink); background: none; }
#s15 .ot { position: absolute; left: ${OX}px; top: ${ROW[2] - 4}px; font: italic var(--serif-w) 38px/${RH + 6}px var(--serif); color: var(--link); white-space: nowrap; }
#s15 .ot b { font: 700 27px/1 "JetBrains Mono", monospace; padding-left: 10px; }
#s15 .fm { position: absolute; left: ${X}px; top: ${FY}px; width: ${W}px; height: ${(42 * K).toFixed(1)}px; }
#s15 .fm img { position: absolute; left: 0; top: 0; width: 100%; height: auto; }
#s15 .rg { position: absolute; left: ${(FLD.x - 1).toFixed(1)}px; top: ${FLD.y.toFixed(1)}px; width: ${(FLD.w + 2).toFixed(1)}px; height: ${(FLD.h + 12).toFixed(1)}px; box-sizing: border-box; border-bottom: 7px solid #2a52c4; background: rgba(42,82,196,.16); transform-origin: 0 50%; }
#s15 .tp { position: absolute; left: ${(FLD.x + FLD.w - 250).toFixed(1)}px; width: 250px; top: ${(FLD.y - 42).toFixed(1)}px; text-align: right; font: 700 22px/1 "JetBrains Mono", monospace; color: var(--link); white-space: nowrap; }
#s15 .sn { position: absolute; left: ${X}px; top: 778px; width: 190px; height: 90px; }
#s15 .sn img { position: absolute; left: 0; top: 0; width: 100%; height: auto; }
#s15 .rq { position: absolute; left: 664px; top: 780px; font: 500 19px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink2); white-space: nowrap; }
#s15 .gt { position: absolute; left: 662px; top: 814px; font: 600 34px/1.2 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s15 .gt b { color: var(--link); font-weight: 700; }
#s15 .nt { position: absolute; left: 1262px; top: 776px; font: 500 19px/30px "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; }
#s15 .nt b { color: var(--ink); font-weight: 600; }
`,
  html(ctx) {
    const f = (v) => v.toFixed(1);
    const chips = CHIPS.map((c, i) => `<div class="ch" id="s15-c${i}" style="left:${f(c.x)}px;top:${c.y}px;width:${f(c.cw)}px">${c.w}</div>`).join("");
    const hit = (n, cls) => { const c = CHIPS.find((x) => x.w === n); return `<div class="hit ${cls}" id="s15-h-${n}" style="left:${f(c.x - 4)}px;top:${c.y - 4}px;width:${f(c.cw + 8)}px"></div>`; };
    return `${ctx.fig(ctx.seg.fig, "LOCAL RUN · CHROME 159, 2026")}
${mini("s15-m", { now: 4, done: [1, 2, 3] })}
${strip("s15-s", 4, code(LINE, [["emial", "bad", "s15-u"]]))}
<div class="hd" id="s15-hd">the <b>22 words</b> a browser knows for <b>type</b></div>
${chips}${hit("email", "k")}${hit("text", "")}
<div class="ot" id="s15-ot">any other word becomes<b>text</b></div>
<div class="mount fm" id="s15-f"><div class="shot">${[0, 1, 2, 3, 4, 5, 6].map((i) => `<img id="s15-f${i}" src="${ctx.capture(`form-${i}.png`)}" alt=""/>`).join("")}</div></div>
<div class="rg" id="s15-rg"></div><div class="tp" id="s15-tp">plain text</div>
<div class="mount sn" id="s15-sn"><div class="shot"><img src="${ctx.capture("form-sent.png")}" alt=""/></div></div>
<div class="rq" id="s15-rq">what the shop is sent</div><div class="gt" id="s15-gt">GET /notify?email=<b>hello</b></div>
<div class="nt" id="s15-nt"><b>Spelled right, Chrome sends nothing:</b><br>"'hello' is missing an '@'."</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const on = (s, at, d = 0.25) => tl.fromTo($(s), { opacity: 0 }, { opacity: 1, duration: d, ease: "none" }, at);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    // the file sheet is there from the frame before, and stands still
    k.draw([$("#s15-m-ld")], S + 0.3, 0.4, 0);
    k.rise([$("#s15-s"), $("#s15-s-d")], S + 0.15, { y: 18, dur: 0.5 });
    // twenty-two words, and none of them is this one
    const c = Array.from({ length: 22 }, (_, i) => $("#s15-c" + i));
    k.rise([$("#s15-hd"), ...c], S + 0.2, { y: 12, dur: 0.3, stagger: 0.03 });
    on("#s15-u", w("word") - 0.05);
    tl.fromTo(c, { opacity: 1 }, { opacity: 0.4, duration: 0.2, ease: "none", stagger: (w("know") - w("browser") + 0.1) / 22, immediateRender: false }, w("browser") + 0.05);
    k.rise($("#s15-ot"), w("default") - 0.2, { y: 12, dur: 0.45 });
    // the real field
    k.rise($("#s15-f"), S + 0.55, { y: 26, dur: 0.6 });
    on("#s15-h-email", w("misspelled") - 0.05);
    tl.fromTo(c[5], { opacity: 0.4 }, { opacity: 1, duration: 0.2, ease: "none", immediateRender: false }, w("misspelled") - 0.05);
    const p = w("plain") - 0.08;
    on("#s15-h-text", p);
    tl.fromTo(c[1], { opacity: 0.4 }, { opacity: 1, duration: 0.2, ease: "none", immediateRender: false }, p);
    k.strike([$("#s15-rg")], p + 0.1, 0.4);
    k.rise($("#s15-tp"), p + 0.25, { y: 8, dur: 0.35 }); // it stays: that is what the field is
    // hello, letter by letter
    const t = w("takes") - 0.42;
    tl.fromTo($("#s15-rg"), { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none", immediateRender: false }, t - 0.12);
    for (let i = 1; i <= 6; i++) tl.fromTo($("#s15-f" + i), { opacity: 0 }, { opacity: 1, duration: 0.02, ease: "none" }, t + (i === 1 ? 0 : 0.04 + (i === 5 ? 6 : i) * 0.1)); // the two l's land together
    // anything
    const a = w("anything") + 0.1;
    k.rise($("#s15-sn"), a, { y: 18, dur: 0.4 });
    k.rise([$("#s15-rq"), $("#s15-gt")], a + 0.08, { y: 14, dur: 0.4, stagger: 0.06 });
    k.counter(a, seg.counter[0], 4, 0.5);
    tl.fromTo([$("#s15-s-d-f"), $("#s15-m-d4-f")], { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, a);
    k.rise($("#s15-nt"), a + 0.25, { y: 10, dur: 0.35 });
  },
  sfx(ctx) {
    const t = ctx.word("takes") - 0.42;
    return [
      { name: "tick", at: ctx.word("default"), vol: 0.16 },
      { name: "tick", at: ctx.word("plain"), vol: 0.12 },
      { name: "keys", at: t + 0.2, vol: 0.2 },
      { name: "seal", at: ctx.word("anything") + 0.15, vol: 0.2 },
    ];
  },
};
