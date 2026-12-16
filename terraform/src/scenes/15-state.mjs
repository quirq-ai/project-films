// 15 · Write it down, or build it twice. Night. The cloud of frame 02, and the three things stand
// on it for real. On the left, where the file was, a page with nothing on it. If that is all
// Terraform knows, it asks for all three again: dashed copies beside the solid ones. So the lamp
// goes on and the three are written down.

import { SIGN } from "../../assets/plates/src/plot-geo.mjs";
import { bucket, bulb, drum, lamp, page } from "../../assets/plates/src/shapes.mjs";
import { STRIP, art, artCss, cardCss, g, strip, stripCss } from "./_art.mjs";

const L = { x: 120, y: 282, w: 664, h: 576 }, HEAD = 92, RH = 156, MID = 264;
const top = (i) => L.y + HEAD + 8 + RH * i;
const ROWS = [["db", "the database", "aws_db_instance.shop"], ["photos", "the photos", "aws_s3_bucket.photos"], ["pw", "the password", "random_password.db"]];

export default {
  id: "15",
  css: `${artCss("#s15")}${stripCss("#s15")}${cardCss("#s15", { font: 29, lh: 44, pad: 13, padX: 36 })}
#s15 .glow { position: absolute; left: ${L.x + 20}px; top: 250px; width: ${L.w - 6}px; height: ${L.h + 20}px; background: radial-gradient(70% 78% at 50% 0%, color-mix(in oklab, var(--ink) 17%, transparent), transparent 100%); clip-path: polygon(27% 0, 73% 0, 100% 100%, 0 100%); }
#s15 .nm { position: absolute; left: 386px; font: var(--display-w) 50px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s15 .nm.p { color: var(--link); }
#s15 .md { position: absolute; left: 388px; font: 400 23px/1 "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; }
#s15 .fn15 { position: absolute; left: 172px; top: ${L.y + 34}px; font: 500 27px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s15 .ts { position: absolute; left: 480px; top: ${L.y + 16}px; width: 280px; text-align: right; font: var(--display-w) 64px/1 var(--display); color: var(--link); white-space: nowrap; }
#s15 .lb { position: absolute; width: 300px; text-align: center; font: var(--display-w) 46px/1 var(--display); color: var(--ink); }
#s15 .lb.p { color: var(--link); }
#s15 .pln { left: 900px; top: 276px; width: 850px; height: 70px; }
#s15 .ag { position: absolute; left: 904px; top: 226px; width: 850px; font: italic var(--serif-w) 34px/1 var(--serif); color: var(--link); white-space: nowrap; }
`,
  html(ctx) {
    return `${ctx.fig(10, "EXAMPLE, FROM THE SOURCE")}
<div class="pw" id="s15-pw">${ctx.plate("plot")}</div>
${strip("s15-again", SIGN.x + 20, SIGN.y - 46, SIGN.cw, { state: "plan" })}
${strip("s15-strip", SIGN.x, SIGN.y, SIGN.cw, { state: "made", dots: true })}
<div class="lb" id="s15-l0" style="left:818px;top:392px">the database</div>
<div class="lb" id="s15-l1" style="left:1046px;top:392px">the photos</div>
<div class="lb p" id="s15-l2" style="left:1383px;top:392px">the password</div>
${art("s15-art", [
      g("page", page(L.x, L.y, L.w, L.h, [1, 2].map((i) => top(i)), { head: HEAD })),
      g("lamp", lamp(L.x + L.w / 2 + 14, 212, 250, L.y)), g("bulb", bulb(L.x + L.w / 2 + 14, 212, 250)),
      g("e-db", drum(MID, top(0) + RH - 20, 102, 116)), g("e-photos", bucket(MID, top(1) + RH - 22, 100)),
    ])}
<div class="glow" id="s15-glow"></div>
${strip("s15-e-pw", MID - STRIP(10.5).w / 2, top(2) + 66, 10.5, { state: "made", dots: true })}
${ROWS.map(([id, name, code], i) => `<div class="nm${id === "pw" ? " p" : ""}" id="s15-n${i}" style="top:${top(i) + 42}px">${name}</div><div class="md" id="s15-m${i}" style="top:${top(i) + 102}px">${code}</div>`).join("")}
<div class="fn15" id="s15-fn">terraform.tfstate</div>
<div class="ts" id="s15-ts">the state</div>
<div class="ag" id="s15-ag">with nothing written down, the next plan says</div>
<div class="term pln" id="s15-pln"><div class="body"><div class="ln">Plan: <span class="hl">3 to add<u id="s15-u"></u></span>, 0 to change, 0 to destroy.</div></div></div>`;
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
    for (const x of ["drumP", "pailP"]) K(x).style.display = "none";
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    G("cloud", S + 0.02, 0.8, 0.6); G("pegs", S + 0.5, 0.4, 0.5);
    G("page", S + 0.1, 0.7, 0.5); G("lamp", S + 0.4, 0.5, 0.4);
    // all three exist
    const t = w("All") - 0.05;
    G("drumB", t, 0.7, 0.8); G("pailB", t + 0.2, 0.7, 0.8); G("posts", t + 0.35, 0.3, 0.2);
    tl.fromTo($("#s15-strip"), { opacity: 0, clipPath: "inset(-20% 100% -20% -2%)" }, { opacity: 1, clipPath: "inset(-20% -2% -20% -2%)", duration: 0.5, ease: "power2.inOut" }, t + 0.45);
    [0, 1, 2].forEach((i) => k.rise($("#s15-l" + i), t + 0.1 + i * 0.2, { y: 10, dur: 0.4 }));
    k.counter(w("three") - 0.05, "BUILT", 3, 0.3);
    // forgotten: all three are asked for again, beside the ones that stand there
    const f = w("forgot") - 0.1, labels = [0, 1, 2].map((i) => $("#s15-l" + i)), solid = [K("drumB"), K("pailB"), K("posts"), $("#s15-strip")];
    tl.fromTo([...labels, ...solid], { opacity: 1 }, { opacity: 0.2, duration: 0.5, ease: "power1.inOut", immediateRender: false }, f);
    k.fade($("#s15-ag"), f + 0.3, 0.4);
    tl.fromTo($("#s15-pln"), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, w("next") - 0.1);
    const a = w("three", 1) - 0.1;
    G("againD", a, 0.6, 0.3); G("againP", a + 0.1, 0.6, 0.3);
    tl.fromTo($("#s15-again"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, a + 0.2);
    k.strike($("#s15-u"), a, 0.45, 0);
    // so it writes them down
    const b = w("writes") - 0.15;
    const ghosts = [K("againD"), K("againP"), $("#s15-again")];
    tl.fromTo(ghosts, { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none", immediateRender: false }, b - 0.1);
    tl.fromTo([$("#s15-ag"), $("#s15-pln")], { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "none", immediateRender: false }, b - 0.1);
    tl.fromTo([...labels, ...solid], { opacity: 0.2 }, { opacity: 1, duration: 0.5, ease: "power1.inOut", immediateRender: false }, b);
    k.fade($("#s15-glow"), b - 0.05, 0.5); k.fade(K("bulb"), b - 0.1, 0.15);
    const rows = [b + 0.05, w("everything") - 0.05, w("made") - 0.15];
    ["e-db", "e-photos"].forEach((i, n) => G(i, rows[n], 0.5, 0.6));
    k.fade($("#s15-e-pw"), rows[2], 0.3);
    rows.forEach((r, i) => {
      for (const j of ["n", "m"]) tl.fromTo($("#s15-" + j + i), { clipPath: "inset(-20% 100% -30% -2%)" }, { clipPath: "inset(-20% -2% -30% -2%)", duration: 0.45, ease: "power1.inOut" }, r + (j === "m" ? 0.15 : 0));
    });
    k.rise($("#s15-fn"), w("one") - 0.1, { y: 8, dur: 0.4 });
    k.rise($("#s15-ts"), w("called") - 0.1, { y: 12, dur: 0.45 });
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("three"), vol: 0.18 },
      { name: "page", at: ctx.word("forgot"), vol: 0.18 },
      { name: "pencil", at: ctx.word("writes"), vol: 0.22 },
      { name: "pencil", at: ctx.word("everything"), vol: 0.18 },
      { name: "pencil", at: ctx.word("made"), vol: 0.18 },
      { name: "seal", at: ctx.word("state"), vol: 0.24 },
    ];
  },
};
