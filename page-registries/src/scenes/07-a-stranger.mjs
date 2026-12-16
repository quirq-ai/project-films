// 07 · Anyone may write in the list. Our own small page (lab/pictures.mjs, real Chrome, a local run)
// stands where the plan stands, at the plan's scale. One more record comes in, and this one brings
// its own drawing. The page trusts it, and the whole map is gone. So the table is kept apart.
// Left, how many may write in the list; right, in the key's empty row, how many may add a row.

import { KEY, keyCss, rowBox } from "./_key.mjs";
import { PLAN, without } from "./_shore.mjs";
import { SPLIT } from "../../assets/plates/src/key-geo.mjs";
import { kitCss, names, tag, thingsCss } from "./_kit.mjs";

const BAR = 40, SL = { x: 150, y: 588, w: 420, h: 208 };

export default {
  id: "07",
  css: `${keyCss("#s07")}${kitCss("#s07")}${thingsCss("#s07")}
#s07 .win { position: absolute; left: ${PLAN.x}px; top: ${PLAN.y}px; width: ${PLAN.w}px; height: ${PLAN.h}px; background: var(--surface); box-shadow: 0 0 0 2.5px var(--ink), 0 40px 80px -34px rgba(28,27,24,.45); overflow: hidden; }
#s07 .win img { position: absolute; left: 0; top: ${BAR}px; width: ${PLAN.w}px; height: ${PLAN.h - BAR}px; display: block; }
#s07 .bar { position: absolute; left: 0; top: 0; right: 0; height: ${BAR}px; background: var(--surface); border-bottom: 2px solid var(--ink); }
#s07 .bar i { position: absolute; top: 13px; width: 12px; height: 12px; border: 2px solid var(--ink); border-radius: 50%; }
#s07 .bar span { position: absolute; top: 10px; font: 500 17px/1.1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s07 .cr { position: absolute; left: 14px; bottom: 12px; padding: 5px 10px 6px; background: var(--surface); font: 500 15px/1 "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; }
#s07 .n1 { position: absolute; left: 148px; top: 258px; font: var(--display-w) 74px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s07 .slip { position: absolute; left: ${SL.x}px; top: ${SL.y}px; width: ${SL.w}px; height: ${SL.h}px; background: var(--surface); border: 2px solid var(--ink); box-shadow: 0 22px 40px -24px rgba(28,27,24,.6); }
#s07 .slip b { position: absolute; left: 22px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 1.6px; color: var(--muted); white-space: nowrap; }
#s07 .scr { stroke: var(--link); stroke-width: 4.5; stroke-linejoin: round; }
#s07 .hb { stroke: var(--link); stroke-width: 2; stroke-linecap: butt; }
#s07 .apart { stroke: var(--link); stroke-width: 4; }
#s07 .four { position: absolute; display: flex; align-items: center; justify-content: flex-start; gap: 20px; font: var(--display-w) 74px/1 var(--display); color: var(--link); }
#s07 .four span { font: 500 18px/1.45 "JetBrains Mono", monospace; letter-spacing: 1.6px; color: var(--link); }
`,
  html(ctx) {
    const [rx, ry, , rh] = rowBox("cgate");
    const t = tag({ id: "s07-t", x: SL.x + 20, y: SL.y + 116, text: "surprise", side: "l", size: 22, h: 44 });
    const bx = SL.x + 250, by = SL.y + 52, bs = 136, dash = (a, b, hor, at) => Array.from({ length: Math.floor((b - a) / 14) + 1 }, (_, i) => (hor ? `M${a + i * 14},${at}h8` : `M${at},${a + i * 14}v8`)).join("");
    return `<div class="win" id="s07-win"><img id="s07-i1" src="${ctx.capture("lab-shore.png")}" alt=""><img id="s07-i2" src="${ctx.capture("lab-stranger.png")}" alt=""><span class="cr" id="s07-cr">© OpenStreetMap contributors</span>
<div class="bar"><i style="left:16px"></i><i style="left:38px"></i><i style="left:60px"></i><span id="s07-b1" style="left:92px">the shore</span><span id="s07-b2" style="left:92px;color:var(--link)">a stranger was here</span><span style="right:18px;color:var(--muted);letter-spacing:1.5px">OUR OWN PAGE, A LOCAL RUN</span></div></div>
<div class="key" id="s07-key">${without(ctx.plate("key"), "l-cgate", "d-cgate")}</div>
<div class="n1" id="s07-n1">11,132,573</div><div class="sp" id="s07-n2" data-layout-allow-overlap style="left:150px;top:334px;color:var(--ink)">ACCOUNTS</div>
<svg class="over" viewBox="0 0 1920 1080">
${names("s07-nm")}
<path class="apart dr" pathLength="100" id="s07-ap" d="M${KEY.x - 11},${KEY.y - 11}H${KEY.x + KEY.w + 11}V${KEY.y + KEY.h + 11}H${KEY.x - 11}Z"/>
</svg>
<div class="slip" id="s07-slip"><b style="top:22px">ONE MORE RECORD</b><b style="top:88px">LABEL</b><b style="top:22px;left:262px" id="s07-own">ITS DRAWING</b></div>
<svg class="over" viewBox="0 0 1920 1080" id="s07-so">${t.svg}
<path class="hb" d="${dash(bx, bx + bs - 8, true, by)}${dash(bx, bx + bs - 8, true, by + bs)}${dash(by, by + bs - 8, false, bx)}${dash(by, by + bs - 8, false, bx + bs)}"/>
<path class="scr dr" pathLength="100" id="s07-sc" d="M${bx + 20},${by + 92}C${bx + 34},${by + 12} ${bx + 70},${by + 10} ${bx + 62},${by + 64}S${bx + 24},${by + 124} ${bx + 46},${by + 112}S${bx + 112},${by + 20} ${bx + 98},${by + 28}S${bx + 62},${by + 118} ${bx + 86},${by + 108}S${bx + 124},${by + 70} ${bx + 118},${by + 92}"/></svg>
<div class="four" id="s07-four" style="left:${rx + 25}px;top:${ry}px;width:${SPLIT - 40}px;height:${rh}px">4<span>PEOPLE MAY<br>ADD A ROW</span></div>
<div class="kfoot" id="s07-f"><span>ANYONE MAY SUGGEST A ROW.</span><span>FOUR PEOPLE DECIDE.</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const to = (e, a, b, at, dur, ease = "none") => tl.fromTo(e, a, { ...b, duration: dur, ease, immediateRender: false }, at);
    tl.fromTo($("#s07-win"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, S);
    k.fade($("#s07-nm"), S + 0.15, 0.3);
    // how many may write in the list
    k.rise($("#s07-n1"), S + 0.3, { y: 14, dur: 0.5 });
    k.countUp($("#s07-n1"), S + 0.3, 1.1, 11000000, 11132573);
    k.fade($("#s07-n2"), S + 0.5, 0.35);
    // one more record, and this one brings a drawing of its own
    const slip = [$("#s07-slip"), $("#s07-so")];
    tl.fromTo(slip, { opacity: 0, x: -60 }, { opacity: 1, x: 0, duration: 0.55, ease: "power3.out" }, w("why") - 0.15);
    k.draw([$("#s07-sc")], w("drawing") - 0.1, 1.0, 0, "power1.inOut");
    // the page trusts it
    to(slip, { x: 0, scale: 1, opacity: 1 }, { x: 320, scale: 0.3, opacity: 0 }, w("could") - 0.28, 0.5, "power2.in");
    const bad = w("ruin"), back = w("So", 1) - 0.1;
    tl.fromTo([$("#s07-i2"), $("#s07-b2")], { opacity: 0 }, { opacity: 1, duration: 0.07, ease: "none" }, bad);
    to([$("#s07-b1"), $("#s07-nm"), $("#s07-cr")], { opacity: 1 }, { opacity: 0 }, bad, 0.07);
    to($("#s07-win"), { x: 0 }, { x: -9 }, bad, 0.05); to($("#s07-win"), { x: -9 }, { x: 0 }, bad + 0.05, 0.3, "elastic.out(1,0.4)");
    // the same list, looked up in the table again
    to([$("#s07-i2"), $("#s07-b2")], { opacity: 1 }, { opacity: 0 }, back, 0.3);
    to([$("#s07-b1"), $("#s07-nm"), $("#s07-cr")], { opacity: 0 }, { opacity: 1 }, back + 0.1, 0.3);
    // the table is kept apart
    k.draw([$("#s07-ap")], w("kept") - 0.1, 0.9, 0);
    k.fade($("#s07-f"), w("kept") + 0.1, 0.35);
    to($$(".K-wait path:first-child"), { opacity: 1 }, { opacity: 0 }, w("few") - 0.2, 0.3);
    tl.fromTo($("#s07-four"), { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(1.6)" }, w("few") - 0.1);
  },
  sfx(ctx) {
    return [{ name: "page", at: ctx.word("why") - 0.1, vol: 0.18 }, { name: "pencil", at: ctx.word("drawing") - 0.1, vol: 0.2 }, { name: "seal", at: ctx.word("ruin"), vol: 0.34 }, { name: "lock", at: ctx.word("apart"), vol: 0.26 }, { name: "tick", at: ctx.word("few"), vol: 0.2 }];
  },
};
