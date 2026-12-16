// 10 · Two days with the right label. Night, the famous gate from the water, and the tag that hangs
// from it: "building". The new row lights in the key and nothing happens here. The other tag, the one
// with a row, hung below it for two days. Then the kind of building is filled in, the tool saves, and
// the second tag drops into the sea. What is left is the poster: the gate, and a tag that says building.

import { keyCss, rowBox } from "./_key.mjs";
import { PLAN } from "./_shore.mjs";
import { nightCss } from "./_gate.mjs";
import { kitCss } from "./_kit.mjs";
import { NIGHT } from "../../assets/plates/src/night-geo.mjs";

const CX = PLAN.x + NIGHT.cx, BEAM = PLAN.y + 289; // the middle of the gate, and the beam's lower edge
const B = { y: 506, w: 246, h: 114 }, G = { y: 644, w: 268, h: 74 }; // the two tags

/** A tag that hangs: the hole at the top, its middle under the middle of the gate. */
const hang = ({ y, w, h }, c = 15) => `<path class="tg" d="M${CX - w / 2 + c},${y}H${CX + w / 2 - c}L${CX + w / 2},${y + c}V${y + h}H${CX - w / 2}V${y + c}Z"/><circle class="th" cx="${CX}" cy="${y + 14}" r="5.5"/>`;

export default {
  id: "10",
  css: `${keyCss("#s10")}${kitCss("#s10")}${nightCss("#s10")}
#s10 .nt { position: absolute; left: ${PLAN.x}px; top: ${PLAN.y}px; width: ${PLAN.w}px; height: ${PLAN.h}px; -webkit-mask-image: linear-gradient(90deg, transparent, #000 7%, #000 95%, transparent), linear-gradient(180deg, #000 84%, transparent); -webkit-mask-composite: source-in; mask-image: linear-gradient(90deg, transparent, #000 7%, #000 95%, transparent), linear-gradient(180deg, #000 84%, transparent); mask-composite: intersect; }
#s10 .tg { fill: var(--ink); stroke: var(--ink); } #s10 .th { fill: var(--bg); stroke: none; } #s10 .tt { fill: var(--bg); }
#s10 .ss { stroke: var(--ink2); stroke-width: 2; }
#s10 .rp { stroke: var(--ink2); stroke-width: 1.6; }
#s10 .tm { stroke: var(--ink2); stroke-width: 1.8; }
#s10 .d { position: absolute; left: 172px; font: 500 20px/1 "JetBrains Mono", monospace; letter-spacing: 1.6px; color: var(--ink); white-space: nowrap; }
#s10 .d i { display: block; margin-top: 10px; font-style: normal; font-size: 16px; letter-spacing: 1.8px; color: var(--muted); }
`,
  html(ctx) {
    const [x, y, w, h] = rowBox("cgate"), kx = CX - 99, ky = B.y + 97;
    return `${ctx.fig(3, "THE FAMOUS GATE, FROM THE WATER")}
<div class="nt" id="s10-n">${ctx.plate("night")}</div>
<div class="key" id="s10-key">${ctx.plate("key")}</div>
<div class="row" id="s10-r" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"></div>
<div class="kfoot" id="s10-f"><span>THE TOOL KEEPS ONE KIND</span><span>FOR EACH BUILDING</span></div>
<div class="d" id="s10-d1" style="top:386px">2 SEP 2025<i>TIED ON</i></div>
<div class="d" id="s10-d2" style="top:482px">4 SEP 2025<i id="s10-d2i">OFF AGAIN</i></div>
<svg class="over" viewBox="0 0 1920 1080">
<path class="tm dr" pathLength="100" id="s10-t1" d="M140,396h14"/><path class="tm dr" pathLength="100" id="s10-t2" d="M147,396V492"/><path class="tm dr" pathLength="100" id="s10-t3" d="M140,492h14"/>
${[[74, 9], [74, 9], [74, 9]].map(([rx, ry]) => `<ellipse class="rp" cx="${CX + 8}" cy="806" rx="${rx}" ry="${ry}"/>`).join("")}
<g id="s10-g"><path class="ss" id="s10-gs" d="M${CX},${B.y + B.h - 1}V${G.y + 14}"/><g id="s10-gt">${hang(G)}<text class="tt" x="${CX}" y="${G.y + 54}" font-size="26" text-anchor="middle">ceremonial gate</text></g></g>
<g id="s10-b"><path class="ss" d="M${CX - 5},${BEAM - 16}Q${CX - 8},${BEAM + 12} ${CX},${B.y + 14}Q${CX + 8},${BEAM + 12} ${CX + 5},${BEAM - 16}"/>${hang(B)}<text class="tt" x="${CX}" y="${B.y + 63}" font-size="40" text-anchor="middle">building</text><text class="tt" x="${kx}" y="${ky}" font-size="22" xml:space="preserve">kind: <tspan id="s10-q">?</tspan></text><text class="tt" id="s10-k" x="${kx + 79.2}" y="${ky}" font-size="22" data-text="religious">religious</text></g>
</svg>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const to = (e, a, b, at, dur, ease = "none") => tl.fromTo(e, a, { ...b, duration: dur, ease, immediateRender: false }, at);
    const CX = 640;
    $(".plate-key .K-wait").style.display = "none"; // the row is filled now
    // the gate, the water, the moon
    const P = (s) => $$(`.plate-night ${s} path, .plate-night ${s} circle, .plate-night ${s} ellipse`);
    k.draw($$(".plate-night .L-main path"), S + 0.05, 0.7, 0.6);
    k.draw(P(".L-det"), S + 0.35, 0.6, 0.9, "power1.out");
    k.fade($("#s10-key"), S, 0.35);
    tl.fromTo($("#s10-b"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S + 0.55);
    tl.fromTo($("#s10-b"), { rotation: 7, svgOrigin: `${CX} 482` }, { rotation: 0, duration: 1.9, ease: "elastic.out(1,0.4)" }, S + 0.55);
    // the new row lights in the key, and does nothing here
    k.fade($("#s10-r"), w("new") - 0.15, 0.15);
    to($("#s10-r"), { opacity: 1 }, { opacity: 0 }, w("nothing") + 0.35, 0.5);
    to($("#s10-key"), { opacity: 1 }, { opacity: 0.5 }, w("nothing") + 0.35, 0.6);
    // the other label, for two days
    const g = $("#s10-g");
    tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, w("worn") - 0.12);
    tl.fromTo(g, { rotation: -9, svgOrigin: `${CX} 620` }, { rotation: 0, duration: 1.7, ease: "elastic.out(1,0.4)" }, w("worn") - 0.12);
    k.draw([$("#s10-t1")], w("worn") - 0.1, 0.2, 0);
    k.fade($("#s10-d1"), w("worn") - 0.05, 0.3);
    k.draw([$("#s10-t2")], w("two") - 0.1, 0.7, 0, "none");
    k.draw([$("#s10-t3")], w("days") + 0.2, 0.2, 0);
    k.fade($("#s10-d2"), w("days") + 0.15, 0.3);
    // someone fills in the kind
    to($("#s10-q"), { opacity: 1 }, { opacity: 0 }, w("religious") - 0.12, 0.1);
    k.typeOn($("#s10-k"), w("religious") - 0.02, 0.6);
    // saving that takes the other label off
    k.fade($("#s10-f"), w("And", 0) - 0.1, 0.35);
    const off = w("off") - 0.08;
    to($("#s10-gs"), { opacity: 1 }, { opacity: 0 }, off, 0.08);
    to($("#s10-gt"), { y: 0, rotation: 0, transformOrigin: "50% 0%" }, { y: 128, rotation: 17 }, off, 0.62, "power2.in");
    to($("#s10-gt"), { opacity: 1 }, { opacity: 0 }, off + 0.5, 0.14);
    $$(".rp").forEach((r, i) => {
      tl.fromTo(r, { opacity: 0, scale: 0.25, transformOrigin: "50% 50%" }, { opacity: 0.9, scale: 0.6, duration: 0.22, ease: "power1.out" }, off + 0.56 + i * 0.14);
      to(r, { opacity: 0.9, scale: 0.6 }, { opacity: 0, scale: 1.5 }, off + 0.78 + i * 0.14, 0.75, "power1.out");
    });
    tl.fromTo($("#s10-d2i"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, off);
  },
  sfx(ctx) {
    const w = (x, n) => ctx.word(x, n);
    return [{ name: "tick", at: w("row"), vol: 0.12 }, { name: "page", at: w("worn") - 0.1, vol: 0.16 }, { name: "keys", at: w("religious"), vol: 0.18 }, { name: "lock", at: w("saving"), vol: 0.14 }, { name: "bell", at: w("off") + 0.5, vol: 0.12 }];
  },
};
