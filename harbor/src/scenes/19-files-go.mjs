// 19 · The files go. The lantern passes over the crates and each leaves its place empty, in the
// dashed outline it had before the push; its row goes with it. What stays is six small links, so
// the counter stops at 426, and the frame says why.
import { BOOK, DECK, FILES, LINK, MODEL, TOTAL, bookCss, ledger, n, quay, stageCss } from "./_stage.mjs";
import { HOME, STOPS, lamp, lampCss, rail } from "./_lamp.mjs";

// the links left behind (lab 4): dev's and release's, for both layers and the settings
const link = (cx, i) => {
  const x = cx - 58 + (i ? 8 : -8), y = DECK - 27 - i * 30;
  return `<path class="paper" d="M${x + 12},${y}H${x + 112}V${y + 26}H${x + 12}L${x},${y + 13}Z"/><circle cx="${x + 15}" cy="${y + 13}" r="3"/><text x="${x + 66}" y="${y + 18.5}" text-anchor="middle">${LINK} bytes</text>`;
};
export default {
  id: "19",
  css: `${stageCss("#s19")}${bookCss("#s19")}${lampCss("#s19")}
#s19 .cords, #s19 .us { display: none; }
#s19 .ov { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; overflow: visible; }
#s19 .ov path, #s19 .ov circle { fill: none; stroke: var(--ink); stroke-width: 1.8; stroke-linejoin: round; }
#s19 .ov .gone { stroke: var(--con); stroke-width: 2; stroke-dasharray: 9 8; }
#s19 .ov .paper { fill: var(--surface); }
#s19 .ov text { font: 500 16px "JetBrains Mono", monospace; fill: var(--ink); }
#s19 .bc { position: absolute; left: 120px; top: 382px; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink2); white-space: nowrap; }
#s19 .bk { position: absolute; left: 116px; top: 406px; display: flex; align-items: baseline; gap: 18px; white-space: nowrap; color: var(--ink); }
#s19 .bk b { font: var(--display-w) 136px/1 var(--display); font-variant-numeric: tabular-nums; }
#s19 .bk i { font: italic var(--serif-w) 42px/1 var(--serif); color: var(--ink2); }
#s19 .why { position: absolute; right: 86px; top: 206px; text-align: right; font: 500 19px/1.5 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink); white-space: nowrap; }`,
  html(ctx) {
    return `${ctx.fig(16, MODEL)}
<div class="ttl">The files go</div>
<svg class="ov" viewBox="0 0 1600 1000"><g id="s19-gone">${FILES.map((f) => `<path class="gone" d="M${f.x},${f.top}H${f.x + f.w}V${DECK - 2}H${f.x}Z"/>`).join("")}</g>
${[0, 1, 2].map((i) => `<g id="s19-ln${i}">${link(FILES[i].cx, 0) + link(FILES[i].cx, 1)}</g>`).join("")}</svg>
${quay(ctx, "s19", { has: "4 files + 8 links of 71 bytes" })}
<div class="has" id="s19-has2">0 files + 6 links of 71 bytes</div>
${rail(ctx, "s19")}
<div class="bc" id="s19-bc" data-layout-allow-overlap>THE DISK GETS BACK</div><div class="bk" id="s19-bk"><b>${n(TOTAL)}</b><i>bytes</i></div>
<div class="why" id="s19-why">SIX LINKS, 426 BYTES</div>
${ledger(ctx, "s19", { release: true, rows: 12 }).replace(/(class="sm" id="s19-[a-z]+-sum"[^>]*>)[\d,]+/g, "$10")}
<div class="foot" id="s19-foot">left: two empty repositories</div>
${lamp(ctx, "s19")}
<i id="s19-cue" hidden data-home="${HOME}" data-stops="${STOPS.join(",")}"></i>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const d = $("#s19-cue").dataset, home = Number(d.home), stops = d.stops.split(",").map(Number);
    k.rise($(".ttl"), S + 0.05, { y: 16, dur: 0.5 });
    // one pass along the rail; every crate goes as the light reaches it
    const a = S + 0.1, b = w("go") + 0.35, far = stops[3] + 70;
    tl.fromTo($("#s19-lamp"), { x: home }, { x: far, duration: b - a, ease: "none" }, a);
    const at = (i) => a + ((stops[i] - home) / (far - home)) * (b - a);
    tl.fromTo($$(".im"), { opacity: 0.5 }, { opacity: 0, duration: 0.4, ease: "none" }, at(0));
    for (let i = 0; i < 4; i++) {
      const t = at(i);
      tl.fromTo($(".K-c" + (i + 1)), { opacity: 1, y: 0 }, { opacity: 0, y: -46, duration: 0.5, ease: "power1.in" }, t);
      tl.fromTo($("#s19-lb" + i), { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none" }, t);
      if (i < 3) k.fade($("#s19-ln" + i), t + 0.5, 0.3);
      tl.fromTo([$("#s19-f" + i), $("#s19-b" + i)], { opacity: 1 }, { opacity: 0, duration: 0.4, ease: "none" }, t + 0.1);
    }
    k.countUp($("#s19-rn"), at(0), 1.5, 12, 2);
    k.fade($("#s19-foot"), at(3) + 0.3, 0.4);
    tl.fromTo($("#s19-has"), { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none" }, at(3) + 0.2);
    k.fade($("#s19-has2"), at(3) + 0.3, 0.2);
    // the disk gets them back
    const c = w("fifty") - 0.15;
    k.counter(S, "BYTES ON THE DISK", 49676172, 0.1);
    k.counter(w("disk") - 0.1, "BYTES ON THE DISK", 426, 1.3);
    k.fade($("#s19-bc"), w("gets") - 0.1, 0.3);
    k.rise($("#s19-bk"), c, { y: 18, dur: 0.5 });
    k.rise($("#s19-why"), w("disk") + 1.05, { y: 10, dur: 0.4 });
  },
  sfx(ctx) {
    return [{ name: "whoosh", at: ctx.word("four") - 0.1, vol: 0.16 }, { name: "page", at: ctx.word("go"), vol: 0.2 }, { name: "bell", at: ctx.word("fifty"), vol: 0.18 }];
  },
};
