import { P } from "../../assets/plates/src/lib.mjs";
import { BOX, PAGE, WORKS } from "../../assets/plates/src/works-geo.mjs";
import { kit } from "./_motion.mjs";
import { HOUSE, IDS, smoke, stageCss, town } from "./_stage.mjs";
const p = "s02";
// the twelve, counted from the shop down
const ORDER = [...IDS].sort((a, b) => HOUSE[b].row - HOUSE[a].row || HOUSE[a].x - HOUSE[b].x);
const COUNT = ORDER.map((id, i) => { const h = HOUSE[id], y = h.ridge - 17; return `<g id="${p}-c${i + 1}" class="cnt"><circle cx="${h.x}" cy="${y}" r="15.5" stroke-width="1.8"/><text x="${h.x}" y="${y + 6}" text-anchor="middle" font-size="17" font-weight="600" class="mono">${i + 1}</text></g>`; }).join("");
const { x, y, w, h } = PAGE;
const PAPER = `<g id="${p}-page"><path class="pap" stroke-width="2.2" d="M${P(x, y)}h${w - 22}l22,22v${h - 22}h${-w}Z"/><path stroke-width="1.5" d="M${P(x + w - 22, y)}v22h22"/><path class="soft" stroke-width="1.3" d="M${P(x + 16, y + h - 34)}h96M${P(x + 16, y + h - 19)}h64"/>
<text class="mono code" x="${x + 15}" y="${y + 48}" font-size="20.500" font-weight="500">export const</text><text class="mono code" x="${x + 15}" y="${y + 76}" font-size="20.500" font-weight="500">TAX = 20;</text></g>`;
const B = BOX;
const CRATE = `<g id="${p}-box"><path class="pap" stroke-width="2.6" d="M${P(B.x, B.y)}h${B.w}v${B.h}h${-B.w}Z"/><path class="wood" stroke-width="1.8" d="M${P(B.x, B.y)}h16v${B.h}h-16ZM${P(B.x + B.w - 16, B.y)}h16v${B.h}h-16Z"/><path stroke-width="1.2" d="M${P(B.x + 16, B.y + 27)}h${B.w - 32}M${P(B.x + 16, B.y + B.h - 27)}h${B.w - 32}"/><g class="dots"><circle cx="${B.x + 8}" cy="${B.y + 13}" r="2"/><circle cx="${B.x + 8}" cy="${B.y + B.h - 13}" r="2"/><circle cx="${B.x + B.w - 8}" cy="${B.y + 13}" r="2"/><circle cx="${B.x + B.w - 8}" cy="${B.y + B.h - 13}" r="2"/></g>
<text class="mono code" x="${B.x + B.w / 2}" y="${B.y + B.h / 2 + 12}" text-anchor="middle" font-size="35" font-weight="600">tax</text></g>`;
const strip = (id, top, name, code) => `<div class="strip" id="${p}-${id}" style="top:${top}px"><b>${name}</b><span id="${p}-${id}c">${code}</span></div>`;
export default {
  id: "02",
  css: `${stageCss("#s02")}
#s02 #s02-cam { position: absolute; inset: 0; }
#s02 .cnt circle { fill: var(--ink); stroke: var(--bg); } #s02 .cnt text { fill: var(--surface); }
#s02 .code { fill: var(--ink); } #s02 .soft { stroke: var(--con); } #s02 .dots circle { fill: var(--ink2); stroke: none; }
#s02 .gear { fill: color-mix(in oklab, var(--ink) 11%, var(--surface)); } #s02 .hub { fill: var(--surface); }
#s02 .wb { fill: var(--ink); }
#s02 .lab { position: absolute; font: italic var(--serif-w) 32px/1 var(--serif); color: var(--ink); white-space: nowrap; transform: translateX(-50%); }
#s02 .strip { position: absolute; left: 1010px; width: 800px; height: 108px; background: var(--surface); border: 2.4px solid var(--ink); border-radius: 8px; }
#s02 .strip b { position: absolute; left: 22px; top: -19px; padding: 4px 13px 5px; background: var(--ink); color: var(--surface); font: 600 23px/1.2 "JetBrains Mono", monospace; border-radius: 3px; }
#s02 .strip span { position: absolute; left: 26px; top: 40px; font: 500 32px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }`,
  html(ctx) {
    return `${ctx.fig(1, "A SHOP, DRAWN AS A TOWN")}<div class="ttl" id="s02-ttl">Twelve parts</div>
<div id="s02-cam">${town(ctx, p, { pick: ["shop", "cart", "price", "tax"], dark: ["price-cart", "tax-price"], over: COUNT })}</div>
<div class="st" id="s02-works">${ctx.plate("works")}<svg viewBox="0 0 1600 1000" fill="none" stroke="currentColor"><defs><radialGradient id="s02-wg"><stop class="hstop" offset="0" stop-opacity="0.5"/><stop class="hstop" offset="1" stop-opacity="0"/></radialGradient><clipPath id="s02-cin"><rect x="900" y="400" width="${WORKS.x - 900}" height="480"/></clipPath><clipPath id="s02-cout"><rect x="${WORKS.x + WORKS.w}" y="400" width="300" height="480"/></clipPath></defs>
<circle id="s02-glow" class="halo" cx="1464" cy="663" r="170" fill="url(#s02-wg)" stroke="none"/>
<text class="mono wb" x="${WORKS.board[0]}" y="${WORKS.board[1] + 11}" text-anchor="middle" font-size="31" font-weight="600">tax</text>
<g clip-path="url(#s02-cin)">${PAPER}</g><g clip-path="url(#s02-cout)">${CRATE}</g>${smoke(p, "works", 1.9, WORKS.chimney)}</svg>
<div class="lab" id="s02-l1" style="left:${PAGE.x + PAGE.w / 2 + 6}px;top:574px">code people write</div><div class="lab" id="s02-l2" style="left:${BOX.x + BOX.w / 2}px;top:600px">code that runs</div></div>
${strip("k1", 478, "cart", `import { price } from "@shop/price";`)}${strip("k2", 668, "price", `import { TAX } from "@shop/tax";`)}`;
  },
  motion: kit(function (tl, S, T, k, seg, el) {
    tl.fromTo("#s02-cam", { x: 260 }, { x: 0, duration: 1.15, ease: "power3.inOut" }, S);
    k.rise([$("#s02 .fig"), $("#s02-ttl")], S + 0.5, { y: 14, dur: 0.6, stagger: 0.1 });
    // an online shop, made of twelve parts
    X.pick("shop", w("shop") - 0.05);
    X.unpick("shop", w("Each"));
    const c = w("made");
    for (let i = 1; i <= 12; i++) {
      tl.fromTo(X.id("c" + i), { opacity: 0, scale: 0.3, transformOrigin: "50% 50%" }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2.4)" }, c + (i - 1) * 0.085);
      tl.fromTo(X.id("c" + i), { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none", immediateRender: false }, w("has") + 0.5);
    }
    k.pulseMeter(w("parts"), 1.2);
    // one workshop, waiting, and then at work
    const wk = $("#s02-works .plate-svg");
    k.drawPlate(wk, S + 0.75, 1.6, { acc: false });
    tl.fromTo("#s02-works .plate-svg", { opacity: 0 }, { opacity: 1, duration: 0.7, ease: "none" }, S + 0.75);
    k.fade([$("#s02-works .wb"), $("#s02-works .K-board")], S + 1.5, 0.5);
    const b = w("built") - 0.1, stop = w("most") + 0.1;
    tl.fromTo("#s02-works .K-light", { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power2.out" }, b);
    tl.fromTo("#s02-glow", { opacity: 0 }, { opacity: 0.2, duration: 0.5, ease: "power2.out" }, b);
    X.smoke([["works", b, stop]]);
    const ga = $("#s02-works .K-ga"), gb = $("#s02-works .K-gb");
    X.run((t) => {
      const u = Math.max(0, Math.min(t, stop + 0.4) - b), a = 52 * (u - 0.45 * (1 - Math.exp(-u / 0.45)));
      ga.setAttribute("transform", "rotate(" + a.toFixed(2) + " 1430 652)");
      gb.setAttribute("transform", "rotate(" + ((-a * 11) / 8 + 9).toFixed(2) + " 1492 671)");
    });
    // a page goes in, a finished part comes out
    const pg = w("turned") - 0.1;
    tl.fromTo(X.id("page"), { x: -70, opacity: 0 }, { x: 0, opacity: 1, duration: 0.6, ease: "power3.out" }, pg);
    k.rise($("#s02-l1"), w("code") - 0.1, { y: 12, dur: 0.5 });
    tl.fromTo(X.id("page"), { x: 0 }, { x: 330, duration: 0.95, ease: "power2.in", immediateRender: false }, w("write") - 0.1);
    tl.fromTo(X.id("box"), { x: -190 }, { x: 0, duration: 0.8, ease: "power3.out" }, w("code", 1) - 0.1);
    k.rise($("#s02-l2"), w("code", 1) + 0.1, { y: 12, dur: 0.5 });
    // most are made from others
    tl.fromTo("#s02-works", { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "none", immediateRender: false }, w("most") + 0.55);
    X.lanes(w("most") - 0.1, 0.8, 0.9);
    k.rise([$("#s02-k1"), $("#s02-k2")], w("others") - 0.15, { y: 26, dur: 0.6, stagger: 0.12 });
    const a = w("cart"), r = w("price", 1);
    X.pick("cart", a - 0.05);
    k.fade($("#s02-k1c"), a, 0.35);
    X.need("price-cart", w("needs") - 0.1, 0.55);
    X.pick("price", w("price") - 0.05);
    k.fade($("#s02-k2c"), r - 0.1, 0.35);
    X.need("tax-price", w("needs", 1) - 0.1, 0.6);
    X.pick("tax", w("tax") - 0.05);
  }),
  sfx(ctx) {
    return [{ name: "keys", at: ctx.word("turned"), vol: 0.35 }, { name: "seal", at: ctx.word("runs"), vol: 0.3 }, { name: "pencil", at: ctx.word("most"), vol: 0.5 }];
  },
};
