// 05 · Folders are addresses (FIG. 3). The address of Orion's page in large letters, and under each part
// of it the folder it comes from, one inside the other. The innermost has a window cut into it: any name
// can be put there, so one folder serves twelve addresses, which fan out of it at the end.

import { strip, stripCss, STEPS, SKY, sky, skyCss, win, winCss, withKit } from "./_parts.mjs";
import { CH, AX, BAR, SLOT, SHEET } from "../../assets/plates/src/address-geo.mjs";

const M = { x: 160, y: 100 };
const NAMES = ["orion", "leo", ...SKY.map((c) => c.slug).filter((s) => s !== "orion" && s !== "leo")];
const ROW = { x: 1250, y: 214, step: 47.4 };
const FROM = [SHEET.x + SHEET.w + M.x + 6, SHEET.y + SHEET.h / 2 + M.y];
const WIN = { x: 1110, y: 232, w: 700, h: 404 };
const rowY = (i) => ROW.y + i * ROW.step;

export default {
  id: "05",
  css: `${stripCss("#s05")}${skyCss("#s05")}${winCss("#s05")}
#s05 .pw { position: absolute; left: ${M.x}px; top: ${M.y}px; width: 1600px; height: 1000px; }
#s05 .plate-svg .K { color: var(--ink); }
#s05 .plate-svg .K text { fill: currentColor; }
#s05 .plate-svg .K-brackets, #s05 .plate-svg .K-slot, #s05 .plate-svg .K-d-app, #s05 .plate-svg .K-d-stars, #s05 .plate-svg .K-d-name { color: var(--link); }
#s05 .bar { position: absolute; left: ${BAR.x + M.x}px; top: ${BAR.y + M.y}px; width: ${BAR.w}px; height: ${BAR.h}px; border: 2.6px solid var(--ink); border-radius: 18px; background: var(--surface); overflow: hidden; box-shadow: 0 24px 50px -34px rgba(28,27,24,.5); }
#s05 .bar span { position: absolute; top: 0; font: 500 84px/${BAR.h - 6}px "JetBrains Mono", monospace; letter-spacing: 0; color: var(--ink); white-space: nowrap; }
#s05 .bar .u { position: absolute; bottom: 10px; height: 5px; background: var(--link); transform-origin: 0 50%; }
#s05 .reel { position: absolute; overflow: hidden; }
#s05 .reel div { white-space: nowrap; }
#s05 .r1 { left: ${AX + 7 * CH - BAR.x - 2.6}px; top: 0; right: 10px; height: ${BAR.h - 5}px; font: 500 84px/${BAR.h - 6}px "JetBrains Mono", monospace; color: var(--ink); }
#s05 .r1 div p { height: ${BAR.h}px; }
#s05 .r2 { left: ${SLOT.x + M.x + 4}px; top: ${SLOT.y + M.y + 7}px; width: ${SLOT.w - 8}px; height: ${SLOT.h - 10}px; font: 500 45px/62px "JetBrains Mono", monospace; color: var(--link); text-align: center; background: color-mix(in oklab, var(--link) 8%, var(--surface)); }
#s05 .r2 div p { height: 62px; }
#s05 .cov { position: absolute; left: ${AX - BAR.x - 2}px; top: 4px; width: ${12 * CH + 4}px; height: ${BAR.h - 14}px; background: var(--surface); transform-origin: 100% 50%; }
#s05 .rk { position: absolute; left: ${WIN.x - 12}px; top: ${WIN.y - 12}px; width: ${WIN.w + 24}px; height: ${WIN.h + 46 + 24}px; border: 4px solid var(--link); border-radius: 22px; }
#s05 .fo { position: absolute; left: ${WIN.x}px; width: ${WIN.w}px; top: ${WIN.y + WIN.h + 78}px; text-align: center; font: italic var(--serif-w) 36px/1 var(--serif); color: var(--link); }
#s05 .row { position: absolute; left: ${ROW.x}px; height: 42px; display: flex; align-items: center; gap: 18px; font: 500 29px/1 "JetBrains Mono", monospace; letter-spacing: -0.4px; color: var(--ink); white-space: nowrap; }
#s05 .row .sky { width: 42px; height: 42px; }
#s05 .row.o { color: var(--link); }
#s05 .fan path { stroke: var(--ink2); stroke-width: 1.8; }
#s05 .fan path.a { stroke: var(--link); stroke-width: 3.2; }
#s05 .small { position: absolute; left: 132px; top: 804px; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink2); white-space: nowrap; }
`,
  html(ctx) {
    const reel = (id, names) => `<div id="${id}">${names.map((n) => `<p>${n || "&nbsp;"}</p>`).join("")}</div>`;
    const curve = (i) => { const [x, y] = FROM, y1 = rowY(i) + 21, x1 = ROW.x - 12; return `M${x} ${y}C${x + 130} ${y} ${x1 - 150} ${y1} ${x1} ${y1}`; };
    return `${ctx.fig(3, "FOLDERS ARE ADDRESSES")}
<div class="pw">${ctx.plate("address")}</div>
<div class="bar" id="s05-bar"><span style="left:${AX - BAR.x - 2.6}px" data-layout-allow-overlap>/</span><span style="left:${AX + CH - BAR.x - 2.6}px" data-layout-allow-overlap>stars</span><span style="left:${AX + 6 * CH - BAR.x - 2.6}px" data-layout-allow-overlap>/</span>
<div class="reel r1" data-layout-allow-overlap>${reel("s05-ra", NAMES)}</div><div class="cov" id="s05-cov"></div>
<i class="u" id="s05-u0" style="left:${AX - BAR.x}px;width:${CH - 8}px"></i><i class="u" id="s05-u1" style="left:${AX + CH - BAR.x}px;width:${5 * CH - 4}px"></i><i class="u" id="s05-u2" style="left:${AX + 7 * CH - BAR.x}px;width:${5 * CH - 4}px"></i></div>
<div class="reel r2" id="s05-slot">${reel("s05-rb", ["", ...NAMES])}</div>
<div class="wh" id="s05-wh" style="position:absolute;inset:0;transform-origin:${ROW.x + 21}px ${rowY(0) + 21}px">${win(ctx, { id: "s05-w", ...WIN, pages: [["s05-p", "orion.png", "/stars/orion", { plain: true }]] })}<div class="rk" id="s05-rk"></div><div class="fo" id="s05-fo">the page we follow</div></div>
<svg class="callouts fan" viewBox="0 0 1920 1080">${NAMES.map((n, i) => `<path pathLength="100" id="s05-l${i}" class="${i === 0 ? "a" : ""}" d="${curve(i)}"/>`).join("")}</svg>
${NAMES.map((n, i) => `<div class="row${i === 0 ? " o" : ""}" id="s05-n${i}" style="top:${rowY(i)}px">${sky(n)}<span>/stars/${n}</span></div>`).join("")}
<div class="small" id="s05-small">A FOLDER COUNTS ONLY WITH A PAGE FILE IN IT</div>
${strip("s05", { right: STEPS, small: true })}`;
  },
  motion: withKit("s05", function (tl, S, T, k, seg, el, h) {
    const { $, $$, id, w } = h;
    const K = (key) => $$(`.K-${key} path, .K-${key} line, .K-${key} rect`), X = (key) => $$(`.K-${key} text`);
    const put = (key, at, dur = 0.7, spread = 0.35) => { k.draw(K(key), at, dur, spread); if (X(key).length) k.fade(X(key), at + 0.25, 0.25); };
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    k.drawPlate($(".plate-svg"), S, T, { acc: false });
    k.counter(S + 0.2, "STEPS AFTER THE CLICK", 5, 0.9); // the five cards stand after the click again
    // the page we follow, and its address
    k.rise(id("wh"), S, { y: 20, dur: 0.7 });
    k.rise(id("bar"), S + 0.1, { y: 14, dur: 0.6 });
    for (let i = 0; i < 12; i++) tl.fromTo(id("cov"), { scaleX: 1 - i / 12 }, { scaleX: 1 - (i + 1) / 12, duration: 0.03, ease: "none", immediateRender: i === 0 }, S + 0.55 + i * 0.07);
    k.pop(id("rk"), w("Orion") - 0.08, { from: 0.97, dur: 0.4 });
    k.rise(id("fo"), w("Orion") + 0.1, { y: 8, dur: 0.4 });
    // app is the first slash
    put("app", w("folders") - 0.15);
    put("d-app", w("addresses") - 0.15, 0.4, 0);
    k.strike(id("u0"), w("addresses") - 0.1, 0.3);
    // stars
    put("stars", w("folder") - 0.1);
    put("d-stars", w("stars") - 0.15, 0.5, 0);
    k.strike(id("u1"), w("stars") - 0.1, 0.35);
    // one called name, in square brackets
    put("name", w("holds"), 0.7, 0.3);
    put("sheet", w("one") + 0.25, 0.6, 0.3);
    k.rise(id("small"), w("one") + 0.7, { y: 8, dur: 0.5 });
    const br = X("brackets");
    tl.fromTo(br[0], { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 0.3, ease: "back.out(2)" }, w("brackets") - 0.15);
    tl.fromTo(br[1], { opacity: 0, x: 16 }, { opacity: 1, x: 0, duration: 0.3, ease: "back.out(2)" }, w("brackets") - 0.15);
    // any name fits
    const any = w("any"), fit = w("fits");
    put("slot", any - 0.2, 0.5, 0.1);
    h.on(id("slot"), any, 0.25);
    const ra = id("ra"), rb = id("rb");
    const roll = (a0, a1, at, dur, ease) => {
      tl.fromTo(ra, { y: -106 * a0 }, { y: -106 * a1, duration: dur, ease, immediateRender: false }, at);
      tl.fromTo(rb, { y: -62 * (a0 + 1) }, { y: -62 * (a1 + 1), duration: dur, ease, immediateRender: false }, at);
    };
    tl.fromTo(rb, { y: 0 }, { y: -62, duration: 0.4, ease: "back.out(1.4)" }, fit - 0.2);
    put("d-name", fit - 0.1, 0.5, 0);
    k.strike(id("u2"), fit, 0.35);
    // one folder serves them all: the page becomes the first of twelve addresses
    const one = w("one", 1);
    h.off(id("rk"), one - 0.1, 0.2);
    h.off(id("fo"), one - 0.1, 0.2);
    tl.fromTo(id("w"), { scale: 1, opacity: 1, transformOrigin: `${(1250 + 21 - 1110)}px ${(214 + 21 - 232)}px` }, { scale: 0.07, duration: 0.7, ease: "power3.inOut", immediateRender: false }, one);
    h.off(id("w"), one + 0.62, 0.1);
    const row = (i, at) => { k.draw([id("l" + i)], at - 0.1, 0.45, 0, "power2.out"); k.rise(id("n" + i), at + 0.12, { y: 0, dur: 0.22 }); };
    k.rise(id("n0"), one + 0.58, { y: 0, dur: 0.15 });
    k.draw([id("l0")], w("Orion", 1) - 0.15, 0.5, 0, "power2.out");
    roll(0, 1, w("Leo") - 0.15, 0.4, "power2.inOut");
    tl.fromTo(id("u2"), { scaleX: 1 }, { scaleX: 0.59, duration: 0.3, ease: "power2.inOut", immediateRender: false }, w("Leo") - 0.1);
    row(1, w("Leo"));
    const rest = w("the", 1);
    tl.fromTo(id("u2"), { scaleX: 0.59 }, { scaleX: 2, duration: 1.0, ease: "power2.inOut", immediateRender: false }, rest - 0.1);
    roll(1, 11, rest - 0.1, 1.15, "power1.inOut");
    for (let i = 2; i < 12; i++) row(i, rest + (i - 2) * 0.06);
  }),
  sfx(ctx) {
    const t = (w, n = 0, vol = 0.18) => ({ name: "tick", at: ctx.word(w, n), vol });
    return [{ name: "keys", at: ctx.seg.start + 0.55, vol: 0.18 }, { name: "pencil", at: ctx.word("folders") - 0.1, vol: 0.14 }, t("addresses"), t("stars"), t("brackets"), t("fits"), { name: "page", at: ctx.word("rest") - 0.1, vol: 0.2 }];
  },
};
