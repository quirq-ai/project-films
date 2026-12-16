// 01  The hook. A closed tower, a sentence going in at the bottom, 8 coming out at the top, and
// an empty web. The word nobody said is an empty place the size of a card.
import { HUB, SLOT } from "../../assets/plates/src/web-geo.mjs";
import { act, box, ink, MOUNT, SIGN, STRIP, tower, worldCss } from "./_world.mjs";

// the paper's sentence, in the pieces the voice speaks it in
const SAY = ["Fact: The ", "number of legs ", "on the animal ", "that spins webs ", "is"];
const s = "#s01";
export default {
  id: "01",
  css: `
${worldCss(s)}
${s} #s01-strip { left: ${STRIP.x}px; top: ${STRIP.y}px; width: 984px; padding: 0 0 2px 20px; }
${s} #s01-strip span { white-space: pre; }
${s} #s01-web { color: var(--ink); }
${s} #s01-web .K-radials, ${s} #s01-web .K-hub, ${s} #s01-web .K-spiral { color: var(--ink2); }
${s} #s01-web .K-drops { color: var(--link); }
${s} #s01-web .drop { fill: var(--bg); }
${s} #s01-slot { position: absolute; left: ${SLOT.x}px; top: ${SLOT.y}px; width: ${SLOT.w}px; height: 155px; }
${s} #s01-slot svg { position: absolute; inset: 0; overflow: visible; fill: var(--bg); stroke: var(--link); stroke-width: 3; }
${s} #s01-q { position: absolute; inset: 0; display: grid; place-items: center; font: var(--display-w) 138px/1 var(--display); color: var(--link); }
${s} #s01-you { left: 544px; top: 857px; }
${s} #s01-ai { left: 597px; top: 238px; }
`,
  html(ctx) {
    return `${ctx.fig(1, "SENTENCE AND ANSWER FROM THE PAPER, JULY 2026 · CLAUDE SONNET 4.5")}
<div class="pl" id="s01-web">${ctx.plate("web")}</div>
<div id="s01-slot"><svg viewBox="0 0 264 155" id="s01-dash"><rect class="nodraw" x="1.5" y="1.5" width="261" height="152" rx="10" stroke-dasharray="11 9"/></svg><div id="s01-q">?</div></div>
${tower(ctx, { id: "s01-t", plate: "facade" })}
<div class="strip" id="s01-strip">${SAY.map((t, i) => `<span id="s01-t${i + 1}">${t}</span>`).join("")}</div>
<div class="lab k" id="s01-you">YOU: TWELVE WORDS, NO “SPIDER”</div>
<div class="lab k" id="s01-ai">THE AI: “8”,<br>NO “SPIDER”</div>`;
  },
  motion: act((a, tl, S, T, k, seg) => {
    const { $, $$, w, draw, to, then, show } = a;
    show(".fig", S + 0.15, 0.5);
    // the tower and the branch are engraved first, then the threads
    k.drawPlate($("#s01-t .plate-svg"), S - 0.15, 3.2, { mainSpread: 0.22, detSpread: 0.26 });
    show("#s01-t .K-front .solid", S, 0.2);
    draw("#s01-t .K-front", S, 0.6, 0.9, "power2.out");
    draw("#s01-t .K-frontd", S + 0.45, 0.5, 1.4, "power1.out");
    k.drawPlate($("#s01-web .plate-svg"), S, 3.4, { mainSpread: 0.2, detSpread: 0.2 });
    draw("#s01-web .K-frame", S + 0.7, 0.9, 1.0);
    draw("#s01-web .K-radials", S + 1.5, 0.5, 1.3, "power2.out");
    draw("#s01-web .K-hub", w("animal") - 0.2, 0.7, 0.3);
    draw("#s01-web .K-spiral", w("that") + 0.1, 0.8, 1.15, "power1.inOut");
    to("#s01-web .drop", { opacity: 0 }, { opacity: 1 }, w("webs") + 0.55, 0.3, "none", { stagger: 0.012 });
    // the sentence goes in
    to("#s01-strip", { x: 1400 }, { x: 0 }, S + 0.45, 0.8, "power3.out");
    k.typeOn("#s01-t1", w("for") - 0.1, 0.42);
    k.typeOn("#s01-t2", w("number"), 0.68);
    k.typeOn("#s01-t3", w("on"), 0.62);
    k.typeOn("#s01-t4", w("that"), 0.95);
    k.typeOn("#s01-t5", w("webs") + 0.5, 0.12);
    // the answer comes out
    to("#s01-t-n0", { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 1 }, w("eight"), 0.5, "back.out(2)");
    k.counter(w("eight"), "ANSWER", 8, 0.02);
    tl.fromTo("#hud-val", { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, w("eight"));
    // the word nobody said
    to("#s01-slot", { opacity: 0, scale: 0.86 }, { opacity: 1, scale: 1 }, w("Nobody"), 0.55, "back.out(1.5)");
    tl.fromTo("#hud-meter", { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, w("said") - 0.1);
    k.pulseMeter(w("spider"), 2.2);
    to("#s01-you", { opacity: 0, y: 8 }, { opacity: 1, y: 0 }, w("you") - 0.1, 0.4);
    to("#s01-ai", { opacity: 0, y: 8 }, { opacity: 1, y: 0 }, w("AI", 1) - 0.1, 0.4);
    to("#s01-q", { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1 }, w("what"), 0.6, "back.out(1.8)");
    then("#s01-q", { scale: 1 }, { scale: 1.06 }, w("what") + 0.7, T - (w("what") - S) - 1.0, "none");
  }),
  sfx: (ctx) => [
    { name: "keys", at: ctx.word("number"), vol: 0.2 },
    { name: "tick", at: ctx.word("eight"), vol: 0.4 },
  ],
};
