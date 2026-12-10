// 06 · Journeys. A guided journey running live on 10 Dec 2026: "Cities by the water", stop 1
// (New York City, journey-1) and stop 2 (Tokyo, journey-2), with the app's journey bar at the
// foot of the map ("1 / 6", then "2 / 6"). The margin lists the four journeys and their stop
// counts (index @211595 `Re`) on "Four"; "Cities by the water" lights on its words and the
// bar gets a ring; on "six" its six stops list in order (`Re[2].placeIds`), and the screen
// moves on to stop 2.

import { M, COL, still, CALLOUT_CSS } from "./_kit.mjs";

const CROP = { x: 456, y: 290, w: 1144, h: 650 };

export default {
  id: "06",
  css: CALLOUT_CSS("s06") + `
#s06 .im1 { opacity: 0; }
#s06 .jl { position: absolute; left: ${COL}px; top: 236px; }
#s06 .jl .hd { font: 400 18px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); white-space: nowrap; margin-bottom: 22px; }
#s06 .jl .j { display: flex; justify-content: space-between; width: 440px; font: italic var(--serif-w) 29px/1.25 var(--serif); color: var(--ink2); white-space: nowrap; margin-bottom: 6px; }
#s06 .jl .j span { font: 400 18px/1.9 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); font-style: normal; }
#s06 .jl .j { position: relative; }
#s06 .jl .j .hl { position: absolute; left: 0; top: 0; color: var(--link); font-style: italic; opacity: 0; }
#s06 .stops { position: absolute; left: ${COL}px; top: 520px; }
#s06 .stops div { font: 400 18px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink2); white-space: nowrap; margin-bottom: 16px; }
#s06 .stops div b { display: inline-block; width: 34px; font-weight: 500; color: var(--link); }
`,
  html(ctx) {
    const m = still(ctx, ["journey-1", "journey-2"], CROP, M, { id: "s06-m" });
    const X = m.X, Y = m.Y;
    const J = [["Shaped by nature", 6], ["Stories in stone", 6], ["Cities by the water", 6], ["A living world", 5]];
    const stops = ["New York City", "Tokyo", "Sydney", "Cape Town", "Reykjavík", "Venice"];
    return `${ctx.fig(4, "GUIDED JOURNEYS · LIVE")}
${m.html}
<svg class="callouts onimg" viewBox="0 0 1920 1080" width="1920" height="1080" style="position:absolute;left:0;top:0">
  <rect pathLength="100" class="cl" id="s06-c1" x="${X(828)}" y="${Y(872)}" width="${X(1228) - X(828)}" height="${Y(940) - Y(872) - 2}" rx="16"/>
</svg>
<div class="jl" id="s06-jl">
  <div class="hd" id="s06-hd">FOUR GUIDED JOURNEYS</div>
  ${J.map(([n, c], i) => `<div class="j" id="s06-j${i}">${i === 2 ? `<i class="hl" id="s06-j2h">${n}</i>` : ""}${n}<span>${c} STOPS</span></div>`).join("\n  ")}
</div>
<div class="stops" id="s06-st">
  ${stops.map((n, i) => `<div id="s06-s${i}"><b>${i + 1}</b>${n}</div>`).join("\n  ")}
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (id) => document.getElementById(id);
    tl.fromTo($("s06-m"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    tl.fromTo($("s06-m-cam"), { scale: 1.03, transformOrigin: "50% 60%" }, { scale: 1, duration: T, ease: "none" }, S);
    k.rise($("s06-hd"), S + 0.2, { y: 8, dur: 0.5 });
    k.rise([$("s06-j0"), $("s06-j1"), $("s06-j2"), $("s06-j3")], k.word(seg, "Four") - 0.05, { y: 10, dur: 0.45, stagger: 0.12 });
    const cw = k.word(seg, "Cities") - 0.1;
    tl.fromTo($("s06-j2h"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, cw);
    k.draw([$("s06-c1")], cw, 0.5, 0, "power2.out");
    const six = k.word(seg, "six") - 0.1;
    k.rise([0, 1, 2, 3, 4, 5].map((i) => $("s06-s" + i)), six, { y: 8, dur: 0.4, stagger: 0.1 });
    // the journey moves on to stop 2 (Tokyo, "2 / 6") once the line has named its ends
    const on = k.word(seg, "Venice") + 0.35;
    tl.fromTo($("s06-m-i1"), { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "power1.inOut" }, on);
  },
};
