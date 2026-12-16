// 12 · Say yes. The map of frame 06, every thing on it still dashed, and where its title stood the
// question Terraform asks. With "yes" the two flags marked 1 go first, together: the password and
// the photos turn solid. Then a copy of the sixteen dots walks the arrow into the empty place that
// waits beside the database, and the one it was copied from stays where it is.

import { ARROW, PW, SLOT } from "../../assets/plates/src/map-geo.mjs";
import { STRIP, artCss, bar, cardCss, strip, stripCss } from "./_art.mjs";
import { mapCss, mapFlags, mapNames } from "./_map.mjs";

const { a, b, c1, c2 } = ARROW;
// the walk of the copy, by its top left corner: off the strip, along the arrow, into its place.
// Resampled to even steps, with the pace of a thing that starts and stops.
const { w: W0, ch: H0 } = STRIP(PW.cw), raw = [[PW.x + W0 / 2, PW.y + H0 / 2]], E = [SLOT.x + W0 / 2, SLOT.y + H0 / 2];
for (let i = 6; i <= 52; i++) { const t = 1 - i / 60, u = 1 - t; raw.push([0, 1].map((j) => u * u * u * a[j] + 3 * u * u * t * c1[j] + 3 * u * t * t * c2[j] + t * t * t * b[j])); }
const L = raw[raw.length - 1];
for (let i = 1; i <= 24; i++) { const t = i / 24, u = 1 - t; raw.push([u * u * L[0] + 2 * u * t * (E[0] + 10) + t * t * E[0], u * u * L[1] + 2 * u * t * (L[1] + 8) + t * t * E[1]]); }
const len = raw.map((p, i) => (i ? Math.hypot(p[0] - raw[i - 1][0], p[1] - raw[i - 1][1]) : 0)).map(((s) => (d) => (s += d))(0));
const at = (f) => { const d = f * len[len.length - 1], i = Math.max(1, len.findIndex((v) => v >= d - 1e-6)), q = (d - len[i - 1]) / (len[i] - len[i - 1] || 1); return [0, 1].map((j) => raw[i - 1][j] + (raw[i][j] - raw[i - 1][j]) * q); };
const walk = Array.from({ length: 41 }, (_, i) => { const t = i / 40, [x, y] = at(t * t * (3 - 2 * t)); return [+(x - W0 / 2 - PW.x).toFixed(1), +(y - H0 / 2 - PW.y).toFixed(1)]; });

export default {
  id: "12",
  css: `${artCss("#s12")}${stripCss("#s12")}${mapCss("#s12")}${cardCss("#s12", { font: 25, lh: 38, pad: 12, padX: 26 })}
#s12 .ask { left: 1072px; top: 690px; width: 664px; height: 156px; }
#s12 .mk { position: absolute; font: 400 22px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s12 .ok { color: var(--link); }
#s12 .go { position: absolute; left: 700px; top: 590px; width: 360px; text-align: center; font: italic var(--serif-w) 34px/1.1 var(--serif); color: var(--link); }
`,
  html(ctx) {
    return `<div class="pw" id="s12-pw">${ctx.plate("map")}</div>
${ctx.fig(8, "EXAMPLE, FROM THE SOURCE")}
${strip("s12-strip", PW.x, PW.y, PW.cw, { state: "plan", dots: true })}
${strip("s12-slot", SLOT.x, SLOT.y, SLOT.cw, { state: "plan" })}
${mapNames("s12")}
${mapFlags("s12")}
<div class="nt l" id="s12-needs" style="left:828px;top:404px">needs</div>
<div class="mk" id="s12-c1" style="left:300px;top:476px">Creating...</div>
<div class="mk" id="s12-c2" style="left:588px;top:756px">Creating...</div>
<div class="nt l" id="s12-d1" style="left:300px;top:470px" data-layout-allow-overlap>made</div>
<div class="nt l" id="s12-d2" style="left:588px;top:750px" data-layout-allow-overlap>made</div>
<div class="nt" id="s12-nt" style="left:1544px;top:498px">waits</div>
<div class="term ask" id="s12-ask"><div class="body"><div class="ln">Do you want to perform these actions?</div><div class="ln q">  Only 'yes' will be accepted to approve.</div><div class="ln" style="margin-top:14px">  Enter a value: <span class="ok" id="s12-yes" data-text="yes">yes</span></div></div></div>
<div id="s12-copy" data-walk="${JSON.stringify(walk)}" style="position:absolute;left:0;top:0">${strip("s12-cp", PW.x, PW.y, PW.cw, { state: "made", dots: true })}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), w = (x, n) => k.word(seg, x, n);
    const K = (key) => el.querySelector(".K-" + key);
    const G = (key, at, dur = 0.7, spread = 0.5) => {
      const g = K(key);
      k.draw(Array.from(g.querySelectorAll("path,rect,circle,line,ellipse")), at, dur, spread);
      tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, at);
      const pf = g.querySelectorAll(".pf");
      if (pf.length) tl.fromTo(pf, { fillOpacity: 0 }, { fillOpacity: 1, duration: dur * 0.6, ease: "none" }, at + dur * 0.5);
    };
    K("drumB").style.display = "none";
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    // the map again, quickly: it has been seen
    tl.fromTo($("#s12-pw"), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, S + 0.02);
    tl.fromTo([$("#s12-strip"), $("#s12-slot")], { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, S + 0.1);
    for (const i of ["np", "nf", "nd", "needs", "nt", "fn1", "fn2", "fn3"]) k.fade($("#s12-" + i), S + 0.15, 0.35);
    tl.fromTo($("#s12-ask"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, S + 0.3);
    // say yes
    const y = w("yes") - 0.1;
    k.typeOn($("#s12-yes"), y, 0.3);
    // the first two, together: named, then built
    const on = w("walks") - 0.1;
    for (const f of ["f1", "f2"]) tl.fromTo(K(f), { scale: 1, transformOrigin: "0% 100%" }, { scale: 1.16, duration: 0.25, ease: "power2.out", immediateRender: false, yoyo: true, repeat: 1 }, on);
    k.fade($("#s12-c1"), on + 0.2, 0.25); k.fade($("#s12-c2"), on + 0.2, 0.25);
    const built = (plan, made, label, note, t, n) => {
      tl.fromTo(plan, { opacity: 1 }, { opacity: 0, duration: 0.3, ease: "none", immediateRender: false }, t + 0.15);
      tl.fromTo(made, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, t);
      tl.fromTo(label, { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none", immediateRender: false }, t);
      k.rise(note, t + 0.1, { y: 8, dur: 0.35 });
      k.counter(t, "BUILT", n, 0.3);
    };
    const t1 = w("password") - 0.1, t2 = w("photos") - 0.1;
    built($("#s12-strip .pl"), $("#s12-strip .bt"), $("#s12-c1"), $("#s12-d1"), t1, 1);
    built(K("pailP"), K("pailB"), $("#s12-c2"), $("#s12-d2"), t2, 2);
    k.draw(Array.from(K("pailB").querySelectorAll("path,rect,circle,line,ellipse")), t2 - 0.1, 0.6, 0.5);
    // the copy walks the arrow
    const c = $("#s12-copy"), pts = JSON.parse($("#s12-copy").dataset.walk), go = w("password", 1) + 0.15, len = 1.75;
    tl.fromTo(c, { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, go - 0.05);
    const step = len / (pts.length - 1);
    for (let i = 1; i < pts.length; i++) tl.fromTo(c, { x: pts[i - 1][0], y: pts[i - 1][1] }, { x: pts[i][0], y: pts[i][1], duration: step, ease: "none", immediateRender: i === 1 }, go + (i - 1) * step);
    tl.fromTo(K("arrow"), { opacity: 1 }, { opacity: 0.3, duration: 0.3, ease: "none", immediateRender: false }, go);
    tl.fromTo(K("arrow"), { opacity: 0.3 }, { opacity: 1, duration: 0.4, ease: "none", immediateRender: false }, go + len - 0.1);
    tl.fromTo($("#s12-slot"), { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none", immediateRender: false }, go + len);
    tl.fromTo($("#s12-needs"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, go);
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("yes") - 0.1, vol: 0.24 },
      { name: "seal", at: ctx.word("password"), vol: 0.24 },
      { name: "seal", at: ctx.word("photos"), vol: 0.24 },
      { name: "whoosh", at: ctx.word("moves") - 0.1, vol: 0.16 },
      { name: "lock", at: ctx.word("password", 1) + 1.9, vol: 0.22 },
    ];
  },
};
