// 13 · Thirty-four minutes later. The morning of 3 December to scale: the robot's line at 09:14, the
// build from 09:18:42 to 09:23:15, its tests, and at 09:48 the new PDFium is in (lab/records.txt).

import { look, only } from "./_look.mjs";
import { BAR, SPAN, STRIP, T, Y } from "../../assets/plates/src/morning-geo.mjs";

export default {
  id: "13",
  css: `${look("#s13")}
#s13 .plate-svg .K-strip, #s13 .plate-svg .K-letter, #s13 .plate-svg .K-from { color: var(--link); }
#s13 .ln { position: absolute; left: ${STRIP.x + 34}px; top: ${STRIP.y}px; font: 400 20px/${STRIP.h}px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--link); white-space: pre; }
#s13 .ln b { font-weight: 700; }
#s13 .hr { position: absolute; top: ${Y + 20}px; width: 60px; margin-left: -30px; text-align: center; font: 400 15px/18px "JetBrains Mono", monospace; color: var(--muted); }
#s13 .ev { position: absolute; top: ${Y + 48}px; width: 300px; margin-left: -150px; text-align: center; white-space: nowrap; }
#s13 .ev b { display: block; font: var(--display-w) 44px/1 var(--display); color: var(--ink); }
#s13 .ev i { display: block; margin-top: 4px; font: italic var(--serif-w) 25px/1.2 var(--serif); color: var(--ink2); }
#s13 .ev.bl b { color: var(--link); }
#s13 .big { left: 0; width: ${T.line + T.done}px; text-align: center; top: ${SPAN - 190}px; font-size: 156px; }
#s13 .took { left: 352px; top: 776px; font-size: 92px; }
#s13 .tl { left: 676px; top: 797px; font-size: 17px; letter-spacing: 1.5px; line-height: 27px; }
#s13 .after { left: ${T.built}px; width: ${(T.done - T.built).toFixed(1)}px; top: ${BAR.y}px; text-align: center; font-size: 26px; line-height: ${BAR.h - 3}px; }
#s13 .later { left: ${T.done - 250}px; width: 500px; text-align: center; top: 806px; }
`,
  html(ctx) {
    const hours = [15, 20, 25, 30, 35, 40, 45, 50].map((m) => `<div class="hr" style="left:${143 + (m - 12) * 40}px">09:${m}</div>`).join("");
    return `<div class="pl">${only(ctx, "morning", ["ruler", "tests", "build", "span", "from", "strip", "to", "win", "hole", "letter", "tie"])}</div>
<div class="ln" id="s13-ln">'pdfium_revision': <b>'98cc8bd132c4fc7d2e8d2ffce7b231d7a0276474'</b>,</div>
<div id="s13-hr">${hours}</div>
<div class="nt after" id="s13-after">then its tests, on several systems</div>
<div class="num big" id="s13-big">34 minutes</div>
<div class="ev bl" id="s13-e1" style="left:${T.line}px"><b>09:14</b><i>the line changes</i></div>
<div class="ev" id="s13-e2" style="left:${T.built}px"><b>09:23</b><i>built</i></div>
<div class="ev" id="s13-e3" style="left:${T.done}px"><b>09:48</b><i>in Chromium's main code</i></div>
<div class="num took" id="s13-took">4 min 32 s</div>
<div class="sm tl" id="s13-tl">THE WHOLE BUILD, WITH<br>OTHER MACHINES HELPING</div>
<div class="nt later" id="s13-later">It reaches people with a later release.</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n), g = (key) => $(".K-" + key);
    const show = (key, at, dur) => tl.fromTo(g(key), { opacity: 0 }, { opacity: 1, duration: dur ?? 0.2, ease: "none" }, at);
    const draw = (key, at, dur, spread) => { show(key, at); k.draw(g(key), at, dur, spread); };
    // the morning, the line at one end and the browser at the other, its page still the old one
    draw("ruler", S, 0.8, 0.3);
    k.fade($("#s13-hr"), S + 0.4, 0.4);
    draw("strip", S + 0.05, 0.6, 0);
    tl.fromTo($("#s13-ln"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.7, ease: "power2.inOut" }, S + 0.25);
    draw("win", S + 0.1, 0.7, 0.4);
    draw("hole", S + 0.5, 0.5, 0);
    draw("from", S + 0.6, 0.4, 0.2);
    k.rise($("#s13-e1"), S + 0.8, { y: 8, dur: 0.4 });
    // the build
    const b = w("build") - 0.1;
    show("build", b, 0.1);
    tl.fromTo(g("build"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: w("four") + 0.2 - b, ease: "power1.inOut" }, b);
    k.rise($("#s13-e2"), w("four") + 0.1, { y: 8, dur: 0.4 });
    draw("tie", w("four") - 0.15, 0.3, 0);
    k.pop($("#s13-took"), w("four") - 0.05, { from: 0.88, dur: 0.45 });
    k.rise($("#s13-tl"), w("half"), { y: 8, dur: 0.4 });
    // from the changed line to the end
    const m = w("Thirty-four") - 0.1;
    draw("span", m, 1.0, 0.1);
    k.rise($("#s13-big"), m, { y: 18, dur: 0.6 });
    draw("tests", m + 0.1, 0.7, 0);
    k.fade($("#s13-after"), m + 0.5, 0.4);
    tl.fromTo(g("strip"), { scale: 1, transformOrigin: "50% 50%" }, { scale: 1.025, duration: 0.18, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, w("one") - 0.05);
    // the new PDFium is in: it leaves the line of the file, passes above the number and lands in the browser
    const n = w("new") - 0.05;
    show("letter", n, 0.2);
    tl.fromTo(g("letter"), { x: -624, y: -127, scale: 0.24, transformOrigin: "50% 50%" }, { x: 0, y: 0, scale: 1, duration: w("in") - n + 0.05, ease: "power2.inOut" }, n);
    tl.fromTo(g("hole"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, w("in") - 0.1);
    draw("to", w("in") - 0.05, 0.35, 0.2);
    k.rise($("#s13-e3"), m + 0.95, { y: 8, dur: 0.4 });
    k.rise($("#s13-later"), w("new") - 0.1, { y: 8, dur: 0.4 });
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("four"), vol: 0.16 }, { name: "seal", at: ctx.word("in") + 0.05, vol: 0.24 }];
  },
};
