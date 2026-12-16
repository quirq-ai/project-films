// 12 Taking turns. The same two hands and the same card as in 10, at a database. First they hand it
// whole copies, over the turnstile, and one is lost again. Then each hands in only its own change,
// and those have to go through the turnstile, one after the other.
import { CLAIMED, REC, SEEN, cardCss, plus } from "./_card.mjs";
import { CARD, GRIP, at3, deskCss, deskPlate, gone, who } from "./_desk.mjs";
import { hand, handCss } from "./_hands.mjs";
import { TS, cabinet, rotor } from "./_turnstile.mjs";
import { at, base } from "./_mount.mjs";
import { mono } from "../../assets/plates/src/ink.mjs";

const over = (inner, id = "") => `<svg class="over"${id ? ` id="${id}"` : ""} viewBox="0 0 1920 1080">${inner}</svg>`;
const Y = 272, UP = CARD.y - Y; // everything stands a little higher than in 10: the cabinet is taller than the drawer
const SW = 430, LX = 296, RX = 1920 - LX - SW, GY = TS.cy; // the two slips: width, left edges, height
const grip = (side) => [GRIP[side][0], GRIP[side][1] - UP];
/** A slip with one fact on it, drawn in the cabinet's own picture so that the slot can swallow it. */
const slip = (id, x, text, cls, tx) => `<g id="${id}"><rect class="sf ${cls}" x="${x}" y="${GY - 21}" width="${SW}" height="42" rx="5" stroke-width="2.2"/>${mono(tx, GY + 8.5, text, { size: 24, weight: 600, cls: cls ? "ta" : "" })}</g>`;
export default {
  id: "12",
  css: `${base("#s12")}${cardCss("#s12")}${deskCss("#s12")}${handCss("#s12")}
#s12 .over rect.a { stroke: var(--link); }
#s12 .strip { position: absolute; left: 352px; top: 598px; width: 384px; height: 43px; box-sizing: border-box; padding-left: 24px; background: var(--surface); border: 2px solid var(--link); border-radius: 5px; font: 600 24px/39px "JetBrains Mono", monospace; color: var(--link); white-space: pre; }
#s12 .strip u { position: absolute; left: 14px; right: 14px; top: 17px; height: 3.4px; background: var(--ink); transform-origin: 0 50%; }`,
  html(ctx) {
    const tall = { y: Y, style: `height:${11 * CARD.lh + 2 * CARD.pad[0] + 4.4}px` }, mid = { y: Y };
    return `<div class="win"><div class="pw">${deskPlate(ctx, "12")}</div>
${over(gone("s12"))}
<div class="strip" id="s12-x">"claimed": "2026-12-16"<u id="s12-xu"></u></div>
${at3("s12-f", "mid", { lines: REC, ...mid })}${at3("s12-g", "mid", { lines: plus(CLAIMED), hot: [8], ...mid })}${at3("s12-h", "mid", { lines: plus(SEEN), ink: [8], ...mid })}${at3("s12-i", "mid", { lines: plus(CLAIMED, SEEN), hot: [8], ink: [9], ...tall })}
${over(cabinet("s12"))}
<div class="grp" id="s12-shelves">${over(hand("shelves", "back", ...grip("shelves")))}${who("s12-ws", "shelves", CARD.right + CARD.w - 250, Y - 36)}${at3("s12-d", "right", { lines: plus(SEEN), ink: [8], ...mid })}${over(hand("shelves", "front", ...grip("shelves")))}</div>
<div class="grp" id="s12-desk">${over(hand("desk", "back", ...grip("desk")))}${who("s12-wd", "desk", CARD.left, Y - 36)}${at3("s12-b", "left", { lines: plus(CLAIMED), hot: [8], ...mid })}${over(hand("desk", "front", ...grip("desk")))}</div>
<svg class="over" viewBox="0 0 1920 1080"><defs><clipPath id="s12-cl"><rect x="0" y="600" width="${TS.cx}" height="240"/></clipPath><clipPath id="s12-ct"><rect x="-2000" y="0" width="6000" height="795"/></clipPath><clipPath id="s12-cr"><rect x="${TS.cx}" y="600" width="${1920 - TS.cx}" height="240"/></clipPath></defs>
<g clip-path="url(#s12-ct)"><g id="s12-lb">${hand("desk", "back", LX - 8, GY)}</g><g id="s12-rb">${hand("shelves", "back", RX + SW + 8, GY)}</g></g>
<g clip-path="url(#s12-cl)">${slip("s12-sl", LX, '"claimed": "2026-12-16"', "a", LX + 80)}</g><g clip-path="url(#s12-cr)">${slip("s12-sr", RX, '"seen": "2026-12-16"', "", RX + 34)}</g>
${rotor("s12")}
<g id="s12-lf">${hand("desk", "front", LX - 8, GY)}</g><g id="s12-rf">${hand("shelves", "front", RX + SW + 8, GY)}</g></svg></div>
<div class="lab" id="s12-n1" ${at(120, 836)}>HANDED WHOLE COPIES: 1,000 OF 2,000 KEPT</div>
<div class="code" id="s12-q" ${at(120, 832)}>UPDATE items SET body = json_set(body, <span class="acc">'$.claimed', '2026-12-16'</span>) WHERE tag = 1042</div>
<div class="note r" id="s12-q2" ${at(1380, 831, 420)}>and the same for "seen"</div>
<div class="ttl" id="s12-ans" style="left:120px;top:823px;font-size:54px">2,000 of 2,000 kept</div>
<div class="lab" id="s12-n2" ${at(540, 836)}>IN 20 RUNS OF 20</div>
<div class="note r" id="s12-n3" ${at(1000, 831, 800)}>A lock keeps them all too, if every program takes it.</div>
${ctx.fig(8, "LOCAL RUN · SQLITE 3.43.2 AND 3.47.0 · COUNTS ARE THE MEDIAN OF 20 RUNS")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => k.$(s, el), $$ = (s) => k.$$(s, el), w = (x, n) => k.word(seg, x, n), off = { immediateRender: false };
    const loses = w("loses"), too = w("too"), copy = w("copy"), tell = w("tell"), only = w("only"), makes = w("makes"), take = w("take"), turns = w("turns"), all = w("all");
    const MOVE = 453, hide = (els) => tl.fromTo(els, { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    const on = (els, t, d = 0.05) => tl.fromTo(els, { opacity: 0 }, { opacity: 1, duration: d, ease: "none", ...off }, t);
    const out = (els, t, d = 0.05) => tl.fromTo(els, { opacity: 1 }, { opacity: 0, duration: d, ease: "none", ...off }, t);
    k.counter(S, "CHANGES LOST", 0, 0.01);
    tl.fromTo($(".fall"), { x: 26, y: -120 }, { x: -34, y: 70, duration: T, ease: "none" }, S);
    k.fade($(".fig"), S + 0.1, 0.4);
    hide([$("#s12-g"), $("#s12-h"), $("#s12-i"), $("#s12-x"), $("#s12-n1"), $("#s12-q"), $("#s12-q2"), $("#s12-ans"), $("#s12-n2"), $("#s12-n3")]);
    // whole copies, over the top, as before
    const D = $("#s12-desk"), E = $("#s12-shelves");
    tl.fromTo(D, { x: -720 }, { x: 0, duration: 0.6, ease: "power3.out" }, S + 0.1);
    tl.fromTo(E, { x: 720 }, { x: 0, duration: 0.6, ease: "power3.out" }, S + 0.1);
    const t0 = loses - 0.42;
    tl.fromTo(D, { x: 0 }, { x: MOVE, duration: 0.42, ease: "power3.inOut", ...off }, t0);
    on($("#s12-g"), t0 + 0.42); out($("#s12-f"), t0 + 0.46); out([$("#s12-b"), $("#s12-wd")], t0 + 0.46);
    tl.fromTo(D, { x: MOVE }, { x: -560, duration: 0.6, ease: "power2.in", ...off }, t0 + 0.5);
    tl.fromTo(E, { x: 0 }, { x: -MOVE, duration: 0.46, ease: "power3.inOut", ...off }, too - 0.4);
    on($("#s12-h"), too + 0.06); out($("#s12-g"), too + 0.1); out([$("#s12-d"), $("#s12-ws")], too + 0.1);
    tl.fromTo(E, { x: -MOVE }, { x: 560, duration: 0.6, ease: "power2.in", ...off }, too + 0.16);
    // a fast striped sleeve flickers, so its stripes go pale while it moves
    const pale = (els, t, a = 0.1) => tl.fromTo(els, { opacity: 1 }, { opacity: 0.22, duration: a, ease: "none", ...off }, t), dark = (els, t, a = 0.14) => tl.fromTo(els, { opacity: 0.22 }, { opacity: 1, duration: a, ease: "none", ...off }, t);
    const HE = $$("#s12-shelves .hs"), HR = $$("#s12-rb .hs");
    pale(HE, too - 0.38); dark(HE, too - 0.08); pale(HE, too + 0.2);
    on($("#s12-x"), too + 0.1, 0.03);
    tl.fromTo($("#s12-x"), { x: 410 }, { x: 0, duration: 0.5, ease: "power3.out" }, too + 0.12);
    tl.fromTo($("#s12-xu"), { scaleX: 0 }, { scaleX: 1, duration: 0.28, ease: "power2.inOut" }, too + 0.6);
    k.counter(too + 0.6, "CHANGES LOST", 1, 0.15);
    on($("#s12-n1"), too - 0.35, 0.3);
    // only the change
    const t1 = tell - 0.12;
    out([$("#s12-x"), $("#s12-n1")], t1 - 0.2, 0.3); on($("#s12-f"), t1 - 0.2, 0.3); out($("#s12-h"), t1 + 0.1, 0.12);
    k.counter(t1, "CHANGES LOST", 0, 0.2);
    const L = [$("#s12-lb"), $("#s12-lf"), $("#s12-sl")], R = [$("#s12-rb"), $("#s12-rf"), $("#s12-sr")];
    tl.fromTo(L, { x: -760 }, { x: 0, duration: 0.65, ease: "power3.out" }, t1 + 0.05);
    tl.fromTo(R, { x: 760 }, { x: 0, duration: 0.65, ease: "power3.out" }, t1 + 0.15);
    on([$("#s12-q")], tell + 0.05, 0.3); on([$("#s12-q2")], tell + 0.5, 0.3);
    // one goes in, the other waits at the arm
    const A = 430, B = 240, LH = [$("#s12-lb"), $("#s12-lf")], RH = [$("#s12-rb"), $("#s12-rf")], rot = $("#s12-rot"), o = { svgOrigin: "960 724" };
    const ta = makes + 0.02, tb = take + 0.02;
    tl.fromTo(L, { x: 0 }, { x: A, duration: 0.5, ease: "power2.inOut", ...off }, ta);
    tl.fromTo(R, { x: 0 }, { x: -138, duration: 0.5, ease: "power2.inOut", ...off }, ta);
    tl.fromTo($("#s12-sl"), { x: A }, { x: A + B, duration: 0.24, ease: "power1.in", ...off }, ta + 0.5);
    tl.fromTo(LH, { x: A }, { x: -560, duration: 0.8, ease: "power2.in", ...off }, ta + 0.56);
    tl.fromTo(rot, { rotation: 0, ...o }, { rotation: 60, ...o, duration: 0.3, ease: "back.out(1.6)" }, ta + 0.6);
    on($("#s12-g"), ta + 0.72, 0.12); out($("#s12-f"), ta + 0.84);
    tl.fromTo(R, { x: -138 }, { x: -A, duration: 0.34, ease: "power2.inOut", ...off }, tb + 0.12);
    pale(HR, tb + 0.12); dark(HR, tb + 0.38); pale(HR, tb + 0.62, 0.2);
    tl.fromTo($("#s12-sr"), { x: -A }, { x: -A - B, duration: 0.24, ease: "power1.in", ...off }, tb + 0.46);
    tl.fromTo(RH, { x: -A }, { x: 560, duration: 0.8, ease: "power2.in", ...off }, tb + 0.52);
    tl.fromTo(rot, { rotation: 60, ...o }, { rotation: 120, ...o, duration: 0.3, ease: "back.out(1.6)", ...off }, tb + 0.58);
    tl.fromTo($("#s12-i"), { y: 0 }, { y: -35, duration: 0.3, ease: "power2.out" }, tb + 0.7);
    on($("#s12-i"), tb + 0.68, 0.06); out($("#s12-g"), tb + 0.72);
    tl.fromTo($("#s12-i-t9"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, tb + 0.78);
    // all of them
    out([$("#s12-q"), $("#s12-q2")], turns + 0.05, 0.25);
    k.rise($("#s12-ans"), all - 0.02, { y: 18, dur: 0.45 });
    on($("#s12-n2"), w("thousand") - 0.1, 0.35); on($("#s12-n3"), turns + 0.3, 0.35);
  },
  sfx: (ctx) => [{ name: "page", at: ctx.word("loses"), vol: 0.18 }, { name: "page", at: ctx.word("too"), vol: 0.18 }, { name: "keys", at: ctx.word("only"), vol: 0.2 }, { name: "lock", at: ctx.word("makes") + 0.62, vol: 0.34 }, { name: "lock", at: ctx.word("take") + 0.6, vol: 0.34 }, { name: "bell", at: ctx.word("kept"), vol: 0.16 }],
};
