// 19 · A plan is not a promise. The ledger holds what was built before; the plot on the cloud is
// empty, and nobody has asked it anything yet. Then the article's test: the key on the card turns
// out to be made up, and the plan fills the plot with thirty-six crates all the same. Every one
// of them is dashed.

import { bucket, drum, page } from "../../assets/plates/src/shapes.mjs";
import { STRIP, art, artCss, bar, cardCss, g, strip, stripCss, typed } from "./_art.mjs";

const L = { x: 140, y: 226, w: 452, h: 232 }, HEAD = 62, RH = 54, MID = 246;
const top = (i) => L.y + HEAD + 8 + RH * i;
const ROWS = ["aws_db_instance.shop", "aws_s3_bucket.photos", "random_password.db"];
const CARD = { x: 140, y: 486, w: 452, h: 200 };

export default {
  id: "19",
  css: `${artCss("#s19")}${stripCss("#s19")}${cardCss("#s19", { font: 30, lh: 46, pad: 10, padX: 34 })}
#s19 .vf { fill: color-mix(in oklab, var(--surface) 88%, transparent); }
#s19 .pa { position: absolute; left: ${L.x + 52}px; top: ${L.y + 8}px; font: var(--display-w) 50px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s19 .pa b { position: relative; display: inline-block; font-weight: inherit; }
#s19 .pa u { position: absolute; left: 0; right: 0; bottom: -2px; height: 3.5px; background: var(--link); transform-origin: 0 50%; }
#s19 .md { position: absolute; left: 318px; font: 400 21px/1 "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; }
#s19 .card { position: absolute; left: ${CARD.x}px; top: ${CARD.y}px; width: ${CARD.w}px; height: ${CARD.h}px; box-sizing: border-box; border: 2px solid var(--ink); border-radius: 14px; background: var(--surface); }
#s19 .lg { position: absolute; left: 372px; top: ${CARD.y + 22}px; font: var(--display-w) 44px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s19 .mu { position: absolute; left: 372px; top: ${CARD.y + 76}px; padding: 5px 14px 7px; border: 3px solid var(--link); border-radius: 8px; font: italic var(--serif-w) 36px/1 var(--serif); color: var(--link); white-space: nowrap; transform: rotate(-4deg); background: var(--surface); }
#s19 .sm { position: absolute; left: ${CARD.x + 24}px; font: italic var(--serif-w) 24.5px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s19 .ti { position: absolute; left: 700px; top: 232px; font: var(--display-w) 76px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s19 .ti i { font-style: normal; color: var(--link); }
#s19 .tt { left: 140px; top: 716px; width: 1650px; height: 152px; }
`,
  html(ctx) {
    return `<div class="card" id="s19-card"></div>
<div class="pw" id="s19-pw">${ctx.plate("crates")}</div>
${ctx.fig(14, "MEASURED FOR THE ARTICLE, OCT 2026 · MADE-UP KEYS, LOGIN CHECKS OFF, 36 TO ADD")}
${art("s19-art", [g("page", page(L.x, L.y, L.w, L.h, [top(1) - 4, top(2) - 4], { head: HEAD - 4, sheets: 1 })), g("e0", drum(MID, top(0) + RH - 8, 38, 40)), g("e1", bucket(MID, top(1) + RH - 8, 36))])}
${strip("s19-e2", MID - STRIP(5.6).w / 2, top(2) + 20, 5.6, { state: "made", dots: true })}
${ROWS.map((r, i) => `<div class="md" id="s19-m${i}" style="top:${top(i) + 16}px">${r}</div>`).join("")}
<div class="pa" id="s19-pa">the <b>past<u id="s19-pu"></u></b></div>
<div class="lg" id="s19-lg">the login</div>
<div class="mu" id="s19-mu">made up</div>
<div class="sm" id="s19-s0" style="top:${CARD.y + 138}px">The test switched the login checks off.</div>
<div class="sm" id="s19-s1" style="top:${CARD.y + 168}px">By default, the AWS provider checks first.</div>
<div class="ti"><span id="s19-t0">a plan is </span><i id="s19-t1">not a promise</i></div>
<div class="term tt" id="s19-tt">${bar("THE ARTICLE'S RUN · ONE PLAN FOR AWS, GOOGLE CLOUD AND AZURE · NOTHING WAS BUILT")}<div class="body"><div class="ln"><span class="ps">$ </span>${typed("s19-cmd", "terraform plan")}</div><div class="ln" id="s19-pl">Plan: <span class="hl">36 to add<u id="s19-u"></u></span>, 0 to change, 0 to destroy. Actions: 1 to invoke.</div></div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), w = (x, n) => k.word(seg, x, n);
    const K = (key) => el.querySelector(".K-" + key);
    const G = (key, at, dur = 0.7, spread = 0.5) => {
      const g = K(key);
      k.draw(Array.from(g.querySelectorAll("path,rect,circle,line,ellipse")), at, dur, spread);
      tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, at);
      const pf = g.querySelectorAll(".pf");
      if (pf.length) tl.fromTo(pf, { fillOpacity: 0 }, { fillOpacity: 1, duration: dur * 0.6, ease: "none" }, at + dur * 0.5);
    };
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    // the past, on its page; the plot, empty; a key on a card
    G("page", S + 0.02, 0.6, 0.5); k.fade($("#s19-pa"), S + 0.25, 0.35);
    G("e0", S + 0.35, 0.4, 0.5); G("e1", S + 0.45, 0.4, 0.5); k.fade($("#s19-e2"), S + 0.6, 0.3);
    [0, 1, 2].forEach((i) => k.fade($("#s19-m" + i), S + 0.4 + i * 0.1, 0.3));
    G("cloud", S + 0.1, 0.8, 0.6); G("pegs", S + 0.6, 0.4, 0.4);
    tl.fromTo($("#s19-card"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, S + 0.3);
    G("key", S + 0.5, 0.5, 0.5); k.fade($("#s19-lg"), S + 0.55, 0.3);
    tl.fromTo($("#s19-tt"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, S + 0.4);
    k.strike($("#s19-pu"), w("past") - 0.1, 0.4, 0);
    k.rise($("#s19-t0"), w("plan") - 0.1, { y: 14, dur: 0.45 });
    k.rise($("#s19-t1"), w("not") - 0.1, { y: 14, dur: 0.45 });
    // one test
    k.fade($("#s19-s0"), w("In") - 0.05, 0.35); k.fade($("#s19-s1"), w("one") + 0.1, 0.35);
    k.typeOn($("#s19-cmd"), w("plan", 1) - 0.25, 0.7);
    k.pop($("#s19-mu"), w("made-up") - 0.05, { from: 1.5, dur: 0.3 });
    // the plan fills the plot all the same
    tl.fromTo($("#s19-pl"), { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none" }, w("said") - 0.05);
    const a = w("thirty-six") - 0.1;
    k.strike($("#s19-u"), a + 0.05, 0.5, 0);
    for (let i = 0; i < 36; i++) G("k" + i, a + (i % 9) * 0.05 + Math.floor(i / 9) * 0.2, 0.35, 0.1);
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("past"), vol: 0.17 },
      { name: "keys", at: ctx.word("plan", 1), vol: 0.22 },
      { name: "seal", at: ctx.word("made-up"), vol: 0.26 },
      ...[0, 1, 2, 3].map((r) => ({ name: "tick", at: ctx.word("thirty-six") + r * 0.2, vol: 0.18 })),
    ];
  },
};
