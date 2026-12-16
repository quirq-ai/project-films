// 08 · Does Chrome still work with the new PDFium? The new version drops into its plot on the map of
// Chrome, then every file of a full build fills in: 82,000 marks. Above, what compiling one of them
// means (real code and its real first bytes), and how long all of them take on a laptop.

import { look } from "./_look.mjs";
import { PDF, map, mapCss, mapHtml, marks } from "./_map.mjs";
import { CARD, DAY8 } from "../../assets/plates/src/compile-geo.mjs";

export default {
  id: "08",
  css: `${look("#s08")}${mapCss("#s08")}
#s08 .plate-svg .K-new { color: var(--link); }
#s08 .q { left: 116px; top: 212px; font-size: 62px; }
#s08 .n { left: 116px; top: 208px; font-size: 112px; }
#s08 .nl { left: 408px; top: 214px; font-size: 17px; letter-spacing: 1.6px; line-height: 25px; }
#s08 .tx { position: absolute; font: 400 17px/24px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: pre; }
#s08 .cp { font-size: 17px; letter-spacing: 0.6px; line-height: 22px; }
`,
  html(ctx) {
    const { a, b, y } = CARD;
    return `${mapHtml("s08-map", marks("base-day", "s08-marks", "full"))}
<div class="pl">${ctx.plate("compile")}</div>
<div class="ttl q" id="s08-q">Does Chrome still work with the new PDFium?</div>
<div class="num n" id="s08-n">82,000</div>
<div class="sm nl" id="s08-nl">FILES, A MARK EACH</div>
<div class="sm cp" id="s08-np" style="left:408px;top:246px;width:220px;white-space:normal">Chromium's Linux builder, 11 Dec 2026, tests included</div>
<div class="tx" id="s08-ta" style="left:${a.x + 18}px;top:${y + 13}px">int scan_1(int dots) {
  return dots / DOTS_AT_ONCE;
}</div>
<div class="tx" id="s08-tb" style="left:${b.x + 22}px;top:${y + 13}px">cf fa ed fe 0c 00 00
01 00 00 00 00 01 00
00 00 05 00 00 00 c8</div>
<div class="sm cp" id="s08-ca" style="left:${a.x}px;top:310px">code, as people write it</div>
<div class="sm cp" id="s08-cb" style="left:${b.x}px;top:310px">a piece a computer runs</div>
<div class="nt" id="s08-h" style="left:${DAY8.x - 2}px;top:243px;font-size:26px">"seven to eight hours"</div>
<div class="sm cp" id="s08-hc" style="left:${DAY8.x}px;top:282px">a Chromium engineer,<br>on their laptop, 2023</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n), g = (key) => $(".K-" + key);
    const off = (els, at, dur) => tl.fromTo(els, { opacity: 1 }, { opacity: 0, duration: dur ?? 0.3, ease: "none", immediateRender: false }, at);
    const show = (key, at, dur) => tl.fromTo(g(key), { opacity: 0 }, { opacity: 1, duration: dur ?? 0.2, ease: "none" }, at);
    // the plots of the map, with their names; no files yet
    tl.fromTo($$("#s08-map .plot"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.012 }, S + 0.02);
    tl.fromTo($$("#s08-map .pn"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.04 }, S + 0.15);
    k.rise($("#s08-q"), w("But") - 0.1, { y: 16, dur: 0.6 });
    // the new version drops into its place
    const n = w("new") - 0.1, drop = w("PDFium") + 0.1;
    show("new", n);
    k.draw(g("new"), n, 0.4, 0.3);
    tl.fromTo(g("new"), { y: 0, scale: 1, transformOrigin: "50% 50%" }, { y: 385, scale: 0.8, duration: 0.75, ease: "power3.in", immediateRender: false }, drop);
    tl.fromTo($("#s08-map .mine"), { strokeDashoffset: 101 }, { strokeDashoffset: 0, duration: 0.5, ease: "power2.out" }, drop + 0.7);
    tl.fromTo($("#s08-map .tint"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, drop + 0.7);
    // eighty thousand files
    const e = w("compile");
    off($("#s08-q"), w("find") - 0.1);
    off(g("new"), e + 0.5, 0.4);
    tl.fromTo($("#s08-marks"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: w("files") - e + 0.4, ease: "power1.inOut" }, e);
    k.fade($("#s08-n"), e - 0.1, 0.2);
    k.countUp($("#s08-n"), e, w("files") - e + 0.3, 0, 82000);
    k.rise($("#s08-nl"), w("thousand"), { y: 8, dur: 0.4 });
    k.rise($("#s08-np"), w("files"), { y: 8, dur: 0.4 });
    // each one from code into something a computer can run
    const c = w("turn");
    show("cardA", c);
    k.draw(g("cardA"), c, 0.5, 0.1);
    k.rise($("#s08-ta"), c + 0.2, { y: 8, dur: 0.4 });
    k.rise($("#s08-ca"), w("code") - 0.1, { y: 6, dur: 0.4 });
    k.draw(g("arrow"), w("into") - 0.1, 0.4, 0);
    show("cardB", w("something") - 0.1);
    k.draw(g("cardB"), w("something") - 0.1, 0.5, 0.2);
    k.rise($("#s08-tb"), w("something") + 0.1, { y: 8, dur: 0.4 });
    k.rise($("#s08-cb"), w("computer") - 0.1, { y: 6, dur: 0.4 });
    // on a laptop, a whole working day
    show("laptop", w("laptop") - 0.3);
    k.draw(g("laptop"), w("laptop") - 0.3, 0.5, 0.5);
    show("day", w("laptop") + 0.2, 0.3);
    tl.fromTo(g("hours"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 1.5, ease: "none" }, w("that's"));
    k.rise($("#s08-h"), w("whole") - 0.1, { y: 8, dur: 0.4 });
    k.rise($("#s08-hc"), w("whole") + 0.1, { y: 6, dur: 0.4 });
  },
  sfx(ctx) {
    return [{ name: "seal", at: ctx.word("PDFium") + 0.85, vol: 0.2 }, { name: "tick", at: ctx.word("files"), vol: 0.18 }, { name: "keys", at: ctx.word("turn") + 0.2, vol: 0.14 }];
  },
};
