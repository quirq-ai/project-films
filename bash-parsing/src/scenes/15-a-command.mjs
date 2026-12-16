// 15 · Could a value add a command? First one name, so that a tick means something; then ten thousand
// of them, twice. The same sweep goes over both: where the names are typed into the line it leaves
// 5,110 lit ticks, where they come in as a value it leaves none. Every tick is a run in lab/typed.txt.

import { stage, stageCss, staged } from "./_stage.mjs";
import { smallCss, tilesCss, tiles } from "./_bench.mjs";

const GX = 538, GW = 1250, Y1 = 470, Y2 = 668, GH = 160, C = 60; // the two grids (plates/src/names.mjs)
const I = 6195, TX = GX + Math.floor(I / 40) * 5, TY = Y1 + (I % 40) * 4 + 2; // name 6,196 in the first grid

export default {
  id: "15",
  css: `${stageCss("#s15")}${smallCss("#s15")}${tilesCss("#s15")}
#s15 .slit { position: absolute; left: calc(50% - 50px); top: -5px; bottom: -5px; width: 8px; box-sizing: border-box; background: var(--bg); border: solid var(--link); border-width: 0 2.4px; }
#s15 .q { position: absolute; left: 940px; font: var(--display-w) 66px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s15 .q b { font-weight: inherit; color: var(--link); }
#s15 .cut { position: absolute; width: 5px; background: var(--link); transform-origin: 50% 0; }
#s15 .hot { color: var(--link) !important; }
#s15 .plate-names .K { color: color-mix(in oklab, var(--ink) 34%, var(--bg)); }
#s15 .lit .plate-names .K { color: var(--link); }
#s15 .lit .plate-names .K-typed-off, #s15 .lit .plate-names .K-value { display: none; }
#s15 .gl { position: absolute; left: 134px; width: 380px; }
#s15 .gl .h { font: 500 21px/1 "JetBrains Mono", monospace; letter-spacing: 2.4px; color: var(--ink2); white-space: nowrap; }
#s15 .gl .n { position: absolute; left: -3px; top: 34px; font: var(--display-w) 118px/1 var(--display); color: var(--link); white-space: nowrap; }
#s15 .gl .r { position: absolute; left: 212px; top: 96px; font: italic var(--serif-w) 40px/1 var(--serif); color: var(--ink2); }
#s15 .sweep { position: absolute; left: ${GX - 3}px; width: 3px; height: ${GH + 16}px; background: var(--link); }
#s15 .wait { stroke: var(--con); stroke-width: 2; stroke-dasharray: 10 9 !important; }
#s15 .tickl { left: auto; right: 132px; top: 438px; }
#s15 #s15-g2r { left: 62px; }
#s15 .plate-names .K path { stroke-linecap: butt; }`,
  html(ctx) {
    const lab = (id, y, h, n) => `<div class="gl" id="s15-${id}" style="top:${y}px"><div class="h" data-layout-allow-overlap>${h}</div><div class="n" id="s15-${id}n" data-layout-allow-overlap>${n}</div><div class="r" id="s15-${id}r">ran</div></div>`;
    const full = "left:160px;top:108px;width:1600px;height:1000px";
    return `${ctx.fig(10, "BASH · 10,000 FILE NAMES, LOCAL RUN")}
${stage(ctx, "s15", { words: ["cp", "bare", "quoted", "echo", "saved"], frame: true, soft: [16, 21, 26], patch: [["bare", 3, 7, `my notes.txt<u class="slit" id="s15-slit"></u>`, 22], ["boom", 3, 7, "my; boom", 30]] })}
${tiles("s15-a", "my notes.txt", { x: 134, y: 476, cell: C, h: 92, font: 58 })}<div class="cut" id="s15-cut" style="left:${134 + 2.5 * C - 2}px;top:462px;height:120px"></div>
<svg class="ov"><rect id="s15-wait" class="wait" x="135" y="647" width="${8 * C - 2}" height="90" rx="4"/></svg>
<div class="q" id="s15-q1" style="top:492px">adds a word</div>
<div id="s15-row" style="position:absolute;left:0;top:0;width:1920px;height:1080px">${tiles("s15-b", "my; boom", { x: 134, y: 646, cell: C, h: 92, font: 58 })}
<svg class="ov"><path id="s15-hb" pathLength="100" stroke="var(--link)" stroke-width="3" d="M${134 + 2 * C + 4} 748V760H${134 + 8 * C - 4}V748"/></svg></div>
<div class="q" id="s15-q2" style="top:662px">adds <b>a command?</b></div>
<div class="say" id="s15-hc" style="left:${134 + 2 * C + 2}px;top:772px">the hidden command</div>
<div class="lab" id="s15-nm" style="left:136px;top:614px">NAME 6,196 OF 10,000</div>
<div class="small" id="s15-mk" style="left:660px;top:776px">boom ONLY LEAVES A MARK</div>
<div id="s15-gr" style="position:absolute;left:0;top:0;width:1920px;height:1080px"><div class="pw" style="${full}">${ctx.plate("names")}</div></div>
<div class="lit" id="s15-lit" style="position:absolute;left:${GX}px;top:${Y1 - 8}px;width:${GW}px;height:${GH + 16}px;overflow:hidden"><div class="pw" style="left:${160 - GX}px;top:${108 - Y1 + 8}px;width:1600px;height:1000px">${ctx.plate("names")}</div></div>
<div class="sweep" id="s15-s1" style="top:${Y1 - 8}px"></div><div class="sweep" id="s15-s2" style="top:${Y2 - 8}px"></div>
${lab("g1", Y1, "TYPED INTO THE LINE", "5,110")}${lab("g2", Y2, "AS A VALUE", "0")}
<div class="lab tickl" id="s15-tl">ONE TICK IS ONE FILE NAME</div>
<div class="small" id="s15-sm" style="left:${GX}px;top:846px">HALF DEPENDS ON OUR THIRTY HIDING PLACES, THE ZERO DOES NOT</div>`;
  },
  motion: staged((tl, S, T, k, seg, el, G) => {
    const { own, w } = G, GW = 1250;
    G.fig();
    const off = (els, t, d = 0.3) => tl.fromTo(els, { opacity: 1 }, { opacity: 0, duration: d, ease: "none", immediateRender: false }, t);
    // if a value can add a word
    tl.fromTo(own("a"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.1);
    G.patch("bare", S + 0.3);
    tl.fromTo([own("a-t2"), own("slit")], { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    tl.fromTo(own("cut"), { scaleY: 0 }, { scaleY: 1, duration: 0.22, ease: "power3.in" }, w("add") + 0.05);
    tl.fromTo(own("slit"), { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none", immediateRender: false }, w("add") + 0.25);
    G.in(own("q1"), w("add") - 0.05, { y: 14, dur: 0.45 });
    // could it add a command?
    tl.fromTo(own("b"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, w("could") - 0.25);
    tl.fromTo(own("wait"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, S + 0.25);
    off([own("wait")], w("could") + 0.05, 0.2);
    tl.fromTo(own("b-t3"), { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    G.in(own("q2"), w("could") - 0.05, { y: 14, dur: 0.45 });
    off([own("patch-bare")], w("command") - 0.2, 0.2);
    G.patch("boom", w("command") - 0.12);
    // one of them, close up
    const h = w("hid") - 0.2;
    const first = [own("a"), own("cut"), own("q1")];
    tl.fromTo(first, { opacity: 1 }, { opacity: 0.3, duration: 0.3, ease: "none", immediateRender: false }, h - 0.1);
    for (let i = 2; i < 8; i++) if (i !== 3) tl.fromTo(own("b-c" + i), { color: "var(--ink)" }, { color: "var(--link)", duration: 0.25, ease: "none" }, h + (i - 2) * 0.05);
    k.draw([own("hb")], h + 0.1, 0.5, 0);
    G.in(own("hc"), h + 0.25, { y: 8, dur: 0.4 });
    G.in(own("nm"), h + 0.2, { y: 8, dur: 0.4 });
    G.in(own("mk"), h + 0.28, { y: 8, dur: 0.4 });
    // it becomes one tick among ten thousand
    const f = w("file") + 0.12;
    tl.fromTo(first, { opacity: 0.3 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, f - 0.15);
    off([own("hc"), own("nm"), own("mk"), own("q2")], f - 0.15, 0.25);
    tl.fromTo(own("row"), { scale: 1, x: 0, y: 0, transformOrigin: "374px 692px" }, { scale: 0.012, x: 1308 - 374, y: 612 - 692, duration: 0.7, ease: "power3.in" }, f);
    off([own("row")], f + 0.66, 0.08);
    tl.fromTo(own("gr"), { clipPath: "inset(0px 1382px 0px 538px)" }, { clipPath: "inset(0px 100px 0px 538px)", duration: 1.0, ease: "power2.inOut" }, f + 0.15);
    G.in(own("tl"), f + 0.5, { y: 6, dur: 0.4 });
    // typed into the line; as a value: the same sweep over the same names
    const sweep = (id, lab, t, d, at) => {
      G.in(own(lab), at, { y: 14, dur: 0.45 });
      tl.fromTo(own(id), { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, t - 0.05);
      tl.fromTo(own(id), { x: 0 }, { x: GW + 4, duration: d, ease: "sine.inOut" }, t);
      tl.fromTo(own(id), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, t + d);
    };
    const t1 = w("line") + 0.1, d1 = w("ran") - t1 + 0.1;
    sweep("s1", "g1", t1, d1, w("Typed") - 0.15);
    tl.fromTo(own("lit"), { width: 0 }, { width: GW + 4, duration: d1, ease: "sine.inOut" }, t1);
    tl.fromTo(own("g1n"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, t1);
    tl.fromTo(own("g1r"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, t1 + d1 - 0.03);
    const n = { v: 0 }; // it counts in step with the sweep
    tl.fromTo(n, { v: 0 }, { v: 5110, duration: d1, ease: "sine.inOut", onUpdate: () => (own("g1n").textContent = Math.round(n.v).toLocaleString("en-US")) }, t1);
    G.in(own("sm"), w("half") + 0.1, { y: 10, dur: 0.45 });
    const t2 = w("value", 1) + 0.1, d2 = w("did") - t2 + 0.15;
    sweep("s2", "g2", t2, d2, w("As") - 0.1);
    tl.fromTo([own("g2n"), own("g2r")], { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, t2);
  }),
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("add") + 0.25, vol: 0.2 },
      { name: "pencil", at: ctx.word("hid"), vol: 0.14 },
      { name: "keys", at: ctx.word("line") + 0.1, vol: 0.14 },
      { name: "keys", at: ctx.word("line") + 0.9, vol: 0.12 },
      { name: "lock", at: ctx.word("did") + 0.2, vol: 0.26 },
    ];
  },
};
