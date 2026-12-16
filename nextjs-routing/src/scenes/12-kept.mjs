// 12 · Keep what is shared, replace the rest (FIG. 9). The click of frame 03, slowly: Orion's page is
// already in the browser, so the one step left is to show it. Then the two pages lie side by side: their
// upper parts are the same one, with the typed word in it, so it stays; only what is under it changes.

import { strip, stripCss, SKY, page, skyCss, win, winCss, pointer, onPage, withKit } from "./_parts.mjs";

const H = 450; // the page area of both windows
const A = { x: 666, y: 200, w: 960, h: H }, E = { x: 480, y: 200, w: 960, h: H };
const s = (A.w - 4) / 960, HH = 78 * s, BH = H - 2 - HH; // the shared head, and the rest
const PW = A.w - 4;
const T = { x: 308, y: 268, w: 74, dx: 86, dy: 112 };
const place = (i) => [T.x + (i % 4) * T.dx, T.y + Math.floor(i / 4) * T.dy];
const OR = SKY.findIndex((c) => c.slug === "orion");
const [PX, PY] = onPage(A, 270, 366);
// the parts stand at the last window's place; these are the offsets to the first window and to the two sides
const Z = 0.735, HY = E.y + 48, BY = HY + HH;
const FROM = A.x - E.x, SIDE = { l: 128 - (E.x + 2), r: 1792 - PW * Z - (E.x + 2), hy: 288 - HY, by: 288 + HH * Z - BY };

export default {
  id: "12",
  css: `${stripCss("#s12")}${skyCss("#s12")}${winCss("#s12")}
#s12 .box { position: absolute; left: ${T.x - 14}px; top: 200px; width: 360px; height: 429px; border: 2px solid var(--line); border-radius: 16px; background: color-mix(in oklab, var(--surface) 55%, transparent); }
#s12 .kt { position: absolute; left: ${T.x}px; top: 213px; font: italic var(--serif-w) 34px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s12 .of { position: absolute; left: ${T.x}px; top: ${T.y + 3 * T.dy - 2}px; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink2); white-space: nowrap; }
#s12 .pc { position: absolute; left: ${E.x + 2}px; width: ${PW}px; overflow: hidden; background: #faf7f0; transform-origin: 0 0; box-shadow: 0 30px 60px -34px rgba(28,27,24,.45); }
#s12 .pc img { position: absolute; left: 0; width: 100%; display: block; }
#s12 .pc::after { content: ""; position: absolute; inset: 0; border: 2.6px solid var(--ink); }
#s12 .hd { top: ${HY}px; height: ${HH.toFixed(1)}px; }
#s12 .bd { top: ${BY.toFixed(1)}px; height: ${BH.toFixed(1)}px; }
#s12 .pc u { position: absolute; inset: 0; border: 7px solid var(--link); background: color-mix(in oklab, var(--link) 9%, transparent); z-index: 2; }
#s12 .wd { position: absolute; left: ${Math.round(E.x + 2 + 618 * s)}px; top: ${Math.round(HY + 12 * s)}px; width: ${Math.round(298 * s)}px; height: ${Math.round(54 * s)}px; border: 5px solid var(--link); border-radius: 14px; }
#s12 .say { position: absolute; font: italic var(--serif-w) 46px/1.05 var(--serif); color: var(--link); white-space: nowrap; }
#s12 .sub { position: absolute; font: italic var(--serif-w) 34px/1.15 var(--serif); color: var(--ink2); white-space: nowrap; }
#s12 .br path { stroke-width: 3; }
`,
  html(ctx) {
    const pc = (id, cls, file, top) => `<div class="pc ${cls}" id="s12-${id}"><img src="${ctx.capture(file)}" alt="" style="top:${top.toFixed(1)}px"><u id="s12-${id}-u"></u></div>`;
    const [ox, oy] = place(OR);
    return `${ctx.fig(9, "ONE CLICK, SHOWN SLOWLY")}
<div class="box" id="s12-box"></div><div class="kt" id="s12-kt">kept in your browser</div>
${SKY.map((c, i) => { const [x, y] = place(i); return page(c.slug, { id: `s12-p${i}`, x, y, w: T.w, name: false, mark: i === OR }); }).join("")}
<div class="of" id="s12-of">12 OF 12 PAGES</div>
${win(ctx, { id: "s12-wa", ...A, pages: [["s12-a1", "list-rigel.png", "/"], ["s12-a2", "orion.png", "/stars/orion"]] })}
${pointer("s12-ptr", PX, PY)}
${page("orion", { id: "s12-or", x: ox, y: oy, w: T.w, name: false, mark: true })}
${pc("bl", "bd", "list-rigel.png", -HH)}${pc("b2", "bd", "orion.png", -HH)}
${pc("hl", "hd", "orion.png", 0)}${pc("h2", "hd", "orion.png", 0)}
${win(ctx, { id: "s12-we", ...E, pages: [["s12-e1", "orion.png", "/stars/orion"]] })}
<div class="wd" id="s12-wd"></div>
<div class="sub" id="s12-n1" style="left:130px;top:232px">before the click</div><div class="sub" id="s12-n2" style="left:${Math.round(1792 - PW * Z)}px;top:232px">after it</div>
<svg class="callouts br" viewBox="0 0 1920 1080"><path pathLength="100" id="s12-k1" d="M466 ${HY + 4}H448V${(HY + HH - 4).toFixed(1)}H466"/><path pathLength="100" id="s12-k2" d="M466 ${(BY + 6).toFixed(1)}H448V${(BY + BH - 4).toFixed(1)}H466"/><path pathLength="100" id="s12-k3" d="M1404 ${Math.round(HY + 39 * s)}H1500"/></svg>
<div class="say" id="s12-t1" style="right:1492px;top:${Math.round(HY + HH / 2 - 26)}px">kept</div>
<div class="say" id="s12-t2" style="right:1492px;top:${Math.round(BY + BH / 2 - 26)}px">replaced</div>
<div class="say" id="s12-t3" style="left:1514px;top:${Math.round(HY + HH / 2 - 26)}px">still typed</div>
<div id="s12-geo" data-from="${FROM}" data-l="${SIDE.l.toFixed(1)}" data-r="${SIDE.r.toFixed(1)}" data-hy="${SIDE.hy}" data-by="${SIDE.by.toFixed(1)}" data-z="${Z}" data-ox="${(A.x + A.w / 2 - ox - T.w / 2).toFixed(1)}" data-oy="${(A.y + 250 - oy - 48).toFixed(1)}"></div>
${strip("s12", { left: ["ask", "find", "make", "send"], right: ["show"] })}`;
  },
  motion: withKit("s12", function (tl, S, T, k, seg, el, h) {
    const { $, $$, id, w } = h, g = id("geo").dataset, Z = +g.z;
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    k.rise([id("box"), id("kt"), id("of")], S, { y: 14, dur: 0.5 });
    const o = id("or"), rest = $$(".pg").filter((p) => p !== o);
    rest.forEach((p, i) => h.on(p, S + 0.12 + i * 0.02, 0.25));
    k.rise(id("wa"), S, { y: 20, dur: 0.6 });
    // the click on Orion
    const c = w("click") + 0.05;
    h.on(id("ptr"), S + 0.15, 0.15);
    h.glide(id("ptr"), [[S + 0.15, 300, 60], [c - 0.15, 0, 0]]);
    h.press(id("ptr"), c);
    // one step is left: the page is here already, so it is shown
    const show = w("show");
    h.light("show", w("one") - 0.1, 2.6);
    tl.fromTo(id("c-show"), { y: 0 }, { y: -10, duration: 0.25, ease: "sine.inOut", yoyo: true, repeat: 1 }, w("left") - 0.1);
    h.on(o, show - 0.36, 0.02); // a copy: the page itself stays where it is kept
    tl.fromTo(o, { x: 0, y: 0, scale: 1 }, { x: +g.ox, y: +g.oy, scale: 3.6, duration: 0.42, ease: "power3.in", immediateRender: false }, show - 0.34);
    h.off(o, show + 0.06, 0.12);
    h.on(id("a2"), show + 0.04, 0.06);
    h.off(id("a1-a"), show + 0.04, 0.04);
    h.on(id("a2-a"), show + 0.04, 0.04);
    // the two pages side by side
    const b = w("browser") - 0.28;
    h.off(id("ptr"), show + 0.5, 0.2);
    h.off([id("box"), id("kt"), id("of"), ...rest], b - 0.25, 0.25);
    h.off(id("wa"), b - 0.02, 0.12);
    const part = (s, x, y) => {
      h.on(id(s), s.endsWith("l") ? b : b - 0.06, 0.04); // the list comes up only when Orion's page covers it
      tl.fromTo(id(s), { x: +g.from, y: 0, scale: 1 }, { x, y, scale: Z, duration: 0.75, ease: "power3.inOut" }, b);
    };
    part("hl", +g.l, +g.hy); part("bl", +g.l, +g.by); part("h2", +g.r, +g.hy); part("b2", +g.r, +g.by);
    ["hl", "bl", "h2", "b2"].forEach((s) => h.off(id(s + "-u"), S, 0.01, 0));
    k.rise([id("n1"), id("n2")], b + 0.46, { y: 8, dur: 0.35 });
    // what both share is one and the same: it is kept
    const keep = w("keeps"), share = w("share");
    ["hl", "h2"].forEach((s) => h.on(id(s + "-u"), keep, 0.2));
    h.off([id("n1"), id("n2")], share - 0.2, 0.2);
    ["hl", "h2"].forEach((s) => tl.fromTo(id(s), { x: s === "hl" ? +g.l : +g.r, y: +g.hy, scale: Z }, { x: 0, y: 0, scale: 1, duration: 0.7, ease: "power3.inOut", immediateRender: false }, share - 0.4));
    h.off(id("hl"), share + 0.36, 0.05);
    k.draw([id("k1")], share + 0.3, 0.3, 0);
    k.rise(id("t1"), share + 0.3, { y: 8, dur: 0.35 });
    // even the typed word
    h.off(id("h2-u"), w("even") - 0.1, 0.3);
    k.pop(id("wd"), w("word") - 0.1, { from: 0.8, dur: 0.35 });
    k.draw([id("k3")], w("typed") - 0.25, 0.25, 0);
    k.rise(id("t3"), w("typed") - 0.15, { y: 8, dur: 0.35 });
    // the rest is replaced
    const re = w("replaces") - 0.1;
    tl.fromTo(id("bl"), { opacity: 1, x: +g.l, y: +g.by, scale: Z }, { opacity: 0, x: +g.l - 60, y: +g.by + 60, scale: Z * 0.96, duration: 0.5, ease: "power2.in", immediateRender: false }, re);
    tl.fromTo(id("b2"), { x: +g.r, y: +g.by, scale: Z }, { x: 0, y: 0, scale: 1, duration: 0.7, ease: "power3.inOut", immediateRender: false }, re + 0.1);
    h.on(id("we"), re + 0.78, 0.15);
    h.off([id("h2"), id("b2")], re + 0.95, 0.05); // their square corners would stick out under the round ones
    k.draw([id("k2")], w("rest") - 0.1, 0.35, 0);
    k.rise(id("t2"), w("rest") - 0.05, { y: 8, dur: 0.35 });
  }),
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("click") + 0.05, vol: 0.34 }, { name: "page", at: ctx.word("show"), vol: 0.24 }, { name: "whoosh", at: ctx.word("browser") - 0.2, vol: 0.12 }, { name: "lock", at: ctx.word("share") + 0.28, vol: 0.2 }, { name: "tick", at: ctx.word("word"), vol: 0.18 }, { name: "page", at: ctx.word("replaces") + 0.4, vol: 0.22 }];
  },
};
