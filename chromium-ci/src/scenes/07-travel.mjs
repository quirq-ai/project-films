// 07 · The rules travel with the code. The twelve public jobs that tested the fix, each with a copy of
// the whole trunk and the lime layer in it. One of them shows where it looked up what to test: in
// its own copy. Then the right half of every copy lights up at once.

import { act } from "./_act.mjs";
import { AT, fixSheet, mini, MINI, trunk, trunkCss, WAIT } from "./_trunk.mjs";

const JOBS12 = ["win-rel", "mac-rel", "linux-rel", "android-x64-rel", "android-x86-rel", "android-arm64-rel", "linux-chromeos-rel", "mac-gpu-rel", "linux_chromium_|asan_rel_ng", "linux_chromium_|tsan_rel_ng", "android-desktop-|x64-rel", "fuchsia-x64-|cast-receiver-rel"];
const W = 178, H = (W * MINI.h) / MINI.w, PX = 191, PY = 155;
const at = (i) => ({ x: 1061 + (i % 4) * PX, y: 200 + Math.floor(i / 4) * PY });
const ONE = 1; // mac-rel
export default {
  id: "07",
  css: `${trunkCss("#s07")}
#s07 .nm { position: absolute; width: ${W + 12}px; text-align: center; font: 500 16px/1.08 "JetBrains Mono", monospace; color: var(--ink2); white-space: pre; letter-spacing: -.2px; }
#s07 .mn .glow { fill: none; stroke: var(--link); stroke-width: 5; }
#s07 .slip { position: absolute; left: 0; top: 0; width: 30px; height: 11px; border: 2px solid #1c1b18; border-radius: 6px 0 0 6px; background: var(--fix); box-sizing: border-box; }
#s07 .one { stroke-width: 3.4; }
#s07 #s07-q { left: 120px; top: 706px; font-size: 35px; }
#s07 #s07-path { left: 120px; top: 757px; font-size: 21px; color: var(--ink); font-weight: 700; letter-spacing: -.1px; }
#s07 #s07-n { left: 120px; top: 806px; font-size: 35px; }
#s07 #s07-big { left: 1132px; top: 705px; font-size: 76px; line-height: .98; }
#s07 #s07-sm { left: 120px; top: 862px; font-size: 16.5px; }
`,
  html(ctx) {
    return `${ctx.fig(6, "THE 12 PUBLIC JOBS THAT TESTED IT")}
${trunk(ctx, "s07", { tag: "MAIN", n: 30, rings: ["jobs"] })}
${JOBS12.map((n, i) => `${mini(`s07-m${i}`, { ...at(i), w: W }).replace("</svg></div>", `<rect class="glow" id="s07-g${i}" x="121" y="10" width="112" height="132" rx="6"/></svg></div>`)}<div class="nm" id="s07-t${i}" style="left:${at(i).x - 6}px;top:${at(i).y + H + 5}px">${n.replace("|", "\n")}</div>`).join("")}
<svg class="wire"><rect id="s07-rg-all" style="stroke-width:5;stroke-dasharray:none;stroke-dashoffset:0" x="${AT.x + 396}" y="${AT.y + 26}" width="384" height="434" rx="12"/><rect pathLength="100" class="one" id="s07-one" x="${at(ONE).x - 7}" y="${at(ONE).y - 4}" width="${W + 14}" height="${H + 30}" rx="9"/></svg>
${JOBS12.map((_, i) => `<div class="slip" id="s07-p${i}"></div>`).join("")}
<div class="say" id="s07-q">what mac-rel has to test, it read in its own copy:</div>
<div class="lab" id="s07-path">infra/config/generated/builders/try/mac-rel/targets/chromium.mac.json</div>
<div class="say" id="s07-n">96 sets of tests, by name</div>
<div class="word" id="s07-big">the rules travel<br>with the code</div>
<div class="lab" id="s07-sm">THE PROGRAMS THAT CARRY THE RULES OUT ARE KEPT ELSEWHERE.</div>
${fixSheet("s07-fix", { x: WAIT.x, y: WAIT.jobs })}`;
  },
  motion: act(({ S, T, k, w, tw, hold, show, gone, rise, hop, mid, line, fig, $, $$, G }) => {
    fig();
    gone("#s07-rg-jobs", S + 0.2, 0.4);
    // twelve copies leave the trunk
    G.at.forEach(([x, y], i) => {
      const t = w("gets") - 0.25 + i * 0.1;
      tw("#s07-m" + i, { x: 420 - x, y: 350 - y, scale: 2.4, opacity: 0 }, { x: 0, y: 0, scale: 1, opacity: 1 }, t, 0.7, "power3.out", { transformOrigin: "50% 50%" });
      show("#s07-t" + i, t + 0.45, 0.3);
      hold("#s07-g" + i, { opacity: 0 });
      // and the fix goes into each of them
      const f = w("plus") - 0.1 + i * 0.055;
      tw("#s07-p" + i, { x: 968, y: 430, opacity: 0, scale: 1.6 }, { x: 968, y: 430, opacity: 1, scale: 1.4 }, f, 0.08, "none");
      tw("#s07-p" + i, { x: 968, y: 430, scale: 1.4 }, { x: x + 30, y: y + 58, scale: 1 }, f + 0.08, 0.5, "power2.inOut");
      tw("#s07-p" + i, { opacity: 1 }, { opacity: 0 }, f + 0.56, 0.08, "none");
      tw("#s07-m" + i + "-f", { opacity: 0 }, { opacity: 1 }, f + 0.52, 0.1, "none");
    });
    hop("#s07-fix", w("fix") - 0.05, 1.08);
    // one of them, asked what to test
    line("#s07-one", w("What") - 0.1, 0.6);
    rise("#s07-q", w("What", 1) - 0.1, 14);
    tw("#s07-path", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 -1% 0 0)" }, w("looks") - 0.1, 0.9, "power1.inOut");
    tw("#s07-m1-r", { opacity: 1 }, { opacity: 0.25 }, w("looks") - 0.1, 0.16, "none");
    tw("#s07-m1-r", { opacity: 0.25 }, { opacity: 1 }, w("looks") + 0.06, 0.4, "none");
    rise("#s07-n", w("same") + 0.1, 12);
    // so the rules are wherever the code is
    const r = w("rules") - 0.1;
    gone("#s07-one", r - 0.1, 0.3);
    for (let i = 0; i < 12; i++) tw("#s07-g" + i, { opacity: 0 }, { opacity: 1 }, r + i * 0.05, 0.25, "none");
    tw("#s07-rg-all", { opacity: 0 }, { opacity: 1 }, r, 0.3, "none");
    rise("#s07-big", r, 24, 0.6);
    show("#s07-sm", w("test") + 0.5, 0.5);
  }, { at: JOBS12.map((_, i) => [at(i).x, at(i).y]) }),
  sfx(ctx) {
    return [
      ...[0, 4, 8].map((i) => ({ name: "page", at: ctx.word("gets") - 0.2 + i * 0.1, vol: 0.12 })),
      { name: "tick", at: ctx.word("plus") + 0.45, vol: 0.2 },
      { name: "keys", at: ctx.word("looks") - 0.1, vol: 0.16 },
      { name: "bell", at: ctx.word("rules"), vol: 0.1 },
    ];
  },
};
