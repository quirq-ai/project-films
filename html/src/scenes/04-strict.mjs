// 04 · Marked strict, it stops at line four. One Firefox window, one file, one switch: the label a
// server sends along with it. Set to the usual one, the kettle; set to the strict one, Firefox's own
// error page, with the line it stopped at (lab 3; Chrome and WebKit stop there too). Line four is
// the one with number 1 on it.

import { disc, lineY, mini, miniCss, MINI } from "./_page.mjs";

const X = 880, Y = 236, V = 920 / 600, WW = 920, WH = Math.round(290 * V);
const EY = Y + 136 * V; // the red line in Firefox's error page

export default {
  id: "04",
  css: `
${miniCss("#s04")}
#s04 .pick { position: absolute; left: 408px; top: 512px; width: 431px; height: 226px; }
#s04 .pick svg { position: absolute; left: -70px; top: -60px; width: 560px; height: 340px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2.2; stroke-linejoin: round; stroke-linecap: round; }
#s04 .pick svg path, #s04 .pick svg circle { stroke-dasharray: 100 110; }
#s04 .pick svg .tag { fill: var(--surface); }
#s04 .opt { position: absolute; left: 76px; white-space: nowrap; font: 500 27px/1 "JetBrains Mono", monospace; letter-spacing: -.4px; color: var(--ink); }
#s04 .opt i { display: block; margin-top: 9px; font: italic var(--serif-w) 27px/1 var(--serif); letter-spacing: 0; color: var(--ink2); }
#s04 .dot { position: absolute; left: 35px; top: 42px; width: 18px; height: 18px; border-radius: 50%; background: var(--link); }
#s04 .win { position: absolute; left: ${X}px; top: ${Y}px; width: ${WW}px; height: ${WH}px; }
#s04 .win img { position: absolute; left: 0; top: 0; width: 100%; height: auto; }
#s04 .too { position: absolute; left: ${X}px; top: ${Y + WH + 46}px; font: 400 21px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink2); white-space: nowrap; }
`,
  html(ctx) {
    const p = `pathLength="100"`, y4 = lineY(4);
    return `${ctx.fig(ctx.seg.fig, "LOCAL RUN · FIREFOX 92, 2021")}
${mini("s04-m", { now: 1, lead: false })}
<div class="pick" id="s04-pick"><svg viewBox="-70 -60 560 340"><path ${p} class="tag" d="M22 0H431V226H22L0 204V22Z"/><circle ${p} cx="44" cy="51" r="17"/><circle ${p} cx="44" cy="157" r="17"/><path ${p} id="s04-str" d="M12 20C-12 -6 -30 -30 -52 -44"/></svg>
<div class="opt" style="top:34px" id="s04-o1">text/html<i>the usual label</i></div><div class="opt" style="top:140px" id="s04-o2">application/xhtml+xml<i>strict</i></div><span class="dot" id="s04-dot"></span></div>
<div class="mount win" id="s04-win"><div class="shot"><img id="s04-ok" src="${ctx.capture("firefox-kettle.png")}" alt=""/><img id="s04-err" src="${ctx.capture("firefox-strict.png")}" alt=""/></div></div>
<svg class="callouts" viewBox="0 0 1920 1080"><path ${p} id="s04-to" d="M${MINI.x + MINI.w + 4} ${y4}H${X - 80}V${EY}H${X - 46}"/><path ${p} id="s04-un" d="M${X + 38 * V} ${Y + 96.5 * V}H${X + 167.5 * V}" style="stroke-width:5"/></svg>
${disc(1, "s04-d", X - 15, EY, 54)}
<div class="too" id="s04-too">Chrome and Safari's engine stop there too</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.05);
    tl.fromTo([$("#s04-m"), $("#s04-m-nm")], { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }, S + 0.05);
    k.pop([1, 2, 3, 4, 5].map((i) => $("#s04-m-d" + i)), S + 0.4, { from: 0.3, dur: 0.4, stagger: 0.07 });
    tl.fromTo($("#s04-win"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.2);
    // the label, with the usual choice made
    const a = w("mistakes") - 0.1;
    tl.fromTo($("#s04-pick"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, a);
    k.draw(Array.from(el.querySelectorAll("#s04-pick svg path, #s04-pick svg circle")), a, 0.7, 0.4);
    k.rise($("#s04-o1"), a + 0.3, { y: 10, dur: 0.4 });
    k.pop($("#s04-dot"), a + 0.5, { from: 0.2, dur: 0.35 });
    k.rise($("#s04-o2"), w("strict") - 0.2, { y: 10, dur: 0.4 });
    // mark it strict: one switch
    tl.fromTo($("#s04-dot"), { y: 0 }, { y: 106, duration: 0.55, ease: "power3.inOut", immediateRender: false }, w("Mark") + 0.1);
    tl.fromTo($("#s04-o1"), { opacity: 1 }, { opacity: 0.42, duration: 0.3, ease: "none", immediateRender: false }, w("Mark") + 0.25);
    const g = w("instead");
    tl.fromTo($("#s04-ok"), { yPercent: 0 }, { yPercent: -101, duration: 0.95, ease: "power3.inOut" }, g);
    tl.fromTo($("#s04-err"), { yPercent: 101 }, { yPercent: 0, duration: 0.95, ease: "power3.inOut" }, g);
    // line four
    const l = w("line") - 0.1;
    k.draw([$("#s04-un")], l, 0.5, 0);
    k.draw([$("#s04-to")], l + 0.1, 0.5, 0);
    k.pop($("#s04-d"), w("four") - 0.05, { from: 0.2, dur: 0.4 });
    k.rise($("#s04-too"), w("line") + 0.15, { y: 10, dur: 0.4 });
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("mistakes") - 0.1, vol: 0.14 },
      { name: "tick", at: ctx.word("Mark") + 0.5, vol: 0.2 },
      { name: "whoosh", at: ctx.word("instead") + 0.1, vol: 0.13 },
      { name: "seal", at: ctx.word("four"), vol: 0.2 },
    ];
  },
};
