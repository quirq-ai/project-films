// 06 · So ask for a description. Close on the left half of the bench: the helper looks at the whole
// photo, the hidden piece is marked where the card will lie, and eight numbers come out on a card
// of the same size. The cup goes in; the leaves are struck.

import { B, NEAR, benchCss, benchSvg, hidden, leftHtml } from "./_bench.mjs";

const { PL, u, LL } = B, P = (a, b) => `${(PL.x + a * u).toFixed(1)},${(PL.y + b * u).toFixed(1)}`;

export default {
  id: "06",
  css: `${benchCss("#s06")}
#s06 .hd { fill: none; stroke: var(--link); stroke-width: 2; stroke-dasharray: 6 5; }
#s06 .x { stroke: var(--ink); stroke-width: 2.4; fill: none; stroke-dasharray: 100 110; stroke-linecap: round; }
#s06 .bn .it { font-size: 21px; }
#s06 .sm { left: 260px; width: 1400px; top: 844px; text-align: center; font-size: 24px; }
`,
  html(ctx) {
    return `${ctx.fig(3, "EXAMPLE · THE NUMBERS ARE FROM THE LOCAL RUN")}
<div class="bn" id="s06-bn" style="transform:translate(${NEAR.x}px,${NEAR.y}px) scale(${NEAR.s})">
${leftHtml("s06")}
${benchSvg(`<rect class="out" id="s06-all" pathLength="100" x="${PL.x - 6.5}" y="${PL.y - 6.5}" width="${32 * u + 13}" height="${32 * u + 13}" rx="3"/><g id="s06-hd"><rect class="hd" x="${hidden.x}" y="${hidden.y}" width="${hidden.w}" height="${hidden.h}" rx="5"/></g><path class="out" id="s06-keep" pathLength="100" d="M${P(16, 26.9)}C${P(21, 36)} ${LL.x + LL.w / 2 - 190},620 ${LL.x + LL.w / 2 - 24},620Q${LL.x + LL.w / 2},620 ${LL.x + LL.w / 2},600V${LL.y + LL.h + 9}M${LL.x + LL.w / 2 - 9},${LL.y + LL.h + 20}L${LL.x + LL.w / 2},${LL.y + LL.h + 9}L${LL.x + LL.w / 2 + 9},${LL.y + LL.h + 20}"/><path class="x" id="s06-x" pathLength="100" d="M${P(3.4, 1.4)}L${P(28.6, 14.6)}M${P(28.6, 1.4)}L${P(3.4, 14.6)}"/>`)}
<div class="lab ctr" id="s06-h" style="left:${LL.x - 20}px;width:${LL.w + 40}px;top:278px">A DESCRIPTION</div>
<div class="it blue" id="s06-k" style="left:560px;top:560px">the cup, kept</div>
<div class="it" id="s06-l" style="left:${PL.x - 6}px;top:266px">the leaves, skipped</div>
</div>
<div class="src sm" id="s06-s">Here, eight. V-JEPA 2’s largest model: 1,408 for each small square of a picture.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    // photo, helper and an empty card, all there in the first second
    tl.fromTo($("#s06-PL"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.02);
    tl.fromTo($("#s06-ML"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S + 0.12);
    k.draw(Array.from($("#s06-ML").querySelectorAll("path,rect,circle")), S + 0.12, 0.6, 0.5);
    tl.fromTo($("#s06-LL"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.4);
    k.draw([$("#s06-goL")], S + 0.8, 0.35, 0);
    k.rise($("#s06-h"), w("description") - 0.1, { y: 8, dur: 0.45 });
    // the helper sees everything
    k.rise($("#s06-tL"), w("helper") - 0.1, { y: 8, dur: 0.45 });
    k.draw([$("#s06-rL1"), $("#s06-rL2")], w("sees") - 0.05, 0.5, 0.05);
    k.fade($("#s06-coL"), w("sees") + 0.2, 0.6);
    k.draw([$("#s06-all")], w("whole") - 0.05, 0.7, 0);
    k.fade($("#s06-hd"), w("hidden") - 0.1, 0.4);
    // eight numbers, one after another, over "a list of numbers"
    const n0 = w("as") - 0.1, n1 = w("numbers") + 0.25;
    for (let i = 0; i < 8; i++) tl.fromTo($("#s06-LL-" + i), { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, n0 + ((n1 - n0) * i) / 8);
    // the cup goes in, the leaves do not
    k.draw([$("#s06-keep")], w("keep") - 0.05, 0.8, 0);
    k.rise($("#s06-k"), w("cup") - 0.1, { y: 8, dur: 0.45 });
    k.draw([$("#s06-x")], w("skip") - 0.05, 0.6, 0);
    k.rise($("#s06-l"), w("leaves") - 0.15, { y: 8, dur: 0.45 });
    k.rise($("#s06-s"), w("as"), { y: 8, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("as"), vol: 0.2 },
      { name: "tick", at: ctx.word("cup"), vol: 0.18 },
      { name: "pencil", at: ctx.word("skip"), vol: 0.18 },
    ];
  },
};
