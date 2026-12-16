// 12 · The three witnesses side by side. The agent and the bill are struck out, the record stays,
// and then the record's own gap: it shows what happened, not what was wanted. So the film goes back
// to before the work (both parcels shut, nothing coming back), the slip on the left gets its three
// lines, and they fill the record's empty column.

import { shop, shopCss, typeCss } from "./_shop.mjs";
import { slipCss, slipTop, pen, writeWith } from "./_slip.mjs";
import { withKit } from "./_motion.mjs";

const ROWS = [["water bottle", 0, "no"], ["keyboard", 1, "yes"], ["camera", 1, "no"], ["backpack", 0, "no"], ["mouse", 0, "yes"]];

export default {
  id: "12",
  css: `${shopCss("#s12")}${typeCss("#s12")}${slipCss("#s12")}
#s12 .cnt { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; transform-origin: 0 0; transform: translate(668px, 344px) scale(0.6); }
#s12 .sh { position: absolute; top: 823px; width: 210px; text-align: center; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink); white-space: nowrap; }
#s12 .wi { position: absolute; top: 204px; font: var(--display-w) 58px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s12 .wi u { position: absolute; left: -8px; right: -8px; top: 35px; height: 4px; background: var(--ink); transform-origin: 0 50%; text-decoration: none; }
#s12 .ag { left: 730px; top: 280px; width: 300px; height: 136px; padding: 24px 22px; }
#s12 .bl { position: absolute; left: 1090px; top: 280px; width: 168px; height: 210px; background: var(--surface); border: 2px solid var(--ink); border-bottom: 0; clip-path: polygon(0 0, 100% 0, 100% 100%, 92% 95%, 83% 100%, 75% 95%, 67% 100%, 58% 95%, 50% 100%, 42% 95%, 33% 100%, 25% 95%, 17% 100%, 8% 95%, 0 100%); text-align: center; }
#s12 .bl i { position: absolute; left: 22px; right: 22px; height: 2px; background: var(--con); }
#s12 .bl b { position: absolute; left: 0; right: 0; bottom: 34px; font: var(--display-w) 58px/1 var(--display); color: var(--ink); }
#s12 .rec { left: 1322px; top: 280px; width: 484px; height: 258px; padding: 14px 12px 0; }
#s12 .r { display: grid; grid-template-columns: 182px 148px 1fr; align-items: center; height: 39px; padding: 0 12px; font: 500 21px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s12 .r.h { height: 34px; font-size: 16.5px; color: var(--muted); border-bottom: 1.5px solid var(--line); margin-bottom: 4px; }
#s12 .r i { font-style: normal; justify-self: center; } #s12 .r .w { color: var(--link); font-weight: 700; }
#s12 .tw { display: grid; justify-items: center; } #s12 .tw b { grid-area: 1 / 1; font-weight: inherit; }
#s12 .ghost { position: absolute; left: 130px; top: 580px; width: 520px; height: 272px; box-sizing: border-box; border: 2px dashed var(--con); border-top: 0; border-radius: 0 0 8px 8px; }
#s12 .rr { position: absolute; inset: -2px; border: 4px solid var(--link); border-radius: 10px; }
#s12 .beam path { stroke: var(--link); stroke-width: 1.8; }
#s12 .bf { left: 1424px; top: 604px; font-size: 31px; white-space: nowrap; }`,
  html(ctx) {
    const two = (a, b, id) => `<span class="tw"><b id="${id}a" data-layout-allow-overlap>${a}</b><b id="${id}b" data-layout-allow-overlap>${b}</b></span>`;
    const r = ([a, b, c], i) => `<div class="r"><span>${a}</span><i>${b ? two(1, 0, `s12-v${i + 1}`) : 0}</i><i class="w" id="s12-w${i + 1}">${two("?", c, `s12-q${i + 1}`)}</i></div>`;
    return `${ctx.fig(8, "THE SAME JOB AGAIN, WRITTEN DOWN BEFORE THE WORK")}
<div class="ghost" id="s12-gh"></div>
<div class="slip" id="s12-slip">${slipTop("s12")}</div>
<div class="cnt">${shop(ctx, ["shut1", "open1", "bottle", "keyboard", "camera", "backpack", "shut2"]).replace(/<g class="L-lbl"[^]*?<\/g>/, "")}</div>
<div class="sh" style="left:${(388 * 0.6 + 668 + 23 - 105).toFixed(0)}px" id="s12-s1">W5490111</div><div class="sh" style="left:${(916 * 0.6 + 668 + 23 - 105).toFixed(0)}px" id="s12-s2">W7387996</div><div class="sh" style="left:${(1445 * 0.6 + 668 + 23 - 105).toFixed(0)}px" id="s12-s3">RECORD</div>
<div class="note bf" id="s12-bf">before any work</div>
<svg class="ink beam" viewBox="0 0 1920 1080"><path pathLength="100" d="M1456,704L1326,538"/><path pathLength="100" d="M1613,704L1802,538"/></svg>
<div class="wi" style="left:730px" id="s12-i1">the agent<u id="s12-u1"></u></div><div class="wi" style="left:1088px" id="s12-i2">the bill<u id="s12-u2"></u></div><div class="wi" style="left:1322px" id="s12-i3">the record</div>
<div class="card ag" id="s12-ag"><div class="say">“... has been submitted.”</div></div>
<div class="bl" id="s12-bl"><i style="top:30px"></i><i style="top:52px;right:60px"></i><i style="top:74px;right:40px"></i><b>4.27¢</b></div>
<div class="card rec" id="s12-rec"><div class="rr" id="s12-rr"></div><div class="r h"><span>item</span><i>coming_back</i><i class="w" id="s12-w0">wanted?</i></div>${ROWS.map(r).join("")}</div>
${pen("s12-pen")}`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const g = (key) => $$(".plate-shop .K-" + key + " path");
    k.fade($(".fig"), S + 0.1, 0.5);
    k.rise($("#s12-slip"), S + 0.05, { y: 30, dur: 0.6 });
    k.drawPlate($(".plate-shop"), S + 0.1, 2, { mainSpread: 0.3, detSpread: 0.3 });
    ["open1", "bottle", "keyboard", "camera", "backpack", "shut2"].forEach((key, i) => k.draw(g(key), S + 0.3 + i * 0.06, 0.5, 0.4));
    k.fade([$("#s12-s1"), $("#s12-s2"), $("#s12-s3")], S + 0.9, 0.4);
    k.fade($("#s12-gh"), S + 0.5, 0.5);
    k.rise([$("#s12-i1"), $("#s12-ag")], S + 0.12, { y: 16, dur: 0.5 });
    k.rise([$("#s12-i2"), $("#s12-bl")], S + 0.5, { y: 16, dur: 0.5 });
    k.rise([$("#s12-i3"), $("#s12-rec")], S + 0.7, { y: 16, dur: 0.5 });
    // not the agent, not the bill
    [["agent", "#s12-u1", "#s12-ag", "#s12-i1"], ["bill", "#s12-u2", "#s12-bl", "#s12-i2"]].forEach(([x, u, c, l]) => {
      k.strike($(u), w(x) + 0.05, 0.3);
      for (const q of [c, l]) tl.fromTo($(q), { opacity: 1 }, { opacity: q === c ? 0.34 : 0.5, duration: 0.35, ease: "none", immediateRender: false }, w(x) + 0.6);
    });
    // the record
    k.draw($$(".beam path"), w("Look") - 0.05, 0.45, 0);
    k.fade($("#s12-rr"), w("record") - 0.1, 0.25);
    tl.fromTo($("#s12-i3"), { color: "var(--ink)" }, { color: "var(--link)", duration: 0.25, ease: "none" }, w("record") - 0.1);
    // and what it cannot say
    k.fade($("#s12-w0"), w("say") - 0.15, 0.25);
    [1, 2, 3, 4, 5].forEach((i) => k.pop($("#s12-w" + i), w("what") - 0.05 + i * 0.1, { from: 0.4 }));
    // back to before the work: the parcel is shut, nothing is coming back
    const f = w("first") - 0.35;
    for (const key of ["open1", "bottle", "keyboard", "camera", "backpack"]) tl.fromTo($(".plate-shop .K-" + key), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none" }, f);
    k.draw(g("shut1"), f + 0.1, 0.5, 0.4);
    const flip = (id, at) => { tl.fromTo($(id + "a"), { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none" }, at); tl.fromTo($(id + "b"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, at + 0.1); };
    flip("#s12-v2", f + 0.2); flip("#s12-v3", f + 0.3);
    k.rise($("#s12-bf"), f + 0.2, { y: 10, dur: 0.4 });
    // so first, the three lines
    const b = [w("keyboard"), w("mouse"), w("nothing")];
    H.writeWith(tl, $("#s12-pen"), [0, 1, 2].map((i) => ({ el: $("#s12-r" + i), at: b[i] - 0.12, dur: [0.75, 0.55, 0.6][i] })), k);
    flip("#s12-q2", b[0] + 0.6); flip("#s12-q5", b[1] + 0.4);
    [1, 3, 4].forEach((i, j) => flip("#s12-q" + i, b[2] + 0.45 + j * 0.08));
    [0, 1].forEach((i) => k.draw($$("#s12-g" + i + " path"), b[i] + [0.55, 0.4][i], 0.4, 0.3));
  }, { writeWith }),
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("agent") + 0.05, vol: 0.2 }, { name: "tick", at: ctx.word("bill") + 0.05, vol: 0.2 },
      { name: "pencil", at: ctx.word("keyboard") - 0.1, vol: 0.26 }, { name: "pencil", at: ctx.word("mouse") - 0.1, vol: 0.22 }, { name: "pencil", at: ctx.word("nothing") - 0.1, vol: 0.24 },
    ];
  },
};
