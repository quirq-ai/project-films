// 08: the three words, each on the thing it names. Beside it, the same thing as it was done when the
// word was young: papers strung on a thread.
import { RUN } from "./_lab.mjs";
import { TH8 as L, art, css, knot1, lab, motion, peg, plate, say, second, trunk, ttl } from "./_world.mjs";

const NAMES = ["YOUR WORDS", "A LOOK", "THE CHANGE", "THE ANSWER"];

export default {
  id: "08",
  css: `${css("#s08")}
#s08 .ttl { font-size: 72px; }
#s08 .lab.r { letter-spacing: 0.8px; font-size: 18px; }
#s08 .ttl.r { transform: translateX(-100%); }
#s08 .ol { stroke: var(--link); stroke-width: 3.2; fill: none; }`,
  html: (ctx) => `${ctx.fig(2, `A THREAD, ITS TURNS, THEIR ITEMS · ${RUN}`)}
${plate(ctx, "oldfile")}
${art([peg(L), trunk(L), second(L), knot1(L),
    [0, 1, 2, 3].map((i) => `<g class="ol${i}"><rect class="ol" x="${L.x + 30 - L.w - 1}" y="${L.t2[i] - 1}" width="${L.w + 2}" height="${L.h + 2}" rx="2"/></g>`),
    `<g class="br"><path class="ac" d="M1030,456H1046V574"/><path class="ac" d="M1030,691H1046V574"/><path class="ac" d="M1046,574H1064"/></g>`,
    `<g class="lead"><path class="ac" d="M246,424V${L.t2[3] + 26}"/>${L.t2.map((y) => `<path class="ac" d="M246,${y + 26}H256"/>`).join("")}</g>`])}
${ttl("s08-thread", 1092, 182, "a thread", "acc")}
${lab("s08-also", 1096, 266, "ALSO CALLED A SESSION")}
${ttl("s08-turn", 1080, 532, "a turn", "acc")}
<div class="ttl acc" id="s08-item" style="left:110px;top:344px;font-size:55px">an item</div>
${NAMES.map((t, i) => lab(`s08-n${i}`, 236, L.t2[i] + 14, t, "r")).join("")}
${lab("s08-old0", 1612, 648, "A FILE WAS ONCE A THREAD", "c")}${lab("s08-old1", 1612, 676, "FOR PAPERS, 1736", "c")}
<div class="say" id="s08-q" style="left:1462px;top:716px;width:300px;text-align:center;font-size:27px;line-height:34px;white-space:normal">"a wire or thread on which loose papers are filed up"</div>
${lab("s08-who", 1612, 798, "BAILEY'S DICTIONARY", "c mut")}`,
  motion: motion((tl, S, T, k, seg, el, H) => {
    const { w } = H;
    H.fig();
    H.engrave(".O-peg", S + 0.05, 0.6);
    H.engrave([".O-c0", ".O-c1"], S + 0.12, 0.7, { each: 0.15 });
    H.put([".n1", ".n2", ".n3", ".n4", ".n5", ".n6", ".n7"], S + 0.2, { each: 0.09 });
    H.engrave([".O-knot", ".O-fray"], S + 0.8, 0.4);
    H.rise("#s08-thread", w("thread") - 0.08, { y: 14, dur: 0.4 });
    H.rise("#s08-also", w("thread") + 0.5, { y: 8, dur: 0.35 });
    // the older thread
    H.engrave(".O-string", S + 0.5, 0.8);
    H.engrave(H.all(".O-oldfile .O-leaf").reverse(), S + 0.6, 0.7, { each: 0.1 });
    H.engrave([".O-string2", ".O-point"], S + 1.5, 0.5);
    H.engrave(".O-foot", S + 1.2, 0.5);
    H.rise(["#s08-old0", "#s08-old1"], S + 1.5, { y: 8, dur: 0.4, stagger: 0.1 });
    H.rise("#s08-q", S + 2.0, { y: 8, dur: 0.4 });
    H.rise("#s08-who", S + 2.3, { y: 8, dur: 0.4 });
    // one message, and all that comes of it
    H.draw(".ol0", w("message") - 0.1, 0.5, 0);
    [".ol1", ".ol2", ".ol3"].forEach((s, i) => H.draw(s, w("all") + i * 0.22, 0.45, 0));
    H.draw(".br", w("turn") - 0.15, 0.5, 0.1);
    H.rise("#s08-turn", w("turn") - 0.05, { y: 14, dur: 0.4 });
    H.hide([".ol0", ".ol1", ".ol2", ".ol3"], w("Each") - 0.2, 0.3);
    // each thing that happens
    H.rise("#s08-item", w("item") - 0.08, { y: 14, dur: 0.4 });
    H.draw(".lead", w("item") + 0.2, 0.3, 0.1);
    ["words", "look", "change"].forEach((x, i) => {
      H.rise(`#s08-n${i}`, w(x) - 0.1, { y: 8, dur: 0.3 });
      H.show(`.ol${i}`, w(x) - 0.1, 0.12, { again: true });
      H.hide(`.ol${i}`, i < 2 ? w(["words", "look", "change"][i + 1]) - 0.15 : w(x) + 1.2, 0.2);
    });
    H.rise("#s08-n3", w("change") + 0.35, { y: 8, dur: 0.3 });
  }),
  sfx: (ctx) => [],
};
