// 10 Saved over the top. The same moment once more, with two programs. Both hands take a copy at
// once. The desk's goes back first, with "claimed"; the shelf check's goes on top of it, and it never
// had that line. The order is forced, and the sheet says so from the first second to the last.
import { CLAIMED, REC, SEEN, cardCss, plus } from "./_card.mjs";
import { CARD, GRIP, at3, deskCss, deskPlate, fileBox, gone, who } from "./_desk.mjs";
import { hand, handCss } from "./_hands.mjs";
import { at, base } from "./_mount.mjs";

const over = (inner, id = "") => `<svg class="over"${id ? ` id="${id}"` : ""} viewBox="0 0 1920 1080">${inner}</svg>`;
const L8 = CARD.y + CARD.pad[0] + 2 + 8 * CARD.lh; // the top of the card's line 8
export default {
  id: "10",
  css: `${base("#s10")}${cardCss("#s10")}${deskCss("#s10")}${handCss("#s10")}
#s10 .plate-desk .K-out { opacity: 1; }
#s10 .stamp { position: absolute; width: 214px; height: 32px; box-sizing: border-box; border: 2px solid var(--ink); border-radius: 4px; font: 600 17px/28px "JetBrains Mono", monospace; letter-spacing: 2px; text-indent: 2px; text-align: center; color: var(--ink); white-space: nowrap; }
#s10 .strip { position: absolute; left: 352px; top: ${L8 - 4}px; width: 384px; height: 43px; box-sizing: border-box; padding-left: 24px; background: var(--surface); border: 2px solid var(--link); border-radius: 5px; font: 600 24px/39px "JetBrains Mono", monospace; color: var(--link); white-space: pre; }
#s10 .strip u { position: absolute; left: 14px; right: 14px; top: 17px; height: 3.4px; background: var(--ink); transform-origin: 0 50%; }`,
  html(ctx) {
    return `<div class="win"><div class="pw">${deskPlate(ctx, "10")}</div>
${over(`${gone("s10")}<path class="a dr" id="s10-j" pathLength="100" stroke-width="2.6" d="M1172 553C1262 553 1290 574 1398 588"/><circle class="al" id="s10-jd" cx="1404" cy="589" r="6"/>`)}
<div class="strip" id="s10-x">"claimed": "2026-12-16"<u id="s10-xu"></u></div>
${at3("s10-f", "mid", { lines: REC })}${at3("s10-g", "mid", { lines: plus(CLAIMED), hot: [8] })}${at3("s10-h", "mid", { lines: plus(SEEN), ink: [8], u: [6] })}
<div class="grp" id="s10-shelves">${over(hand("shelves", "back", ...GRIP.shelves))}${who("s10-ws", "shelves")}
${at3("s10-c", "right", { lines: REC })}${at3("s10-d", "right", { lines: plus(SEEN), ink: [8] })}
<div class="stamp" id="s10-old" style="left:${CARD.right + CARD.w - 232}px;top:${CARD.y + 18}px">AN OLDER COPY</div>
${over(hand("shelves", "front", ...GRIP.shelves))}</div>
<div class="grp" id="s10-desk">${over(hand("desk", "back", ...GRIP.desk))}${who("s10-wd", "desk")}
${at3("s10-a", "left", { lines: REC })}${at3("s10-b", "left", { lines: plus(CLAIMED), hot: [8] })}
${over(hand("desk", "front", ...GRIP.desk))}</div>
${over(fileBox("s10"))}</div>
<div class="lab" id="s10-n1" ${at(120, 836)}>THE SAME MOMENT AGAIN, WITH TWO PROGRAMS. WE FORCED THE ORDER</div>
<div class="lab r" id="s10-n2" ${at(1200, 836, 600)}>NO ERROR, FROM EITHER ONE</div>
${ctx.fig(6, "LOCAL RUN · jq 1.7.1 · A MADE-UP RECORD, REALLY SAVED OVER")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => k.$(s, el), $$ = (s) => k.$$(s, el), w = (x, n) => k.word(seg, x, n), off = { immediateRender: false };
    const older = w("older"), seen = w("seen"), saves = w("saves"), top = w("top"), cl = w("claimed"), lost = w("gone"), shelf = w("shelf"), three = w("three"), umb = w("umbrella");
    const MOVE = 453, hide = (els) => tl.fromTo(els, { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    const on = (els, t, d = 0.05) => tl.fromTo(els, { opacity: 0 }, { opacity: 1, duration: d, ease: "none", ...off }, t);
    const out = (els, t, d = 0.05) => tl.fromTo(els, { opacity: 1 }, { opacity: 0, duration: d, ease: "none", ...off }, t);
    const type = (e, t, d, n) => tl.fromTo(e, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: d, ease: `steps(${n})` }, t);
    k.counter(S, "CHANGES LOST", 0, 0.01);
    tl.fromTo($(".fall"), { x: 26, y: -120 }, { x: -44, y: 96, duration: T, ease: "none" }, S);
    tl.fromTo($(".walk"), { x: -390 }, { x: -390, duration: 0.01 }, S);
    k.fade([$(".fig"), $("#s10-n1")], S + 0.1, 0.4);
    hide([$("#s10-g"), $("#s10-h"), $("#s10-a"), $("#s10-b"), $("#s10-c"), $("#s10-d"), $("#s10-wd"), $("#s10-ws"), $("#s10-old"), $("#s10-x"), $("#s10-jd")]);
    // both take a copy, at once
    const D = $("#s10-desk"), E = $("#s10-shelves"), t0 = S + 0.95;
    tl.fromTo(D, { x: -560, y: 0 }, { x: MOVE, y: 0, duration: 0.72, ease: "power3.out" }, S + 0.12);
    tl.fromTo(E, { x: 560, y: 0 }, { x: -MOVE, y: 0, duration: 0.72, ease: "power3.out" }, S + 0.12);
    on([$("#s10-a"), $("#s10-wd"), $("#s10-c"), $("#s10-ws")], t0 - 0.06);
    tl.fromTo(D, { x: MOVE }, { x: 0, duration: 0.62, ease: "power3.inOut", ...off }, t0);
    tl.fromTo(E, { x: -MOVE }, { x: 0, duration: 0.62, ease: "power3.inOut", ...off }, t0);
    // the desk writes "claimed", and puts its copy back
    const t1 = t0 + 0.6;
    on($("#s10-b"), t1); out($("#s10-a"), t1 + 0.06);
    type($("#s10-b-t8"), t1 + 0.04, 0.55, 25);
    tl.fromTo(D, { x: 0 }, { x: MOVE, duration: 0.56, ease: "power3.inOut", ...off }, t1 + 0.72);
    on($("#s10-g"), t1 + 1.26); out($("#s10-f"), t1 + 1.3); out([$("#s10-b"), $("#s10-wd")], t1 + 1.32, 0.08);
    tl.fromTo(D, { x: MOVE }, { x: -560, duration: 0.75, ease: "power2.in", ...off }, t1 + 1.44);
    // the other copy is older now
    k.pop([$("#s10-old")], older, { from: 1.5, dur: 0.35 });
    // "seen today", on the older copy
    on($("#s10-d"), seen - 0.2); out($("#s10-c"), seen - 0.14);
    type($("#s10-d-t8"), seen - 0.12, 0.62, 22);
    // over the top
    tl.fromTo(E, { x: 0, y: 0 }, { x: -MOVE, y: -30, duration: 0.8, ease: "power3.inOut", ...off }, saves - 0.06);
    tl.fromTo(E, { y: -30 }, { y: 0, duration: 0.26, ease: "power3.in", ...off }, top - 0.18);
    on($("#s10-h"), top + 0.08); out([$("#s10-d"), $("#s10-ws"), $("#s10-old")], top + 0.12, 0.1); out($("#s10-g"), top + 0.14);
    tl.fromTo(E, { x: -MOVE }, { x: 560, duration: 0.8, ease: "power2.in", ...off }, top + 0.28);
    // "claimed" is gone
    on($("#s10-x"), cl - 0.12, 0.03);
    tl.fromTo($("#s10-x"), { x: 410 }, { x: 0, duration: 0.62, ease: "power3.out" }, cl - 0.1);
    tl.fromTo($("#s10-xu"), { scaleX: 0 }, { scaleX: 1, duration: 0.3, ease: "power2.inOut" }, lost - 0.16);
    tl.fromTo($("#s10-x"), { opacity: 1 }, { opacity: 0.66, duration: 0.5, ease: "none", ...off }, lost + 0.3);
    k.counter(lost, "CHANGES LOST", 1, 0.15); k.pulseMeter(lost, 0.5);
    k.fade($("#s10-n2"), lost + 0.35, 0.4);
    // the record says shelf 3, the shelf is empty, and she is outside
    tl.fromTo($("#s10-h-u6"), { scaleX: 0 }, { scaleX: 1, duration: 0.35, ease: "power2.out" }, shelf - 0.05);
    k.draw([$("#s10-j")], shelf + 0.2, 0.45, 0, "power2.inOut");
    k.pop([$("#s10-jd")], three + 0.1, { from: 0.2, dur: 0.3 });
    tl.fromTo($(".walk"), { x: -390 }, { x: -24, duration: S + T - 0.3 - (umb - 0.15), ease: "power2.out", ...off }, umb - 0.15);
  },
  sfx: (ctx) => [{ name: "page", at: ctx.seg.start + 0.95, vol: 0.2 }, { name: "keys", at: ctx.seg.start + 1.6, vol: 0.24 }, { name: "tick", at: ctx.word("older"), vol: 0.24 }, { name: "keys", at: ctx.word("seen") - 0.1, vol: 0.24 }, { name: "seal", at: ctx.word("top") + 0.06, vol: 0.34 }, { name: "pencil", at: ctx.word("gone") - 0.15, vol: 0.24 }, { name: "pencil", at: ctx.word("shelf"), vol: 0.18 }],
};
