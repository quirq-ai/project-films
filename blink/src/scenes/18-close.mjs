// 18 · The close. The page's own card, with its question, opens as the voice gives the answer, word
// by word, and everything below it, the whole workshop, moves down, as the cards did in frame 06.
// The three rooms light up in their order and are locked. Then where to read more (_close.mjs).

import { act } from "./_act.mjs";
import { closeCss, closeHtml } from "./_close.mjs";
import { TOP, allRooms } from "./16-mistake.mjs";
import { A1, A2, QUESTION, shopCss, strip, world } from "./_shop.mjs";

const p = "s18";
const words = (s) => s.split(" ").map((x) => `<span>${x}</span>`).join(" ");
export default {
  id: "18",
  css: `${shopCss("#s18", { scale: 0.28 })}${closeCss("#s18")}
#s18 .card { position: absolute; left: 410px; top: 166px; width: 1100px; height: 232px; box-sizing: border-box; border: 2px solid var(--ink2); border-bottom: 0; background: var(--surface); }
#s18 .foot { position: absolute; left: 410px; top: 396px; width: 1100px; height: 2px; background: var(--ink2); }
#s18 .ask { position: absolute; left: 446px; top: 192px; font: 700 38px/48px Georgia, serif; color: var(--ink); white-space: nowrap; }
#s18 .ans { position: absolute; left: 446px; top: 268px; font: 400 33px/50px Georgia, serif; color: var(--ink); white-space: nowrap; }
#s18 .rail { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }
#s18 .rail .ln { stroke-dasharray: 100 110; }
#s18 .rail circle { fill: var(--ink); stroke: none; }
`,
  html(ctx) {
    return `${world(ctx, p, { rooms: allRooms(ctx, p), views: { from: TOP, shut: strip(356), open: strip(486) }, at: "from", names: ["style", "layout", "paint"], bare: true, roof: true, glass: ["style", "layout", "paint"] })}
<div class="card" id="s18-card"></div><div class="foot" id="s18-foot"></div><div class="ask" id="s18-ask">${QUESTION}</div><div class="ans" id="s18-ans">${words(A1)}<br>${words(A2)}</div>
<svg class="rail" id="s18-rail"><path class="ln" pathLength="100" d="M560 678H1390"/><path class="ln" pathLength="100" d="M1376 670L1391 678L1376 686"/><circle cx="650" cy="678" r="5"/><circle cx="965" cy="678" r="5"/><circle cx="1308" cy="678" r="5"/></svg>
${closeHtml("s18")}`;
  },
  motion: act(({ S, k, w, $, $$, tw, go, veil, seg }) => {
    const hold = (s, a) => tw(s, a, a, S, 0.05, "none");
    hold(".brs span", { opacity: 0 });
    hold(".gla", { opacity: 0 });
    // day comes back, and the card with its question
    go("shut", S + 0.15, 1.2);
    tw("#s18-card, #s18-foot, #s18-ask", { opacity: 0 }, { opacity: 1 }, S + 0.55, 0.5, "none");
    const C = { clipPath: "inset(0 0 132px 0)" }, O = { clipPath: "inset(0 0 0px 0)" };
    hold("#s18-card", C);
    hold("#s18-foot", { y: -132 });
    ["style", "layout", "paint", "far"].forEach((r) => veil(r, 0, 0.66, S + 0.5, 0.6));
    // it opens, and everything below it moves down
    const o = w("Step") - 0.68;
    tw($("#s18-card"), C, O, o, 0.7, "power2.inOut");
    tw($("#s18-foot"), { y: -132 }, { y: 0 }, o, 0.7, "power2.inOut");
    go("open", o, 0.7, "power2.inOut");
    // the answer, word by word
    const ws = seg.vo.words, i0 = ws.findIndex((x) => /^picture/i.test(x.text)) + 1;
    $$("#s18-ans span").forEach((e, i) => tw(e, { opacity: 0 }, { opacity: 1 }, seg.voStart + ws[i0 + i].start - 0.06, 0.18, "none"));
    veil("style", 0.66, 0, w("Step") - 0.1, 0.3);
    veil("layout", 0.66, 0, w("by") - 0.1, 0.3);
    veil("paint", 0.66, 0, w("step", 1) + 0.1, 0.3);
    k.draw([$$("#s18-rail .ln")[0]], w("always") - 0.1, 0.9, 0);
    k.draw([$$("#s18-rail .ln")[1]], w("always") + 0.7, 0.2, 0);
    tw("#s18-rail circle", { opacity: 0 }, { opacity: 1 }, w("always") + 0.1, 0.2, "none", { stagger: 0.28 });
    k.pulseMeter(w("order"), 2);
    tw($("#s18-rail"), { opacity: 1 }, { opacity: 0 }, w("before") - 0.2, 0.4, "none");
    ["style", "layout", "paint"].forEach((r, i) => {
      const g = "#s18-g-" + r;
      tw($(g), { opacity: 0 }, { opacity: 1 }, w("finished") - 0.1 + i * 0.1, 0.25, "none");
      tw($$(g + " .K-shackle"), { y: -17 }, { y: 0 }, w("work") + i * 0.1, 0.14, "power3.in");
    });
    veil("far", 0.66, 0, w("it") - 0.1, 0.4);
    // where to read more
    const end = seg.voStart + seg.vo.duration;
    k.rise($("#s18-more"), end + 0.1, { y: 16, dur: 0.7 });
    k.rise($("#s18-url"), end + 0.35, { y: 16, dur: 0.7 });
    k.rise($("#s18-credit"), end + 0.8, { y: 12, dur: 0.8 });
  }),
  sfx(ctx) {
    const w = (x, n) => ctx.word(x, n);
    return [
      { name: "page", at: w("Step") - 0.6, vol: 0.2 },
      { name: "pencil", at: w("always") - 0.1, vol: 0.14 },
      { name: "lock", at: w("work") + 0.05, vol: 0.24 },
      { name: "bell", at: ctx.seg.voStart + ctx.seg.vo.duration + 0.2, vol: 0.16 },
    ];
  },
};
