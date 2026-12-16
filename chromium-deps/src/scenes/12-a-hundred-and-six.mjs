// 12 · A hundred and six. The same map. It goes quiet first, every file that did not have to be
// compiled that morning; then the 106 that did light up, a hundred of them in PDFium's plot
// (Chromium's public build logs: the map from 11 December, the 106 from 3 December).

import { look } from "./_look.mjs";
import { PDF, map, mapCss, mapHtml, marks } from "./_map.mjs";

export default {
  id: "12",
  css: `${look("#s12")}${mapCss("#s12")}
#s12 .n { left: 116px; top: 208px; font-size: 112px; }
#s12 .n.blue { color: var(--link); font-size: 132px; top: 198px; }
#s12 .cp { font-size: 17px; letter-spacing: 0.6px; line-height: 23px; }
#s12 .q { left: 648px; top: 222px; font-size: 54px; }
#s12 .ring { fill: none; stroke: var(--link); stroke-width: 2.8; stroke-dasharray: 100 110; }
#s12 .call { position: absolute; display: flex; align-items: center; gap: 14px; padding: 7px 20px 9px 16px; border: 1.6px solid var(--link); background: var(--surface); color: var(--link); white-space: nowrap; height: 86px; box-sizing: border-box; }
#s12 .call b { font: var(--display-w) 72px/1 var(--display); }
#s12 .call span { font: 600 18px/1.35 "JetBrains Mono", monospace; letter-spacing: 1px; }
`,
  html() {
    const rings = map.lit.map(([, x, y]) => `<circle class="ring" pathLength="100" cx="${x + 1}" cy="${y + 1}" r="13"/>`).join("");
    return `${mapHtml("s12-map", marks("base-day", "s12-marks", "full"), rings)}
<div class="map" id="s12-litbox">${marks("lit", "s12-lit")}</div>
<div class="num n" id="s12-a">82,000</div><div class="sm" id="s12-al" style="left:408px;top:218px;font-size:17px;letter-spacing:1.6px;line-height:26px">FILES,<br>A MARK EACH</div>
<div class="ttl q" id="s12-q">How many had to be compiled that morning?</div>
<div class="num n blue" id="s12-b" data-layout-allow-overlap>106</div>
<div class="sm" id="s12-bl" style="left:330px;top:212px;font-size:17px;letter-spacing:1.6px;line-height:26px">COMPILED, ON LINUX</div>
<div class="sm cp" id="s12-os" style="left:330px;top:244px">Mac 110, Windows 87,<br>ChromeOS 100</div>
<div class="nt" id="s12-rest" style="left:700px;top:212px;line-height:36px">The rest: 44,580 came off the shared shelf, the others<br>were still good on the builder's own disk.</div>
<div class="sm" id="s12-d1" style="left:1512px;top:212px;width:288px;text-align:right;font-size:17px;letter-spacing:1.6px;line-height:26px">THE MAP: 11 DEC 2026</div>
<div class="sm" id="s12-d2" style="left:1512px;top:238px;width:288px;text-align:right;font-size:17px;letter-spacing:1.6px;line-height:26px;color:var(--link)">THE 106: 3 DEC 2026</div>
<div class="sm cp" id="s12-src" style="left:1400px;top:268px;width:400px;text-align:right">Chromium's public build logs</div>
<div class="call" id="s12-c" style="left:${PDF.x + 84}px;top:${PDF.y - 44}px"><b data-layout-allow-overlap>100</b><span>OF THEM<br>PDFIUM'S</span></div>
<div class="call" id="s12-s" style="left:${map.x + 518}px;top:${map.y + 417}px;padding:0 18px 4px 14px;height:58px"><b style="font-size:44px">6</b><span>ELSEWHERE</span></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    const off = (els, at, dur) => tl.fromTo(els, { opacity: 1 }, { opacity: 0, duration: dur ?? 0.25, ease: "none", immediateRender: false }, at);
    // the whole map, as it was left
    tl.fromTo($("#s12-map"), { opacity: 0.5 }, { opacity: 1, duration: 0.4, ease: "none" }, S);
    k.draw($$("#s12-map .mine"), S + 0.1, 0.7, 0);
    tl.fromTo([$("#s12-a"), $("#s12-al")], { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S + 0.05);
    k.rise($("#s12-q"), w("How") - 0.1, { y: 16, dur: 0.6 });
    k.rise($("#s12-d1"), S + 0.9, { y: 8, dur: 0.5 });
    k.rise($("#s12-src"), S + 1.2, { y: 8, dur: 0.5 });
    // it goes quiet first
    const quiet = w("Out") - 0.15;
    tl.fromTo($("#s12-marks"), { opacity: 0.8 }, { opacity: 0.13, duration: 1.1, ease: "power2.inOut" }, quiet);
    off($("#s12-q"), quiet - 0.1);
    k.rise($("#s12-rest"), quiet + 0.25, { y: 10, dur: 0.5 });
    // then the hundred and six
    const hit = w("hundred") - 0.08;
    off([$("#s12-a"), $("#s12-al")], hit - 0.2, 0.2);
    k.pop($("#s12-b"), hit, { from: 0.8, dur: 0.5 });
    k.rise($("#s12-bl"), hit + 0.2, { y: 8, dur: 0.4 });
    k.rise($("#s12-d2"), hit + 0.2, { y: 8, dur: 0.4 });
    tl.fromTo($("#s12-lit"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, hit);
    k.counter(hit, "COMPILED", 106, 0.8);
    k.rise($("#s12-os"), w("six") + 0.2, { y: 8, dur: 0.4 });
    // a hundred of those were PDFium's
    k.draw($$(".ring"), hit + 0.35, 0.4, 0.5);
    k.pop($("#s12-c"), w("hundred", 1) + 0.05, { from: 0.85, dur: 0.5 });
    k.pop($("#s12-s"), w("PDFium's") + 0.35, { from: 0.85, dur: 0.5 });
  },
  sfx(ctx) {
    return [{ name: "seal", at: ctx.word("hundred") - 0.05, vol: 0.24 }, { name: "tick", at: ctx.word("hundred", 1) + 0.1, vol: 0.16 }];
  },
};
