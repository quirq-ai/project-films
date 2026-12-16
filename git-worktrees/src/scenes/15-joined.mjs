// 15 · Joined, and broken. Two files, both right at their own desk: prices in cents, and free
// delivery over 50. Git joins the five branches in the lab's order, with no conflict. Then the two
// numbers meet: 450 is over 50, and the shop's own answer says delivery: '$0.00'. After a second
// of quiet the tests' column fills in: four times pass, and the fifth fails.

import { CX, FILE, FIVE, JOBS, JOINS, SHOP, css, floor, hot, icon, ids, light, list, lit, motion, note, num, stage, stroke, over, tags, threads } from "./_room.mjs";

// the order the lab joined them in, and the name that main had after each of them
const ORDER = ["login", "search", "help", "prices", "delivery"], MAIN = [FIVE.login, ...JOINS];
const W = 216, P = 112, D = 760, Y = 676; // the files' cards; the two slips, and the top of both
const TICK = '<svg class="ic" viewBox="0 0 24 24" width="26" height="26" stroke-width="3"><path d="M4,13l6,6L21,5"/></svg>';

export default {
  id: "15",
  css: `${css("#s15")}${lit("#s15", [SHOP, ...Object.values(FIVE)])}
#s15 .w { opacity: 0.6; }
#s15 .ov .j { stroke-width: 5.4; }
#s15 .file { position: absolute; top: ${Y}px; width: ${W}px; height: 56px; box-sizing: border-box; border: 2.5px solid var(--ink); border-radius: 5px; background: var(--surface); color: var(--ink); text-align: center; font: 600 27px/50px "JetBrains Mono", monospace; white-space: nowrap; z-index: 2; }
#s15 .slip { position: absolute; top: ${Y + 53}px; width: 624px; height: 140px; box-sizing: border-box; border: 2.5px solid var(--ink); border-radius: 0 5px 5px 5px; background: var(--surface); }
#s15 .slip p { position: absolute; left: 26px; margin: 0; white-space: pre; font: 400 26px/36px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink2); top: 14px; }
#s15 .slip p.big { top: 58px; font-size: 44px; line-height: 62px; color: var(--ink); }
#s15 .slip b { font-weight: 600; color: var(--link); }
#s15 .ok1 { position: absolute; top: ${Y + 14}px; display: flex; align-items: center; gap: 12px; font: 500 24px/30px "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s15 .fly { position: absolute; z-index: 3; white-space: pre; font: 600 44px/62px "JetBrains Mono", monospace; color: var(--link); transform-origin: 0 0; }
#s15 #s15-a { left: 120px; } #s15 #s15-b { left: 772px; }
#s15-over { position: absolute; left: 566px; top: 700px; font: italic var(--serif-w) 66px/76px var(--serif); color: var(--link); white-space: nowrap; }
#s15-cmd { position: absolute; left: 121px; top: 780px; white-space: pre; font: 400 21px/26px "JetBrains Mono", monospace; color: var(--ink2); }
#s15-out { position: absolute; left: 119px; top: 812px; white-space: pre; font: 400 54px/66px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); }
#s15-out b { font-weight: 600; color: var(--link); }
#s15 .row .res { left: 262px; font-weight: 600; }
#s15 .row .res.bad { left: 256px; top: 1px; height: 27px; line-height: 27px; padding: 0 7px; border-radius: 4px; background: var(--link); color: var(--surface); }`,
  html(ctx) {
    const rows = ORDER.map((j, n) => [j, icon(j, 22), j, `<span class="sha${n ? "" : " hot"}">${MAIN[n]}</span><span class="res${n === 4 ? " bad" : ""}">${n === 4 ? "FAIL" : "pass"}</span>`]);
    return `${light("s15")}${ctx.fig(10, "LOCAL RUN · FIVE JOINS, THE TESTS AFTER EACH")}
${stage(ctx, "s15", "bulbs", "agents")}${threads("s15", 584)}${threads("s15", 584, "j", "joins")}${stage(ctx, "s15", "desks", "cabinet")}${floor("s15")}${tags("s15")}${hot("s15", "prices")}${hot("s15", "delivery")}
${ids("s15")}
${JOBS.map((j, i) => `<div class="file" id="s15-f-${j}" style="left:${CX[2] + (i - 2) * (W + 2) - W / 2}px">${FILE[j]}</div>`).join("")}
<div class="slip" id="s15-p" style="left:${P}px"><p id="s15-p1">// in cents</p><p class="big" id="s15-p2">... coffee: <b>450</b>, ...</p></div>
<div class="slip" id="s15-d" style="left:${D}px"><p id="s15-d1">import { price } from "./prices.js";</p><p class="big" id="s15-d2">const FREE_FROM = <b>50</b>;</p></div>
<div class="ok1" id="s15-ok-p" style="left:${P + W + 24}px">${TICK}<span>the tests pass</span></div><div class="ok1" id="s15-ok-d" style="left:${D + W + 24}px">${TICK}<span>the tests pass</span></div>
<div class="fly" id="s15-fly1" data-layout-allow-overlap style="left:${(P + 28.5 + 12 * 26.4).toFixed(1)}px;top:${Y + 113.5}px">450</div><div class="fly" id="s15-fly2" data-layout-allow-overlap style="left:${(D + 28.5 + 18 * 26.4).toFixed(1)}px;top:${Y + 113.5}px">50</div>
${list("s15", 'MAIN: 5 JOINS<span id="s15-nc">, NO CONFLICT</span>', rows)}
${over([stroke("M1443,815H1802V846H1443Z", "s15-ring")])}
${num("s15-a", 450, ["ONE COFFEE,", "COUNTED IN CENTS"])}${num("s15-b", 50, ["FREE DELIVERY,", "MEANT IN DOLLARS"])}
<div id="s15-over">is over</div>
<div id="s15-cmd">shop$ node buy.js coffee</div><div id="s15-out">{ items: '$4.50', <b>delivery: '$0.00'</b> }</div>
${note("s15-note", ["SO RUN THE TESTS", "AFTER EVERY JOIN"], { x: 1192, y: 716 })}`;
  },
  motion: motion((tl, S, T, k, seg, el, H, D) => {
    const { $, $$, w } = H, eyes = $$("#s15-agents .eyes"), J = D.JOBS;
    const type = (s, at, dur, n = 20) => tl.fromTo(s, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 -1% 0 0)", duration: dur, ease: `steps(${n})` }, at);
    const open = (s, at) => tl.fromTo(s, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 -1% 0)", duration: 0.45, ease: "power2.out" }, at);
    // the five files come off the desks and move together: does the work fit?
    J.forEach((j, i) => {
      const f = "#s15-f-" + j, x0 = (i - 2) * (262 - D.W - 2), t = S + 0.35 + i * 0.07;
      tl.fromTo(f, { opacity: 0, y: -110, x: x0 }, { opacity: 1, y: 40, x: x0, duration: 0.55, ease: "power3.out" }, t);
      H.to(f, w("fits") - 0.05, 0.6, { x: x0 }, { x: 0 }, { ease: "power2.inOut" });
      H.look(eyes[i], w("no", 0) + i * 0.05, [0, 0], [0, 6]);
    });
    // one job put prices in cents, one made delivery free over fifty
    const one = w("one", 0) - 0.12, two = w("one", 1) - 0.1;
    H.hide("#s15-f-login, #s15-f-search, #s15-f-help", one, 0.25);
    H.to("#s15-f-prices", one, 0.6, { x: 0, y: 40 }, { x: D.TO[0], y: 0 });
    H.to("#s15-f-delivery", one, 0.6, { x: 0, y: 40 }, { x: D.TO[1], y: 0 });
    H.hot("prices", one);
    open("#s15-p", one + 0.5);
    type("#s15-p2", w("put") - 0.05, 0.8);
    type("#s15-p1", w("cents") - 0.1, 0.35, 11);
    H.hot("delivery", two);
    open("#s15-d", two + 0.05);
    H.show("#s15-d1", two + 0.35, 0.2);
    type("#s15-d2", w("free", 0) - 0.15, 0.8);
    // each was right
    H.rise("#s15-ok-p", w("each") - 0.1, { y: 10, dur: 0.35 });
    H.rise("#s15-ok-d", w("each") + 0.25, { y: 10, dur: 0.35 });
    // Git joins them, one by one
    const g = w("git") - 0.05;
    H.rise("#s15-lh", g, { y: 10, dur: 0.35 });
    D.ORDER.forEach((j, n) => {
      const t = g + 0.15 + n * 0.33;
      H.line("#s15-j-" + j, t, 0.42, 0, "power2.inOut");
      H.rise("#s15-b-" + j, t + 0.3, { y: 10, dur: 0.3 });
      if (n) H.show(`#s15-cabinet .K-d-${D.MAIN[n].slice(0, 2)}`, t + 0.4, 0.15, { first: n !== 3 });
    });
    H.show("#s15-nc", w("without") - 0.05, 0.2);
    // now the two numbers meet
    const now = w("now") - 0.05;
    H.hide("#s15-f-prices, #s15-f-delivery, #s15-p, #s15-d, #s15-ok-p, #s15-ok-d", now, 0.3);
    H.hide("#s15-joins", now, 0.4);
    [["#s15-fly1", "#s15-a", 124], ["#s15-fly2", "#s15-b", 776]].forEach(([f, n, x], i) => {
      const e = $(f), t = now + i * 0.12;
      H.show(f, t, 0.05);
      H.to(f, t, 0.55, { x: 0, y: 0, scale: 1 }, { x: x - parseFloat(e.style.left), y: 680 - parseFloat(e.style.top), scale: 1.75 });
      H.hide(f, t + 0.4, 0.16);
      H.show(n + " b", t + 0.38, 0.2);
      H.rise(n + " span", t + 0.45, { y: 10, dur: 0.4 });
    });
    H.rise("#s15-over", w("fifty", 1) - 0.1, { y: 14 });
    H.show("#s15-cmd", w("ships") - 0.1, 0.1);
    H.show("#s15-out", w("ships") + 0.3, 0.08);
    // a second of quiet, and then the tests
    const te = w("only") + 0.05;
    D.ORDER.forEach((j, n) => H.show(`#s15-b-${j} .res`, n < 4 ? te + n * 0.13 : w("noticed") - 0.1, 0.1));
    H.line("#s15-ring", w("noticed") - 0.1, 0.5);
    eyes.forEach((e, i) => H.look(e, w("noticed") + i * 0.05, [0, 6], [6, 5]));
    H.rise("#s15-note", H.voEnd - 0.15, { y: 10 });
  }, { JOBS, ORDER, MAIN, W, TO: [P - (CX[2] - (W + 2) - W / 2), D - (CX[2] - W / 2)] }),
  sfx(ctx) {
    const g = ctx.word("git") - 0.05;
    return [{ name: "page", at: ctx.word("no", 0) + 0.2, vol: 0.16 }, { name: "keys", at: ctx.word("put"), vol: 0.14 }, { name: "keys", at: ctx.word("free", 0) - 0.1, vol: 0.14 }, ...[0, 1, 2, 3, 4].map((n) => ({ name: "seal", at: g + 0.5 + n * 0.33, vol: 0.13 })), { name: "bell", at: ctx.word("ships") + 0.35, vol: 0.14 }, ...[0, 1, 2, 3].map((n) => ({ name: "tick", at: ctx.word("only") + 0.06 + n * 0.13, vol: 0.18 })), { name: "seal", at: ctx.word("noticed") - 0.08, vol: 0.34 }];
  },
};
