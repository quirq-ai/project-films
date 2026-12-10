// 09 · The studio (night). The live studio at dusk (studio-night.mp4, the Heart song playing,
// camera still): six parts, each one bar of sixteen steps (studio.js:9-16, song.js:6-11), the
// melody's rows the key's scale so every square is in key (README:67-70), and the Link button
// that copies a link to the song, #s= and 56 characters (README:82, song.js:270-273).
// Numbered marks land on the panel on the narrator's words, each with its line on the right.

import { clip, CLIP_CSS } from "./_clip.mjs";

const CROP = { x: 0, y: 0, w: 1280, h: 700 };
const M = { x: 120, y: 215, w: 1180 };

export default {
  id: "09",
  css: `${CLIP_CSS}
#s09 .legend { position: absolute; left: 1360px; top: 262px; width: 440px; }
#s09 .item { display: grid; grid-template-columns: 52px 1fr; column-gap: 14px; margin-bottom: 34px; }
#s09 .num { width: 38px; height: 38px; border-radius: 50%; border: 2px solid var(--link); display: flex; align-items: center; justify-content: center; font: 500 19px/1 "JetBrains Mono", monospace; color: var(--link); }
#s09 .item b { display: block; font: 500 20px/1.2 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--ink); margin: 6px 0 8px; }
#s09 .item span { display: block; font: italic var(--serif-w) 27px/1.25 var(--serif); color: var(--ink2); }
#s09 .item code { font: 400 21px/1.25 "JetBrains Mono", monospace; font-style: normal; color: var(--link); }
.over .badge { position: absolute; width: 34px; height: 34px; margin: -17px 0 0 -17px; border-radius: 50%; background: var(--surface); border: 2px solid var(--link); display: flex; align-items: center; justify-content: center; font: 500 17px/1 "JetBrains Mono", monospace; color: var(--link); box-shadow: 0 6px 16px -6px rgba(0, 0, 0, 0.5); }
`,
  html(ctx) {
    const c = clip(ctx, { id: "s09", file: "studio-night.mp4", CROP, M });
    const item = (n, title, line) => `<div class="item" id="s09-i${n}"><div class="num">${n}</div><div><b>${title}</b><span>${line}</span></div></div>`;
    return `${ctx.fig(5, "THE STUDIO · LIVE, 10 DEC 2026")}
<div class="cam" id="s09-cam">
  ${c.frame}
  <div class="legend">
    ${item(1, "SIX PARTS", "chords, melody, bass, heart, clap and hats")}
    ${item(2, "SIXTEEN STEPS", "one bar each, looped under four chords")}
    ${item(3, "ALL IN KEY", "every row is a note in the key")}
    ${item(4, "SHARE A LINK", `the song in <code>#s=</code> and 56 characters`)}
  </div>
</div>`;
  },
  extra(ctx) {
    const c = clip(ctx, { id: "s09", file: "studio-night.mp4", CROP, M });
    const X = c.X, Y = c.Y;
    // 1: a bracket down the part names; 2: a dimension under the hats row; 3: a box round the
    // melody grid; 4: a ring round the Link button (all in capture pixels from the panel)
    const b1 = `M${X(818)} ${Y(126)}L${X(812)} ${Y(126)}L${X(812)} ${Y(504)}L${X(818)} ${Y(504)}`;
    const d2 = `M${X(889)} ${Y(517)}L${X(1217)} ${Y(517)}M${X(889)} ${Y(511)}L${X(889)} ${Y(523)}M${X(1217)} ${Y(511)}L${X(1217)} ${Y(523)}`;
    const r3 = `M${X(884)} ${Y(155)}L${X(1222)} ${Y(155)}L${X(1222)} ${Y(323)}L${X(884)} ${Y(323)}Z`;
    const svg = `<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <g class="halo"><path pathLength="100" id="s09-h1" d="${b1}"/><path pathLength="100" id="s09-h3" d="${r3}"/><circle pathLength="100" id="s09-h4" cx="${X(1196)}" cy="${Y(90)}" r="19"/></g>
  <path pathLength="100" id="s09-k1" d="${b1}"/>
  <path pathLength="100" id="s09-k2" d="${d2}"/>
  <path pathLength="100" id="s09-k3" d="${r3}"/>
  <circle pathLength="100" id="s09-k4" cx="${X(1196)}" cy="${Y(90)}" r="19"/>
</svg>`;
    const badge = (n, x, y) => `<div class="badge" id="s09-b${n}" style="left:${x}px;top:${y}px">${n}</div>`;
    return `${c.video}
${c.over(`${svg}${badge(1, X(812) - 30, Y(315))}${badge(2, X(1053), Y(517) + 30)}${badge(3, X(1222) + 2, Y(155) - 2)}${badge(4, X(1196) - 34, Y(90) - 26)}`)}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const byId = (i) => document.getElementById(i);
    const cams = [$("#s09-cam"), byId("s09-vcam"), byId("s09-ocam")].filter(Boolean);
    tl.fromTo(cams, { scale: 1.035, y: 14 }, { scale: 1, y: 0, duration: 1.1, ease: "expo.out" }, S);
    tl.fromTo(cams, { scale: 1 }, { scale: 1.01, duration: T - 1.1, ease: "none", immediateRender: false }, S + 1.1);
    tl.fromTo($("#s09-frame"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, S);
    tl.fromTo(byId("s09-win"), { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, S + 0.02);
    const at = [k.word(seg, "six"), k.word(seg, "sixteen"), k.word(seg, "key"), k.word(seg, "link")].map((t) => t - 0.2);
    at.forEach((t, i) => {
      const n = i + 1;
      k.draw([byId("s09-h" + n), byId("s09-k" + n)].filter(Boolean), t, 0.55, 0, "power2.inOut");
      tl.fromTo(byId("s09-b" + n), { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(2)" }, t + 0.15);
      k.rise($("#s09-i" + n), t + 0.1, { y: 14 });
    });
  },
  sfx(ctx) {
    return ["six", "sixteen", "key", "link"].map((w) => ({ name: "tick", at: ctx.word(w) - 0.05, vol: 0.13 }));
  },
};
