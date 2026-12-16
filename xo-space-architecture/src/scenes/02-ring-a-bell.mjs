// 02 · Two lists in one place. A computer's own: every program in it hangs on a line, because the
// computer started it. Then this screen's: five shops, an agent at work in each, and no line to any of
// them, because you started those. So a bell by every door. Four ring, the list fills and looks
// complete. The fifth hook has been empty all along.
import { NAMES, PLACES, WINDOWS } from "../../assets/plates/src/row.mjs";
import { bell, bellCss } from "./_bells.mjs";
import { withKit } from "./_motion.mjs";
import { list, listCss, PROGRAMS } from "./_papers.mjs";
import { squareCss } from "./_square.mjs";

const L = { x: 1350, y: 262, w: 452 }, ROW = (i) => L.y + 44 + 38 * i + 19; // the list, and the middle of a row
const tall = (n) => 46 + 38 * n, BOX = L.y + tall(5);
const KB = 1.1, HY = 680, HANG = PLACES.map((p) => +(p.wall + 30 * KB).toFixed(1)); // the hooks
const FORGOT = NAMES.indexOf("tea-shop"), RING = NAMES.map((_, i) => i).filter((i) => i !== FORGOT);
const YOU = { x: 846, y: 384 };

const n1 = (v) => +v.toFixed(1);
const turn = (x, y, down, r = 14) => `M${L.x} ${y}H${n1(x + r)}Q${n1(x)} ${y} ${n1(x)} ${y + r}V${down}`;
const tip = (x, y) => `M${n1(x - 8)} ${y - 12}L${n1(x)} ${y}L${n1(x + 8)} ${y - 12}`;
const WIRES = WINDOWS.map((w, i) => (w.mid > L.x ? `M${n1(w.mid)} ${BOX}V${w.top - 5}` : turn(w.mid, ROW(i), w.top - 5)));
const ROPES = PLACES.map((p) => `M${YOU.x} ${YOU.y}C${YOU.x} ${YOU.y + 92} ${n1(p.mid)} ${YOU.y + 54} ${n1(p.mid)} 558`);
// from a bell up to its row of the list: the fourth to ring hangs under the list itself
const CALLS = RING.map((i, n) => (HANG[i] > L.x ? `M${HANG[i]} ${HY - 22}V${L.y + tall(RING.length)}` : `M${HANG[i]} ${HY - 22}V${ROW(n) + 14}Q${HANG[i]} ${ROW(n)} ${n1(HANG[i] + 14)} ${ROW(n)}H${L.x}`));
const LOOP = Array.from({ length: 34 }, (_, i) => { const a = -2.4 + (i / 33) * Math.PI * 2.12, g = 1 + i * 0.0022; return `${i ? "L" : "M"}${(HANG[FORGOT] - 7 + 37 * g * Math.cos(a)).toFixed(1)} ${(HY + 2 + 42 * g * Math.sin(a)).toFixed(1)}`; }).join("");
const path = (id, d, cls = "") => `<path id="${id}"${cls ? ` class="${cls}"` : ""} pathLength="100" d="${d}"/>`;

export default {
  id: "02",
  css: `${squareCss("#s02")}${listCss("#s02")}${bellCss("#s02")}
#s02 .row svg { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; }
#s02 .ways { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; }
#s02 .ways path.w { fill: none; stroke: var(--ink); stroke-width: 2.2; stroke-dasharray: 100 110; stroke-linecap: round; stroke-linejoin: round; }
#s02 .ways path.lp { fill: none; stroke: var(--ink); stroke-width: 3; stroke-dasharray: 100 110; stroke-linecap: round; }
#s02 #s02-sc { overflow: hidden; }
#s02 #s02-none { position: absolute; left: 18px; top: 48px; font: italic var(--serif-w) 27px/1.1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s02 .you { left: ${YOU.x - 100}px; width: 200px; top: ${YOU.y - 62}px; text-align: center; font-size: 46px; line-height: 1; color: var(--ink); }
#s02 .done { left: ${L.x}px; top: ${L.y + tall(RING.length) + 14}px; color: var(--ink); }`,
  html(ctx) {
    return `${ctx.fig(1, "EXAMPLE")}
<div class="ttl" id="s02-ttl">Should every agent ring a bell?</div>
<div class="sm" id="s02-five" style="left:118px;top:262px">FIVE OF YOUR FOLDERS, AN AGENT AT WORK IN EACH</div>
<div class="row" id="s02-row">${ctx.plate("row")}</div>
${list("s02-os", { ...L, h: tall(5), head: "YOUR COMPUTER: WHAT'S RUNNING", rows: PROGRAMS })}
${list("s02-sc", { ...L, h: tall(1), head: "THIS SCREEN: WHO'S AT WORK", rows: RING.map((i) => NAMES[i]) }).replace(/<\/div>$/, `<div id="s02-none">it started none of them</div></div>`)}
<svg class="ways" viewBox="0 0 1920 1080"><g id="s02-wires">${WIRES.map((d, i) => path(`s02-w${i}`, d, "w") + path(`s02-wt${i}`, tip(WINDOWS[i].mid, WINDOWS[i].top - 5), "w")).join("")}</g><g id="s02-ropes">${ROPES.map((d, i) => path(`s02-r${i}`, d, "w") + path(`s02-rt${i}`, tip(PLACES[i].mid, 558), "w")).join("")}</g>${CALLS.map((d, n) => path(`s02-c${n}`, d, "w")).join("")}${NAMES.map((_, i) => bell(`s02-h${i}`, HANG[i], HY, KB, { body: false })).join("")}${RING.map((i) => bell(`s02-b${i}`, HANG[i], HY, KB, { hook: false })).join("")}${path("s02-lp", LOOP, "lp")}</svg>
<div class="say you" id="s02-you">you</div>
<div class="say done" id="s02-done">it looks complete</div>`;
  },
  motion: withKit(function (tl, S, T, k, seg, el, H, G, $, $$, w) {
    const gone = (els, at, dur) => H.to(els, { opacity: 1 }, { opacity: 0 }, S + at, dur || 0.25, "none");
    const sc = $("#s02-sc"), but = w("But") - 0.1, did = w("did") - 0.35, teach = w("teach") - 0.15, ring = w("ring") - 0.05, step = 0.42;
    k.rise($("#s02-ttl"), S + 0.1, { y: 14, dur: 0.5 });
    // what a computer started, it can list
    tl.fromTo($("#s02-os"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, S + 0.15);
    H.on(["street", "w0", "w1", "w2", "w3", "w4"], S + 0.2, 0.9, 0.4);
    $$("#s02-os .rr").forEach((r, i) => H.wipe([r.querySelector("u"), r.querySelector("span")], S + w("list") - 0.1 + i * 0.24, 0.3, 0.05));
    [0, 1, 2, 3, 4].forEach((i) => {
      k.draw([$("#s02-w" + i)], S + w("starts") - 0.15 + i * 0.14, 0.45, 0);
      k.draw([$("#s02-wt" + i)], S + w("starts") + 0.25 + i * 0.14, 0.15, 0);
    });
    // this screen started nothing
    gone([$("#s02-os"), $("#s02-wires"), ...["w0", "w1", "w2", "w3", "w4"].map((n) => $(".K-" + n))], but, 0.3);
    tl.fromTo(sc, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S + but + 0.1);
    H.on(G.NAMES, S + but + 0.15, 1.1, 0.5);
    k.fade($("#s02-none"), S + w("didn't") - 0.1, 0.35);
    k.fade($("#s02-five"), S + but + 0.9, 0.4);
    // you did
    k.rise($("#s02-you"), S + did, { y: 10, dur: 0.35 });
    [0, 1, 2, 3, 4].forEach((i) => {
      k.draw([$("#s02-r" + i)], S + did + 0.2, 0.45, 0);
      k.draw([$("#s02-rt" + i)], S + did + 0.6, 0.15, 0);
    });
    // a bell by every door; one hook stays empty
    G.NAMES.forEach((_, i) => k.fade($("#s02-h" + i), S + teach + i * 0.09, 0.2));
    G.RING.forEach((i) => k.fade($("#s02-b" + i), S + teach + 0.45 + i * 0.12, 0.2));
    gone([$("#s02-you"), $("#s02-ropes")], ring - 0.35, 0.3);
    // they ring in turn, from the left, and the fourth place in the turn stays silent
    const at = (i) => ring + i * step;
    H.run((t) => G.RING.forEach((i) => H.bell($("#s02-b" + i), t, [at(i)])));
    gone([$("#s02-none")], ring - 0.1, 0.2);
    G.RING.forEach((i, n) => {
      const r = $("#s02-sc-r" + n), a = S + at(i);
      k.draw([$("#s02-c" + n)], a + 0.05, 0.35, 0);
      if (n) H.to(sc, { height: 46 + 38 * n }, { height: 46 + 38 * (n + 1) }, a + 0.1, 0.2, "power2.out");
      H.wipe([r.querySelector("u"), r.querySelector("span")], a + 0.25, 0.25, 0.05);
    });
    k.rise($("#s02-done"), S + w("notice") + 0.1, { y: 8, dur: 0.35 });
    k.draw([$("#s02-lp")], S + w("forgot") - 0.1, 0.6, 0);
  }, { NAMES, RING }),
  sfx(ctx) {
    const r = ctx.word("ring") - 0.05;
    return [{ name: "pencil", at: ctx.word("starts") - 0.1, vol: 0.16 }, { name: "pencil", at: ctx.word("did") - 0.15, vol: 0.16 }, ...RING.map((i) => ({ name: "bell", at: r + i * 0.42, vol: 0.09 })), { name: "pencil", at: ctx.word("forgot") - 0.1, vol: 0.18 }];
  },
};
