// 06 · The file becomes a map. The three blocks lie on a blank survey sheet. A rule runs down the
// file and finds its one mention. Then each block goes to a place of its own, the ground comes up
// under them, and the mention is the arrow. The two that need nothing get a flag with a 1, the
// database a flag with a 2.

import { DRUM, PAIL, PW } from "../../assets/plates/src/map-geo.mjs";
import { STRIP, artCss, strip, stripCss } from "./_art.mjs";
import { block } from "./_file.mjs";
import { mapCss, mapFlags, mapNames } from "./_map.mjs";

const B = { x: 620, w: 680, y: 250 }; // the file on the blank sheet
const mid = { db: [DRUM[0], DRUM[1] - DRUM[3] / 2], photos: [PAIL[0], PAIL[1] - 66], pw: [PW.x + STRIP(PW.cw).w / 2, PW.y + 16] };

export default {
  id: "06",
  css: `${artCss("#s06")}${stripCss("#s06")}${mapCss("#s06")}
#s06 .bk { position: absolute; left: ${B.x}px; width: ${B.w}px; padding: 12px 26px; border: 2px solid var(--ink); border-radius: 12px; background: var(--surface); font: 400 27px/42px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); box-shadow: 0 18px 40px -22px rgba(28,27,24,.45); }
#s06 .bk .ln { height: 42px; white-space: pre; }
#s06 .bk.p { border-color: var(--link); }
#s06 .scan { position: absolute; left: ${B.x - 40}px; top: 0; width: ${B.w + 80}px; height: 3px; background: var(--link); border-radius: 2px; }
#s06 .ring { position: absolute; height: 42px; border: 3.2px solid var(--link); border-radius: 9px; }
#s06 .ct { position: absolute; left: 1096px; top: 706px; width: 628px; text-align: center; }
#s06 .ct b { display: block; font: var(--display-w) 44px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s06 .ct em { display: block; margin-top: 14px; font: 400 21px/1 "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; font-variant-ligatures: none; }
#s06 .ct u { display: block; width: 120px; height: 1.6px; margin: 16px auto 0; background: var(--ink2); }
`,
  html(ctx) {
    const ys = { db: B.y, photos: B.y + 214, pw: B.y + 300 };
    const b = (key, cls = "") => `<div class="bk ${cls}" id="s06-b-${key}" style="top:${ys[key]}px" data-to="${mid[key].join(",")}" data-layout-allow-overlap>${block(key)}</div>`;
    return `<div class="pw" id="s06-pw">${ctx.plate("map")}</div>
${ctx.fig(3, "EXAMPLE, FROM THE SOURCE")}
${strip("s06-strip", PW.x, PW.y, PW.cw, { state: "plan" })}
${mapNames("s06")}
${mapFlags("s06")}
<div class="nt l" id="s06-needs" style="left:828px;top:404px">needs</div>
<div class="nt" id="s06-n1" style="left:300px;top:464px">needs nothing</div>
<div class="nt" id="s06-n2" style="left:588px;top:752px">needs nothing</div>
<div class="nt" id="s06-n3" style="left:1544px;top:498px">waits</div>
<div class="ct" id="s06-ct"><b>Terraform calls it a graph</b><u></u><em>"aws_db_instance.shop" -&gt; "random_password.db"</em></div>
${b("db")}${b("photos")}${b("pw", "p")}
<div class="ring" id="s06-ring" style="left:${B.x + 28 + 13 * 16.2 - 7}px;top:${B.y + 14 + 2 * 42}px;width:${18 * 16.2 + 12}px"></div>
<div class="scan" id="s06-scan"></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), w = (x, n) => k.word(seg, x, n);
    const G = (key, at, dur = 0.7, spread = 0.5) => {
      const g = el.querySelector(".K-" + key);
      k.draw(Array.from(g.querySelectorAll("path,rect,circle,line,ellipse")), at, dur, spread);
      tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, at);
      const pf = g.querySelectorAll(".pf");
      if (pf.length) tl.fromTo(pf, { fillOpacity: 0 }, { fillOpacity: 1, duration: dur * 0.6, ease: "none" }, at + dur * 0.5);
    };
    for (const x of ["pailB", "drumB", "rose"]) if (x !== "rose") el.querySelector(".K-" + x).style.display = "none";
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    G("sheet", S + 0.02, 0.5, 0);
    G("border", S + 0.1, 0.8, 0.2);
    const keys = ["db", "photos", "pw"];
    keys.forEach((i, n) => tl.fromTo($("#s06-b-" + i), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }, S + 0.06 + n * 0.08));
    // every mention: a rule runs down the file, and there is one
    const a = w("every") - 0.15;
    tl.fromTo($("#s06-scan"), { y: 244, opacity: 0 }, { y: 244, opacity: 1, duration: 0.12, ease: "none" }, a);
    tl.fromTo($("#s06-scan"), { y: 244 }, { y: 748, duration: 1.35, ease: "power1.inOut", immediateRender: false }, a + 0.05);
    tl.fromTo($("#s06-scan"), { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none", immediateRender: false }, a + 1.4);
    tl.fromTo($("#s06-ring"), { opacity: 0, scale: 1.12 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power3.out" }, w("mention") - 0.1);
    // the file becomes a map
    const t = w("becomes") - 0.1;
    tl.fromTo($("#s06-ring"), { opacity: 1 }, { opacity: 0, duration: 0.15, ease: "none", immediateRender: false }, t - 0.05);
    keys.forEach((i, n) => {
      const b = $("#s06-b-" + i), [x, y] = b.dataset.to.split(",").map(Number), cx = b.offsetLeft + b.offsetWidth / 2, cy = b.offsetTop + b.offsetHeight / 2;
      tl.fromTo(b, { x: 0, scale: 1 }, { x: x - cx, scale: 0.3, duration: 0.75, ease: "power3.inOut", immediateRender: false }, t + n * 0.06);
      tl.fromTo(b, { y: 0 }, { y: y - cy, duration: 0.75, ease: "power2.inOut", immediateRender: false }, t + n * 0.06);
      tl.fromTo(b, { opacity: 1 }, { opacity: 0, duration: 0.22, ease: "none", immediateRender: false }, t + 0.58 + n * 0.06);
    });
    G("ground", t - 0.1, 1.6, 0.8);
    G("cross", t + 0.4, 0.6, 0);
    G("rose", t + 0.3, 1.0, 0.5);
    ["pegPw", "pegPail", "pegDrum"].forEach((i) => G(i, t + 0.5, 0.5, 0.2));
    const land = t + 0.62;
    tl.fromTo($("#s06-strip"), { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, land);
    G("pailP", land, 0.6, 0.3); G("drumP", land, 0.6, 0.3);
    ["np", "nf", "nd"].forEach((i, n) => k.rise($("#s06-" + i), land + 0.1 + n * 0.06, { y: 10, dur: 0.45 }));
    G("arrow", w("needs") - 0.25, 0.8, 0);
    k.rise($("#s06-needs"), w("needs") - 0.05, { y: 8, dur: 0.4 });
    k.rise($("#s06-ct"), w("what", 1) + 0.15, { y: 12, dur: 0.5 });
    // what needs nothing starts together; the database waits
    k.rise($("#s06-n1"), w("nothing") - 0.25, { y: 8, dur: 0.4 });
    k.rise($("#s06-n2"), w("nothing") - 0.1, { y: 8, dur: 0.4 });
    const f = w("together") - 0.15;
    G("f1", f, 0.45, 0.3); G("f2", f, 0.45, 0.3);
    for (const i of [1, 2]) k.fade($("#s06-fn" + i), f + 0.3, 0.2);
    const z = w("waits") - 0.3;
    G("f3", z, 0.45, 0.3); k.fade($("#s06-fn3"), z + 0.3, 0.2);
    k.rise($("#s06-n3"), z, { y: 8, dur: 0.4 });
  },
  sfx(ctx) {
    return [
      { name: "pencil", at: ctx.word("every") - 0.1, vol: 0.14 },
      { name: "page", at: ctx.word("becomes"), vol: 0.26 },
      { name: "pencil", at: ctx.word("needs") - 0.2, vol: 0.18 },
      { name: "seal", at: ctx.word("together"), vol: 0.22 },
      { name: "tick", at: ctx.word("waits"), vol: 0.2 },
    ];
  },
};
