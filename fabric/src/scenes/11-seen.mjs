// 11 · Everyone sees the price. The quay at night, container 7 at the roaster's. On "sees" the
// windows light, the ordering service gets its own small office on the stones, and the price
// shows through all four. The counter goes from the two who agreed on it to four.

import { BOOKS, box, HOUSES, pick, PL, plateCss, pos } from "./_mount.mjs";

const USE = `${HOUSES} ${BOOKS} wg wr wi wk sg sr si qg qr qi pk ag ar ai boxr boxrd kiosk kioskd kn`;

export default {
  id: "11",
  css: `${plateCss("#s11", { hl: "qg qr qi pk ag ar ai", halo: "qg qr qi" })}
#s11 .pw { position: absolute; ${box(PL)}; }
#s11 .disk { position: absolute; ${pos(-22, 604)}; white-space: nowrap; font: italic var(--serif-w) 33px/1.28 var(--serif); color: var(--ink); }
#s11 .disk .n { margin-top: 14px; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); }
`,
  html(ctx) {
    return `${ctx.fig(9, "EXAMPLE · WHO CAN READ THE SALE")}
<div class="pw" id="s11-pw">${pick(ctx.plate("quay"), USE)}</div>
<div class="disk" id="s11-disk">The service's file matched a company's,<br>byte for byte, every value readable.<div class="n">MEASURED FOR THE ARTICLE, DEC 2026</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = $(".plate-svg");
    const w = (x, n) => k.word(seg, x, n);
    const K = (key) => svg.querySelector(".K-" + key);
    const AT = { g: 250, r: 800, i: 1350 };
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    tl.fromTo($("#s11-in"), { scale: 1.035, transformOrigin: "50% 55%" }, { scale: 1, duration: 3, ease: "power2.out" }, S);
    k.drawPlate(svg, S - 0.2, 1.0, { mainSpread: 0.1, detSpread: 0.15 });
    ["g", "r", "i"].forEach((h, i) => k.group(svg, `h${h} h${h}d n${h} b${h} b${h}d s${h}`, S + i * 0.08, { dur: 0.45, spread: 0.3 }));
    k.group(svg, "fence fenced", S + 0.25, { dur: 0.3, spread: 0.3 });
    k.group(svg, "boxrd boxr", S + 0.3, { dur: 0.45, spread: 0.2 });
    // each checks, and so each has to read: the windows light
    ["g", "r", "i"].forEach((h, i) => {
      k.group(svg, `a${h}`, w("checks") - 0.15 + i * 0.1, { dur: 0.5, spread: 0.1 });
      k.gone(svg, `a${h}`, w("sees") + 0.35, 0.5);
      k.group(svg, `w${h}`, w("sees") - 0.05 + i * 0.14, { dur: 0.35 });
    });
    // and the service in the middle
    k.group(svg, "kioskd kiosk", w("service") - 0.75, { dur: 0.5, spread: 0.35 });
    k.group(svg, "kn", w("service") - 0.1, { txt: 0 });
    k.group(svg, "wk", w("middle") - 0.05, { dur: 0.35 });
    k.rise($("#s11-disk"), w("hold") - 0.05, { y: 12, dur: 0.5 });
    // the price joins the record, in every copy
    const p = w("price") - 0.3;
    ["g", "r", "i"].forEach((h, i) => {
      tl.fromTo(K(`s${h}`), { y: 0, scale: 1, svgOrigin: `${AT[h]} 460` }, { y: -30, scale: 0.62, duration: 0.45, ease: "power3.inOut" }, p - 0.15 + i * 0.07);
      k.group(svg, `q${h}`, p + 0.15 + i * 0.12, { txt: 0 });
    });
    k.group(svg, "pk", p + 0.51, { txt: 0 });
    k.counter(S, "KNOW THE PRICE", 2, 0.1);
    k.counter(p + 0.4, "KNOW THE PRICE", 4, 0.5);
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.seg.start + 0.1, vol: 0.12 },
      { name: "tick", at: ctx.word("sees"), vol: 0.22 },
      { name: "pencil", at: ctx.word("service") - 0.7, vol: 0.12 },
      { name: "tick", at: ctx.word("middle"), vol: 0.16 },
      { name: "seal", at: ctx.word("price") + 0.1, vol: 0.22 },
    ];
  },
};
