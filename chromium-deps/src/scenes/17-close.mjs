// 17 · One file, and nothing twice. Dawn. The browser of the first frame, still pulled apart, closes
// again in the middle: every sheet goes back into the window, and it turns to face us with the
// letter in it. The two halves of the answer come in on either side: the file, and the shelf.

import { look } from "./_look.mjs";
import { closeCss, closeHtml } from "./_close.mjs";
import { FRONT, PARTS, V } from "../../assets/plates/src/apart-geo.mjs";
import { MID, WHOLE } from "../../assets/plates/src/whole-geo.mjs";

// the facing window, laid on the turned one; and where it comes to rest
const s = 1 / FRONT.s, A = [V.a * s, V.b * s, 0, V.d * s], f = WHOLE.s / FRONT.s;
const m = (a) => `matrix(${a.map((n) => +n.toFixed(4)).join(",")})`;
const DRIFT = 700;
const LAID = m([...A, V.ox + DRIFT - A[0] * FRONT.x, V.oy - A[1] * FRONT.x - A[3] * FRONT.y]);
const REST = m([f, 0, 0, f, WHOLE.x - f * FRONT.x, WHOLE.y - f * FRONT.y]);

export default {
  id: "17",
  css: `${look("#s17")}
#s17 .plate-svg .K-pdfium, #s17 .plate-svg .K-letter { color: var(--link); }
#s17 #s17-front path { vector-effect: non-scaling-stroke; }
#s17 #s17-front .K-win g path { stroke-width: 1.4; }
#s17 #s17-front .K-letter g path { stroke-width: 1.15; }
#s17 .K-mine .tag { stroke: var(--link); fill: color-mix(in oklab, var(--link) 18%, var(--surface)); }
#s17 .q { left: 118px; top: 198px; font-size: 53px; }
#s17 .an { width: 640px; text-align: center; top: 508px; font-size: 56px; line-height: 62px; }
${closeCss("#s17")}`,
  html(ctx) {
    return `<div class="pl" id="s17-asm" data-steps="${PARTS.map((p) => p.i).join(",")}" data-ids="${PARTS.map((p) => p.id).join(",")}" data-drift="${DRIFT}">${ctx.plate("apart")}</div>
<div class="pl" id="s17-front" data-laid="${LAID}" data-rest="${REST}">${ctx.plate("front")}</div>
<div class="ttl q" id="s17-q"><span id="s17-q1">How do you build one browser</span><br><span id="s17-q2">from hundreds of projects?</span></div>
<div class="pl">${ctx.plate("whole")}</div>
<div class="ttl an" style="left:${MID.a - 320}px"><span id="s17-a1">Write every version down</span><br><span id="s17-a2">in one file,</span></div>
<div class="ttl an" style="left:${MID.b - 320}px"><span id="s17-b1">and never compile</span><br><span id="s17-b2">the same thing twice.</span></div>
${closeHtml("s17")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (q) => el.querySelector(q), $$ = (q) => Array.from(el.querySelectorAll(q));
    const w = (x, n) => k.word(seg, x, n), g = (key) => $(".K-" + key);
    const off = (els, at, dur) => tl.fromTo(els, { opacity: 1 }, { opacity: 0, duration: dur ?? 0.3, ease: "none", immediateRender: false }, at);
    const show = (key, at, dur) => tl.fromTo(g(key), { opacity: 0 }, { opacity: 1, duration: dur ?? 0.2, ease: "none" }, at);
    const asm = $("#s17-asm"), ids = asm.dataset.ids.split(","), at = asm.dataset.steps.split(",").map(Number), WX = 150, WY = -22;
    // pulled apart, as it was at the end of the first frame
    tl.fromTo(asm, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, S + 0.02);
    k.rise($("#s17-q1"), w("how") - 0.1, { y: 18, dur: 0.6 });
    k.rise($("#s17-q2"), w("browser") - 0.05, { y: 18, dur: 0.5 });
    // every sheet goes back into the window
    const c = w("build") - 0.05, d = w("hundreds") + 0.25 - c;
    ids.forEach((id, n) => {
      tl.fromTo(g(id), { x: -24 * (n + 1), y: 3.5 * (n + 1) }, { x: 0, y: 0, duration: c - S - 0.1, ease: "power2.out" }, S + 0.02);
      tl.fromTo(g(id), { x: 0, y: 0 }, { x: -at[n] * WX, y: -at[n] * WY, duration: d, ease: "power3.inOut", immediateRender: false }, c);
    });
    tl.fromTo(g("tail"), { x: -216, y: 32 }, { x: 0, y: 0, duration: c - S - 0.1, ease: "power2.out" }, S + 0.02);
    tl.fromTo(g("tail"), { x: 0, y: 0 }, { x: -at[7] * WX - 120, y: -at[7] * WY + 18, duration: d, ease: "power3.inOut", immediateRender: false }, c);
    off(g("tail"), c + 0.75, 0.3);
    tl.fromTo(asm, { x: 0 }, { x: +asm.dataset.drift, duration: d, ease: "power2.inOut", immediateRender: false }, c);
    tl.fromTo(g("axis"), { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none", immediateRender: false }, c + 0.3);
    // and it turns to face us, with the letter in it
    const fr = $("#s17-front"), parts = [fr.querySelector(".K-win"), fr.querySelector(".K-letter")], t = c + d;
    tl.fromTo(fr, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, t - 0.12);
    tl.fromTo(asm, { opacity: 1 }, { opacity: 0, duration: 0.04, ease: "none", immediateRender: false }, t);
    tl.fromTo(parts, { attr: { transform: fr.dataset.laid } }, { attr: { transform: fr.dataset.rest }, duration: 0.95, ease: "power3.inOut" }, t + 0.02);
    // the file
    const a = w("Write") + 0.1;
    off($("#s17-q"), a - 0.35, 0.25);
    show("list", a - 0.05);
    k.draw(g("list"), a - 0.05, 0.6, 0.6);
    k.rise($("#s17-a1"), w("Write") - 0.1, { y: 20, dur: 0.6 });
    k.rise($("#s17-a2"), w("in") - 0.1, { y: 20, dur: 0.6 });
    k.pulseMeter(w("one", 1) - 0.05, 1.6);
    show("a1", w("file") - 0.1, 0.1);
    k.draw(g("a1"), w("file") - 0.1, 0.4, 0.15);
    // and the shelf
    const b = w("and") - 0.15;
    show("boards", w("version") - 0.1);
    k.draw(g("boards"), w("version") - 0.1, 0.5, 0.2);
    tl.fromTo($$(".K-jars .j, .K-mine .j"), { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out", stagger: 0.06 }, b + 0.2);
    k.rise($("#s17-b1"), w("never") - 0.1, { y: 20, dur: 0.6 });
    k.rise($("#s17-b2"), w("same") - 0.15, { y: 20, dur: 0.6 });
    show("a2", w("twice") - 0.05, 0.1);
    k.draw(g("a2"), w("twice") - 0.05, 0.4, 0.15);
    // where to read more
    const end = seg.voStart + seg.vo.duration;
    k.rise($("#s17-more"), end + 0.1, { y: 16, dur: 0.7 });
    k.rise($("#s17-url"), end + 0.35, { y: 16, dur: 0.7 });
    k.rise($("#s17-credit"), end + 0.8, { y: 12, dur: 0.8 });
  },
  sfx(ctx) {
    return [{ name: "page", at: ctx.word("browser") + 0.2, vol: 0.2 }, { name: "tick", at: ctx.word("file"), vol: 0.16 }, { name: "seal", at: ctx.word("twice") + 0.1, vol: 0.26 }];
  },
};
