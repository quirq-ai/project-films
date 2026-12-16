// 20 · Every address is a way out. The view of 08 and 09 again. The way over the roof is walled up and new tries
// end there; then the list gets longer, and each address on it is one more line that leaves by the booth itself.

import { GATE as G, WIDE, B, mountCss, plateCss, at, without } from "./_mount.mjs";
import { screen, arrow } from "./_parts.mjs";

const b = G.box, o = G.booth, y = G.line, [ox] = at(b, B.MON[0] + B.MON[2], 0), [edge] = at(b, B.W + 9, 0), post = o.x + 8 * o.s;
const [wx, wy, ww, wh] = G.web.win, [sx, sy, sw] = G.sign, x0 = o.x + 154 * o.s;
const FX = 756, FW = 22; // the new wall, between the box and the booth
const hatch = (a, z) => { let d = ""; for (let v = a + 14; v < z + FW; v += 9) { const t = Math.min(v, z - 2), u = Math.max(v - FW, a + 2); d += `M${(FX + (v - t)).toFixed(1)} ${t.toFixed(1)}L${(FX + (v - u)).toFixed(1)} ${u.toFixed(1)}`; } return d; };
const wall = [[112, y - 18], [y + 18, G.g]];
const WEB = [110 + wx * 1.0625, 90 + (wy + 92) * 1.0625, ww * 1.0625].map(Math.round);
const NAMES = ["receipts.example", "parts.example", "books.example"];
const ends = [y, y - 46, y + 46]; // where the three lines reach the page

export default {
  id: "20",
  css: `${plateCss("#s20")}
${mountCss("#s20 .pw", WIDE)}
#s20 .row { fill: var(--ink); font-size: 17.5px; }
#s20 .fixw { fill: var(--bg); stroke: var(--link); stroke-width: 2.8; }
#s20 .fixh { stroke-width: 1.4; }
#s20 .old { stroke-width: 2.6; }
#s20 .new { stroke: var(--ink2); stroke-width: 2.6; }
#s20 .way { stroke-width: 3.4; }
#s20 .web { position: absolute; left: ${WEB[0]}px; top: ${WEB[1]}px; width: ${WEB[2]}px; text-align: center; font: italic var(--serif-w) 46px/1 var(--serif); color: var(--ink2); }
#s20 .left, #s20 .right { top: 806px; text-align: center; }
#s20 .left { left: 250px; width: 614px; }
#s20 .right { left: 1040px; width: 780px; }
#s20 .lab span { display: block; }
`,
  html(ctx) {
    const p = `class="dr`, q = `pathLength="100"`;
    const arc = (i) => { const top = 206 - i * 22, ex = G.web.x - 60 + i * 22, ey = G.web.y - G.web.r + 12 - i * 3; return `<path ${p} old" ${q} id="s20-o${i}" d="M${edge} ${y}C${edge + 40} ${y} ${edge + 20} ${top} ${o.x + 70} ${top}S${ex - 40} ${top} ${ex} ${ey}"/>`; };
    const tryAt = (i, v) => `<path ${p} new" ${q} id="s20-n${i}" d="M${edge} ${y}C${edge + 22} ${y} ${edge + 4} ${v} ${FX - 4} ${v}M${FX - 5} ${v - 8}v16"/>`;
    return `${ctx.fig(17, "PERPLEXITY'S OWN TEST · 23 SEP AND 11 NOV 2026 · ADDRESSES AN EXAMPLE")}
<div class="head" id="s20-h">Every address is a way out</div>
<div class="pw" id="s20-pw">${without(ctx.plate("gate"), ["name"])}</div>
<div class="pw"><svg class="ov" viewBox="0 0 1600 1000">
  ${screen(b, "s20", { t42: 42 })}
  ${arrow("s20-out", ox + 8, post - 14, y)}
  <g id="s20-olds">${[0, 1, 2].map(arc).join("")}</g>
  <g id="s20-fix">${wall.map(([a, z], i) => `<rect class="dr fixw" ${q} id="s20-f${i}" x="${FX}" y="${a}" width="${FW}" height="${z - a}" rx="3"/><path class="fixh" id="s20-fh${i}" d="${hatch(a, z)}"/>`).join("")}</g>
  ${[[0, 150], [1, 196], [2, 242], [3, 286], [4, 326]].map(([i, v]) => tryAt(i, v)).join("")}
  ${NAMES.map((n, i) => `<text class="mo row" id="s20-r${i}" x="${sx + 14}" y="${sy + 62 + i * 27}">${n}</text><path ${p}" ${q} id="s20-t${i}" d="M${sx + sw - 32} ${sy + 56 + i * 27}l6 7l12 -15"/>`).join("")}
  ${ends.map((v, i) => `<path ${p} way" ${q} id="s20-w${i}" d="M${x0} ${y}${i ? `C${x0 + 110} ${y} ${wx - 130} ${v} ${wx - 12} ${v}` : `H${wx - 12}`}M${wx - 23} ${v - 7}L${wx - 12} ${v}L${wx - 23} ${v + 7}"/>`).join("")}
</svg></div>
<div class="web" id="s20-web">outside</div>
<div class="lab left" id="s20-l"><span>ONE OF THE FIXES, IN THE PUBLIC CODE</span><span><b>drop-spoofed-guest-source</b></span></div>
<div class="lab right" id="s20-a"><span>NINE MODELS, AFTER THE FIX</span><span><b>none got round</b></span></div>
<div class="lab right" id="s20-b"><span>THREE ADDRESSES ALLOWED</span><span><b>three possible ways out</b></span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const svg = $(".plate-svg"), G = (key) => svg.querySelector(".K-" + key);
    const sh = (n) => Array.from(n.querySelectorAll("path,rect,circle,line"));
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.05);
    k.rise($("#s20-h"), S + 0.05, { y: 14, dur: 0.5 });
    tl.fromTo($("#s20-pw"), { opacity: 0.35 }, { opacity: 1, duration: 0.5, ease: "none" }, S);
    [0, 1, 2].forEach((i) => k.draw([$("#s20-o" + i)], S + 0.1 + i * 0.1, 0.6, 0));
    k.fade($("#s20-r0"), S + 0.3, 0.3);
    k.fade($("#s20-web"), S + 0.4, 0.4);
    k.draw([$("#s20-t0")], S + 0.5, 0.3, 0);
    // walled up
    const f = w("fixed") - 0.15;
    k.fade($("#s20-fix"), f, 0.12);
    k.draw([$("#s20-f0"), $("#s20-f1")], f, 0.7, 0.2);
    k.fade([$("#s20-fh0"), $("#s20-fh1")], f + 0.5, 0.4);
    k.rise($("#s20-l"), f + 0.1, { y: 12, dur: 0.5 });
    tl.fromTo($("#s20-olds"), { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "none", immediateRender: false }, f + 0.3);
    // new tries end there
    [0, 1, 2, 3, 4].forEach((i) => k.draw([$("#s20-n" + i)], w("new") - 0.25 + i * 0.09, 0.45, 0, "power2.out"));
    k.rise($("#s20-a"), w("found") + 0.1, { y: 12, dur: 0.5 });
    tl.fromTo($("#s20-a"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, w("every") - 0.1);
    // but each address you allow
    [1, 2].forEach((i) => { const t = w("every") + (i - 1) * 0.35; k.fade($("#s20-r" + i), t, 0.25); k.draw([$("#s20-t" + i)], t + 0.15, 0.3, 0); });
    k.rise($("#s20-b"), w("every") + 0.15, { y: 12, dur: 0.5 });
    tl.fromTo(G("arm"), { rotation: 0, svgOrigin: "893.3 173.9" }, { rotation: -52, svgOrigin: "893.3 173.9", duration: 0.4, ease: "back.out(1.6)" }, w("allow") - 0.1);
    [0, 1, 2].forEach((i) => k.draw([$("#s20-w" + i)], w("allow") + i * 0.32, 0.6, 0, "power2.out"));
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("fixed") - 0.1, vol: 0.2 },
      { name: "tick", at: ctx.word("tries"), vol: 0.2 },
      { name: "whoosh", at: ctx.word("allow"), vol: 0.14 },
      { name: "seal", at: ctx.word("way"), vol: 0.22 },
    ];
  },
};
