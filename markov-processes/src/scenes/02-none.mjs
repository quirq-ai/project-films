// 02  None, says an old bet.  The same picture: the past fades, the open page is ringed as now.
// Then what the bet built (a small web, the one frame 09 ranks) and the button that beats it.
import { browserBar, kitCss, now } from "./_kit.mjs";
import { RIBBON, TIGER, arrowSvg, nextPage, openCss, pastPages, pointer, ribbon, tigerPage } from "./_open.mjs";
import { WEB, linkPath, pageMark, places, radius } from "../../assets/plates/src/web-geo.mjs";

const H = 262, P = places(H), R = WEB.rounds["52"].map((s) => Math.max(2.4, radius(s, 56)));

export default {
  id: "02",
  css: `${kitCss("#s02")}${openCss("#s02")}
#s02 .pg.solid { border-style: solid; border-color: var(--ink2); background: var(--surface); }
#s02-nq { display: none; }
#s02-guess { left: 1335px; width: 290px; top: 632px; text-align: center; }
#s02 .ln { stroke: var(--ink2); stroke-width: 1; opacity: .5; }
#s02 .no { fill: var(--surface); stroke: var(--ink); stroke-width: 1.7; }
#s02 .no-l { stroke: var(--muted); stroke-width: 1.1; }
#s02-g { left: 1322px; width: 440px; top: 484px; text-align: center; font-size: 66px; }
`,
  html: () => `<svg class="ov">${ribbon({ id: "s02-r", d: RIBBON, W: 30 })}${arrowSvg("s02-ar")}</svg>
  ${pastPages("s02")}${nextPage("s02")}<div class="it" id="s02-guess">a good guess</div>${tigerPage("s02")}${now({ id: "s02-now", x: TIGER.x, y: TIGER.y, w: TIGER.w, h: TIGER.h, gap: 13 })}
  <svg class="ov"><g id="s02-web" transform="translate(1322 212)">${WEB.links.map(([a, b], i) => `<path class="ln dr" pathLength="100" d="${linkPath(P[a], P[b], R[a], R[b], i)}"/>`).join("")}${P.map(([x, y], i) => `<g class="nw" transform="translate(${x} ${y})"><g class="nc">${pageMark(R[i])}</g></g>`).join("")}</g><g id="s02-bar">${browserBar({ id: "s02-key", x: 1268, y: 576, w: 542, h: 100, reload: false })}</g><g id="s02-cp" transform="translate(1250 478)">${pointer({ id: "s02-c", s: 1.9 })}</g></svg>
  <div class="dis ab" id="s02-g">Google, 1998</div>
  <div class="ttl" id="s02-q">How much of the past do you need?</div>
  <div class="ttl" id="s02-a"><span id="s02-a1">None.</span> <span id="s02-a2">All you need is <span class="blue">now.</span></span></div>`,
  motion(tl, S, T, k, seg, el) {
    const w = (x, n) => k.word(seg, x, n), $ = (q) => el.querySelector(q), $$ = (q) => [...el.querySelectorAll(q)];
    tl.set($$("#s02-r-m, #s02-ar"), { strokeDashoffset: 0 }, S);
    // none: the past goes
    const n = w("none");
    tl.fromTo($("#s02-q"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none" }, n - 0.4);
    tl.fromTo($("#s02-a1"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, n - 0.05);
    tl.fromTo($("#s02-r"), { opacity: 1 }, { opacity: 0.14, duration: 0.9, ease: "power1.inOut" }, n - 0.05);
    $$(".solid").forEach((e, i) => tl.fromTo(e, { opacity: 1 }, { opacity: 0.13, duration: 0.6, ease: "none" }, n + 0.5 - i * 0.2));
    k.fade($("#s02-a2"), w("All") - 0.05, 0.4);
    // now: the open page
    const o = w("now");
    tl.fromTo($("#s02-now"), { opacity: 0, scale: 1.07 }, { opacity: 1, scale: 1, duration: 0.5, ease: "power3.out" }, o - 0.12);
    tl.fromTo($("#s02-now-t"), { opacity: 0, xPercent: -50, x: 0, y: 12 }, { opacity: 1, xPercent: -50, x: 0, y: 0, duration: 0.4, ease: "power3.out" }, o);
    k.pulseMeter(o, 2.2);
    // what it built
    const g = w("bet", 1) - 0.1;
    tl.fromTo($$("#s02-next, #s02-guess, #s02-ar, #s02-c"), { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none" }, g);
    k.draw($$(".ln"), g + 0.2, 0.5, 0.9);
    tl.fromTo($$(".nc"), { scale: 0 }, { scale: 1, duration: 0.45, ease: "back.out(1.5)", stagger: 0.009, svgOrigin: "0 0" }, g + 0.2);
    k.rise($("#s02-g"), w("Google") - 0.1, { y: 12, dur: 0.4 });
    // what beats it
    k.rise($("#s02-bar"), w("one") - 0.05, { y: 22, dur: 0.5 });
    const b = w("beat") + 0.1;
    tl.fromTo($("#s02-key-cap"), { y: 0 }, { y: 6, duration: 0.1, ease: "power2.in" }, b);
    tl.fromTo($("#s02-key-cap"), { y: 6 }, { y: 0, duration: 0.3, ease: "back.out(2)", immediateRender: false }, b + 0.16);
  },
  sfx: (ctx) => [
    { name: "page", at: ctx.word("none"), vol: 0.22 },
    { name: "seal", at: ctx.word("now"), vol: 0.2 },
    { name: "pencil", at: ctx.word("bet", 1), vol: 0.18 },
    { name: "lock", at: ctx.word("beat") + 0.12, vol: 0.3 },
  ],
};
