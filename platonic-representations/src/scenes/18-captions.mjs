// 18 · One caption leaves a lot out. The photo (an example, engraved) keeps only what its one
// caption names; four more captions bring the rest back. The scores are Kutlu 2026, section 5.5.

import { hundred, hundredCss, smallCss, thingCss } from "./_parts.mjs";

const K = 0.85; // the plate's photo, x 0 to 960 and y 60 to 830, at screen 120,215 to 936,870
const CAP = [["A <em>violin</em> on a <em>chair</em>", "chair"], ["A <em>cat</em> asleep under a chair", "cat"], ["<em>Sheet music</em> on a stand", "stand"], ["A <em>window</em>, and a <em>clock</em>", "window,clock"], ["A striped <em>rug</em>", "rug"]];

export default {
  id: "18",
  css: `${thingCss("#s18")}${hundredCss("#s18")}${smallCss("#s18")}
#s18 .pw { position: absolute; left: 120px; top: ${215 - 60 * K}px; width: ${1600 * K}px; height: ${1000 * K}px; }
#s18 .plate-svg .L-main rect { fill: var(--surface); }
#s18 .K { color: var(--ink); }
#s18 .cover { fill: var(--surface); }
#s18 .tone { opacity: .42; }
#s18 .cap5 { position: absolute; left: 990px; width: 810px; height: 58px; border-bottom: 2px solid var(--con); }
#s18 .cap5 span { position: absolute; left: 0; top: 12px; font: 500 20px/1.4 "JetBrains Mono", monospace; color: var(--muted); }
#s18 .cap5 p { position: absolute; left: 44px; top: 4px; font: italic var(--serif-w) 37px/1.2 var(--serif); color: var(--ink); white-space: nowrap; }
#s18 .cap5 em { font-style: italic; color: var(--link); }
#s18 .g { position: absolute; top: 598px; width: 208px; height: 208px; }
#s18 .v { position: absolute; top: 596px; font: var(--display-w) 108px/0.9 var(--display); color: var(--link); white-space: nowrap; }
#s18 .vi { position: absolute; top: 700px; font: italic var(--serif-w) 30px/1.15 var(--serif); color: var(--ink2); white-space: nowrap; }`,
  html(ctx) {
    return `${ctx.fig(13, "KUTLU, 2026 · 3,200 PHOTOS, EACH WITH FIVE CAPTIONS · THE ROOM IS AN EXAMPLE")}
<div class="pw">${ctx.plate("room")}</div>
${CAP.map(([t], i) => `<div class="cap5" id="s18-k${i + 1}" style="top:${218 + i * 66}px"><span>${i + 1}</span><p>${t}</p></div>`).join("")}
<div class="g" id="s18-g1" style="left:990px">${hundred(11.8, 208)}</div><div class="v" id="s18-v1" data-layout-allow-overlap style="left:1218px">11.8</div><div class="vi" id="s18-i1" data-layout-allow-overlap style="left:1222px">with one<br>caption</div>
<div class="g" id="s18-g2" style="left:1412px">${hundred(21.1, 208)}</div><div class="v" id="s18-v2" data-layout-allow-overlap style="left:1640px">21.1</div><div class="vi" id="s18-i2" data-layout-allow-overlap style="left:1644px">with five,<br>averaged</div>
<div class="small" id="s18-p" style="left:990px;top:828px">MATCHED, IN A HUNDRED. PYTHIA 6.9B AND DINOV2 GIANT.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    // the whole photo, and empty lines for its captions
    k.drawPlate($(".plate-svg"), S + 0.02, T, { mainSpread: 0.02, detSpread: 0.06 });
    ["window", "clock", "stand", "rug", "chair", "cat"].forEach((g, i) => {
      const G = $(".K-" + g);
      tl.fromTo(G, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, S + 0.15 + i * 0.12);
      k.draw([...G.querySelectorAll("path,rect,circle,line,ellipse")], S + 0.15 + i * 0.12, 0.6, 0.35);
    });
    tl.fromTo($$(".cap5"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none", stagger: 0.06 }, S + 0.2);
    tl.fromTo($$(".g .b"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none", stagger: 0.1 }, S + 0.4);
    k.fade($$("#s18-p, .vi"), S + 0.5, 0.5);
    const cap = (n, at) => tl.fromTo($("#s18-k" + n + " p"), { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, at);
    const fill = (n, at, d) => {
      tl.fromTo($$("#s18-g" + n + " .f"), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none", stagger: { amount: d } }, at);
      k.rise($("#s18-v" + n), at + 0.1, { y: 14, dur: 0.4 });
    };
    // one caption: the photo keeps only what it names
    cap(1, w("One") - 0.1);
    const others = ["window", "clock", "stand", "rug", "cat"];
    others.forEach((g, i) => tl.fromTo($(".K-" + g), { opacity: 1 }, { opacity: 0.12, duration: 0.5, ease: "none", immediateRender: false }, w("leaves") - 0.15 + i * 0.1));
    fill(1, w("photo") - 0.1, 0.4);
    // with five, the rest comes back
    const back = { 2: ["cat"], 3: ["stand"], 4: ["window", "clock"], 5: ["rug"] };
    [2, 3, 4, 5].forEach((n, i) => {
      const at = w("With") - 0.05 + i * 0.38;
      cap(n, at);
      back[n].forEach((g) => tl.fromTo($(".K-" + g), { opacity: 0.12 }, { opacity: 1, duration: 0.4, ease: "none", immediateRender: false }, at + 0.1));
    });
    fill(2, w("match") - 0.1, 0.6);
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("One"), vol: 0.16 },
      { name: "keys", at: ctx.word("five"), vol: 0.16 },
      { name: "seal", at: ctx.word("doubles"), vol: 0.18 },
    ];
  },
};
