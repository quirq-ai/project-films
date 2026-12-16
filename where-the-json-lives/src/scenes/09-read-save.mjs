// 09 Read it all, save it all. The owner takes the umbrella off shelf 3, so the record has to change.
// The desk takes a copy of every line, adds one, and puts every line back.
import { CLAIMED, REC, cardCss, plus } from "./_card.mjs";
import { CARD, G, GRIP, at3, deskCss, deskPlate, fileBox, gone, onShelf, who } from "./_desk.mjs";
import { hand, handCss } from "./_hands.mjs";
import { at, base } from "./_mount.mjs";

const over = (inner, id = "") => `<svg class="over"${id ? ` id="${id}"` : ""} viewBox="0 0 1920 1080">${inner}</svg>`;
export default {
  id: "09",
  css: `${base("#s09")}${cardCss("#s09")}${deskCss("#s09")}${handCss("#s09")}
#s09 .rec .rl s { left: -12px; right: -12px; }`,
  html(ctx) {
    const [hx, hy] = [G.umb[0] - 60, G.umb[1] + 2];
    return `<div class="win"><div class="pw">${deskPlate(ctx, "09")}</div>
${over(gone("s09"))}
<div class="grp" id="s09-own">${over(`<g class="oh">${hand("owner", "back", hx + 22, hy, { s: 0.74, rot: 8 })}</g>${onShelf("s09")}<g class="oh">${hand("owner", "front", hx + 22, hy, { s: 0.74, rot: 8 })}</g>`)}</div>
${at3("s09-f", "mid", { lines: REC, s: true })}
${at3("s09-g", "mid", { lines: plus(CLAIMED), hot: [8], s: true })}
<div class="grp" id="s09-desk">${over(hand("desk", "back", ...GRIP.desk))}${who("s09-w", "desk")}
${at3("s09-a", "left", { lines: REC })}${at3("s09-b", "left", { lines: plus(CLAIMED), hot: [8] })}
${over(hand("desk", "front", ...GRIP.desk))}</div>
${over(fileBox("s09"))}</div>
<div class="note" id="s09-n1" ${at(120, 829)}>139 letters read.</div>
<div class="note r" id="s09-n2" ${at(1100, 829, 700)}>166 letters written, to add 27.</div>
${ctx.fig(5, "LOCAL RUN · jq 1.7.1 · A MADE-UP RECORD, REALLY CHANGED")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => k.$(s, el), $$ = (s) => k.$$(s, el), w = (x, n) => k.word(seg, x, n), off = { immediateRender: false };
    const takes = w("takes"), prog = w("program"), reads = w("reads"), adds = w("adds"), cl = w("claimed"), saves = w("saves"), again = w("again");
    const MOVE = 453; // from the drawer's place to the desk's
    k.drawPlate($(".pw"), S - 0.3, 1.5, { lbl: 0.3, lblSpan: 0.2, mainSpread: 0.5, detSpread: 0.4 });
    k.fade([$(".K-street"), $(".K-rain"), $(".K-bars"), $(".K-cal")], S + 0.1, 0.5);
    tl.fromTo($(".fall"), { x: 26, y: -120 }, { x: -34, y: 70, duration: T, ease: "none" }, S);
    k.fade([$("#s09-own"), $("#s09-box"), $(".fig")], S + 0.1, 0.45);
    k.rise($("#s09-f"), S + 0.25, { y: 60, dur: 0.6 });
    tl.fromTo([$("#s09-g"), $("#s09-a"), $("#s09-b"), $("#s09-w")], { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    tl.fromTo($$("#s09-f .rl s, #s09-g .rl s"), { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    // the owner takes it home
    const own = $("#s09-own");
    tl.fromTo($$("#s09-own .oh"), { x: 420 }, { x: 0, duration: 0.7, ease: "power3.out" }, takes - 0.85);
    tl.fromTo($("#s09-ghost"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, takes);
    tl.fromTo(own, { x: 0, y: 0 }, { x: -6, y: -10, duration: 0.22, ease: "power2.out", ...off }, takes - 0.02);
    tl.fromTo(own, { x: -6, y: -10 }, { x: 560, y: -26, duration: 1.15, ease: "power2.in", ...off }, takes + 0.2);
    // the desk's hand reaches in, and reads every line
    const D = $("#s09-desk"), copy = [$("#s09-a"), $("#s09-w")], TXT = w("text");
    tl.fromTo(D, { x: -560 }, { x: MOVE, duration: 0.7, ease: "power3.out" }, prog - 0.2);
    $$("#s09-f .rl s").forEach((s, i) => tl.fromTo(s, { opacity: 0 }, { opacity: 1, duration: 0.09, ease: "none", yoyo: true, repeat: 1, repeatDelay: 0.16, ...off }, reads + i * 0.09));
    k.fade($("#s09-n1"), w("whole"), 0.4);
    // it takes a copy to its own side
    tl.fromTo(copy, { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none", ...off }, TXT - 0.02);
    tl.fromTo(D, { x: MOVE }, { x: 0, duration: 0.72, ease: "power3.inOut", ...off }, TXT + 0.04);
    // one line more
    tl.fromTo($("#s09-b"), { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none", ...off }, adds + 0.22);
    tl.fromTo($("#s09-a"), { opacity: 1 }, { opacity: 0, duration: 0.05, ease: "none", ...off }, adds + 0.28);
    tl.fromTo($("#s09-b-t8"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.75, ease: "steps(25)" }, cl - 0.12);
    // and every line goes back
    tl.fromTo(D, { x: 0 }, { x: MOVE, duration: 0.6, ease: "power3.inOut", ...off }, saves - 0.16);
    tl.fromTo($("#s09-g"), { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none", ...off }, saves + 0.44);
    tl.fromTo($("#s09-f"), { opacity: 1 }, { opacity: 0, duration: 0.05, ease: "none", ...off }, saves + 0.48);
    tl.fromTo([$("#s09-b"), $("#s09-w")], { opacity: 1 }, { opacity: 0, duration: 0.08, ease: "none", ...off }, saves + 0.5);
    $$("#s09-g .rl s").forEach((s, i) => tl.fromTo(s, { opacity: 0 }, { opacity: 1, duration: 0.09, ease: "none", yoyo: true, repeat: 1, repeatDelay: 0.12, ...off }, saves + 0.5 + i * 0.07));
    k.fade($("#s09-n2"), w("saves") + 0.3, 0.35);
    tl.fromTo(D, { x: MOVE }, { x: -560, duration: 0.8, ease: "power2.in", ...off }, again + 0.05);
  },
  sfx: (ctx) => [{ name: "whoosh", at: ctx.word("takes") + 0.3, vol: 0.14 }, { name: "page", at: ctx.word("reads"), vol: 0.22 }, { name: "keys", at: ctx.word("claimed") - 0.1, vol: 0.26 }, { name: "page", at: ctx.word("saves"), vol: 0.22 }, { name: "seal", at: ctx.word("saves") + 0.6, vol: 0.2 }],
};
