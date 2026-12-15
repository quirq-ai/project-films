// 12 · Send a fingerprint instead. The same quay: the price goes over the fence in a tube, from the
// grower's sill to the roaster's, and in all the books and at the service its hash takes its place.
// What stays in the open is said on the stones. The counter falls back to two.

import { BOOKS, box, HOUSES, pick, PL, plateCss, pos } from "./_mount.mjs";

const USE = `${HOUSES} ${BOOKS} wg wr wi wk sg sr si qg qr qi rg rr ri vg vr xi pk fk boxr boxrd kiosk kioskd kn tube tubed cap cost finger`;

export default {
  id: "12",
  css: `${plateCss("#s12", { hl: "qg qr qi pk vg vr xi cap cost finger", halo: "qg qr qi rg rr ri" })}
#s12 .pw { position: absolute; ${box(PL)}; }
#s12 .plate-svg .K-cap path { fill: var(--link); }
#s12 .h { position: absolute; ${pos(128, 626)}; white-space: nowrap; }
#s12 .h div { font: var(--display-w) 62px/1.04 var(--display); color: var(--ink); }
#s12 .h .a { color: var(--link); }
#s12 .open { position: absolute; ${pos(1272, 648)}; white-space: nowrap; font: italic var(--serif-w) 33px/1.25 var(--serif); color: var(--ink); }
`,
  html(ctx) {
    return `${ctx.fig(10, "EXAMPLE · THE PRICE GOES ANOTHER WAY")}
<div class="pw" id="s12-pw">${pick(ctx.plate("quay"), USE)}</div>
<div class="h"><div id="s12-h1">its fingerprint,</div><div id="s12-h2">called a <span class="a">hash</span></div></div>
<div class="open" id="s12-open">Still in the open:<br>who signed, and when.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = $(".plate-svg");
    const w = (x, n) => k.word(seg, x, n);
    const K = (key) => svg.querySelector(".K-" + key);
    const AT = { g: 250, r: 800, i: 1350 };
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    // as frame 11 left it: the price in every book
    ["g", "r", "i"].forEach((h) => tl.fromTo(K(`s${h}`), { y: -30, scale: 0.62, svgOrigin: `${AT[h]} 460` }, { y: -30, scale: 0.62, duration: 0.1 }, S));
    // the one who should not know
    k.group(svg, "xi", w("importer") + 0.05, { dur: 0.4 });
    // so the price comes out of the record, and only the two who agreed on it still have it
    const o = w("So") - 0.1;
    k.gone(svg, "qi xi pk", o, 0.3);
    k.gone(svg, "qr", o + 0.06, 0.3);
    tl.fromTo(K("qg"), { y: 0, opacity: 1 }, { y: 50, opacity: 0, duration: 0.4, ease: "power2.in", immediateRender: false }, o + 0.06);
    k.counter(S, "KNOW THE PRICE", 4, 0.1);
    k.counter(o + 0.3, "KNOW THE PRICE", 2, 0.4);
    // the private way: a slip on the grower's sill, over the fence, a slip on the roaster's
    k.group(svg, "vg", w("price") - 0.15, { dur: 0.45, spread: 0, txt: 0.1 });
    k.group(svg, "tubed tube", w("go") - 0.2, { dur: 0.5, spread: 0.15 });
    k.group(svg, "cap", w("straight") + 0.05, { dur: 0.25 });
    tl.fromTo(K("cap").querySelectorAll("path"), { fillOpacity: 0 }, { fillOpacity: 1, duration: 0.2, ease: "none" }, w("straight") + 0.15);
    tl.fromTo(K("cap"), { x: 0 }, { x: 114, duration: w("roaster", 1) - w("grower"), ease: "power2.inOut" }, w("grower"));
    k.group(svg, "cost", w("grower") - 0.05, { txt: 0 });
    k.group(svg, "vr", w("roaster", 1) + 0.1, { dur: 0.45, spread: 0, txt: 0.1 });
    // the record gets the hash, the same one in every copy
    const r = w("record") - 0.1;
    ["g", "r", "i"].forEach((h, i) => k.group(svg, `r${h}`, r + i * 0.12, { txt: 0 }));
    k.group(svg, "fk", r + 0.36, { txt: 0 });
    k.gone(svg, "kn", r, 0.3);
    k.rise($("#s12-open"), w("gets") + 0.1, { y: 10, dur: 0.5 });
    k.group(svg, "finger", w("fingerprint") - 0.45, { dur: 0.7, spread: 0.5 });
    k.rise($("#s12-h1"), w("its") - 0.05, { y: 16, dur: 0.5 });
    k.rise($("#s12-h2"), w("called") - 0.1, { y: 16, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("importer"), vol: 0.16 },
      { name: "pencil", at: ctx.word("price") - 0.1, vol: 0.16 },
      { name: "whoosh", at: ctx.word("grower"), vol: 0.12 },
      { name: "tick", at: ctx.word("roaster", 1) + 0.15, vol: 0.2 },
      { name: "keys", at: ctx.word("record"), vol: 0.14 },
      { name: "seal", at: ctx.word("fingerprint"), vol: 0.18 },
    ];
  },
};
