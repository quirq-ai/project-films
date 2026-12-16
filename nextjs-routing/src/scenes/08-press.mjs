// 08 · Twelve pages, made once (FIG. 6). Three visitors look at the same page, so it is made once and
// "make" crosses the line. The build, drawn as a press, takes the twelve names and puts out twelve
// finished pages. The ring that marks Orion goes along from the first picture to the last.

import { strip, stripCss, SKY, page, skyCss, withKit } from "./_parts.mjs";

const M = { x: 160, y: 100 };
const G = { x: 884, y: 222, w: 139, dx: 155.6, dy: 208 }; // the twelve places
const H = Math.round(G.w * 1.28);
const place = (i) => [G.x + (i % 6) * G.dx, G.y + Math.floor(i / 6) * G.dy];
const OR = SKY.findIndex((c) => c.slug === "orion");
const BIG = { w: 236, y: 206, x: [302, 842, 1382] };
const OUT = [676 + M.x, 452 + M.y]; // where a page leaves the press
const LIST = { x: 122, y: 222, w: 240, row: 33 };
// three people seen from behind: the same shoulders, three heads
const EARS = `<path d="M44 60C36 56 34 70 45 78M116 60C124 56 126 70 115 78"/>`;
const HEAD = [
  `${EARS}<path d="M116 60C116 32 100 18 80 18C60 18 44 32 44 60C44 84 60 101 80 101C100 101 116 84 116 60Z"/><path class="f" d="M80 40C68 42 58 52 54 72M80 40C92 42 102 52 106 72M80 40C74 50 70 64 70 84M80 40C86 50 90 64 90 84M80 40C76 34 68 30 60 32M80 40C84 34 92 30 100 32M80 40V28M56 86Q68 94 80 92Q92 94 104 86"/>`,
  `${EARS}<path d="M116 62C116 36 100 24 80 24C60 24 44 36 44 62C44 84 60 101 80 101C100 101 116 84 116 62Z"/><path d="M62 18C62 8 70 2 80 2C90 2 98 8 98 18C98 27 90 32 80 32C70 32 62 27 62 18Z"/><path class="f" d="M50 80C50 58 60 42 72 33M60 92C58 68 66 48 76 34M110 80C110 58 100 42 88 33M100 92C102 68 94 48 84 34M80 98V36M70 12C76 8 84 8 90 12M68 20C76 26 84 26 92 20"/>`,
  `${EARS}<path d="M114 66C114 86 100 101 80 101C60 101 46 86 46 66L46 56H114Z"/><path d="M42 58C40 28 58 14 80 14C102 14 120 28 118 58Q99 50 80 50Q61 50 42 58Z"/><path class="f" d="M80 14C70 24 66 38 66 51M80 14C90 24 94 38 94 51M66 51C66 40 94 40 94 51M54 70L58 88M66 72L68 94M94 72L92 94M106 70L102 88M80 70V96"/><circle class="f" cx="80" cy="14" r="3"/>`,
];
const person = (i) => `<svg class="man" id="s08-m${i}" viewBox="0 0 160 190" style="left:${BIG.x[i] + 38}px"><path d="M66 98V116M94 98V116"/><path d="M4 190C4 142 30 122 66 116Q80 126 94 116C130 122 156 142 156 190"/><path class="f" d="M16 190C18 158 32 142 48 136M30 190C32 166 42 152 54 146M144 190C142 158 128 142 112 136M130 190C128 166 118 152 106 146"/>${HEAD[i]}</svg>`;

export default {
  id: "08",
  css: `${stripCss("#s08")}${skyCss("#s08")}
#s08 .pw { position: absolute; left: ${M.x}px; top: ${M.y}px; width: 1600px; height: 1000px; }
#s08 .plate-svg .K { color: var(--ink); }
#s08 .plate-svg .L-lbl { color: var(--ink); }
#s08 .man { position: absolute; top: 532px; width: 160px; height: 190px; fill: var(--surface); stroke: var(--ink); stroke-width: 2.8; stroke-linecap: round; stroke-linejoin: round; overflow: hidden; }
#s08 .man .f { fill: none; stroke: var(--ink2); stroke-width: 1.5; }
#s08 .cut { position: absolute; left: 110px; top: 195px; width: 1700px; height: 505px; overflow: hidden; }
#s08 .cut > div { position: absolute; left: -110px; top: -195px; width: 1920px; height: 1080px; }
#s08 .eq { position: absolute; width: 60px; top: 316px; text-align: center; font: 600 76px/1 "JetBrains Mono", monospace; color: var(--link); }
#s08 .ls { position: absolute; left: ${LIST.x}px; top: ${LIST.y}px; width: ${LIST.w}px; height: ${52 + 12 * LIST.row + 12}px; border: 2.4px solid var(--ink); border-radius: 12px; background: var(--surface); box-shadow: 0 24px 44px -30px rgba(28,27,24,.5); }
#s08 .ls .h { height: 46px; border-bottom: 2px solid var(--ink); border-radius: 10px 10px 0 0; background: var(--bg); font: 500 17px/44px "JetBrains Mono", monospace; letter-spacing: 0; text-align: center; color: var(--ink2); white-space: nowrap; }
#s08 .ls p { position: absolute; left: 24px; font: 500 24px/${LIST.row}px "JetBrains Mono", monospace; letter-spacing: -0.2px; color: var(--ink); white-space: nowrap; }
#s08 .ls .rg { position: absolute; left: 12px; width: 124px; height: ${LIST.row + 2}px; border: 3px solid var(--link); border-radius: 9px; }
#s08 .ep { position: absolute; width: ${G.w}px; height: ${H}px; border: 2px dashed var(--con); border-radius: 8px; }
#s08 .ep.o { border: 3px dashed var(--link); }
#s08 .nmc { position: absolute; left: ${LIST.x + 14}px; padding: 0 10px; border: 2.4px solid var(--link); border-radius: 9px; font: 600 24px/${LIST.row - 4}px "JetBrains Mono", monospace; letter-spacing: -0.2px; color: var(--link); background: var(--surface); white-space: nowrap; }
#s08 .cnt { position: absolute; left: ${G.x}px; top: 645px; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink2); white-space: nowrap; }
`,
  html(ctx) {
    const [ox, oy] = place(OR);
    return `${ctx.fig(6, "LOCAL RUN · NEXT.JS 16.5.1 · THE PAGES THE BUILD MADE")}
<div class="cut"><div>${[0, 1, 2].map(person).join("")}</div></div>
${[0, 2, 1].map((i) => page("orion", { id: `s08-b${i}`, x: BIG.x[i], y: BIG.y, w: BIG.w, size: 32, mark: i === 1 })).join("")}
${[0, 1].map((i) => `<div class="eq" id="s08-e${i}" style="left:${BIG.x[i] + BIG.w + 122}px">=</div>`).join("")}
<div class="pw" id="s08-pw">${ctx.plate("press")}</div>
<div class="ls" id="s08-ls"><div class="h">generateStaticParams</div>${SKY.map((c, i) => `<p id="s08-n${i}" style="top:${52 + i * LIST.row}px">${c.slug}</p>`).join("")}<div class="rg" id="s08-rg" style="top:${51 + OR * LIST.row}px"></div></div>
${SKY.map((c, i) => `<div class="nmc" id="s08-c${i}" style="top:${LIST.y + 54 + i * LIST.row}px" data-layout-allow-overlap>${c.slug}</div>`).join("")}
${SKY.map((c, i) => { const [x, y] = place(i); return `<div class="ep${i === OR ? " o" : ""}" id="s08-d${i}" style="left:${x}px;top:${y}px"></div>`; }).join("")}
${SKY.map((c, i) => { const [x, y] = place(i); return page(c.slug, { id: `s08-p${i}`, x, y, w: G.w, size: 21, mark: i === OR, attr: `data-dx="${(OUT[0] - x - G.w / 2).toFixed(1)}" data-dy="${(OUT[1] - y - H / 2).toFixed(1)}"` }); }).join("")}
<div id="s08-to" data-x="${(ox + G.w / 2 - BIG.x[1] - BIG.w / 2).toFixed(1)}" data-y="${(oy + H / 2 - BIG.y - (BIG.w * 1.28) / 2).toFixed(1)}" data-s="${(G.w / BIG.w).toFixed(4)}" data-i="${OR}"></div>
<div class="cnt" id="s08-cnt">SAVED AS FILES. orion.html IS 9,264 BYTES.</div>
${strip("s08", { left: ["find", "make"], right: ["ask", "send", "show"], moved: ["make"] })}`;
  },
  motion: withKit("s08", function (tl, S, T, k, seg, el, h) {
    const { $, $$, id, w } = h, L = "STEPS AFTER THE CLICK";
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    k.counter(S, L, 4, 0.2);
    // the same page for every visitor
    [1, 0, 2].forEach((i, n) => {
      k.rise(id("b" + i), S + 0.05 + n * 0.3, { y: 26, dur: 0.55 });
      k.rise(id("m" + i), S + 0.25 + n * 0.3, { y: 40, dur: 0.6 });
    });
    k.pop(id("b1-mk"), w("Orion's") - 0.02, { from: 0.94, dur: 0.35 });
    k.pop([id("e0"), id("e1")], w("same") - 0.08, { from: 0.4, stagger: 0.14 });
    // so it is made once
    const m = w("making"), once = w("once");
    h.cross("make", m);
    k.counter(m, L, 3, 0.4);
    h.off([id("e0"), id("e1")], once - 0.3, 0.15);
    tl.fromTo(id("b0"), { x: 0 }, { x: 540, duration: 0.5, ease: "power3.inOut", immediateRender: false }, once - 0.3);
    tl.fromTo(id("b2"), { x: 0 }, { x: -540, duration: 0.5, ease: "power3.inOut", immediateRender: false }, once - 0.3);
    h.off([id("b0"), id("b2")], once + 0.2, 0.06);
    [0, 2, 1].forEach((i, n) => tl.fromTo(id("m" + i), { y: 0 }, { y: 190, duration: 0.4, ease: "power2.in", immediateRender: false }, once - 0.15 + n * 0.08));
    // it goes to its place among twelve
    const we = w("We") - 0.1, to = id("to").dataset, OR = +to.i, b = id("b1");
    tl.fromTo(b, { x: 0, y: 0, scale: 1 }, { x: +to.x, y: +to.y, scale: +to.s, duration: 0.7, ease: "power3.inOut", immediateRender: false }, we);
    h.on(id("d" + OR), we + 0.66, 0.1);
    h.off(b, we + 0.7, 0.35);
    $$(".ep").forEach((e, i) => { if (i !== OR) tl.fromTo(e, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, we + 0.45 + (i % 6) * 0.05); });
    // the press
    const svg = $(".plate-svg"), t0 = w("too") - 0.15;
    k.drawPlate(svg, t0, 2, { mainSpread: 0.16, detSpread: 0.25, acc: false, lbl: 0.7 });
    const pl = $(".K-platen");
    k.draw($$(".K-platen path, .K-platen line, .K-platen rect"), t0 + 0.5, 0.5, 0.4);
    k.draw($$(".K-screw path, .K-screw line"), t0 + 0.5, 0.5, 0.2);
    k.rise(id("ls"), w("We") - 0.15, { y: 18, dur: 0.45 });
    const tw = w("twelve"), names = $$(".ls p");
    names.forEach((n, i) => tl.fromTo(n, { opacity: 0, x: -8 }, { opacity: 1, x: 0, duration: 0.16, ease: "none" }, tw - 0.1 + i * 0.06));
    k.pop(id("rg"), tw + 0.75, { from: 0.8, dur: 0.3 });
    // twelve names in, twelve pages out
    const a = w("saved") - 0.12, step = 0.15;
    names.forEach((n, i) => {
      const t = a + i * step, c = id("c" + i), p = id("p" + i), d = p.dataset;
      const dy = 452 + 100 - 20 - c.offsetTop - 14;
      h.on(c, t - 0.3, 0.03);
      tl.fromTo(c, { x: 0, y: 0, scale: 1 }, { x: 250, y: dy, scale: 0.7, duration: 0.28, ease: "power2.in" }, t - 0.3);
      h.off(c, t - 0.05, 0.04);
      if (i !== OR) h.dim(n, t - 0.3, 1, 0.55, 0.2);
      tl.fromTo(pl, { y: 0 }, { y: 98, duration: 0.06, ease: "power2.in", immediateRender: i === 0 }, t - 0.06);
      tl.fromTo(pl, { y: 98 }, { y: 0, duration: 0.07, ease: "power2.out", immediateRender: false }, t);
      h.on(p, t, 0.03);
      tl.fromTo(p, { x: +d.dx, y: +d.dy, scale: 0.42 }, { x: 0, y: 0, scale: 1, duration: 0.42, ease: "power3.out" }, t);
    });
    k.rise(id("cnt"), w("finished") - 0.5, { y: 8, dur: 0.4 });
  }),
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("making") + 0.9, vol: 0.24 }, { name: "pencil", at: ctx.word("too") + 0.3, vol: 0.14 }, { name: "keys", at: ctx.word("saved") - 0.1, vol: 0.24 }, { name: "keys", at: ctx.word("saved") + 0.8, vol: 0.2 }, { name: "page", at: ctx.word("pages"), vol: 0.22 }];
  },
};
