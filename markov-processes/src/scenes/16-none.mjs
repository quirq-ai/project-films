// 16  None, if now says enough.  Dawn. The opening picture is back, with the ring of now around the
// whole past, as frame 15 left it. The ring tightens to the shortest description that still guesses
// well: this page and the one before it. The rest of the ribbon is cut away, and the guess holds.
// Then the question again, with its answer, and where to read more.
import { kitCss, page } from "./_kit.mjs";
import { PAST, RIBBON, TIGER, arrowSvg, nextPage, openCss, pastPages, ribbon, tigerPage } from "./_open.mjs";
import { closeCss, closeHtml } from "./_close.mjs";

// the part of the ribbon that is kept: to the page before, and a little over
const SHORT = "M864,440C780,440 770,520 684,520C660,520 638,508.7 606,484";
const [bx, by, bw, bh] = PAST[0];

export default {
  id: "16",
  css: `${kitCss("#s16")}${openCss("#s16")}${closeCss("#s16")}
#s16 .pg.solid { border-style: solid; border-color: var(--ink2); background: var(--surface); }
#s16-nq { display: none; }
#s16-ring { position: absolute; border: 5px solid var(--link); border-radius: 24px; box-shadow: 0 0 0 8px color-mix(in oklab, var(--link) 14%, transparent); }
#s16-tag { position: absolute; left: ${TIGER.x}px; top: 164px; transform: translateX(-50%); padding: 11px 20px 11px 24px; font-size: 27px; letter-spacing: 5px; border-radius: 10px; }
#s16-guess { left: 1335px; width: 290px; top: 632px; text-align: center; font-size: 38px; }
#s16 .h { position: absolute; left: 0; right: 0; text-align: center; white-space: nowrap; font: var(--display-w) 76px/1.05 var(--display); color: var(--ink2); }
#s16-q { top: 486px; }
#s16-a { top: 570px; font-size: 98px !important; color: var(--ink) !important; }
`,
  html: () => `<div class="cam" id="s16-cam">
  <svg class="ov">${ribbon({ id: "s16-r", d: RIBBON, W: 30 })}${ribbon({ id: "s16-l", d: RIBBON, W: 30, cls: "lit" })}${ribbon({ id: "s16-s", d: SHORT, W: 30, cls: "lit" })}${arrowSvg("s16-ar")}</svg>
  <div id="s16-ring" data-layout-allow-overlap></div>
  ${pastPages("s16")}${page({ id: "s16-b", k: "leopard", x: bx, y: by, w: bw, h: bh, lines: 1 })}${nextPage("s16")}<div class="it" id="s16-guess">still a good guess</div>${tigerPage("s16")}
  <div class="tag" id="s16-tag" data-layout-allow-overlap>NOW</div>
</div>
<div class="h" id="s16-q"><span id="s16-q1">How much of the past</span> <span id="s16-q2">do you need?</span></div>
<div class="h" id="s16-a"><span id="s16-a1" class="blue">None,</span> <span id="s16-a2">if you describe now</span> <span id="s16-a3">well enough.</span></div>
${closeHtml("s16")}`,
  motion(tl, S, T, k, seg, el) {
    const w = (x, n) => k.word(seg, x, n), $ = (q) => el.querySelector(q), $$ = (q) => [...el.querySelectorAll(q)];
    const clamp = (v) => Math.max(0, Math.min(1, v)), ease = (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
    const out = (els, at, d, a, b) => tl.fromTo(els, { opacity: a }, { opacity: b, duration: d, ease: "none", immediateRender: false }, at);
    tl.set($$("#s16-r-m, #s16-l-m, #s16-s-m, #s16-ar"), { strokeDashoffset: 0 }, S);
    // large while now is being tightened, then up and small to make room for the question
    const cam = $("#s16-cam"), up = w("How") - 0.55;
    tl.fromTo(cam, { x: 176, y: 78, scale: 0.92 }, { x: 190, y: 86, scale: 0.9, duration: up - S, ease: "none" }, S);
    tl.fromTo(cam, { x: 190, y: 86, scale: 0.9 }, { x: 510, y: 88, scale: 0.525, duration: 0.95, ease: "power3.inOut", immediateRender: false }, up);
    // the ring lets go of the past, page by page
    const ring = $("#s16-ring"), a = w("look") - 0.1, b = w("now") + 0.05, solid = $$(".solid");
    const edge = (t) => 92 + (588 - 92) * ease(clamp((t - a) / (b - a)));
    const render = (t) => {
      const x = edge(t);
      ring.style.left = `${x.toFixed(1)}px`; ring.style.width = `${(1256 - x).toFixed(1)}px`; ring.style.top = "186px"; ring.style.height = "508px";
    };
    tl.fromTo({ v: 0 }, { v: 0 }, { v: 1, duration: T, ease: "none", onUpdate: () => render(tl.time()) }, S);
    render(S);
    out($("#s16-l"), b - 0.75, 0.5, 1, 0);
    out($("#s16-r"), b - 0.55, 0.7, 1, 0.14);
    k.fade($("#s16-s"), S, 0.05);
    out(solid[2], a + 0.45, 0.45, 1, 0.14);
    out(solid[1], b - 0.65, 0.45, 1, 0.14);
    // the page before is known now: it is part of the description
    out(solid[0], b - 0.2, 0.3, 1, 0);
    tl.fromTo($("#s16-b"), { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(1.6)" }, b - 0.2);
    // and the guess still holds
    const g = w("still") - 0.05;
    k.rise($("#s16-guess"), g, { y: 12, dur: 0.4 });
    tl.fromTo($("#s16-next"), { scale: 1 }, { scale: 1.05, duration: 0.24, ease: "power2.out", yoyo: true, repeat: 1 }, w("guesses"));
    k.counter(b - 0.3, "ROWS", 20, 0.8);
    // the question, and its answer
    k.fade($("#s16-q1"), w("How") - 0.05, 0.35);
    k.fade($("#s16-q2"), w("do") - 0.05, 0.3);
    k.rise($("#s16-a1"), w("None") - 0.08, { y: 18, dur: 0.45 });
    k.fade($("#s16-a2"), w("if") - 0.05, 0.4);
    k.fade($("#s16-a3"), w("well", 1) - 0.08, 0.4);
    k.pulseMeter(w("That's"), 2.4);
    const end = seg.voStart + seg.vo.duration;
    k.rise($("#s16-more"), end + 0.1, { y: 16, dur: 0.7 });
    k.rise($("#s16-url"), end + 0.35, { y: 16, dur: 0.7 });
    k.rise($("#s16-credit"), end + 0.8, { y: 12, dur: 0.8 });
  },
  sfx: (ctx) => [
    { name: "page", at: ctx.word("now") - 0.2, vol: 0.2 },
    { name: "tick", at: ctx.word("guesses"), vol: 0.2 },
    { name: "bell", at: ctx.word("None"), vol: 0.22 },
    { name: "seal", at: ctx.word("bet"), vol: 0.22 },
  ],
};
