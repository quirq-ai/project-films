// 12 · The bill keeps moving. First the proof that "everyone" is meant: another program, another
// database, the same refusal (the run on this Mac). Then the slip deals out where it has been:
// the report, the shop, everyone. Then the hinge of the film: the cabinet goes, the pile tips over,
// and lies there as a numbered strip. "What if the pile were the plan?"

import { base } from "./_mount.mjs";
import { billBox, billCss, billHtml, BILL } from "./_bill.mjs";
import { termCard, termCss } from "./_term.mjs";
import { B } from "../../assets/plates/src/brim-geo.mjs";
import { rand } from "../../assets/plates/src/ink.mjs";

const SH = 712; // the tank stands this much further left than in frame 11
const ROWS = Math.floor((B.t1 - B.t0 - 6) / 8), cx = B.x - SH + B.w / 2, sw = B.w - 88;
const slabs = Array.from({ length: ROWS }, (_, i) => {
  const dw = rand(i, 9) * 6, dx = (rand(i, 4) - 0.5) * 8;
  return `<rect class="sl ${i ? "sf" : "kt"}" x="${(cx - sw / 2 + dx + dw / 2).toFixed(1)}" y="${(B.t1 - 4 - (i + 1) * 8 + 0.8).toFixed(1)}" width="${(sw - dw).toFixed(1)}" height="6.4" rx="1.6"/>`;
}).join("");
const PITCH = 32, X0 = 128, YS = 742; // the strip it becomes: one cell for each slab

export default {
  id: "12",
  css: `${base("#s12")}${billCss("#s12")}${termCss("#s12", { font: 20, lh: 34, pad: 18, padX: 26 })}
#s12 .tank { position: absolute; left: ${-SH}px; top: 0; width: 1920px; height: 1080px; }
#s12 .tank .K-pile, #s12 .tank .K-lamp, #s12 .tank .K-lampx, #s12 .tank .K-two, #s12 .tank .K-link, #s12 .tank .K-go, #s12 .tank .K-stop { display: none; }
#s12 .name { left: ${B.x - SH + B.w / 2 - 130}px; width: 260px; top: ${B.y0 + 35}px; font-size: 24px; letter-spacing: 6px; text-indent: 6px; }
#s12 .term { left: 590px; top: 296px; width: 712px; height: 152px; }
#s12 .also { left: 594px; top: 484px; width: 700px; font-size: 30px; }
#s12 .hang { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; transform-origin: ${BILL.x + BILL.w / 2}px ${BILL.y + 18}px; }
#s12 .sl { vector-effect: non-scaling-stroke; stroke-width: 1.5; }
#s12 .ask1 { position: absolute; left: 110px; width: 1700px; text-align: center; font: var(--display-w) 178px/1 var(--display); color: var(--ink); white-space: nowrap; letter-spacing: -0.01em; }
#s12 .ask1 span { display: inline-block; }
#s12 .no { position: absolute; top: 826px; width: ${PITCH * 5}px; text-align: center; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--muted); }
`,
  html(ctx) {
    const one = (id, o) => `<div class="hang" id="${id}-g">${billHtml(id, o)}</div>`;
    const no = [0, 10, 20, 30, 40, 50].map((i) => `<div class="no" style="left:${X0 + i * PITCH - PITCH * 2}px">${(5000 + i).toLocaleString("en-US")}</div>`).join("");
    return `<div class="cam" id="s12-cab"><div class="tank">${ctx.plate("brim")}</div><div class="name">POSTGRES</div></div>
<svg class="over" viewBox="0 0 1920 1080"><path class="a dr" id="s12-bar" pathLength="100" d="M${B.x - SH + B.w + 30} 332V412" stroke-width="5"/><g id="s12-gog"><path class="dr" id="s12-go" pathLength="100" d="M582 372H530M543 361L530 372L543 383"/></g><g id="s12-pile">${slabs}</g></svg>
<div class="term" id="s12-term">${termCard(ctx, "s12t", { label: "ANOTHER PROGRAM, ANOTHER DATABASE", lines: [["c", "notify loans, 'book 7 is back';", "library=# "], ["o", "ERROR:  too many notifications in the NOTIFY queue"]], under: { 1: "too many notifications" } })}</div>
<div class="note also" id="s12-also">one pile for every database on the server</div>
${billBox(`${one("s12a", { held: [["Redis", "in memory"]], paid: ["the report"], amounts: ["32,286 sales, gone"], hands: { b: "plain" } })}${one("s12b", { held: [["NATS", "in memory"]], paid: ["the shop"], amounts: ["20 times slower"], hands: { b: "shop" } })}${one("s12c", { held: [["Postgres", "one pile, on disk"]], paid: ["the report", "the shop", "everyone"], old: [0, 1], amounts: ["no sale can be saved"], hands: { b1: "bare", b2: "bare", r: "plain", l: "shop" } })}`)}
<div class="ask1" id="s12-q1" style="top:250px"><span id="s12-w1">What if</span> <span id="s12-w2">the pile</span></div>
<div class="ask1" id="s12-q2" style="top:436px"><span id="s12-w3">were</span> <span id="s12-w4" class="acc">the plan?</span></div>
${no}
${ctx.fig(10, "LOCAL RUN, THE SAME SERVER")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    k.counter(S, "HELD FOR THE REPORT", 1048501, 0.1);
    k.fade($(".fig"), S, 0.4);
    // the tank slides over to the left, and another program tries
    const cab = $("#s12-cab"), pile = $("#s12-pile");
    tl.fromTo([cab, pile], { x: 712 }, { x: 0, duration: 0.9, ease: "power3.inOut" }, S);
    tl.fromTo($("#s12-term"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, S + 0.66);
    k.typeOn($("#s12t-c0"), S + 0.92, 0.65);
    const e = S + 1.8;
    k.draw([$("#s12-go")], e - 0.5, 0.4, 0);
    k.draw([$("#s12-bar")], e - 0.12, 0.16, 0);
    k.fade($("#s12t-l1"), e, 0.12);
    k.strike($("#s12t-u1"), e + 0.12, 0.35);
    k.rise($("#s12-also"), S + 1.25, { y: 10, dur: 0.4 });
    // the bill, put back on its nail: the hands let go, the old names go, it makes room
    const t = w("So") - 0.35, c = "#s12c", hang = $("#s12c-g");
    tl.fromTo([$("#s12-term"), $("#s12-also"), $("#s12-gog"), $("#s12-bar"), $(".fig")], { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.3, ease: "none", immediateRender: false }, t - 0.1);
    tl.fromTo($$(`${c}-bill .hd-r`), { x: 0 }, { x: 380, duration: 0.5, ease: "power2.in" }, t);
    tl.fromTo($$(`${c}-bill .hd-l`), { x: 0, opacity: 1 }, { x: -200, opacity: 0, duration: 0.45, ease: "power2.in" }, t);
    tl.fromTo($$(`${c}-bill .hd-b1, ${c}-bill .hd-b2`), { y: 0, opacity: 1 }, { y: 190, opacity: 0, duration: 0.45, ease: "power2.in" }, t + 0.05);
    tl.fromTo(hang, { scale: 1, x: 0 }, { scale: 0.86, x: 0, duration: 0.8, ease: "power2.inOut" }, t + 0.3);
    tl.fromTo([$(`${c}-p0`), $(`${c}-p1`), $(`${c}-p2`), $(`${c}-a0`)], { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none" }, t + 0.35);
    // where it has been: the slip deals out two more of itself, and each gets its name on the word
    const deal = (id, to, at) => {
      tl.fromTo($(`#${id}-g`), { opacity: 0 }, { opacity: 1, duration: 0.02, ease: "none" }, at);
      tl.fromTo($(`#${id}-g`), { scale: 0.86, x: 0 }, { scale: 0.86, x: to, duration: 0.7, ease: "power3.out" }, at);
      tl.fromTo($(`#${id}-bill`), { rotation: -5 }, { rotation: 0, duration: 1.2, ease: "elastic.out(1,0.5)" }, at + 0.3);
    };
    deal("s12a", -700, w("bill") + 0.1);
    deal("s12b", -350, w("bill") + 0.34);
    const pay = (id, at, i) => {
      k.rise([$(`#${id}-p${i}`), $(`#${id}-a0`)], at, { y: 14, dur: 0.4, stagger: 0.04 });
      tl.fromTo($$(`#${id}-bill .hd-b`), { y: 200, opacity: 0 }, { y: 0, opacity: 1, duration: 0.42, ease: "power3.out" }, at);
    };
    pay("s12a", w("to", 1) - 0.08, 0);
    pay("s12b", w("to", 2) - 0.24, 0);
    const v = w("to", 3) - 0.1;
    tl.fromTo([$(`${c}-p2`), $(`${c}-a0`)], { opacity: 0, y: -70 }, { opacity: 1, y: -84, duration: 0.4, ease: "power3.out", immediateRender: false, stagger: 0.1 }, v - 0.06);
    tl.fromTo($$(`${c}-bill .hd-b1, ${c}-bill .hd-b2`), { y: 190, opacity: 0 }, { y: 0, opacity: 1, duration: 0.42, ease: "power3.out", immediateRender: false, stagger: 0.03 }, v - 0.05);
    // the hinge: on "What" everything else leaves, and on "if" the question has the place to itself
    const q = w("What");
    ["s12a", "s12b", "s12c"].forEach((id, i) => {
      const x = [-700, -350, 0][i];
      tl.fromTo($(`#${id}-g`), { x, y: 0, opacity: 1 }, { x, y: 46, opacity: 0, duration: 0.32, ease: "power1.in", immediateRender: false }, q - 0.1 + i * 0.03);
    });
    tl.fromTo(cab, { opacity: 1 }, { opacity: 0, duration: 0.45, ease: "none", immediateRender: false }, q);
    k.rise($("#s12-w1"), w("if") - 0.05, { y: 40, dur: 0.55 });
    k.rise($("#s12-w2"), w("pile") - 0.28, { y: 40, dur: 0.6 });
    k.rise($("#s12-w3"), w("were") - 0.1, { y: 40, dur: 0.6 });
    k.rise($("#s12-w4"), w("plan") - 0.26, { y: 40, dur: 0.7 });
    // and the pile tips over: the top card lands at the far right, the kettle at the left
    const rows = $$("#s12-pile .sl"), n = rows.length, go = w("pile") - 0.35;
    rows.forEach((r, i) => {
      const bx = +r.getAttribute("x") + r.getAttribute("width") / 2, by = +r.getAttribute("y") + 3.2;
      const tx = 128 + i * 32 + 16, sx = 116 / r.getAttribute("width"), sy = 26 / 6.4;
      const at = go + (n - 1 - i) * 0.006, d = 1.15;
      tl.fromTo(r, { x: 0, rotation: 0, scaleX: 1, scaleY: 1, transformOrigin: "50% 50%" }, { x: tx - bx, rotation: 90, scaleX: sx, scaleY: sy, duration: d, ease: "power2.in" }, at);
      tl.fromTo(r, { y: 0 }, { y: 742 - by, duration: d, ease: "power2.out" }, at);
    });
    k.fade($$(".no"), w("plan") + 0.35, 0.5);
    k.pulseMeter(w("plan"), 1.8);
  },
  sfx(ctx) {
    const w = ctx.word, s = ctx.seg.start;
    return [
      { name: "keys", at: s + 0.92, vol: 0.24 }, { name: "seal", at: s + 1.8, vol: 0.3 }, { name: "page", at: w("bill") + 0.15, vol: 0.3 }, { name: "page", at: w("to", 2) - 0.2, vol: 0.3 }, { name: "page", at: w("to", 3) - 0.05, vol: 0.26 },
      { name: "whoosh", at: w("pile") - 0.2, vol: 0.28 }, { name: "bell", at: w("plan"), vol: 0.2 },
    ];
  },
};
