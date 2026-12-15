// 14 · A pinch of salt. It opens on frame 13's match: the record's hash, and the importer's guess
// with the same one. A cellar tips thirty-two digits over the price, the record's hash becomes
// another, and the right price no longer matches. Both hashes are the lab's, as is the run of
// every price up to a million dollars (lab/out.txt, step 4).

import { box, PL, plateCss } from "./_mount.mjs";

export default {
  id: "14",
  css: `${plateCss("#s14", { hl: "st grain fa ha eq ne cellt" })}
#s14 .pw { position: absolute; ${box(PL)}; }
#s14 .r { position: absolute; left: 1508px; top: 500px; white-space: nowrap; font: italic var(--serif-w) 34px/1.22 var(--serif); color: var(--ink); }
#s14 .r b { display: block; font: var(--display-w) 96px/1 var(--display); margin-bottom: 10px; }
#s14 .r .n { display: block; margin-top: 14px; font: 500 17px/1.5 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--muted); }
#s14 .r.was b { color: var(--link); }
#s14 .tag { position: absolute; font: 500 20px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
#s14 .end { position: absolute; left: 186px; top: 814px; white-space: nowrap; font: var(--display-w) 78px/1 var(--display); color: var(--ink); }
#s14 .end span { display: inline-block; }
#s14 .end .a { color: var(--link); }
`,
  html(ctx) {
    return `${ctx.fig(12, "LOCAL RUN · A SALTED PRICE, AND THE SAME GUESSES")}
<div class="pw" id="s14-pw">${ctx.plate("salt")}</div>
<div class="tag" id="s14-ta" style="left:1069px;top:430px">ON THE RECORD</div>
<div class="tag" id="s14-tb" style="left:186px;top:630px">THE IMPORTER'S GUESS</div>
<div class="r was" id="s14-r0"><b>match</b>in 4.37 seconds</div>
<div class="r" id="s14-r"><b>no match</b>in every price up to<br>$1,000,000.00<span class="n">100,000,000 GUESSES<br>33 SECONDS</span></div>
<div class="end"><span id="s14-e1">Fabric won't add it.</span> <span class="a" id="s14-e2">The companies have to.</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = $(".plate-svg");
    const w = (x, n) => k.word(seg, x, n);
    const K = (key) => svg.querySelector(".K-" + key);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    // the match frame 13 ended on
    k.group(svg, "ad a bd b", S, { dur: 0.45, spread: 0 });
    k.group(svg, "at bt", S + 0.1, { txt: 0 });
    k.group(svg, "aa ba", S + 0.2, { dur: 0.3, spread: 0.1 });
    k.group(svg, "fo fb", S + 0.15, { dur: 0.45, spread: 0.3 });
    k.group(svg, "ho hb", S + 0.3, { txt: 0, each: 0.06 });
    k.fade([$("#s14-ta"), $("#s14-tb")], S + 0.2, 0.35);
    k.group(svg, "eq", S + 0.4, { dur: 0.25, spread: 0.1 });
    k.rise($("#s14-r0"), S + 0.35, { y: 14, dur: 0.45 });
    // a cellar comes in upright, tips, and the digits fall into place on the price's own slip
    k.group(svg, "celld cell", w("fix") - 0.15, { dur: 0.5, spread: 0.3 });
    tl.fromTo([K("celld"), K("cell")], { rotation: -118, svgOrigin: "216 212" }, { rotation: 0, duration: 0.6, ease: "back.out(1.3)" }, w("mix") - 0.15);
    const t0 = w("long") - 0.05, t1 = w("number") + 0.25;
    [...K("grain").querySelectorAll("path")].forEach((e, i, a) => tl.fromTo(e, { opacity: 0, y: -24 }, { opacity: 1, y: 0, duration: 0.2, ease: "power1.in" }, t0 + ((t1 - t0) * i) / a.length));
    [...K("st").querySelectorAll("text")].forEach((e, i, a) => {
      const j = (i * 13) % a.length; // they do not land in reading order
      tl.fromTo(e, { x: 300 - (-34 + i * 18), y: 280 - 485, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: 0.5, ease: "power2.in" }, t0 + ((t1 - t0) * j) / a.length);
    });
    k.group(svg, "cellt", w("salt") - 0.1, { txt: 0 });
    // the record's fingerprint is now of both
    const n = w("salt") - 0.15;
    k.gone(svg, "fo ho eq", n, 0.25);
    tl.fromTo($("#s14-r0"), { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, n);
    k.group(svg, "fa", n + 0.2, { dur: 0.55, spread: 0.4 });
    k.group(svg, "ha", n + 0.4, { txt: 0, each: 0.12 });
    // and the right price does not match it
    const slip = K("b").querySelectorAll("path");
    tl.fromTo(slip, { strokeWidth: 2.6 }, { strokeWidth: 5, duration: 0.25, ease: "none" }, w("right") - 0.05);
    tl.fromTo(slip, { strokeWidth: 5 }, { strokeWidth: 2.6, duration: 0.5, ease: "none", immediateRender: false }, w("doesn't"));
    const m = w("doesn't");
    tl.fromTo(K("eq"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none", immediateRender: false }, m);
    k.group(svg, "ne", w("match") - 0.15, { dur: 0.25, spread: 0 });
    k.rise($("#s14-r"), w("match") - 0.1, { y: 16, dur: 0.5 });
    k.counter(S, "KNOW THE PRICE", 3, 0.1);
    k.counter(w("match") + 0.1, "KNOW THE PRICE", 2, 0.2);
    k.rise($("#s14-e1"), w("Fabric") - 0.1, { y: 18, dur: 0.5 });
    k.rise($("#s14-e2"), w("companies") - 0.25, { y: 18, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.seg.start + 0.1, vol: 0.12 },
      { name: "keys", at: ctx.word("long"), vol: 0.22 },
      { name: "tick", at: ctx.word("salt"), vol: 0.18 },
      { name: "lock", at: ctx.word("match"), vol: 0.26 },
    ];
  },
};
