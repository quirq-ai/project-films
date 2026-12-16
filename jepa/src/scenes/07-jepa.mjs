// 07 · Guess the list, draw nothing. The camera steps back: across the bench the machine sees the
// same photo with the card on, and guesses the helper's list. The gaps between the two lists are the
// score. Then the name, what it stands for, and how the two ways compared on real photos.

import { B, ERR, KEY, NEAR, SAID, benchCss, benchSvg, leftHtml, rightHtml } from "./_bench.mjs";

const { LL, LR } = B, row = (i) => LL.y + 5 + ((LL.h - 10) / 8) * (i + 0.5);

export default {
  id: "07",
  css: `${benchCss("#s07")}
#s07 .gap { stroke: var(--link); stroke-width: 9; }
#s07 .tie { stroke: var(--line); stroke-width: 1.4; }
#s07 .er { left: 860px; width: 200px; top: 586px; font-size: 50px; line-height: 1; color: var(--link); text-align: center; }
#s07 .nm { left: 124px; top: 660px; font-size: 204px; line-height: 1; letter-spacing: 0.01em; }
#s07 .fu { left: 536px; top: 716px; font-size: 40px; line-height: 1.16; }
#s07 .em { left: 538px; top: 818px; font-size: 24px; white-space: nowrap; }
#s07 .tb { position: absolute; left: 1190px; top: 706px; width: 612px; }
#s07 .tb .rw { position: relative; height: 44px; font: var(--serif-w) 26px/44px var(--serif); color: var(--ink2); }
#s07 .tb .rw i { position: absolute; left: 254px; top: 13px; height: 18px; background: var(--ink2); opacity: .5; transform-origin: 0 50%; }
#s07 .tb .rw.a i { background: var(--link); opacity: .85; }
#s07 .tb .rw b { position: absolute; top: 0; font: 500 25px/44px "JetBrains Mono", monospace; color: var(--ink); }
#s07 .tb .ft { font: var(--serif-w) 22px/1.3 var(--serif); color: var(--muted); margin-top: 8px; }
`,
  html(ctx) {
    const bar = (v) => Math.round(v * 3.9);
    return `${ctx.fig(4, "EXAMPLE · THE NUMBERS ARE FROM THE LOCAL RUN")}
<div class="bn" id="s07-bn">
${leftHtml("s07")}${rightHtml("s07")}
<div class="lab ctr" id="s07-h1" style="left:${LL.x - 20}px;width:${LL.w + 40}px;top:278px">A DESCRIPTION</div>
<div class="lab ctr" id="s07-h2" style="left:${LR.x - 20}px;width:${LR.w + 40}px;top:278px">THE GUESS</div>
${benchSvg(`<g id="s07-ties">${KEY.map((_, i) => `<line class="tie" x1="${LL.x + LL.w + 4}" x2="${LR.x - 4}" y1="${row(i)}" y2="${row(i)}"/>`).join("")}</g>${KEY.map((v, i) => { const d = Math.max(1.5, Math.abs(v - SAID[i]) * 620); return `<line class="gap" id="s07-g${i}" x1="${960 - d / 2}" x2="${960 + d / 2}" y1="${row(i)}" y2="${row(i)}"/>`; }).join("")}`)}
<div class="dis er" id="s07-er">${ERR.toFixed(4)}</div><div class="lab ctr" id="s07-el" style="left:810px;width:300px;top:642px">THE ERROR</div>
</div>
<div class="dis nm" id="s07-nm">JEPA</div>
<div class="it fu" id="s07-fu">Joint-Embedding<br>Predictive Architecture</div>
<div class="src em" id="s07-em">an embedding: a picture as a list of numbers</div>
<div class="tb" id="s07-tb"><div class="rw a">guess the description<i style="width:${bar(66.9)}px"></i><b style="left:${254 + bar(66.9) + 14}px">66.9</b></div><div class="rw">guess the pixels<i style="width:${bar(40.7)}px"></i><b style="left:${254 + bar(40.7) + 14}px">40.7</b></div><div class="ft">% of photos named right, from 1% of labels.<br>ImageNet: I-JEPA, 2023, Table 7.</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const near = { scale: 1.72, x: 960 - 519.5 * 1.72, y: 516 - 440 * 1.72 }, name = w("Nothing") - 0.1;
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    // the camera steps back from the helper's half to the whole bench, then makes room for the name
    tl.fromTo($("#s07-bn"), { ...near }, { scale: 1, x: 0, y: 36, duration: 1.25, ease: "power3.inOut" }, S);
    tl.fromTo($("#s07-bn"), { y: 36 }, { y: -52, duration: 0.8, ease: "power3.inOut", immediateRender: false }, name - 0.25);
    k.draw([$("#s07-goL")], S - 0.02, 0.02, 0);
    // the right half: the same photo, covered, and the machine
    tl.fromTo([$("#s07-PR"), $("#s07-cR")], { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, S + 0.3);
    tl.fromTo([$("#s07-MR"), $("#s07-tR")], { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, S + 0.35);
    k.draw(Array.from($("#s07-MR").querySelectorAll("path,rect,circle")), S + 0.35, 0.6, 0.5);
    tl.fromTo($("#s07-LR"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, S + 0.7);
    k.draw([$("#s07-rR1"), $("#s07-rR2")], w("only") - 0.1, 0.5, 0.05);
    k.fade($("#s07-coR"), w("only") + 0.15, 0.5);
    k.rise($("#s07-h2"), w("guesses") - 0.1, { y: 8, dur: 0.4 });
    k.draw([$("#s07-goR")], w("guesses") - 0.1, 0.35, 0);
    const n0 = w("guesses"), n1 = w("list") + 0.35;
    for (let i = 0; i < 8; i++) tl.fromTo($("#s07-LR-" + i), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, n0 + ((n1 - n0) * i) / 8);
    // the gaps are the score
    k.fade($("#s07-ties"), w("closer") - 0.1, 0.4);
    for (let i = 0; i < 8; i++) tl.fromTo($("#s07-g" + i), { scaleX: 0, transformOrigin: "50% 50%" }, { scaleX: 1, duration: 0.4, ease: "power3.out" }, w("closer") + 0.1 + i * 0.07);
    k.rise($("#s07-er"), w("score") - 0.15, { y: 10, dur: 0.45 });
    k.rise($("#s07-el"), w("score"), { y: 8, dur: 0.45 });
    k.pulseMeter(w("Nothing") - 0.1, 2.0);
    // the name
    tl.fromTo($("#s07-nm"), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, w("JEPA") - 0.3);
    k.rise($("#s07-fu"), w("JEPA") + 0.05, { y: 16, dur: 0.55 });
    k.rise($("#s07-em"), w("JEPA") + 0.2, { y: 10, dur: 0.5 });
    k.rise($("#s07-tb"), w("Nothing") + 0.02, { y: 14, dur: 0.55 });
    tl.fromTo([$("#s07-tb .rw.a i"), $("#s07-tb .rw:nth-child(2) i")], { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: "power3.out", stagger: 0.1 }, w("Nothing") + 0.25);
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("guesses"), vol: 0.18 },
      { name: "tick", at: ctx.word("score"), vol: 0.2 },
      { name: "seal", at: ctx.word("JEPA") - 0.05, vol: 0.28 },
    ];
  },
};
