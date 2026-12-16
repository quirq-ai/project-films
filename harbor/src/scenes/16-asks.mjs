// 16 · Garbage collection. The lantern goes along the rail and stops at each crate; from the
// crate a thin line goes up to the crate's row in the ledger and looks for a claim, along the
// way the blue line once took. No project has one.
import { BOOK, FILES, MODEL, bookCss, claimAt, ledger, quay, rowY, stageCss, strand } from "./_stage.mjs";
import { HOME, STOPS, lamp, lampCss, rail } from "./_lamp.mjs";

export default {
  id: "16",
  css: `${stageCss("#s16")}${bookCss("#s16")}${lampCss("#s16")}
#s16 .cords, #s16 .us { display: none; }
#s16 .im { opacity: .5; }
#s16 .ask { position: absolute; left: ${BOOK.x}px; top: 226px; font: 600 28px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink); white-space: nowrap; }
#s16 .band { position: absolute; left: ${BOOK.x + 30}px; width: ${BOOK.w - 44}px; height: 43px; background: color-mix(in oklab, var(--ink) 15%, transparent); }
#s16 .look { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; overflow: visible; }
#s16 .look path { fill: none; stroke: var(--ink); stroke-width: 2; stroke-dasharray: 100 110; stroke-linecap: round; }
#s16 .no { position: absolute; font: italic var(--serif-w) 31px/1 var(--serif); color: var(--ink); white-space: nowrap; }`,
  html(ctx) {
    const no = FILES.map((f, i) => ["dev", "release"].map((c) => `<div class="no" id="s16-n${i}-${c}" style="left:${claimAt(i, c)[0] + 22}px;top:${rowY(i) - 21}px">no</div>`).join("")).join("");
    return `${ctx.fig(13, MODEL)}
<div class="ttl">Garbage collection</div>
${quay(ctx, "s16", { has: "4 files + 8 links of 71 bytes" })}
${rail(ctx, "s16")}
<div class="ask" id="s16-ask">CLAIMED BY ANY PROJECT?</div>
${ledger(ctx, "s16", { release: true, rows: 12 }).replace(/(class="sm" id="s16-[a-z]+-sum"[^>]*>)[\d,]+/g, "$10")}
${FILES.map((f, i) => `<div class="band" id="s16-bd${i}" style="top:${rowY(i) - 21.5}px"></div>`).join("")}
${no}
<svg class="look" viewBox="0 0 1600 1000">${FILES.map((f, i) => `<path pathLength="100" id="s16-k${i}" d="${strand(i, "release")}"/>`).join("")}</svg>
${lamp(ctx, "s16")}
<i id="s16-cue" hidden data-home="${HOME}" data-stops="${STOPS.join(",")}"></i>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const d = $("#s16-cue").dataset, home = Number(d.home), stops = d.stops.split(",").map(Number);
    const lamp = $("#s16-lamp"), lit = [$("#s16-glow"), $("#s16-lamp .K-flame")];
    k.drawPlate($("#s16-rail"), S, 1.3, { mainSpread: 0.2 });
    // a separate job comes along the rail, and is lit when it is named
    const come = w("separate") - 0.25;
    tl.fromTo(lamp, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, come);
    tl.fromTo(lamp, { x: home - 60 }, { x: home, duration: 0.9, ease: "power2.out" }, come);
    k.rise($(".ttl"), w("garbage") - 0.15, { y: 16, dur: 0.5 });
    k.fade(lit, w("garbage") + 0.1, 0.5);
    // the round: four stops, the last answer on "claim it"
    const t0 = w("goes") + 0.3, step = (w("claim") - 0.55 - t0) / 3;
    k.rise($("#s16-ask"), t0 - 0.2, { y: 10, dur: 0.45 });
    for (let i = 0; i < 4; i++) {
      const t = t0 + i * step;
      tl.fromTo(lamp, { x: i ? stops[i - 1] : home }, { x: stops[i], duration: 0.6, ease: "power2.inOut", immediateRender: false }, t - 0.6);
      tl.fromTo($("#s16-bd" + i), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, t);
      tl.fromTo($("#s16-k" + i), { strokeDashoffset: -101 }, { strokeDashoffset: 0, duration: 0.65, ease: "power2.inOut" }, t - 0.05);
      k.rise($("#s16-n" + i + "-dev"), t + 0.45, { y: 6, dur: 0.25 });
      k.rise($("#s16-n" + i + "-release"), t + 0.6, { y: 6, dur: 0.25 });
      if (i === 3) continue;
      tl.fromTo($("#s16-k" + i), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, t + 1.05);
      tl.fromTo($("#s16-bd" + i), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, t + 1.05);
    }
  },
  sfx(ctx) {
    const t0 = ctx.word("goes") + 0.3, step = (ctx.word("claim") - 0.55 - t0) / 3;
    return [{ name: "bell", at: ctx.word("garbage") + 0.1, vol: 0.16 }, ...[0, 1, 2, 3].map((i) => ({ name: "tick", at: t0 + i * step + 0.45, vol: 0.2 }))];
  },
};
