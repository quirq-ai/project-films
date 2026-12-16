// 16 · Same file, no changes. The picture of frame 10 again, at night: the same three things asked
// for, the same page, and now every line of it is written. The command is typed again under the
// answer it gave the first time, and this time it says no changes.

import { STRIP, bar, strip, typed } from "./_art.mjs";
import { ROWS, records, recordsCss, rowY, so } from "./_records.mjs";

const LX = 800;
export default {
  id: "16",
  css: `${recordsCss("#s16")}
#s16 .run { top: 706px; height: 158px; }
#s16 .run .body { font-size: 26px; line-height: 46px; padding: 10px 30px; }
#s16 .run .ln, #s16 .run .hl { height: 46px; }
#s16 .r1 { left: 120px; width: 700px; }
#s16 .r2 { left: 846px; width: 954px; }
#s16 .ad { position: absolute; left: ${LX + 204}px; font: 400 23px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s16 .so { left: 1392px; gap: 22px; font-size: 40px; }
`,
  html(ctx) {
    const cmd = (id) => `<div class="ln"><span class="ps">$ </span><span class="hl">${typed(id, "terraform plan")}<u id="${id}-u"></u></span></div>`;
    return `${ctx.fig(11, "EXAMPLE, FROM THE SOURCE")}
${records("s16", { built: true })}
${strip("s16-epw", LX + 118 - STRIP(8.4).w / 2, rowY(2) + 54, 8.4, { state: "made", dots: true })}
${ROWS.map(([, , code], i) => `<div class="ad" id="s16-a${i}" style="top:${rowY(i) + 51}px">${code}</div>`).join("")}
${[0, 1, 2].map((i) => so("s16", i, "=", "nothing to do")).join("")}
<div class="term run r1" id="s16-r1">${bar("THE FIRST TIME")}<div class="body">${cmd("s16-c1")}<div class="ln q">Plan: 3 to add, 0 to change, 0 to destroy.</div></div></div>
<div class="term run r2" id="s16-r2">${bar("NOW")}<div class="body">${cmd("s16-c2")}<div class="ln" id="s16-l2"><span class="hl">No changes.<u id="s16-u"></u></span> Your infrastructure matches the configuration.</div></div></div>`;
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
    tl.fromTo($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, S + 0.1);
    // the picture has been seen: it comes up at once
    G("page", S + 0.05, 0.6, 0.5);
    for (const i of ["h1", "h2", "h3"]) k.fade($("#s16-" + i), S + 0.1, 0.35);
    ["db", "photos", "pw"].forEach((i, n) => {
      const t = S + 0.1 + n * 0.08;
      k.fade($("#s16-n-" + i), t, 0.35); k.fade($("#s16-m-" + i), t + 0.05, 0.35);
      if (i !== "pw") { G("i-" + i, t, 0.5, 0.3); G("e-" + i, t + 0.35, 0.5, 0.5); } else { k.fade($("#s16-pw"), t, 0.35); k.fade($("#s16-epw"), t + 0.4, 0.35); }
      k.fade($("#s16-a" + n), t + 0.45, 0.35);
    });
    tl.fromTo($("#s16-r1"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, S + 0.25);
    tl.fromTo($("#s16-r2"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }, S + 0.4);
    for (const i of ["a0", "a1", "a2"]) tl.fromTo($("#s16-" + i), { color: "var(--ink2)" }, { color: "var(--ink)", duration: 0.3, ease: "none", immediateRender: false }, w("record") - 0.2);
    // the same words, typed again
    k.pulseMeter(w("nothing") - 0.2, 1.4);
    k.typeOn($("#s16-c2"), w("run") - 0.1, 0.9);
    for (const c of ["c1", "c2"]) k.strike($("#s16-" + c + "-u"), w("Same") - 0.05, 0.45, 0);
    // another answer
    tl.fromTo($("#s16-l2"), { opacity: 0 }, { opacity: 1, duration: 0.08, ease: "none" }, w("no") - 0.1);
    k.strike($("#s16-u"), w("changes") - 0.1, 0.45, 0);
    [0, 1, 2].forEach((i) => {
      const t = w("All") - 0.05 + i * 0.28;
      k.fade($("#s16-p" + i), S + 0.3 + i * 0.08, 0.35);
      tl.fromTo($("#s16-p" + i), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, t);
      k.pop($("#s16-s" + i), t, { from: 0.7, dur: 0.4 });
    });
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("run"), vol: 0.22 },
      { name: "seal", at: ctx.word("changes"), vol: 0.22 },
      { name: "tick", at: ctx.word("All"), vol: 0.17 },
      { name: "tick", at: ctx.word("All") + 0.28, vol: 0.17 },
      { name: "tick", at: ctx.word("All") + 0.56, vol: 0.17 },
    ];
  },
};
