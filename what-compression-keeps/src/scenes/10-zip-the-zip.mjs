// 10 · Zip the zip. Fig. 7. The folded pack, put through zip twice more. The three stand on one
// ground, as tall as their bytes: the second is lower, the third a hair taller than the second.
// On the right, why the second time pays: two places in the first zip that hold the same notes,
// as lab/report.py read them out of the second zip's longest copy (lab/out.txt, 4). The third time
// zip finds nothing, stores the second zip whole and adds its own 118 bytes: that is all it grows by.

import { P, paperCss, pack, ov, motion } from "./_paper.mjs";

const B = [6948, 5072, 5190], HZ = 330, s = 0.72, GY = 566, XS = [-84, 222, 528], H = B.map((b) => (b / B[0]) * HZ), W = P.w * s;
const run = [["2,700", 12], "7", ["2,700", 15], "7", ["2,700", 14], "7", ["2,700", 10]];
const RX = 902, NW = 150, LW = 54, GAP = 8, NH = 92, R1 = 168, R2 = 420;
const place = run.map(((x) => (r) => { const w = Array.isArray(r) ? NW : LW, at = x; x += w + GAP; return [r, at, w]; })(RX));
const END = place[place.length - 1][1] + NW;

export default {
  id: "10",
  css: `${paperCss("#s10")}
#s10 .gr { stroke: var(--ink); stroke-width: 2.4; }
#s10 .ov text.nm { font-size: 24px; font-weight: 600; }
#s10 .ov text.num { font-family: var(--display); font-weight: var(--display-w); font-size: 104px; font-variant-numeric: tabular-nums; }
#s10 .ov text.un { font-family: var(--serif); font-style: italic; font-weight: var(--serif-w); font-size: 36px; fill: var(--ink2); }
#s10 .wait { stroke: var(--ink2); stroke-width: 1.8; stroke-dasharray: 8 9; opacity: .55; }
#s10 .lev { stroke: var(--link); stroke-width: 2.2; stroke-dasharray: 100 110; }
#s10 .more { fill: var(--link); stroke: none; }
#s10 .ov text.plus { font-size: 24px; font-weight: 700; fill: var(--link); }
#s10 .ov text.hd { font-size: 20px; font-weight: 600; letter-spacing: 4px; fill: var(--muted); }
#s10 .ov text.hd .lc { letter-spacing: 1px; }
#s10 .sl rect { fill: var(--surface); stroke: var(--ink2); stroke-width: 1.8; }
#s10 .sl text { font-size: 21px; font-weight: 500; }
#s10 .sl text.ch { font-size: 36px; font-weight: 600; }
#s10 .hot .sl rect { fill: color-mix(in oklab, var(--link) 14%, var(--surface)); stroke: var(--link); stroke-width: 2.6; }
#s10 .hot .sl text { fill: var(--link); }
#s10 .arc { stroke: var(--link); stroke-width: 3.6; stroke-dasharray: 100 110; }
#s10 .ov text.an { font-family: var(--serif); font-style: italic; font-weight: var(--serif-w); font-size: 42px; fill: var(--link); }
#s10 .ov text.sm { font-size: 19px; font-weight: 500; letter-spacing: 1.2px; fill: var(--ink2); }
#s10 .cut { stroke: var(--line); stroke-width: 2; }
`,
  html(ctx) {
    const row = (y, cls, over = cls === "hot" ? " data-layout-allow-overlap" : "") => `<g class="${cls}">${place.map(([r, x, w]) => `<g class="sl"><rect x="${x}" y="${y}" width="${w}" height="${NH}" rx="6"/>${Array.isArray(r) ? `<text${over} x="${x + w / 2}" y="${y + 38}" text-anchor="middle">back ${r[0]}</text><text${over} x="${x + w / 2}" y="${y + 70}" text-anchor="middle">copy ${r[1]}</text>` : `<text${over} class="ch" x="${x + w / 2}" y="${y + 59}" text-anchor="middle">${r}</text>`}</g>`).join("")}</g>`;
    const two = (y, id) => `${row(y, "cold")}<g id="${id}">${row(y, "hot")}</g><g fill="var(--muted)" stroke="none">${[0, 1, 2].map((i) => `<circle cx="${END + 16 + i * 10}" cy="${y + NH / 2}" r="2.8"/>`).join("")}</g>`;
    const names = ["night.zip", "zipped again", "and again"];
    return `${ctx.fig(7, "THE ZIP, ZIPPED AGAIN AND AGAIN")}
<div class="pw">${ov(`
<path class="gr" d="M-120 ${GY + 2}H812"/>
${[1, 2].map((i) => `<rect class="wait" id="s10-w${i}" x="${XS[i]}" y="${GY - HZ}" width="${W}" height="${HZ - 4}"/>`).join("")}
${pack({ id: "s10-p2", x: XS[2], y: GY, h: HZ, s })}
${pack({ id: "s10-p1", x: XS[1], y: GY, h: HZ, s })}
${pack({ id: "s10-p0", x: XS[0], y: GY, h: HZ, s })}
<path class="lev" id="s10-lev" pathLength="100" d="M${XS[1] - 8} ${GY - H[1]}H${XS[2] + W + 92}"/>
<rect class="more" id="s10-more" x="${XS[2]}" y="${GY - H[2]}" width="${W}" height="${H[2] - H[1]}"/>
<text class="plus" id="s10-plus" x="${XS[2] + W + 26}" y="${GY - H[2] - 14}">+118</text>
${names.map((n, i) => `<g id="s10-n${i}"><text class="nm" x="${XS[i] + W / 2}" y="${GY + 46}" text-anchor="middle">${n}</text></g><text data-layout-allow-overlap class="num" id="s10-b${i}" x="${XS[i] + W / 2}" y="${GY + 146}" text-anchor="middle">${B[i].toLocaleString("en-US")}</text><text class="un" id="s10-u${i}" x="${XS[i] + W / 2}" y="${GY + 192}" text-anchor="middle">bytes</text>`).join("")}
<g id="s10-two"><text class="hd" x="${RX}" y="${R1 - 28}">TWO PLACES IN <tspan class="lc">night.zip</tspan></text>
${two(R1, "s10-h1")}${two(R2, "s10-h2")}</g>
<path class="arc" id="s10-arc" pathLength="100" d="M${RX + 60} ${R2 - 14}C${RX + 60} ${R2 - 84} ${RX + 60} ${R1 + NH + 84} ${RX + 60} ${R1 + NH + 16}m-11 18l11 -18l11 18"/>
<text class="an" id="s10-an" x="${RX + 96}" y="${(R1 + R2 + NH) / 2 + 12}">the same notes again: copy those too</text>
<path class="cut" id="s10-cut" d="M${RX} ${GY + 2}H1712"/>
<text class="sm" id="s10-s1" x="${RX}" y="${GY + 46}">THIS IS zip -9. WITHOUT THE -9, ZIP STORES A .zip AS IT IS.</text>
<text class="an" id="s10-a2" x="${RX}" y="${GY + 116}">the third time, zip keeps it whole</text>
<text class="an" id="s10-a3" x="${RX}" y="${GY + 164}">and adds 118 bytes of its own labels</text>
<text class="sm" id="s10-s2" x="${RX}" y="${GY + 228}">A CLEVERER PROGRAM GETS THIS LOG DOWN TO 3,100 BYTES,</text>
<text class="sm" id="s10-s3" x="${RX}" y="${GY + 260}">BUT NONE CAN SHRINK EVERY FILE.</text>`)}</div>`;
  },
  motion: motion(function ($, w) {
    const at = (x, n) => w(x, n) - S;
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    k.rise([$("#s10-n0"), $("#s10-b0"), $("#s10-u0")], S + 0.1, { y: 12, dur: 0.45, stagger: 0.05 });
    k.rise([$("#s10-two")], S + 0.2, { y: 16, dur: 0.5 });
    k.fade([$("#s10-cut")], S + 0.4, 0.4);
    k.rise([$("#s10-s1")], w("zip") - 0.1, { y: 8, dur: 0.4 });
    const p1 = $("#s10-p1"), p2 = $("#s10-p2"), w1 = $("#s10-w1"), w2 = $("#s10-w2"), b1 = $("#s10-b1"), b2 = $("#s10-b2");
    const num = (n) => Math.round(n).toLocaleString("en-US");
    const a = at("second") - 0.1, sm = at("smaller") - 0.15, c = at("third") - 0.1, gr = at("grows") - 0.1;
    const K1 = 5072 / 6948, K2 = 5190 / 5072, GAP = 306;
    clock((t) => {
      // each new pack comes out of the one before it, and then is zipped
      w1.style.opacity = (0.55 * ramp(t, 0.5, 0.9) * (1 - ramp(t, a, a + 0.3))).toFixed(3);
      w2.style.opacity = (0.55 * ramp(t, 0.6, 1.0) * (1 - ramp(t, c, c + 0.3))).toFixed(3);
      const m1 = out(t, a, a + 0.75), q1 = out(t, sm, sm + 0.7), m2 = out(t, c, c + 0.7), q2 = out(t, gr, gr + 0.5);
      p1.setAttribute("transform", "translate(" + (-GAP * (1 - m1)).toFixed(1) + " 0) scale(1 " + (1 + (K1 - 1) * q1).toFixed(4) + ")");
      p2.setAttribute("transform", "translate(" + (-GAP * (1 - m2)).toFixed(1) + " 0) scale(1 " + (K1 * (1 + (K2 - 1) * q2)).toFixed(4) + ")");
      p1.style.opacity = t < a ? 0 : 1;
      p2.style.opacity = t < c ? 0 : 1;
      b1.textContent = num(6948 + (5072 - 6948) * q1);
      b2.textContent = num(5072 + 118 * q2);
    });
    k.rise([$("#s10-n1"), b1, $("#s10-u1")], S + a + 0.3, { y: 12, dur: 0.4, stagger: 0.04 });
    k.rise([$("#s10-n2"), b2, $("#s10-u2")], S + c + 0.3, { y: 12, dur: 0.4, stagger: 0.04 });
    // why it paid
    k.fade([$("#s10-h1")], w("notes") - 0.1, 0.3);
    k.fade([$("#s10-h2")], w("repeat") - 0.1, 0.3);
    k.draw([$("#s10-arc")], w("repeat") - 0.1, 0.5, 0);
    k.rise([$("#s10-an")], w("repeat"), { y: 10, dur: 0.4 });
    k.rise([$("#s10-s2"), $("#s10-s3")], w("repeat") + 0.55, { y: 8, dur: 0.4, stagger: 0.1 });
    // why it does not pay twice
    k.draw([$("#s10-lev")], w("third") + 0.5, 0.5, 0);
    k.fade([$("#s10-more")], w("grows"), 0.3);
    k.pop([$("#s10-plus")], w("grows") + 0.1, { from: 0.7, dur: 0.4 });
    k.rise([$("#s10-a2")], w("grows") - 0.1, { y: 10, dur: 0.4 });
    k.rise([$("#s10-a3")], w("grows") + 0.35, { y: 10, dur: 0.4 });
  }),
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("smaller") - 0.1, vol: 0.28 },
      { name: "tick", at: ctx.word("repeat"), vol: 0.16 },
      { name: "page", at: ctx.word("third"), vol: 0.22 },
      { name: "seal", at: ctx.word("grows"), vol: 0.22 },
    ];
  },
};
