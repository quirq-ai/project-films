// 18 · The click only shows it. The day is back. The film's question, and its five cards after the click as in
// the beginning. Above them the whole film in one row, in the order in which it happened: the table and the
// page (built), the trip to your browser (seen), and the browser at the click. Each card goes to its side on
// its word: four left, one right. Then the row makes way, and the strip rises under the answer.

import { strip, stripCss, skyCss, page, win, winCss, pointer, onPage, withKit } from "./_parts.mjs";
import { closeCss, closeHtml } from "./_close.mjs";
import { TABLE, PAGE, WAIT, WAY } from "../../assets/plates/src/again-geo.mjs";

const M = { x: 160, y: 100 };
const on = (b) => ({ ...b, x: b.x + M.x, y: b.y + M.y });
const TB = on(TABLE), PG = on(PAGE), WT = on(WAIT);
const W = { x: 1090, y: 352, w: 640, h: 288 };
const [PX, PY] = onPage(W, 270, 352);
// the page's way: out of its place, along the wire, to the place where it waits. From the waiting place's corner.
const s0 = PG.w / WT.w;
const way = [...WAY.wire.slice(2, -2).map(([x, y]) => [x + M.x - WT.w / 2 - WT.x, y + M.y + 6 - WT.y]), [0, 0]].map((p) => p.map(Math.round));

export default {
  id: "18",
  css: `${stripCss("#s18")}${skyCss("#s18")}${winCss("#s18")}
#s18 .pw { position: absolute; left: ${M.x}px; top: ${M.y}px; width: 1600px; height: 1000px; }
#s18 .plate-svg .K { color: var(--ink2); }
#s18 .plate-svg .K-go { color: var(--link); }
#s18 .qu { position: absolute; left: 0; right: 0; top: 214px; text-align: center; font: var(--display-w) 78px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s18 .ans { position: absolute; left: 0; right: 0; top: 192px; display: flex; justify-content: center; gap: .24em; font: var(--display-w) 108px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s18 .ans span { display: inline-block; }
#s18 .ans .end { position: relative; display: flex; gap: .24em; }
#s18 .ans .shw { color: var(--link); }
#s18 .ans .old { position: absolute; left: 0; top: 0; color: var(--ink2); }
#s18 .ans .old i { position: absolute; left: -6px; right: -6px; top: 63%; height: 8px; border-radius: 4px; background: var(--link); transform-origin: 0 50%; }
#s18 .often { position: absolute; left: 0; right: 0; top: 319px; text-align: center; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 1.2px; color: var(--ink2); white-space: nowrap; }
#s18 .often b { color: var(--link); font-weight: 700; }
#s18 .zl { position: absolute; top: 362px; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 1.6px; color: var(--ink2); white-space: nowrap; }
#s18 .tb { position: absolute; left: ${TB.x}px; top: ${TB.y}px; width: ${TB.w}px; height: ${TB.row * 3}px; border: 2.4px solid var(--ink); border-radius: 8px; background: var(--surface); overflow: hidden; }
#s18 .tb p { position: relative; height: ${TB.row}px; padding: 0 14px; box-sizing: border-box; border-bottom: 1.6px solid var(--line); font: 500 20px/${TB.row - 3}px "JetBrains Mono", monospace; letter-spacing: -0.4px; color: var(--ink); white-space: nowrap; }
#s18 .tb p:last-child { border: 0; }
#s18 .tb p u { position: absolute; inset: 0; padding: 0 14px; text-decoration: none; background: var(--link); color: var(--surface); }
#s18 .em { position: absolute; border: 2.4px dashed var(--con); border-radius: 9px; box-sizing: border-box; }
#s18 .hq { position: absolute; right: 86px; top: 94px; font: var(--display-w) 52px/1 var(--display); color: var(--link); }
${closeCss("#s18")}`,
  html(ctx) {
    return `<div class="hq" id="s18-hq">?</div>
<div class="qu" id="s18-qu">What happens between your click and the next page?</div>
<div class="ans" id="s18-ans"><span id="s18-a1">The click</span><span class="end"><span class="old" id="s18-old">fetches the page<i id="s18-x"></i></span><span id="s18-a2">only</span><span class="shw" id="s18-a3">shows it.</span></span></div>
<div class="often" id="s18-often"><b>OFTEN:</b> A FINISHED SITE, USUAL SETTINGS, A PAGE THAT IS THE SAME FOR EVERYONE, ITS LINK SEEN IN THE LAST FIVE MINUTES</div>
<div id="s18-row">
<div class="pw">${ctx.plate("again")}</div>
<div class="zl" id="s18-z1" style="left:${TB.x}px">WHEN THE SITE WAS BUILT</div><div class="zl" id="s18-z2" style="left:${404 + M.x}px">WHEN YOU SAW THE LINK</div>
<div class="tb" id="s18-tb"><p>/</p><p>/stars/tonight</p><p>/stars/[name]<u id="s18-hit">/stars/[name]</u></p></div>
<div class="em" style="left:${PG.x}px;top:${PG.y}px;width:${PG.w}px;height:${Math.round(PG.w * 1.28)}px" id="s18-e1"></div>
<div class="em" style="left:${WT.x}px;top:${WT.y}px;width:${WT.w}px;height:${Math.round(WT.w * 1.28)}px" id="s18-e2"></div>
${page("orion", { id: "s18-pg", x: PG.x, y: PG.y, w: PG.w })}
${page("orion", { id: "s18-cp", x: WT.x, y: WT.y, w: WT.w, mark: true, attr: `data-way='${JSON.stringify(way)}' data-from='${JSON.stringify([PG.x + PG.w / 2 - WT.x - WT.w / 2, PG.y + (PG.w * 1.28) / 2 - WT.y - (WT.w * 1.28) / 2].map(Math.round))}' data-s="${s0.toFixed(3)}"` })}
${win(ctx, { id: "s18-w", ...W, pages: [["s18-p1", "list-rigel.png", "/"], ["s18-p2", "orion.png", "/stars/orion"]] })}
${pointer("s18-ptr", PX, PY)}
</div>
${strip("s18", { left: ["ask", "find", "make", "send"], right: ["show"], moved: ["ask", "find", "make", "send"] })}
${closeHtml("s18")}`;
  },
  motion: withKit("s18", function (tl, S, T, k, seg, el, h) {
    const { $, $$, id, w } = h, FOUR = ["ask", "find", "make", "send"], c = (s) => id("c-" + s);
    const K = (key) => $$(`.K-${key} path, .K-${key} line, .K-${key} circle`);
    // the day is back, and the five cards stand after the click, as in the beginning
    tl.fromTo(id("base"), { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: "expo.inOut" }, S + 0.02);
    tl.fromTo(id("vl"), { scaleY: 0 }, { scaleY: 1, duration: 0.5, ease: "power3.inOut" }, S + 0.35);
    k.rise([id("vlab"), id("bef"), id("aft")], S + 0.5, { y: 8, dur: 0.4 });
    k.pop([...FOUR, "show"].map(c), S + 0.4, { from: 0.8, stagger: 0.08, dur: 0.4 });
    k.drawPlate($(".plate-svg"), S, T, { mainSpread: 0, acc: false });
    tl.fromTo(id("w"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.2);
    // what we have seen, still faint
    const faint = 0.3, road = $(".K-road");
    tl.fromTo([id("tb"), id("e1"), id("e2"), road], { opacity: 0 }, { opacity: (i) => [0.3, 1, 1, 0.3][i], duration: 0.6, ease: "none" }, S + 0.4);
    h.off(id("hit"), S, 0.01, 0); h.off(id("p2"), S, 0.01, 0); h.off(id("p2-a"), S, 0.01, 0);
    // the counter: the question mark of the first frame
    h.on(id("hq"), S + 0.1, 0.4);
    tl.fromTo("#hud-val", { opacity: 1 }, { opacity: 0, duration: 0.05, ease: "none", immediateRender: false }, S);
    k.rise(id("qu"), w("what") - 0.12, { y: 16, dur: 0.6 });
    // often, only the last step
    const only = w("only");
    k.rise(id("often"), w("Often") - 0.05, { y: 8, dur: 0.4 });
    FOUR.forEach((s) => h.dim(c(s), only - 0.1, 1, 0.34, 0.3));
    h.light("show", w("last") - 0.1, 1.5);
    h.off(id("hq"), only, 0.1);
    tl.fromTo("#hud-val", { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none", immediateRender: false }, only + 0.1);
    // found and made when the site was built
    const back = (s, at) => { h.dim(c(s), at - 0.1, 0.34, 1, 0.15); h.cross(s, at); };
    const f = w("found"), m = w("made");
    h.dim(id("tb"), f - 0.15, faint, 1, 0.2);
    h.on(id("hit"), f, 0.12);
    back("find", f - 0.05);
    k.draw(K("go"), m - 0.25, 0.3, 0);
    k.pop(id("pg"), m - 0.05, { from: 0.8, dur: 0.4 });
    back("make", m);
    k.draw(K("built"), w("when") - 0.1, 0.5, 0);
    k.rise(id("z1"), w("when") + 0.05, { y: 8, dur: 0.4 });
    // and sent when you saw the link
    const se = w("sent"), cp = id("cp"), d = cp.dataset, way = JSON.parse(d.way), [fx, fy] = JSON.parse(d.from);
    h.dim(road, se - 0.2, faint, 1, 0.25);
    h.on(cp, se - 0.1, 0.04);
    tl.fromTo(cp, { x: fx, y: fy, scale: +d.s }, { x: way[0][0], y: way[0][1], scale: 1, duration: 0.35, ease: "power2.in" }, se - 0.1);
    h.along(cp, way, se + 0.25, 0.95, false);
    back("ask", se - 0.2);
    back("send", se + 0.12);
    k.draw(K("seen"), w("when", 1) - 0.1, 0.5, 0);
    k.rise(id("z2"), w("when", 1) + 0.05, { y: 8, dur: 0.4 });
    // the click doesn't fetch the page
    const c1 = w("click", 1);
    h.off(id("qu"), c1 - 0.45, 0.2);
    k.rise(id("a1"), c1 - 0.2, { y: 20, dur: 0.45 });
    k.rise(id("old"), c1 + 0.05, { y: 20, dur: 0.45 });
    k.strike(id("x"), w("doesn't") + 0.25, 0.45);
    h.on(id("ptr"), c1 - 0.1, 0.15);
    h.glide(id("ptr"), [[c1 - 0.1, 250, 110], [w("page", 2) + 0.3, 0, 0]]);
    // it only shows it
    const sh = w("shows");
    h.off(id("old"), w("only", 1) - 0.4, 0.25);
    k.rise(id("a2"), w("only", 1) - 0.08, { y: 20, dur: 0.4 });
    k.rise(id("a3"), sh - 0.08, { y: 20, dur: 0.4 });
    h.press(id("ptr"), sh);
    h.on(id("p2"), sh + 0.034, 0.034); h.off(id("p1-a"), sh + 0.034, 0.034); h.on(id("p2-a"), sh + 0.034, 0.034);
    h.off(cp, sh + 0.034, 0.1);
    h.light("show", sh, 1.2);
    // the row makes way, the strip rises under the answer, and the last row comes
    const end = seg.voStart + seg.vo.duration, D = end + 1.1;
    h.off(id("row"), D, 0.35);
    tl.fromTo(id("st"), { y: 0 }, { y: -300, duration: 0.85, ease: "power3.inOut", immediateRender: false }, D + 0.1);
    k.rise($("#s18-more"), D + 0.75, { y: 16, dur: 0.7 });
    k.rise($("#s18-url"), D + 1.0, { y: 16, dur: 0.7 });
    k.rise($("#s18-credit"), D + 1.45, { y: 12, dur: 0.8 });
  }),
  sfx(ctx) {
    const t = (at, vol = 0.18) => ({ name: "tick", at, vol });
    const sh = ctx.word("shows"), end = ctx.seg.voStart + ctx.seg.vo.duration;
    return [{ name: "pencil", at: ctx.seg.start + 0.1, vol: 0.14 }, t(ctx.word("found") + 0.85), t(ctx.word("made") + 0.9), t(ctx.word("sent") + 0.75), t(ctx.word("sent") + 1.05), t(sh, 0.34), { name: "page", at: sh + 0.05, vol: 0.2 }, { name: "seal", at: end + 1.25, vol: 0.24 }];
  },
};
