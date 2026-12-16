// 20 · The same rough outline. The two empty sheets of frame 01 come back and get their answer:
// one coastline on both, the violin and the guitar near each other on both, and under the glass
// different streets. What stands next to the violin there is from the two lists of 05 and 06.

import { closeCss, closeHtml } from "./_close.mjs";
import { mapCss, thingCss } from "./_parts.mjs";
import { PINS, coast, glass, heads, lanes, mapAt, pairCss, pin, sheet, sight } from "./_maps.mjs";

const Y = 391;
const link = (T) => { const [a, b] = PINS[T].violin, [c, d] = PINS[T].guitar; return `<path class="near" d="M${a} ${b}L${c} ${d}"/>`; };
const map = (id, side, T) => mapAt(id, side, Y, `${sheet()}${coast()}${lanes(T)}${link(T)}${pin(`${id}-v`, "violin", PINS[T].violin)}${pin(`${id}-g`, "guitar", PINS[T].guitar)}`);

export default {
  id: "20",
  css: `${closeCss("#s20")}${thingCss("#s20")}${mapCss("#s20")}${pairCss("#s20")}
#s20 .q { position: absolute; width: 300px; text-align: center; top: ${Y - 104}px; font: var(--display-w) 190px/1 var(--display); color: var(--link); }
#s20 .map .near { stroke: var(--link); stroke-width: 4; }
#s20 .ans { position: absolute; left: 0; right: 0; top: 605px; text-align: center; font: var(--display-w) 56px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s20 .ans span { display: inline-block; }`,
  html(ctx) {
    return `<svg class="over" viewBox="0 0 1920 1080">${map("s20-ma", "l", "A")}${map("s20-mb", "r", "B")}${sight("s20-sa", "l", Y, "A")}${sight("s20-sb", "r", Y, "B")}</svg>
${heads("s20", Y)}<div class="q" id="s20-q1" style="left:474px">?</div><div class="q" id="s20-q2" style="left:1146px">?</div>
${glass("s20-ga", "l", Y, "A", ["boot", "pushpin", "trumpet"])}${glass("s20-gb", "r", Y, "B", ["microphone", "keyboard", "necktie"])}
<div class="ans"><span id="s20-a1">The same rough outline.</span> <span id="s20-a2">Not the same details.</span></div>
${closeHtml("s20")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    // the two sheets of the first frame, still empty
    tl.fromTo($$("#s20-ma, #s20-mb"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none", stagger: 0.1 }, S + 0.02);
    k.rise($$(".hd"), S + 0.2, { y: 10, dur: 0.4, stagger: 0.1 });
    k.draw($$(".m-frame path"), S + 0.05, 0.9, 0.4);
    tl.fromTo($$(".m-grat path"), { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "none" }, S + 0.4);
    k.pop($$("#s20-q1, #s20-q2"), w("same") - 0.1, { from: 0.5, stagger: 0.14 });
    // the same rough outline
    const out = w("same", 1) - 0.2;
    tl.fromTo($$("#s20-q1, #s20-q2"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, out - 0.1);
    k.draw($$(".m-coast path"), out, 1.3, 0.06, "power2.inOut");
    k.draw($$(".m-water path"), out + 0.5, 1.0, 0.3, "power1.out");
    // the first half waits in the middle (201 px right of its place, measured), and moves over
    // when the second half comes
    const HALF = 201;
    tl.fromTo($("#s20-a1"), { opacity: 0, y: 14, x: HALF }, { opacity: 1, y: 0, x: HALF, duration: 0.5, ease: "power3.out" }, w("outline") - 0.1);
    // both put the violin near the guitar
    k.pop($$("#s20-ma-v .pi, #s20-mb-v .pi"), w("violin") - 0.1, { from: 0.4, stagger: 0.1 });
    k.pop($$("#s20-ma-g .pi, #s20-mb-g .pi"), w("guitar") - 0.1, { from: 0.4, stagger: 0.1 });
    k.draw($$(".near"), w("near") - 0.05, 0.5, 0.06);
    // the closer you look, the less they agree
    const look = w("closer") - 0.2;
    for (const id of ["#s20-ma", "#s20-mb"]) {
      k.draw($$(id + " .m-mains path"), look, 0.5, 0.5);
      k.draw($$(id + " .m-lanes path"), look + 0.1, 0.4, 0.9, "none");
    }
    k.draw($$(".sight circle, .sight path"), w("look") - 0.35, 0.4, 0.15);
    tl.fromTo($$("#s20-ga, #s20-gb"), { opacity: 0, scale: 0.15 }, { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.3)", stagger: 0.1 }, w("look") - 0.1);
    tl.fromTo($("#s20-a1"), { x: HALF }, { x: 0, duration: 0.6, ease: "power3.inOut", immediateRender: false }, w("less") - 0.45);
    k.rise($("#s20-a2"), w("less") - 0.05, { y: 14, dur: 0.5 });
    const end = seg.voStart + seg.vo.duration;
    k.rise($("#s20-more"), end + 0.1, { y: 16, dur: 0.7 });
    k.rise($("#s20-url"), end + 0.35, { y: 16, dur: 0.7 });
    k.rise($("#s20-credit"), end + 0.8, { y: 12, dur: 0.8 });
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("outline") - 0.6, vol: 0.2 },
      { name: "tick", at: ctx.word("violin"), vol: 0.16 },
      { name: "tick", at: ctx.word("guitar"), vol: 0.16 },
      { name: "bell", at: ctx.word("look"), vol: 0.18 },
    ];
  },
};
