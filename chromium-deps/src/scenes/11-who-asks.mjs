// 11 · Has anyone compiled this already? One question, at one hatch, three times over. goma is a
// helper who asks it in marks of its own; reclient asks in open letters, so the other hatches can
// answer too; then the build program walks up and asks for itself. The question never changes.

import { look, only } from "./_look.mjs";
import { BUB, H1, H2, H3, PROG, WHO } from "../../assets/plates/src/hatch-geo.mjs";

const mid = WHO.x + 50 * WHO.s, rows = [698, 755, 812];

export default {
  id: "11",
  css: `${look("#s11")}
#s11 .plate-svg .K-code { color: var(--link); }
#s11 .plate-svg .K-empty, #s11 .plate-svg .K-was { color: var(--muted); }
#s11 .one .tag { stroke: var(--link); fill: color-mix(in oklab, var(--link) 18%, var(--surface)); }
#s11 .say { position: absolute; left: ${BUB.x + 32}px; font: var(--display-w) 56px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s11 .say span { display: inline-block; margin-right: 13px; }
#s11 .call { position: absolute; left: ${BUB.x + 32}px; top: ${BUB.y + 180}px; font: 600 36px/44px "JetBrains Mono", monospace; color: var(--ink); }
#s11 .cp { position: absolute; left: ${BUB.x + 33}px; top: ${BUB.y + 240}px; font-size: 17px; letter-spacing: 1.1px; }
#s11 .sg { text-align: center; font-size: 17px; letter-spacing: 1.5px; line-height: 46px; }
#s11 .shut { position: absolute; overflow: hidden; }
#s11 .shut svg { position: absolute; left: 0; top: 0; color: var(--ink); }
#s11 .nm { position: absolute; width: 260px; text-align: center; font: var(--display-w) 54px/1 var(--display); color: var(--ink); }
#s11 .row { position: absolute; left: 1150px; width: 650px; height: 56px; border-top: 1.5px solid var(--line); }
#s11 .row b { position: absolute; left: 0; top: 10px; font: var(--display-w) 36px/1 var(--display); color: var(--ink); }
#s11 .row i { position: absolute; left: 122px; top: 13px; font: italic var(--serif-w) 24px/30px var(--serif); color: var(--ink2); white-space: nowrap; }
#s11 .row u { position: absolute; right: 0; top: 18px; font: 500 17px/22px "JetBrains Mono", monospace; text-decoration: none; color: var(--ink2); white-space: nowrap; }
`,
  html(ctx) {
    const part = (...keys) => only(ctx, "hatch", keys);
    const shutter = (id, h) => {
      const slats = Array.from({ length: 22 }, (_, i) => `<path class="surf" d="M0 ${i * 15 + 0.8}H${h.w}V${i * 15 + 15.8}H0Z"/>`).join("");
      return `<div class="shut" style="left:${h.x}px;top:${h.y}px;width:${h.w}px;height:${h.h}px" data-layout-allow-overflow><svg id="${id}" width="${h.w}" height="${h.h}" viewBox="0 0 ${h.w} ${h.h}" fill="none" stroke="currentColor" stroke-width="1.4">${slats}<path d="M${h.w / 2 - 26} ${h.h - 9}H${h.w / 2 + 26}" stroke-width="4"/></svg></div>`;
    };
    const sign = (id, h, t) => `<div class="sm sg" id="${id}" style="left:${h.x - 8}px;top:${h.y - 98}px;width:${h.w + 16}px">${t}</div>`;
    const row = (n, name, who, when) => `<div class="row" id="s11-r${n}" style="top:${rows[n - 1]}px"><b>${name}</b><i>${who}</i><u>${when}</u></div>`;
    const word = (t) => `<span class="wd">${t}</span>`;
    return `<div class="pl">${part("in1", "in2", "in3")}</div><div class="pl one">${part("one1", "one2", "one3")}</div>
${shutter("s11-sh2", H2)}${shutter("s11-sh3", H3)}
<div class="pl">${part("front1", "front2", "front3")}</div>
${sign("s11-s1", H1, "CHROME'S SHELF")}${sign("s11-s2", H2, "ANOTHER COMPANY'S")}${sign("s11-s3", H3, "ANOTHER COMPANY'S")}
<div class="pl" id="s11-code">${part("code")}</div>
<div class="pl">${part("empty", "was")}</div>
<div class="pl" id="s11-a1">${part("who1")}<div class="nm" style="left:${mid - 130}px;top:778px">goma</div></div>
<div class="pl" id="s11-a2">${part("who2")}<div class="nm" style="left:${mid - 130}px;top:778px">reclient</div></div>
<div class="pl" id="s11-a3" data-by="${PROG.by}">${part("prog")}<div class="nm" id="s11-siso" style="left:${PROG.x + 112 * PROG.s - 130}px;top:${PROG.y + 48}px;font-size:76px">Siso</div></div>
<div class="sm" id="s11-bp" style="left:${PROG.x + 4}px;top:${PROG.y - 38}px;font-size:17px;letter-spacing:1.5px">THE BUILD PROGRAM</div>
<div class="pl">${part("bubble", "signs")}</div>
<div class="say" style="top:${BUB.y + 32}px">${["Has", "anyone", "compiled"].map(word).join("")}</div>
<div class="say" style="top:${BUB.y + 92}px">${["this", "already?"].map(word).join("")}</div>
<div class="call" id="s11-call">GetActionResult</div>
<div class="sm cp" id="s11-c1">A LANGUAGE OF ITS OWN</div>
<div class="sm cp" id="s11-c2">THE REMOTE EXECUTION API, OPEN TO ALL</div>
${row(1, "goma", "a helper, in a language of its own", "until May 2024")}
${row(2, "reclient", "a helper, in an open language", "until October 2026")}
${row(3, "Siso", "the build program itself, same open language", "now")}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n), g = (key) => $(".K-" + key);
    const show = (key, at, dur) => tl.fromTo(g(key), { opacity: 0 }, { opacity: 1, duration: dur ?? 0.2, ease: "none" }, at);
    const off = (els, at, dur) => tl.fromTo(els, { opacity: 1 }, { opacity: 0, duration: dur ?? 0.25, ease: "none", immediateRender: false }, at);
    // the hatches: the first is open, the other two are shut
    ["front1", "front2", "front3"].forEach((key, i) => {
      show(key, S + i * 0.08, 0.15);
      k.draw(g(key), S + i * 0.08, 0.55, 0.4);
    });
    show("in1", S + 0.1, 0.4);
    tl.fromTo([g("in2"), g("in3")], { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, S + 0.7);
    tl.fromTo([$("#s11-sh2"), $("#s11-sh3")], { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S + 0.25);
    k.rise($("#s11-s1"), S + 0.5, { y: 6, dur: 0.4 });
    // the build program, and the code it has to compile
    show("prog", S + 0.15);
    k.draw(g("prog"), S + 0.15, 0.55, 0.4);
    k.rise($("#s11-bp"), S + 0.5, { y: 8, dur: 0.4 });
    const c = w("file") - 0.45;
    tl.fromTo($("#s11-code"), { opacity: 0 }, { opacity: 1, duration: 0.15, ease: "none" }, c);
    tl.fromTo($("#s11-code"), { x: -500, y: 60 }, { x: 0, y: 0, duration: 0.8, ease: "power2.inOut" }, c);
    // somebody has to ask
    show("empty", w("someone") - 0.1);
    k.draw(g("empty"), w("someone") - 0.1, 0.5, 0.2);
    show("bubble", w("asks") - 0.1);
    k.draw(g("bubble"), w("asks") - 0.1, 0.55, 0.3);
    const wd = $$(".wd");
    ["has", "anyone", "compiled", "this", "already"].forEach((x, i) => k.fade(wd[i], w(x) - 0.06, 0.16));
    // three askers, one after another, in one place
    const come = (id, at) => {
      tl.fromTo($(id), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, at);
      tl.fromTo($(id), { y: 90 }, { y: 0, duration: 0.5, ease: "power3.out" }, at);
    };
    const go = (id, at) => {
      tl.fromTo($(id), { y: 0 }, { y: 90, duration: 0.35, ease: "power2.in", immediateRender: false }, at);
      off($(id), at + 0.1, 0.25);
    };
    const row = (n, at) => {
      tl.fromTo($("#s11-r" + n), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, at);
      tl.fromTo($("#s11-r" + n), { y: 10 }, { y: 0, duration: 0.4, ease: "power2.out" }, at);
    };
    // goma, in signs
    come("#s11-a1", w("helper") - 0.15);
    off(g("empty"), w("helper") + 0.15, 0.2);
    row(1, w("goma") - 0.05);
    show("signs", w("language") - 0.6, 0.1);
    k.draw(g("signs"), w("language") - 0.6, 0.35, 0.9);
    k.rise($("#s11-c1"), w("language") - 0.45, { y: 6, dur: 0.3 });
    // reclient, in open letters: the other hatches can answer too
    go("#s11-a1", w("Then") - 0.1);
    come("#s11-a2", w("reclient") - 0.25);
    row(2, w("reclient") + 0.1);
    const o = w("open") - 0.25;
    off([g("signs"), $("#s11-c1")], w("reclient") - 0.1, 0.25);
    tl.fromTo($("#s11-call"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.5, ease: "power2.inOut" }, o + 0.1);
    k.rise($("#s11-c2"), o + 0.4, { y: 6, dur: 0.35 });
    [["#s11-sh2", "#s11-s2", w("any") - 0.15], ["#s11-sh3", "#s11-s3", w("company") - 0.05]].forEach(([s, t, at]) => {
      tl.fromTo($(s), { y: 0 }, { y: -336, duration: 0.75, ease: "power2.inOut" }, at);
      tl.fromTo($(s + " path:last-child"), { opacity: 1 }, { opacity: 0, duration: 0.08, ease: "none", immediateRender: false }, at + 0.43);   // its handle, before it passes behind the awning
      k.rise($(t), at + 0.3, { y: 6, dur: 0.35 });
    });
    // the piece is there: its label is the blue one
    [["one1", w("already") + 0.15], ["one2", w("answer") - 0.05], ["one3", w("answer") + 0.1]].forEach(([key, at]) => {
      tl.fromTo(g(key), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power2.out" }, at);
    });
    // Siso asks for itself
    go("#s11-a2", w("Now") - 0.1);
    off($("#s11-bp"), w("build") - 0.2);
    tl.fromTo($("#s11-a3"), { x: 0 }, { x: +$("#s11-a3").dataset.by, duration: 0.9, ease: "power2.inOut" }, w("build") - 0.15);
    tl.fromTo(g("was"), { opacity: 0 }, { opacity: 0.6, duration: 0.4, ease: "none" }, w("build") + 0.1);
    k.fade($("#s11-siso"), w("Siso") - 0.1, 0.25);
    row(3, w("Siso") + 0.1);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("goma"), vol: 0.16 }, { name: "tick", at: ctx.word("reclient"), vol: 0.16 }, { name: "page", at: ctx.word("any") - 0.1, vol: 0.2 }, { name: "seal", at: ctx.word("Siso") + 0.1, vol: 0.22 }];
  },
};
