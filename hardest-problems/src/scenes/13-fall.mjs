// 13 · The if goes out. The same map at night (FIG. 10). Two marks change in September and
// October. In November the dots that stand on Riemann's own guess light up, from the middle out;
// in December the ones that stand on the wider form, with most of abc's. The rim stays dark.
// Then Hooley's own dot. Who did what stands beside it in one size, with dates.
import { LEFT } from "./11-flood.mjs";
import { SEVEN, at as place, mapCss, mapHtml, withMap } from "./_map.mjs";
import { typeCss } from "./_type.mjs";

const X = 1262, [vx, vy] = place(LEFT, SEVEN.x, SEVEN.y);
const DATES = [[204, "it row", "8 SEP"], [240, "it row", "26 OCT"], [290, "cr", "20 NOV 2026"], [464, "cr", "12 DEC 2026"]];
const dates = (l) => DATES.map(([y, c, t], i) => `<div class="${c} dt ${l}" id="s13-${l}${i}" style="top:${y}px"><span class="${c === "cr" ? "lab d" : ""}" data-layout-allow-overlap>${t}</span></div>`).join("\n");
const block = (id, y, date, title, who, cert) => `<div class="cr" id="${id}" style="top:${y}px"><span class="lab d">${date}</span><b>${title}</b><i>${who}</i><u>${cert}</u></div>`;
export default {
  id: "13",
  css: `${mapCss("#s13", { right: [1180, 1244] })}${typeCss("#s13")}
#s13 .K-names text:nth-of-type(2), #s13 .K-names text:nth-of-type(8), #s13 .K-names text:nth-of-type(9) { visibility: hidden; }
#s13 .row { left: ${X}px; font-size: 26px; }
#s13 .row span { display: inline-block; width: 92px; font: 500 19px/1 "JetBrains Mono", monospace; letter-spacing: 1px; font-style: normal; color: var(--link); }
#s13 .cr { position: absolute; left: ${X}px; width: 560px; }
#s13 .cr .d { position: static; display: block; font-size: 19px; letter-spacing: 2px; color: var(--link); }
#s13 .cr b { display: block; margin-top: 7px; font: normal var(--display-w) 46px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s13 .cr i { display: block; margin-top: 9px; font: italic var(--serif-w) 26px/1.2 var(--serif); color: var(--ink); white-space: nowrap; }
#s13 .cr u { display: block; margin-top: 4px; font: italic var(--serif-w) 23px/1.22 var(--serif); color: var(--ink2); text-decoration: none; white-space: nowrap; }
#s13 .grey span, #s13 .grey .d { color: var(--muted); }
#s13 .row:not(.dt) span, #s13 .cr:not(.dt) .d { visibility: hidden; }
#s13 .also { left: ${X}px; top: 622px; font-size: 21px; line-height: 1.26; }
#s13 .iff { left: ${X}px; top: 692px; font-size: 25px; }
#s13 .iff u { position: absolute; left: -6px; right: -6px; top: 16px; height: 3px; background: var(--link); transform-origin: 0 50%; }
#s13 .fin { left: ${X - 1}px; top: 725px; font-size: 43px; color: var(--link); }
#s13 .fin.w { color: var(--muted); }
#s13 .exp { left: ${X}px; top: 784px; font-size: 21px; line-height: 1.3; }
#s13 .leg { left: 120px; top: 846px; }
#s13 .leg b { display: inline-block; width: 13px; height: 13px; margin: 0 10px 0 2px; border-radius: 50%; background: var(--link); }
#s13 .dots .hl { font-size: 27px; }
#s13 .dots .cut { stroke: var(--link); stroke-width: 3; stroke-dasharray: 100 110; }
#s13 .dots .rim { font-size: 25px; fill: var(--ink2); }
`,
  html(ctx) {
    const all = ["collatz", "twin", "ns", "ym", "hodge", "bsd", "langlands", "abc", "riemann"];
    const extra = `<text class="hl" x="${SEVEN.x + 18}" y="${SEVEN.y + 8}">Hooley's if</text><path class="cut" pathLength="100" d="M${SEVEN.x + 14} ${SEVEN.y}h132"/><text class="rim" x="772" y="660" text-anchor="middle">the rim is still open</text>`;
    return `${mapHtml(ctx, "13", { views: { left: LEFT }, dots: all, lit: true, seven: true, extra })}
${ctx.fig(10, "WHAT HAS FALLEN · AS OF 16 DECEMBER 2026")}
<svg class="ov" viewBox="0 0 1920 1080"><path class="acc" id="s13-lead" pathLength="100" d="M${(vx + 12).toFixed(1)} ${(vy + 5).toFixed(1)}C${(vx + 95).toFixed(1)} ${(vy + 45).toFixed(1)} 1165 645 ${X - 16} 749"/></svg>
${dates("grey")}
${dates("ink")}
<div class="it row" id="s13-r0" style="top:204px"><span>8 SEP</span>Navier-Stokes: apparently settled</div>
<div class="it row" id="s13-r1" style="top:240px"><span>26 OCT</span>Yang-Mills: half, the theory exists</div>
${block("s13-c0", 290, "20 NOV 2026", "Riemann's own guess", "Levent Alpöge (Anthropic), working with Claude", "certified 21 Nov by the Lean FRO and Mathlib Initiative")}
${block("s13-c1", 464, "12 DEC 2026", "The wider form, and abc", "OpenAI, for every number field", "independent checks pass (MIT page)")}
<div class="it also" id="s13-also">7 Dec: both announced by Alpöge and a colleague, with Claude;<br>their proofs were not released by 16 Dec</div>
<div class="it iff" id="s13-iff">if Riemann's guess holds, in its wider form,<u id="s13-iffx"></u></div>
<div class="dis fin w" id="s13-wait" data-layout-allow-overlap>primes like seven never run out</div>
<div class="dis fin" id="s13-fin" data-layout-allow-overlap>${"primes like seven never run out".split(" ").map((x) => `<span class="wd" data-layout-allow-overlap>${x}</span>`).join(" ")}</div>
<div class="it exp" id="s13-exp">For experts: an OpenAI paper of 4 Oct claims this with no if,<br>on paper, not reviewed. Hooley's theorem also gives their share.</div>
<div class="lab sm leg" id="s13-leg"><b></b>ITS IF IS PROVED AND CHECKED: ABOUT 560 OF 811, 50 OF 84</div>`;
  },
  motion: withMap(function (tl, S, T, k, seg, el, M) {
    const { $, $$, v } = M, w = (x, n) => k.word(seg, x, n);
    const pop = (els, at, dur = 0.35) => tl.fromTo(els, { opacity: 0 }, { opacity: 1, duration: dur, ease: "none" }, at);
    tl.fromTo($(".mapw"), { ...v.left }, { ...v.left, duration: 0.01 }, S);
    M.show(S, 0.4);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    pop($(".hl"), S + 0.1, 0.3);
    // what Hooley proved waits in grey, with its if and the note for experts
    pop([$("#s13-iff"), $("#s13-wait"), $("#s13-exp")], S + 0.3, 0.4);
    // the four dates wait in grey, and each takes ink with its line
    pop($$(".grey"), S + 0.2, 0.35);
    [w("they") - 0.05, w("fall.") - 0.2, w("November,") - 0.1, w("December") - 0.1].forEach((at, i) => {
      pop($("#s13-ink" + i), at, 0.2);
      tl.fromTo($("#s13-grey" + i), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, at + 0.1);
    });
    // September and October
    const f = w("they");
    M.state("ns", "core", f);
    M.beat("ns", f, 1.8);
    k.rise($("#s13-r0"), f - 0.05, { y: 10, dur: 0.4 });
    M.state("ym", "half", w("fall.") - 0.15);
    M.beat("ym", w("fall.") - 0.15, 1.8);
    k.rise($("#s13-r1"), w("fall.") - 0.2, { y: 10, dur: 0.4 });
    // November
    k.rise($("#s13-c0"), w("November,") - 0.1, { y: 14, dur: 0.5 });
    const n = w("proved");
    M.state("riemann", "full", n - 0.1);
    M.beat("riemann", n - 0.1, 2);
    M.light("riemann", "own", n, w("guess.") + 0.35 - n);
    pop($("#s13-leg"), n + 0.3);
    // December
    k.rise($("#s13-c1"), w("December") - 0.1, { y: 14, dur: 0.5 });
    const d = w("came"), e = w("needed.") + 0.1;
    M.light("riemann", "wide", d, e - d);
    M.state("abc", "full", w("wider"));
    M.beat("abc", w("wider"), 1.9);
    M.light("abc", "wide", w("wider") + 0.1, 1.3);
    pop($("#s13-also"), w("wider") + 0.2);
    pop($(".rim"), e - 0.2);
    // his if
    const g = w("gone:");
    k.draw([$(".cut")], g - 0.3, 0.35, 0);
    k.strike($("#s13-iffx"), g - 0.3, 0.4);
    tl.fromTo($(".vl"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, g);
    tl.fromTo($(".V"), { scale: 1, transformOrigin: "50% 50%" }, { scale: 2.1, duration: 0.3, ease: "power2.out" }, g);
    tl.fromTo($(".V"), { scale: 2.1 }, { scale: 1.25, duration: 0.6, ease: "power2.inOut", immediateRender: false }, g + 0.3);
    k.draw([$("#s13-lead")], g + 0.25, 0.5, 0);
    const said = ["primes", "like", "seven", "never", "run", "out."].map((x) => w(x));
    $$("#s13-fin .wd").forEach((e1, i) => pop(e1, said[i] - 0.06, 0.16));
    tl.fromTo($("#s13-wait"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, said[5] + 0.2);
  }),
  sfx(ctx) {
    const n = ctx.word("proved"), g = ctx.word("gone:");
    return [{ name: "tick", at: ctx.word("they"), vol: 0.14 }, { name: "tick", at: ctx.word("fall."), vol: 0.14 }, { name: "bell", at: n, vol: 0.16 }, { name: "bell", at: ctx.word("wider"), vol: 0.13 }, { name: "seal", at: g, vol: 0.2 }];
  },
};
