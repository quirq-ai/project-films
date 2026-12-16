// 06 · The same counter, and now the shop's own record. The card shows the real table after try 2
// (lab/run.sh, try2.db, SELECT order_id, item, coming_back FROM items). Two things to see, one
// after the other: the camera, and the order that nobody opened. Blue is what was asked for.

import { shop, shopCss, typeCss, ink, tab, tabCss } from "./_shop.mjs";
import { withKit, pl } from "./_motion.mjs";
import { keyboard, mouse } from "../../assets/plates/src/things.mjs";

const ROWS = [["W5490111", "water bottle", 0], ["W5490111", "keyboard", 1, "kb"], ["W5490111", "camera", 1, "cam"], ["W5490111", "backpack", 0], ["W7387996", "mouse", 0, "ms"]];

export default {
  id: "06",
  css: `${shopCss("#s06")}${typeCss("#s06")}${tabCss("#s06")}
#s06 .rec { left: 1228px; top: 200px; width: 582px; height: 340px; padding: 20px 14px 0; }
#s06 .rec .who { padding-left: 14px; }
#s06 .r { position: relative; display: grid; grid-template-columns: 168px 212px 1fr; align-items: center; height: 46px; padding: 0 14px; border-radius: 6px; font: 500 25px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s06 .r i { font-style: normal; justify-self: center; font-weight: 600; }
#s06 .r.h { height: 40px; font-size: 18px; color: var(--muted); margin-top: 8px; border-bottom: 1.5px solid var(--line); border-radius: 0; }
#s06 .r.h i { font-weight: 500; }
#s06 .hl { position: absolute; inset: 1px 0; border-radius: 6px; border: 2.5px solid var(--link); }
#s06 .hl.d { border-style: dashed; }
#s06 .inv { position: absolute; inset: 1px 0; border-radius: 6px; background: var(--ink); color: var(--bg); display: grid; grid-template-columns: 168px 212px 1fr; align-items: center; padding: 0 14px; }
#s06 .inv i { justify-self: center; }
#s06 .beam path { stroke: var(--ink2); stroke-width: 1.4; }
#s06 .want { left: 120px; top: 214px; }
#s06 .gear { color: var(--link); }
#s06 .ck { position: absolute; left: 262px; top: 246px; font: 600 40px/1 "JetBrains Mono", monospace; color: var(--link); }
#s06 .chat { position: absolute; left: 404px; top: 210px; width: 800px; }
#s06 .ln { display: grid; grid-template-columns: 126px 1fr; align-items: baseline; height: 48px; white-space: nowrap; }
#s06 .ln span { font: 500 15.5px/1 "JetBrains Mono", monospace; letter-spacing: 2.4px; color: var(--muted); }
#s06 .ln b { font: italic var(--serif-w) 29px/1 var(--serif); color: var(--ink); }
#s06 .ring path { stroke: var(--ink); stroke-width: 4; }
#s06 .ring.b path { stroke: var(--link); }
#s06 .xr { position: absolute; left: 766px; top: 536px; width: 166px; height: 172px; border: 2.6px dashed var(--link); border-radius: 12px; box-sizing: border-box; background: var(--bg); }
#s06 .nob { left: 792px; top: 398px; font-size: 37px; color: var(--ink); white-space: nowrap; }`,
  html(ctx) {
    const row = ([o, i, c, id]) => `<div class="r">${id === "kb" ? `<div class="hl" id="s06-kb"></div>` : id === "ms" ? `<div class="hl d" id="s06-ms"></div>` : ""}<span>${o}</span><span>${i}</span><i>${c}</i>${id === "cam" ? `<div class="inv" id="s06-cam" data-layout-allow-overlap><span>${o}</span><span>${i}</span><i>${c}</i></div>` : ""}</div>`;
    const oval = (x, y, rx, ry) => `<path d="M${x - rx},${y + 4}C${x - rx},${y - ry * 1.34} ${x + rx},${y - ry * 1.34} ${x + rx},${y}C${x + rx},${y + ry * 1.36} ${x - rx},${y + ry * 1.34} ${x - rx + 2},${y - 8}"/>`;
    return `${ctx.fig(4, "THE SHOP'S RECORD AFTER THIS TRY, REPLAYED ON THIS MAC FROM THE PUBLISHED RUN")}
<div id="s06-shop">${shop(ctx, ["open1", "bottle", "keyboard", "camera", "backpack", "shut2"])}</div>
${tab("s06", true)}
<svg class="ink beam" viewBox="0 0 1920 1080"><path pathLength="100" d="M1313,600L1230,540"/><path pathLength="100" d="M1575,600L1808,540"/></svg>
<div class="card rec" id="s06-rec"><div class="who">THE SHOP'S RECORD</div><div class="r h"><span>order_id</span><span>item</span><i>coming_back</i></div>${ROWS.map(row).join("")}</div>
<div class="tag want" id="s06-want">TO SEND BACK</div>
<svg class="ink gear" viewBox="0 0 1920 1080"><g id="s06-w1">${ink((s) => keyboard(s, "a", 188, 322, 0.8))}</g><g id="s06-w2">${ink((s) => mouse(s, "a", 326, 324, 0.52))}</g></svg>
<div class="ck" id="s06-ck">✓</div>
<div class="chat"><div class="ln" id="s06-l1"><span>CUSTOMER</span><b>“... the item that I use with the keyboard ...”</b></div><div class="ln" id="s06-l2"><span>AGENT</span><b>“Mechanical Keyboard, Action Camera ... Is this correct?”</b></div><div class="ln" id="s06-l3"><span>CUSTOMER</span><b>“Yes, that's correct.”</b></div></div>
<svg class="ink ring b" viewBox="0 0 1920 1080">${pl(oval(356, 660, 104, 52))}</svg>
<svg class="ink ring" viewBox="0 0 1920 1080" id="s06-r2">${pl(oval(495, 658, 60, 56))}</svg>
<div class="xr" id="s06-xr"></div>
<svg class="ink gear" viewBox="0 0 1920 1080" id="s06-xm">${ink((s) => mouse(s, "a", 849, 696, 0.98))}</svg>
<div class="note nob" id="s06-nob">nobody opened this one</div>`;
  },
  motion: withKit(function (tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const g = (key) => $$(".plate-shop .K-" + key + " path");
    k.fade($(".fig"), S + 0.1, 0.5);
    // the counter is already known: it is there at once, as frame 04 left it
    tl.fromTo($("#s06-shop"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, S);
    k.drawPlate($(".plate-shop"), S - 2, 1.8, { mainSpread: 0.2, detSpread: 0.2, lbl: 0.4, lblSpan: 0.2 });
    ["open1", "bottle", "keyboard", "camera", "backpack", "shut2"].forEach((key) => k.draw(g(key), S - 1, 0.5, 0.2));
    k.fade($("#s06-tab"), S, 0.4);
    k.rise($("#s06-want"), S + 0.15, { y: 8, dur: 0.4 });
    k.draw($$("#s06-w1 path"), S + 0.2, 0.5, 0.3);
    k.draw($$("#s06-w2 path"), S + 0.35, 0.5, 0.3);
    // the record opens
    const r = w("shop's") - 0.35;
    k.draw($$(".beam path"), r, 0.4, 0);
    tl.fromTo($("#s06-rec"), { clipPath: "inset(100% -60px -80px -60px)", y: 40 }, { clipPath: "inset(-20px -60px -80px -60px)", y: 0, duration: 0.7, ease: "power3.out" }, r + 0.15);
    const kb = w("keyboard");
    k.fade($("#s06-kb"), kb, 0.25);
    k.draw($$(".ring.b path"), kb, 0.5, 0);
    k.pop($("#s06-ck"), w("back") - 0.05, { from: 0.4 });
    // one: the camera
    const c = w("camera");
    tl.fromTo($(".ring.b"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none" }, c - 0.45);
    tl.fromTo($("#s06-cam"), { opacity: 0 }, { opacity: 1, duration: 0.18, ease: "none" }, c - 0.05);
    k.draw($$("#s06-r2 path"), c - 0.05, 0.5, 0);
    k.rise($("#s06-l1"), w("wrong") - 0.3, { y: 10, dur: 0.4 });
    k.rise($("#s06-l2"), w("guess") - 0.15, { y: 10, dur: 0.4 });
    k.rise($("#s06-l3"), w("yes") - 0.2, { y: 10, dur: 0.4 });
    // two: the order that stayed shut
    const m = w("mouse");
    tl.fromTo($("#s06-r2"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none" }, m - 0.4);
    k.fade($("#s06-ms"), m, 0.25);
    k.fade($("#s06-xr"), m - 0.05, 0.3);
    k.draw($$("#s06-xm path"), m + 0.05, 0.6, 0.35);
    k.rise($("#s06-nob"), w("nobody") - 0.1, { y: 12, dur: 0.5 });
  }),
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("shop's") - 0.3, vol: 0.24 },
      { name: "tick", at: ctx.word("keyboard"), vol: 0.2 },
      { name: "tick", at: ctx.word("camera"), vol: 0.26 },
      { name: "bell", at: ctx.word("mouse"), vol: 0.1 },
    ];
  },
};
