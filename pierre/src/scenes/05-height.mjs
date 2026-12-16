// 05 · A height with nothing drawn. The first file of the change, .clang-format, as a survey of
// an empty page (the sheet plate): the places of its header, its 503 lines and its 30 gaps, all
// dashed, because none of them is drawn. On the right the sum, worked out on its words, and it
// is the real one: 11,544 px, the height the live page gives this file (FACTS.md, frame 05).
// Its left side comes on "counting", while a line runs down the sheet; what each is worth comes
// when the voice adds it up.

import { SH, A, endY } from "../../assets/plates/src/sheet-geo.mjs";

const P = { x: 70, y: 118 }; // the plate at its own size
const one = A.filter((r) => r.kind === "row")[3], gap = A.filter((r) => r.kind === "gap")[1];
const X = 1064, W = 746;

export default {
  id: "05",
  css: `
#s05 .pw { position: absolute; left: ${P.x}px; top: ${P.y}px; width: 1600px; height: 1000px; }
#s05 .plate-svg .K-one { color: var(--link); }
#s05 .plate-svg .K-gap { color: var(--ink2); }
#s05 .plate-svg .K-all { color: var(--link); }
#s05 .px { position: absolute; font: 500 22px/1 "JetBrains Mono", monospace; white-space: nowrap; }
#s05 .tot { position: absolute; left: 108px; top: 506px; width: 130px; font: 600 22px/1.2 "JetBrains Mono", monospace; color: var(--link); text-align: right; }
#s05 .name { position: absolute; left: ${X - 4}px; top: 212px; font: var(--display-w) 104px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s05 .by { position: absolute; left: ${X + 2}px; top: 326px; font: italic var(--serif-w) 34px/1.2 var(--serif); color: var(--ink2); white-space: nowrap; }
#s05 .by b { font-weight: 500; color: var(--ink); font-style: normal; }
#s05 .row { position: absolute; left: ${X}px; width: ${W}px; height: 70px; border-bottom: 1.5px solid var(--line); }
#s05 .row > span { position: absolute; bottom: 14px; white-space: nowrap; }
#s05 .k { left: 0; font: 500 29px/1 "JetBrains Mono", monospace; color: var(--ink); }
#s05 .k em { display: inline-block; text-align: right; font-style: normal; }
#s05 .scan { position: absolute; left: ${P.x + SH.x - 8}px; top: ${P.y + SH.y}px; width: ${SH.w + 16}px; height: 3px; background: var(--link); }
#s05 .v { right: 0; font: 500 34px/1 "JetBrains Mono", monospace; color: var(--ink); }
#s05 .sum { position: absolute; left: ${X}px; top: 642px; width: ${W}px; height: 128px; }
#s05 .sum span { position: absolute; white-space: nowrap; }
#s05 .sum .k { bottom: 26px; font: italic var(--serif-w) 36px/1 var(--serif); color: var(--ink2); }
#s05 .sum .v { bottom: 2px; font: var(--display-w) 128px/1 var(--display); color: var(--link); letter-spacing: -0.01em; }
#s05 .not { position: absolute; left: ${X}px; top: 790px; font: var(--display-w) 46px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s05 .sm { position: absolute; left: ${X}px; top: 852px; font: 400 18px/1.4 "JetBrains Mono", monospace; color: var(--muted); white-space: nowrap; }
`,
  html(ctx) {
    const r = (id, y, k, v) => `<div class="row" id="s05-${id}" style="top:${y}px"><span class="k">${k}</span><span class="v">${v}</span></div>`;
    const my = (o) => Math.round(P.y + o.y + o.h / 2 - 11);
    return `${ctx.fig(3, "THE FIRST FILE OF THE CHANGE, ON DIFFSHUB'S PAGE")}
<div class="pw" id="s05-pw">${ctx.plate("sheet")}</div>
<div class="tot" id="s05-tot">11,544 px</div>
<div class="px" id="s05-p1" style="left:${P.x + SH.x + SH.w + 62}px;top:${my(one)}px;color:var(--link)">20 px</div>
<div class="px" id="s05-p2" style="left:${P.x + SH.x + SH.w + 62}px;top:${my(gap)}px;color:var(--ink2)">a gap, 48</div>
<div class="name" id="s05-n">DiffsHub</div>
<div class="by" id="s05-b">Built by <b>The Pierre Computer Company</b></div>
${r("r1", 392, `<em id="s05-c1" style="width:3ch">503</em> lines<span id="s05-x"> × 20</span>`, "10,060")}
${r("r2", 470, `<em id="s05-c2" style="width:3ch">30</em> gaps`, "1,432")}
${r("r3", 548, "header and foot", "52")}
<div class="scan" id="s05-scan" data-h="${Math.round(endY - SH.y - 3)}"></div>
<div class="sum" id="s05-sum"><span class="k">the file's height, in pixels</span><span class="v" id="s05-v">11,544</span></div>
<div class="not" id="s05-not">Lines drawn to find that out: none</div>
<div class="sm" id="s05-sm">Wrapped lines and notes are measured later, once drawn.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const svg = $(".plate-svg"), K = (n) => Array.from(svg.querySelectorAll(".K-" + n + " path, .K-" + n + " line"));
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    k.drawPlate(svg, S, T, { mainSpread: 0.08, detSpread: 0.14, lbl: 0.7, lblSpan: 1.4 });
    k.rise($("#s05-n"), S + 0.15, { y: 24, dur: 0.7 });
    k.rise($("#s05-b"), w("company") - 0.15, { y: 12, dur: 0.5 });
    // the rows of the sum are there as empty places from the start; the numbers come on their words
    $$(".row").forEach((r, i) => k.fade(r, S + 0.55 + i * 0.14, 0.45));
    const put = (id, part, at) => tl.fromTo($("#s05-" + id + " ." + part), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, at);
    // counting: a line runs down the file, and the two counts run with it
    const c = w("works") - 0.1, cd = w("counting") + 0.45 - c, H = Number($("#s05-scan").dataset.h);
    tl.fromTo($("#s05-scan"), { y: 0 }, { y: H, duration: cd, ease: "power1.inOut" }, c);
    tl.fromTo($("#s05-scan"), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, c);
    tl.fromTo($("#s05-scan"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, c + cd);
    put("r1", "k", c);
    k.countUp($("#s05-c1"), c, cd, 0, 503);
    put("r2", "k", c + 0.2);
    k.countUp($("#s05-c2"), c + 0.2, cd - 0.2, 0, 30);
    put("r3", "k", c + cd - 0.1);
    // one line, twenty pixels
    k.draw(K("one"), w("line") - 0.2, 0.5, 0.35);
    k.rise($("#s05-p1"), w("twenty") - 0.15, { y: 8, dur: 0.4 });
    k.rise($("#s05-x"), w("pixels") - 0.1, { y: 8, dur: 0.4 });
    // the height is a sum
    k.draw(K("all"), w("height") - 0.35, 1.2, 0.1);
    k.rise($("#s05-sum .k"), w("height") - 0.15, { y: 12, dur: 0.45 });
    put("r1", "v", w("times") + 0.1);
    k.draw(K("gap"), w("plus") - 0.1, 0.45, 0.2);
    k.rise($("#s05-p2"), w("gaps") - 0.2, { y: 8, dur: 0.4 });
    put("r2", "v", w("gaps") - 0.1);
    put("r3", "v", w("gaps") + 0.25);
    const t = w("gaps") + 0.5;
    k.fade($("#s05-v"), t, 0.3);
    k.countUp($("#s05-v"), t, 0.6, 0, 11544);
    k.rise($("#s05-tot"), t + 0.35, { y: 8, dur: 0.4 });
    k.rise($("#s05-not"), w("Nothing") - 0.05, { y: 14, dur: 0.5 });
    k.fade($("#s05-sm"), w("plus") - 0.2, 0.4);
    k.counter(S + 0.05, "PIECES ON PAGE", 0, 0.5);
    k.pulseMeter(w("Nothing") - 0.1, 1.8);
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("counting"), vol: 0.14 },
      { name: "tick", at: ctx.word("twenty"), vol: 0.16 },
      { name: "seal", at: ctx.word("gaps") + 0.9, vol: 0.2 },
    ];
  },
};
