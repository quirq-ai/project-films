// 09 · Three copies, one answer. Block 8 is in all three ledgers, a sale on each page. Each company
// makes the same two checks on its own, so each reaches the same verdict, and the second sale
// stays in the book with its verdict on it. The block's name is the lab's (lab/out.txt, step 2).

import { box, PL, plateCss } from "./_mount.mjs";

export default {
  id: "09",
  css: `${plateCss("#s09", { hl: "okg okr oki keepg keepr keepi eq" })}
#s09 .pw { position: absolute; ${box(PL)}; }
#s09 .plate-svg .K-okg rect, #s09 .plate-svg .K-okr rect, #s09 .plate-svg .K-oki rect { fill: color-mix(in oklab, var(--link) 12%, var(--surface)); }
#s09 .code { position: absolute; left: 0; right: 0; top: 838px; display: flex; justify-content: center; align-items: baseline; gap: 18px; white-space: nowrap; font: italic var(--serif-w) 32px/1 var(--serif); color: var(--ink2); }
#s09 .code b { font: 500 26px/1 "JetBrains Mono", monospace; color: var(--ink); }
`,
  html(ctx) {
    return `${ctx.fig(8, "LOCAL RUN · FABRIC'S ARITHMETIC ON MADE-UP DATA")}
<div class="pw" id="s09-pw">${ctx.plate("verdict")}</div>
<div class="code" id="s09-code"><span>Fabric's name for the second verdict:</span><b>MVCC_READ_CONFLICT</b></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = $(".plate-svg");
    const w = (x, n) => k.word(seg, x, n);
    const C = ["g", "r", "i"];
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    C.forEach((c, i) => {
      k.group(svg, `b${c}d b${c}`, S + i * 0.1, { dur: 0.5, spread: 0.25 });
      k.group(svg, `t${c}`, S + 0.15 + i * 0.1, { dur: 0.4, spread: 0.2 });
      k.group(svg, `one${c}`, S + 0.5 + i * 0.12, { dur: 0.3, txt: 0 });
      k.group(svg, `two${c}`, S + 0.75 + i * 0.12, { dur: 0.3, txt: 0 });
      // the two checks, made by each on its own
      k.group(svg, `sig${c}`, w("two") + i * 0.16, { dur: 0.25, spread: 0.1, txt: -0.05 });
      k.group(svg, `free${c}`, w("not") + 0.1 + i * 0.16, { dur: 0.25, spread: 0.1, txt: -0.05 });
      // the verdicts
      k.group(svg, `ok${c}`, w("counts") - 0.25 + i * 0.12, { dur: 0.35, txt: 0.05 });
      k.group(svg, `keep${c}`, w("kept") - 0.1 + i * 0.1, { dur: 0.4 });
      k.group(svg, `no${c}`, w("invalid") - 0.2 + i * 0.12, { dur: 0.35, txt: 0.05 });
      k.group(svg, `h${c}`, w("Three") - 0.05 + i * 0.22, { txt: 0 });
      tl.fromTo(svg.querySelector(".K-ok" + c + " rect"), { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.35, ease: "none" }, w("counts") - 0.1 + i * 0.12);
    });
    k.rise($("#s09-code"), w("invalid") + 0.2, { y: 12, dur: 0.5 });
    k.group(svg, "eq", w("one") - 0.1, { dur: 0.3, spread: 0.2 });
    k.pulseMeter(w("two") - 0.05, 1.5);
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.seg.start + 0.1, vol: 0.2 },
      { name: "tick", at: ctx.word("two") + 0.05, vol: 0.16 },
      { name: "tick", at: ctx.word("not") + 0.15, vol: 0.16 },
      { name: "seal", at: ctx.word("counts"), vol: 0.26 },
      { name: "seal", at: ctx.word("invalid"), vol: 0.22 },
      { name: "tick", at: ctx.word("one"), vol: 0.16 },
    ];
  },
};
