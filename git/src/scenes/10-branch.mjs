// 10 · A branch is 41 bytes. The whole file .git/refs/heads/main, one box a byte: forty digits,
// which are the second commit's name, and a line ending (lab/out.txt, step 4: `wc -c` says 41).
// The same strip as frame 04, on purpose: a branch holds a name, nothing more.

const NAME = "7d77d7357c1b90efc9aa92182def387b1f7aa46f";
const X = 119, Y = 400, CW = 41, CH = 76;

export default {
  id: "10",
  css: `
#s10 .path { position: absolute; left: ${X}px; top: 262px; font: 500 34px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s10 .path b { font-weight: 600; color: var(--link); }
#s10 .strip { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
#s10 .strip path, #s10 .strip rect { stroke-dasharray: 100 110; }
#s10 .strip .d { stroke: var(--ink2); stroke-width: 1.4; }
#s10 .strip .a { stroke: var(--link); stroke-width: 3.6; }
#s10 .strip text { stroke: none; fill: var(--ink); font: 500 32px/1 "JetBrains Mono", monospace; }
#s10 .strip .tk { fill: var(--muted); font: 400 17px/1 "JetBrains Mono", monospace; }
#s10 .strip .al { fill: var(--link); }
#s10 .cap { bottom: auto; top: 566px; width: 700px; }
#s10 .cap .cap-big { font-size: 220px; }
#s10 .note { position: absolute; left: 1080px; top: 628px; width: 620px; height: 208px; border: 2.5px solid var(--ink); border-radius: 12px; background: var(--surface); font: 400 26px/1 "JetBrains Mono", monospace; color: var(--ink); }
#s10 .note .h { height: 58px; border-bottom: 2px solid var(--ink); display: flex; align-items: center; justify-content: space-between; padding: 0 26px; font-weight: 600; letter-spacing: 1px; }
#s10 .note .h span:first-child { letter-spacing: 5px; font-weight: 500; font-size: 22px; }
#s10 .note .r { position: absolute; left: 26px; right: 26px; display: flex; justify-content: space-between; }
#s10 .note .m { position: absolute; left: 26px; top: 152px; font: italic var(--serif-w) 34px/1 var(--serif); }
`,
  html(ctx) {
    const p = `pathLength="100"`;
    let bars = "";
    for (let i = 1; i < 41; i++) bars += `M${X + i * CW} ${Y}V${Y + CH}`;
    const cells = [...NAME].map((c, i) => `<text class="dg" x="${X + (i + 0.5) * CW}" y="${Y + 49}" text-anchor="middle">${c}</text>`).join("");
    const tick = [1, 10, 20, 30].map((n) => `<text class="tk" x="${X + (n - 0.5) * CW}" y="${Y + CH + 32}" text-anchor="middle">${n}</text>`).join("");
    const last = X + 40 * CW;
    return `${ctx.fig(6, "LOCAL RUN · ONE BRANCH, EVERY BYTE OF IT")}
<div class="path" id="s10-path">.git/refs/heads/<b>main</b></div>
<svg class="strip" viewBox="0 0 1920 1080">
  <rect ${p} class="f" x="${X}" y="${Y}" width="${41 * CW}" height="${CH}" rx="5"/><path class="d f" ${p} d="${bars}"/>
  ${cells}${tick}
  <rect ${p} class="a" id="s10-nl" x="${last}" y="${Y}" width="${CW}" height="${CH}" rx="4"/>
  <path ${p} class="a" id="s10-nls" d="M${last + 29} ${Y + 26}V${Y + 42}H${last + 13}M${last + 20} ${Y + 34}L${last + 12} ${Y + 42}L${last + 20} ${Y + 50}"/>
  <text class="tk al" id="s10-nlt" x="${last + CW}" y="${Y + CH + 32}" text-anchor="end">41, A LINE ENDING</text>
  <path ${p} class="a" id="s10-br" d="M${X + 4} ${Y - 12}V${Y - 26}H${last - 4}V${Y - 12}"/>
  <path ${p} class="a" id="s10-ar" d="M1390 ${Y + CH + 52}V616M1378 598L1390 616L1402 598"/>
</svg>
${ctx.cap("s10", { big: "41", unit: "BYTES", title: "A branch is one small file", line: "forty digits and a line ending" })}
<div class="note" id="s10-note"><div class="h"><span>COMMIT</span><span>7d77d73</span></div><div class="r" style="top:82px"><span>tree</span><span>d32a321</span></div><div class="r" style="top:118px"><span>parent</span><span>91c3c7a</span></div><div class="m">Second commit</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    k.rise($("#s10-path"), S + 0.05, { y: 12, dur: 0.5 });
    k.draw(Array.from(el.querySelectorAll(".strip .f")), S + 0.4, 1.0, 0.4);
    tl.fromTo(Array.from(el.querySelectorAll(".strip .dg")), { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none", stagger: 0.035 }, w("One") - 0.1);
    tl.fromTo(Array.from(el.querySelectorAll(".strip .tk:not(.al)")), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.12 }, w("tiny"));
    k.capBlock("s10", w("forty-one") - 0.45);
    k.draw([$("#s10-nl"), $("#s10-nls")], w("bytes") - 0.1, 0.45, 0.3);
    tl.fromTo($("#s10-nlt"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, w("bytes") + 0.15);
    k.draw([$("#s10-br")], w("holds") - 0.1, 0.6, 0);
    k.draw([$("#s10-ar")], w("name") - 0.05, 0.45, 0);
    k.rise($("#s10-note"), w("commit") - 0.35, { y: 20, dur: 0.55 });
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("One"), vol: 0.2 },
      { name: "tick", at: ctx.word("bytes"), vol: 0.18 },
      { name: "seal", at: ctx.word("commit") - 0.1, vol: 0.2 },
    ];
  },
};
