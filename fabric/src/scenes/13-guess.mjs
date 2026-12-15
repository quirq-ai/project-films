// 13 · Guessed in four seconds. First the one way: a price gives its hash at once, the hash gives
// nothing back. Then the importer guesses. Three guesses go by at reading pace; from "until one
// matches" the counter runs in real time, 4.37 seconds, through the 12,864,000 guesses of the
// lab's run (lab/out.txt, step 3), and stops on "seconds". The hash beside each price is worked
// out here, so every one on screen is that price's own. Ten digits come from the article.

import { fingerprint } from "../../assets/plates/src/parts.mjs";
import { ink } from "./_mount.mjs";

const HASH = "73e0281098c40fddacc71b4113d126a7f8f2dd745f5e9f6c1537d42c2509444c";
const FIRST = "5feceb66ffc86f38d952786c6d696c79c2dbc239dd4e91b46729d73a27fb57e9"; // of "0"

export default {
  id: "13",
  css: `
#s13 .fp { position: absolute; left: 110px; top: 226px; width: 190px; height: 224px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 2.6; stroke-linecap: round; }
#s13 .fp path { stroke-dasharray: 100 110; }
#s13 .lab { position: absolute; left: 346px; font: 500 20px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; }
#s13 .hx { position: absolute; left: 346px; font: 500 36px/1 "JetBrains Mono", monospace; letter-spacing: 0; color: var(--ink); white-space: nowrap; }
#s13 .hx.r { color: var(--ink2); }
#s13 .hx.ok { color: var(--link); }
#s13 .way { position: absolute; left: 0; right: 0; top: 508px; height: 240px; }
#s13 .way b { position: absolute; top: 34px; font: var(--display-w) 168px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s13 .way svg { position: absolute; left: 0; top: 0; width: 1920px; height: 240px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 4; stroke-linecap: round; stroke-linejoin: round; }
#s13 .way svg path { stroke-dasharray: 100 110; }
#s13 .way svg .no { stroke: var(--link); stroke-width: 6; }
#s13 .way i { position: absolute; font: italic var(--serif-w) 34px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s13 .big { position: absolute; top: 510px; font: var(--display-w) 236px/1 var(--display); color: var(--ink); white-space: nowrap; font-variant-numeric: lining-nums tabular-nums; }
#s13 .big.sec { right: 110px; text-align: right; }
#s13 .big.ok { color: var(--link); }
#s13 .big small { font-size: 92px; margin-left: 12px; }
#s13 .sub { position: absolute; top: 778px; font: italic var(--serif-w) 32px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s13 .mk { position: absolute; left: 110px; top: 490px; width: 1060px; height: 250px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 4; stroke-linecap: round; }
#s13 .mk path { stroke-dasharray: 100 110; }
#s13 .ax { position: absolute; left: 110px; top: 800px; width: 1700px; height: 96px; overflow: visible; }
#s13 .ax path { fill: none; stroke: var(--ink2); stroke-width: 2; stroke-dasharray: 100 110; }
#s13 .ax .bar { stroke: var(--link); stroke-width: 12; }
#s13 .ax .bar.t { stroke: var(--ink); }
#s13 .ten { position: absolute; white-space: nowrap; font: italic var(--serif-w) 32px/1 var(--serif); color: var(--ink); }
#s13 .ten b { font: var(--display-w) 46px/1 var(--display); }
#s13 .ten span { font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); margin-left: 16px; }
`,
  html(ctx) {
    return `${ctx.fig(11, "LOCAL RUN · ONE LAPTOP, A MADE-UP PRICE")}
<svg class="fp" viewBox="-95 -112 190 224">${ink(fingerprint(0, 0, 112))}</svg>
<div class="lab" id="s13-la" style="top:252px">ON THE RECORD</div>
<div class="hx" id="s13-ha" style="top:288px">${HASH}</div>
<div class="way" id="s13-way"><b style="left:346px" id="s13-wp">price</b><b style="left:1218px" id="s13-wh">hash</b>
<svg viewBox="0 0 1920 240"><path pathLength="100" id="s13-f1" d="M760 92H1170"/><path pathLength="100" id="s13-f2" d="M1148 78L1170 92L1148 106"/><path pathLength="100" id="s13-b1" d="M1170 170H760"/><path pathLength="100" id="s13-b2" d="M782 156L760 170L782 184"/><path pathLength="100" class="no" id="s13-n1" d="M932 134L998 206"/><path pathLength="100" class="no" id="s13-n2" d="M998 134L932 206"/></svg></div>
<div class="lab" id="s13-lb" style="top:364px">THIS GUESS</div>
<div class="hx r" id="s13-hb" style="top:400px">${FIRST}</div>
<div class="big" id="s13-n" style="left:110px">$0.00</div>
<div class="big sec" id="s13-s"><span id="s13-t">0.00</span><small>s</small></div>
<svg class="mk" viewBox="0 0 1060 250"><path pathLength="100" id="s13-m" d="M-14 246C260 238 700 236 1010 243"/></svg>
<div class="sub" id="s13-k" style="left:116px">The importer runs the same program, so it knows how a price is written.</div>
<div class="sub" id="s13-rt" style="right:110px">in real time</div>
<svg class="ax" viewBox="0 0 1700 96"><path pathLength="100" id="s13-ax" d="M0 60H1700M0 50V70M425 50V70M850 50V70M1275 50V70M1700 50V70"/><path pathLength="100" class="bar" id="s13-b8" d="M0 60H31"/><path pathLength="100" class="bar t" id="s13-b10" d="M31 60H1535"/></svg>
<div class="ten" id="s13-ten" style="left:110px;top:798px"><b>ten digits: 216.64 s</b><span>MEASURED FOR THE ARTICLE, DEC 2026</span></div>
<div class="ten" id="s13-four" style="right:110px;top:812px"><span>4 MINUTES</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    // SHA-256 of a short text, so that every hash on screen is the one of the price beside it
    const sha = (text) => {
      const K = [], H = [];
      for (let n = 2, c = 0; c < 64; n++) {
        let prime = true;
        for (let f = 2; f * f <= n; f++) if (n % f === 0) { prime = false; break; }
        if (!prime) continue;
        const frac = (x) => ((x - Math.floor(x)) * 4294967296) | 0;
        if (c < 8) H[c] = frac(Math.pow(n, 1 / 2));
        K[c++] = frac(Math.pow(n, 1 / 3));
      }
      const b = [...text].map((c) => c.charCodeAt(0)), m = new Array(16).fill(0), r = (x, n) => (x >>> n) | (x << (32 - n));
      b.concat(128).forEach((v, i) => (m[i >> 2] |= v << (24 - 8 * (i % 4))));
      m[15] = b.length * 8;
      for (let i = 16; i < 64; i++) {
        const x = m[i - 15], y = m[i - 2];
        m[i] = (m[i - 16] + (r(x, 7) ^ r(x, 18) ^ (x >>> 3)) + m[i - 7] + (r(y, 17) ^ r(y, 19) ^ (y >>> 10))) | 0;
      }
      let [a, e2, c, d, e, f, g, h] = H;
      for (let i = 0; i < 64; i++) {
        const t1 = (h + (r(e, 6) ^ r(e, 11) ^ r(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + m[i]) | 0;
        const t2 = ((r(a, 2) ^ r(a, 13) ^ r(a, 22)) + ((a & e2) ^ (a & c) ^ (e2 & c))) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = e2; e2 = a; a = (t1 + t2) | 0;
      }
      return [a, e2, c, d, e, f, g, h].map((v, i) => (((v + H[i]) | 0) >>> 0).toString(16).padStart(8, "0")).join("");
    };
    const RIGHT = 12864000, REAL = 4.37;
    const end = w("seconds") + 0.45, start = end - REAL; // real time, ending on "seconds"
    const nEl = $("#s13-n"), hEl = $("#s13-hb"), tEl = $("#s13-t");
    const show = (cents) => {
      nEl.textContent = "$" + (cents / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      hEl.textContent = sha(String(cents));
    };
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    // the hash on the record, and the one way
    k.draw([...el.querySelectorAll(".fp path")], S + 0.05, 0.7, 0.5);
    k.fade($("#s13-la"), S + 0.2, 0.35);
    k.fade($("#s13-ha"), S + 0.3, 0.4);
    k.rise($("#s13-wp"), S + 0.15, { y: 20, dur: 0.5 });
    k.draw([$("#s13-f1")], S + 0.45, 0.4, 0);
    k.draw([$("#s13-f2")], S + 0.78, 0.16, 0);
    k.rise($("#s13-wh"), S + 0.6, { y: 20, dur: 0.5 });
    k.draw([$("#s13-b1")], w("backwards") - 0.1, 0.35, 0);
    k.draw([$("#s13-b2")], w("backwards") + 0.2, 0.15, 0);
    k.draw([$("#s13-n1")], w("backwards") + 0.35, 0.16, 0);
    k.draw([$("#s13-n2")], w("backwards") + 0.48, 0.16, 0);
    tl.fromTo($("#s13-way"), { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none" }, w("importer") + 0.1);
    // three guesses at reading pace, then all of them in real time
    const g0 = w("guess") - 0.1;
    k.fade($("#s13-lb"), g0, 0.3);
    k.fade(hEl, g0 + 0.1, 0.3);
    k.rise(nEl, g0, { y: 22, dur: 0.45 });
    k.rise($("#s13-s"), g0 + 0.1, { y: 22, dur: 0.45 });
    k.rise($("#s13-k"), w("price") - 0.05, { y: 10, dur: 0.5 });
    k.rise($("#s13-rt"), start + 0.2, { y: 10, dur: 0.4 });
    const o = { p: 0 }, marks = [g0, w("price") - 0.02, w("price", 1) - 0.02];
    tl.fromTo(o, { p: 0 }, {
      p: 1, duration: end - g0, ease: "none",
      onUpdate: () => {
        const t = g0 + o.p * (end - g0), f = Math.min(1, Math.max(0, (t - start) / REAL));
        const c = t < start ? marks.filter((m) => t >= m).length - 1 : 3 + Math.floor(f * (RIGHT - 3));
        show(Math.max(0, f >= 1 ? RIGHT : c));
        tEl.textContent = (f * REAL).toFixed(2);
        nEl.classList.toggle("ok", f >= 1);
        hEl.classList.toggle("ok", f >= 1);
      },
    }, g0);
    // it stops on the price
    k.draw([$("#s13-m")], end, 0.35, 0);
    k.counter(S, "KNOW THE PRICE", 2, 0.1);
    k.counter(end + 0.05, "KNOW THE PRICE", 3, 0.2);
    // the same on Fabric, with ten digits, on one scale of four minutes
    tl.fromTo([$("#s13-k"), $("#s13-rt")], { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "none", immediateRender: false }, w("In") - 0.1);
    k.draw([$("#s13-ax")], w("test") - 0.2, 0.5, 0);
    k.fade($("#s13-four"), w("test") + 0.1, 0.3);
    k.draw([$("#s13-b8")], w("test") + 0.2, 0.15, 0);
    k.draw([$("#s13-b10")], w("ten") - 0.1, w("minutes") + 0.2 - w("ten"), 0, "none");
    k.rise($("#s13-ten"), w("ten") - 0.05, { y: 10, dur: 0.5 });
  },
  sfx(ctx) {
    const end = ctx.word("seconds") + 0.45;
    return [
      { name: "pencil", at: ctx.seg.start + 0.1, vol: 0.14 },
      { name: "tick", at: ctx.word("backwards") + 0.4, vol: 0.2 },
      { name: "keys", at: end - 4.37, vol: 0.18 },
      { name: "keys", at: end - 2.4, vol: 0.18 },
      { name: "seal", at: end, vol: 0.42 },
      { name: "pencil", at: ctx.word("ten"), vol: 0.14 },
    ];
  },
};
