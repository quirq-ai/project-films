// 03 · Two of three must sign. The three ledgers leave their windows and stand side by side, the
// same line in each. On "changes" the importer writes itself in, and the equals sign breaks. So
// the rule comes under them, with a line to sign under each company's own book: two sign, the
// padlock shuts, and the copies are the same again.

import { box, pick, PL, plateCss } from "./_mount.mjs";

export default {
  id: "03",
  css: `${plateCss("#s03", { hl: "eq1 eq2 ne wrong sg sr" })}
#s03 .pw { position: absolute; ${box(PL)}; }
#s03 .kick { position: absolute; left: 0; right: 0; top: 502px; text-align: center; font: 500 21px/1 "JetBrains Mono", monospace; letter-spacing: 8px; color: var(--muted); }
#s03 .say { position: absolute; left: 0; right: 0; top: 522px; text-align: center; font: var(--display-w) 178px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s03 .say span { display: inline-block; }
#s03 .say .a { color: var(--link); }
#s03 .alt { position: absolute; left: 0; right: 0; top: 728px; text-align: center; font: italic var(--serif-w) 32px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
`,
  html(ctx) {
    return `${ctx.fig(3, "EXAMPLE · THE RULE THEY SETTLE FIRST")}
<div class="pw" id="s03-pw">${pick(ctx.plate("copies"), "bgd bg brd br bid bi tg tr ti og or oi lg lr li sg sr wrong eq1 eq2 ne")}</div>
<div class="kick" id="s03-kick" data-layout-allow-overlap>THE RULE</div>
<div class="say"><span class="a" id="s03-a" data-layout-allow-overlap>2 of 3</span> <span id="s03-b" data-layout-allow-overlap>must sign</span></div>
<div class="alt" id="s03-alt">A majority is Fabric's default. The companies can pick another rule.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = $(".plate-svg");
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    // the copies first, large; then they go up to make room for the rule
    tl.fromTo($("#s03-pw"), { y: 168, scale: 1.16, transformOrigin: "50% 28%" }, { y: 0, scale: 1, duration: 0.9, ease: "power3.inOut" }, w("settle") - 0.55);
    ["g", "r", "i"].forEach((b, i) => {
      k.group(svg, `b${b}d b${b}`, S + i * 0.12, { dur: 0.55, spread: 0.25 });
      k.group(svg, `t${b}`, S + 0.2 + i * 0.12, { dur: 0.4, spread: 0.2 });
      k.group(svg, `o${b}`, S + 0.45 + i * 0.12, { txt: 0, each: 0.1 });
    });
    k.group(svg, "eq1", w("same") - 0.1, { dur: 0.3, spread: 0.1 });
    k.group(svg, "eq2", w("same") + 0.1, { dur: 0.3, spread: 0.1 });
    // one company changes its own copy
    k.group(svg, "wrong", w("changes") - 0.25, { dur: 0.35, spread: 0, txt: 0.2 });
    k.group(svg, "ne", w("count") - 0.15, { dur: 0.25, spread: 0 });
    // the rule, and a line for each to sign
    k.group(svg, "lg lr li", w("settle") - 0.1, { dur: 0.55, spread: 0.2 });
    k.rise($("#s03-kick"), w("rule") - 0.15, { y: 10, dur: 0.45 });
    k.rise($("#s03-alt"), w("two") + 0.45, { y: 12, dur: 0.5 });
    k.rise($("#s03-a"), w("two") - 0.15, { y: 34, dur: 0.6 });
    k.rise($("#s03-b"), w("must") - 0.12, { y: 34, dur: 0.6 });
    k.group(svg, "sg", w("two") - 0.05, { dur: 0.7, ease: "power1.inOut" });
    k.group(svg, "sr", w("three") - 0.05, { dur: 0.7, ease: "power1.inOut" });
    k.lockHud(w("sign"));
    k.pulseMeter(w("sign") - 0.1, 1.8);
    // and the copies agree again
    k.gone(svg, "wrong ne", w("sign") + 0.15, 0.4);
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.seg.start + 0.15, vol: 0.2 },
      { name: "tick", at: ctx.word("same"), vol: 0.16 },
      { name: "pencil", at: ctx.word("changes") - 0.25, vol: 0.14 },
      { name: "pencil", at: ctx.word("two"), vol: 0.2 },
      { name: "lock", at: ctx.word("sign") + 0.12, vol: 0.4 },
    ];
  },
};
