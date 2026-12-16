// 19 · What nobody knows yet. The chart of frame 09 again, with the 2026 team's points read from
// its figure S13 (one test of words of the six they tried, Wikitext): the older models and the
// 2024 trend, drawn on past the last of them; then the newer models. Both groups top out at 16.7.

import { chart, chartCss, smallCss } from "./_parts.mjs";

const OLD = [[-0.076, 10.64], [-0.014, 13.99], [0.047, 11.21], [0.05, 11.59], [0.117, 12.15], [0.197, 13.15], [0.263, 11], [0.341, 15.56], [0.351, 13.5], [0.374, 15.97], [0.393, 16.22], [0.407, 16.32], [0.43, 15.99], [0.436, 15.71], [0.511, 16.37], [0.555, 16.65], [0.568, 16.48], [0.708, 16.57]];
const NEW = [[-0.066, 10.09], [-0.031, 8.31], [0.067, 7.49], [0.091, 10.81], [0.178, 12.31], [0.211, 13], [0.245, 13.98], [0.261, 14.61], [0.284, 14.08], [0.325, 14.33], [0.359, 15], [0.36, 11.93], [0.362, 11.65], [0.366, 16.21], [0.384, 14.85], [0.398, 15.13], [0.398, 12.75], [0.403, 14.91], [0.415, 15.69], [0.416, 15.18], [0.427, 13.21], [0.433, 15.58], [0.436, 14.62], [0.439, 12.95], [0.447, 14.73], [0.448, 16.66], [0.455, 16.25], [0.458, 16.35], [0.464, 14.93], [0.497, 15.27], [0.511, 16.38], [0.531, 15.21], [0.531, 14.64], [0.592, 16.2], [0.716, 16.23]];
const trend = (x) => 10.88 + 8.554 * (x + 0.096);
const C = { x: 182, y: 300, w: 1060, h: 470, x0: -0.12, x1: 0.98, max: 20 };
const c = chart(C);
const line = (a, b) => `M${c.X(a)} ${c.Y(trend(a)).toFixed(1)}L${c.X(b)} ${c.Y(trend(b)).toFixed(1)}`;

export default {
  id: "19",
  css: `${smallCss("#s19")}${chartCss("#s19")}
#s19 .over { position: absolute; inset: 0; overflow: visible; fill: none; }
#s19 .o { fill: var(--muted); stroke: var(--bg); stroke-width: 1.6; }
#s19 .nw { fill: var(--link); stroke: var(--bg); stroke-width: 1.6; }
#s19 .fit { stroke: var(--muted); stroke-width: 3; }
#s19 .beyond { stroke: var(--muted); stroke-width: 3; stroke-dasharray: 3 14; stroke-linecap: round; }
#s19 .top { stroke: var(--link); stroke-width: 3.6; stroke-dasharray: 100 110; }
#s19 .q { font: var(--display-w) 138px var(--display); fill: var(--link); stroke: none; }
#s19 .xl { font: 400 18px "JetBrains Mono", monospace; letter-spacing: 2px; fill: var(--muted); stroke: none; }
#s19 .arrow { stroke: var(--muted); stroke-width: 2; stroke-dasharray: 100 110; }
#s19 .hd { position: absolute; left: 136px; top: 212px; font: var(--display-w) 44px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s19 .lg { position: absolute; left: 1330px; display: flex; align-items: center; gap: 16px; font: italic var(--serif-w) 36px/1 var(--serif); color: var(--ink); white-space: nowrap; }
#s19 .lg b { font: var(--display-w) 92px/0.9 var(--display); font-variant-numeric: tabular-nums; }
#s19 .lg svg { width: 24px; height: 24px; overflow: visible; }
#s19 .su { position: absolute; left: 1330px; font: italic var(--serif-w) 30px/1.2 var(--serif); color: var(--ink2); white-space: nowrap; }`,
  html(ctx) {
    const dia = (x, y, r) => `M${x} ${y - r}l${r} ${r}l${-r} ${r}l${-r} ${-r}z`;
    return `${ctx.fig(14, "KOEPKE AND OTHERS, 2026 · ONE OF THE SIX TESTS OF WORDS THEY TRIED")}
<div class="hd" id="s19-h">One mark for each language model</div>
<svg class="over" viewBox="0 0 1920 1080">${c.grid}
  <text class="xl" x="${C.x + 12}" y="${C.y - 14}">SHARED WITH A PICTURE MODEL, IN A HUNDRED</text>
  <text class="xl" x="${C.x + 4}" y="${C.y + C.h + 36}">BETTER WITH WORDS</text><path class="arrow" pathLength="100" d="M${C.x + 246} ${C.y + C.h + 30}H${C.x + 330}M${C.x + 320} ${C.y + C.h + 24}l10 6l-10 6"/>
  <path class="fit" pathLength="100" d="${line(-0.11, 0.72)}"/><path class="beyond" id="s19-bey" d="${line(0.735, 0.975)}"/>
  ${OLD.map(([x, y]) => `<circle class="o" cx="${c.X(x)}" cy="${c.Y(y)}" r="9"/>`).join("")}
  ${NEW.map(([x, y]) => `<path class="nw" d="${dia(c.X(x), c.Y(y), 10.5)}"/>`).join("")}
  <path class="top" pathLength="100" d="M${c.X(0.43)} ${c.Y(16.7)}H${c.X(0.975)}"/>
  <text class="q" id="s19-q" x="${c.X(0.845)}" y="${c.Y(10) - 14}">?</text>
</svg>
<div class="lg" id="s19-l1" style="top:290px"><b style="color:var(--ink2)">16.7</b><span>at best</span></div>
<div class="su" id="s19-s1" style="top:384px"><svg width="20" height="20" style="vertical-align:-2px;margin-right:12px;overflow:visible"><circle cx="10" cy="10" r="10" style="fill:var(--muted)"/></svg>18 older models</div>
<div class="lg" id="s19-l2" style="top:470px"><b style="color:var(--link)">16.7</b><span>at best</span></div>
<div class="su" id="s19-s2" style="top:564px"><svg width="20" height="20" style="vertical-align:-2px;margin-right:12px;overflow:visible"><path d="${dia(10, 10, 12)}" style="fill:var(--link)"/></svg>35 newer ones</div>
<div class="small" id="s19-p" style="left:1330px;top:664px">ON SIX TESTS OF WORDS,<br>THE OLD TREND HOLDS IN PART<br>ON TWO (THIS IS ONE),<br>AND NOT ON FOUR.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    k.draw($$(".cgrid path"), S + 0.02, 0.6, 0.3);
    k.fade($$(".cgrid text, .xl, #s19-h"), S + 0.15, 0.4);
    k.draw($$(".arrow"), S + 0.4, 0.4, 0);
    const marks = (sel, at, st) => tl.fromTo($$(sel), { opacity: 0, scale: 0, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)", stagger: st }, at);
    // the older models, and the line through them
    marks(".o", S + 0.3, 0.035);
    k.rise($$("#s19-l1, #s19-s1"), S + 0.5, { y: 10, dur: 0.4, stagger: 0.08 });
    k.fade($("#s19-p"), S + 0.8, 0.5);
    k.draw($$(".fit"), w("bigger") + 0.1, 0.8, 0, "power2.inOut");
    tl.fromTo($("#s19-bey"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, w("more") - 0.1);
    tl.fromTo($("#s19-q"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, w("Nobody") - 0.1);
    // the newest ones
    marks(".nw", w("newest") - 0.25, 0.022);
    k.rise($$("#s19-l2, #s19-s2"), w("ones") - 0.15, { y: 10, dur: 0.4, stagger: 0.08 });
    // levelling off
    k.draw($$(".top"), w("seems") - 0.1, 1.1, 0, "power2.inOut");
  },
  sfx(ctx) {
    return [
      { name: "bell", at: ctx.word("Nobody"), vol: 0.14 },
      { name: "keys", at: ctx.word("newest") - 0.2, vol: 0.14 },
      { name: "pencil", at: ctx.word("seems"), vol: 0.18 },
    ];
  },
};
