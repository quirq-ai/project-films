// 09 · Not just emoji. The 2024 paper ran this test on pictures from Wikipedia and their captions.
// The twelve dots are read from its figure 3 (the panel for a picture-only model, DINOv2), each a
// language model, BLOOM 0.56B first and LLaMA 65B last. The hundred places say what "at best" is.

import { chart, chartCss, draw, hundred, hundredCss, smallCss, thingCss } from "./_parts.mjs";

const PTS = [[0.028, 10.37], [0.136, 11.17], [0.16, 11.6], [0.191, 11.87], [0.242, 13.12], [0.361, 15.53], [0.386, 16.21], [0.408, 16.23], [0.408, 16.24], [0.434, 16.12], [0.468, 16.46], [0.489, 16.49]];
const C = { x: 712, y: 292, w: 548, h: 440, x0: 0, x1: 0.52, max: 20 };
const c = chart(C);
const n = PTS.length, mx = PTS.reduce((s, p) => s + p[0], 0) / n, my = PTS.reduce((s, p) => s + p[1], 0) / n;
const m = PTS.reduce((s, p) => s + (p[0] - mx) * (p[1] - my), 0) / PTS.reduce((s, p) => s + (p[0] - mx) ** 2, 0);
const at = (x) => my + m * (x - mx);
const CARDS = [["violin", "A violin,<br>seen from the front", 148, 35], ["trumpet", "A trumpet<br>with three valves", 160, null], ["skiboot", "Boots and skis,<br>ready for the snow", 150, null]];

export default {
  id: "09",
  css: `${thingCss("#s09")}${smallCss("#s09")}${hundredCss("#s09")}${chartCss("#s09")}
#s09 .over { position: absolute; inset: 0; overflow: visible; fill: none; }
#s09 .card { position: absolute; left: 120px; width: 470px; height: 178px; border: 2px solid var(--con); border-radius: 4px; background: var(--surface); }
#s09 .card .ph { position: absolute; left: 10px; top: 10px; width: 176px; height: 154px; border: 1.6px solid var(--con); background: var(--bg); overflow: hidden; }
#s09 .card .ph svg { position: absolute; left: 0; top: 0; overflow: visible; }
#s09 .card p { position: absolute; left: 208px; top: 0; height: 174px; display: grid; align-content: center; font: italic var(--serif-w) 31px/1.16 var(--serif); color: var(--ink); white-space: nowrap; }
#s09 .card u { position: absolute; left: 208px; height: 2px; background: var(--con); transform-origin: 0 50%; }
#s09 .pt { fill: var(--ink); stroke: var(--bg); stroke-width: 2; }
#s09 .pt.last { fill: var(--link); }
#s09 .hd { position: absolute; font: var(--display-w) 40px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s09 .lbl { font: 500 18px "JetBrains Mono", monospace; fill: var(--ink2); stroke: none; letter-spacing: .5px; }
#s09 .xl { font: 400 18px "JetBrains Mono", monospace; letter-spacing: 2px; fill: var(--muted); stroke: none; }
#s09 .arrow { stroke: var(--muted); stroke-width: 2; fill: none; stroke-dasharray: 100 110; }
#s09 .best { position: absolute; left: 1400px; top: 214px; display: flex; align-items: baseline; gap: 18px; white-space: nowrap; }
#s09 .best b { font: var(--display-w) 150px/0.8 var(--display); color: var(--link); }
#s09 .best i { font: italic var(--serif-w) 38px/1 var(--serif); color: var(--ink2); }`,
  html(ctx) {
    const last = PTS[n - 1], first = PTS[0];
    return `${ctx.fig(6, "FROM THE 2024 PAPER · HUH, CHEUNG, WANG, ISOLA · 1,024 WIKIPEDIA IMAGES AND CAPTIONS")}
<div class="small" id="s09-eg" style="left:120px;top:222px">PICTURE AND CAPTION: THREE EXAMPLES</div>
${CARDS.map(([d, t, fit, rot], i) => `<div class="card" style="top:${262 + i * 196}px"><div class="ph"><svg width="176" height="154">${draw(d, { x: 88, y: 77, fit, ...(rot === null ? {} : { rot }), sw: 2.2 })}</svg></div><u style="top:72px;width:214px"></u><u style="top:108px;width:150px"></u><p>${t}</p></div>`).join("")}
<div class="hd" id="s09-h1" style="left:${C.x - 46}px;top:210px">One dot for each language model</div>
<svg class="over" viewBox="0 0 1920 1080">${c.grid}
  <path class="fit" pathLength="100" d="M${c.X(0.005)} ${c.Y(at(0.005))}L${c.X(0.515)} ${c.Y(at(0.515))}"/>
  ${PTS.map(([x, y], i) => `<circle class="pt${i === n - 1 ? " last" : ""}" cx="${c.X(x)}" cy="${c.Y(y)}" r="9"/>`).join("")}
  <g id="s09-names"><text class="lbl" x="${c.X(first[0]) - 8}" y="${c.Y(first[1]) + 38}">BLOOM 0.56B</text><text class="lbl" x="${c.X(last[0]) + 20}" y="${c.Y(last[1]) + 7}">LLAMA 65B</text></g>
  <text class="xl" id="s09-xl" x="${C.x + 4}" y="${C.y + C.h + 34}">BETTER WITH WORDS</text><path class="arrow" pathLength="100" d="M${C.x + 246} ${C.y + C.h + 28}H${C.x + 330}M${C.x + 320} ${C.y + C.h + 22}l10 6l-10 6"/>
  <text class="xl" id="s09-yl" x="${C.x + 12}" y="${C.y - 14}">SHARED WITH A PICTURE MODEL, IN A HUNDRED</text>
</svg>
<div class="best" id="s09-best"><b>16</b><i>in a hundred</i></div>
<div id="s09-g" style="position:absolute;left:1400px;top:352px;width:400px;height:400px">${hundred(16, 400)}</div>
<div class="small" id="s09-p1" style="left:666px;top:806px">THAT PICTURE MODEL NEVER SAW A CAPTION. ONE THAT LEARNED FROM THEM REACHES ABOUT 20.</div>
<div class="small" id="s09-p2" style="left:666px;top:838px">CHECKED AGAIN IN 2026: ALL 204 PAIRS OF MODELS DID BETTER THAN SHUFFLED ONES.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    // the empty places: three cards, a chart, a hundred places
    tl.fromTo($$(".card"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out", stagger: 0.1 }, S + 0.1);
    k.strike($$(".card u"), S + 0.5, 0.4, 0.05);
    k.draw($$(".cgrid path"), S + 0.4, 0.8, 0.4);
    k.fade($$(".cgrid text"), S + 0.7, 0.5);
    k.fade($$("#s09-h1"), S + 0.6, 0.5);
    tl.fromTo($("#s09-g .b"), { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "none" }, S + 0.5);
    // images from Wikipedia and their captions
    k.fade($("#s09-eg"), w("images") - 0.4, 0.4);
    $$(".card .th").forEach((g, i) => {
      tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, w("images") - 0.25 + i * 0.22);
      k.draw([...g.querySelectorAll("path")], w("images") - 0.25 + i * 0.22, 0.6, 0.5);
    });
    tl.fromTo($$(".card u"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none" }, w("their") - 0.1);
    k.rise($$(".card p"), w("their"), { y: 10, dur: 0.4, stagger: 0.16 });
    // the better with words, the more it agreed
    k.fade($$("#s09-xl, #s09-yl"), w("better") - 0.4, 0.4);
    k.draw($$(".arrow"), w("better") - 0.2, 0.5, 0);
    tl.fromTo($$(".pt"), { opacity: 0, scale: 0, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(2)", stagger: 0.12 }, w("better"));
    k.fade($$("#s09-names"), w("words") + 0.1, 0.4);
    k.draw($$(".fit"), w("more") - 0.1, 1.2, 0, "power2.inOut");
    // at best, sixteen in a hundred
    k.fade($$("#s09-p1, #s09-p2"), w("ones") + 0.2, 0.5);
    tl.fromTo($$("#s09-g .f"), { opacity: 0, scale: 0.4, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.3, ease: "power2.out", stagger: 0.045 }, w("best") + 0.1);
    k.rise($("#s09-best"), w("sixteen") - 0.1, { y: 18, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("images") - 0.2, vol: 0.18 },
      { name: "keys", at: ctx.word("better"), vol: 0.16 },
      { name: "seal", at: ctx.word("sixteen"), vol: 0.2 },
    ];
  },
};
