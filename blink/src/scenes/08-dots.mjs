// 08 · The far side. The list goes through the hatch, where Blink ends, and the rollers turn it into
// dots: the first word of the answer, dot by dot (lab/pictures.mjs), then the whole new picture. Then
// the camera steps back, and the click is run again 1,000 times slower on the lab's clock
// (lab/out.txt, part 2), with every step at its true place, the small ones too.

import { act } from "./_act.mjs";
import { CONTAINER, at, farIn, gloss, layoutIn, near, note, pageIn, paintIn, roll, shopCss, strip, styleIn, world } from "./_shop.mjs";

const p = "s08";
const ALL = strip(300);
const wx = (x) => Math.round(at(ALL, x)[0] * 10) / 10;
// [name, start in thousandths of a second, world x, row, how the label hangs on its line]
const STEPS = [
  ["style", "0.24", 1740, 0, "c"], ["layout", "0.29", 2900, 0, "c"], ["pre-paint", "0.70", 3530, 0, "c"], ["paint", "1.45", 4160, 0, "c"],
  ["layerize", "1.66", 4786, 1, "r"], ["commit", "1.76", 4900, 1, "l"], ["raster", "1.95", 5154, 0, "c"], ["activate, aggregate", "", 5420, 1, "x"], ["draw", "2.88", 5720, 0, "c"],
];
export default {
  id: "08",
  css: `${shopCss("#s08")}
#s08 .end { position: absolute; left: 4480px; width: 344px; top: 22px; text-align: right; }
#s08 .end b { display: block; font: var(--display-w) 100px/1 var(--display); color: var(--ink); }
#s08 .end i { display: block; margin-top: 4px; font: 500 19px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--ink2); }
#s08 .oth { position: absolute; left: 54px; top: 46px; font: 500 19px/1.5 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--ink2); }
#s08 .band { position: absolute; left: 0; width: 692px; overflow: hidden; }
#s08 .band img { width: 692px; }
#s08 .dots { position: absolute; inset: 0; transform-origin: 0 0; background: #fff; }
#s08 .tape { position: absolute; left: 258px; top: 420px; width: 136px; height: 24px; background: radial-gradient(circle, var(--link) 2.3px, transparent 2.9px) 0 0/8px 8px; }
#s08 .ov { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--ink2); stroke-width: 1.6; stroke-linecap: round; }
#s08 .step { position: absolute; font: 500 18px/24px "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s08 .step u { display: block; text-decoration: none; font-weight: 400; color: var(--muted); }
#s08 .step.c { transform: translateX(-50%); text-align: center; }
#s08 .step.r { transform: translateX(-100%); text-align: right; }
#s08 .pin { position: absolute; width: 14px; height: 14px; margin: -7px 0 0 -7px; border-radius: 50%; background: var(--link); }
#s08 .runner { position: absolute; left: 0; top: 474px; width: 20px; height: 20px; margin: -10px 0 0 -10px; border-radius: 50%; background: var(--link); box-shadow: 0 0 0 5px color-mix(in oklab, var(--link) 22%, transparent); }
#s08 .ms { position: absolute; left: 120px; top: 652px; font: var(--display-w) 210px/1 var(--display); color: var(--ink); font-variant-numeric: tabular-nums; }
#s08 .msl { position: absolute; left: 480px; top: 690px; font: italic var(--serif-w) 46px/1.18 var(--serif); color: var(--ink); white-space: nowrap; }
#s08 .msn { position: absolute; left: 482px; top: 816px; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 1.5px; color: var(--ink2); white-space: nowrap; }
#s08 .scr { position: absolute; left: 1472px; top: 650px; width: 300px; height: 225px; background: #fff; outline: 3px solid var(--ink); outline-offset: 9px; box-shadow: 0 0 0 9px var(--surface), 0 30px 60px -30px rgba(28,27,24,.6); overflow: hidden; }
#s08 .scr img { position: absolute; left: 0; top: 0; width: 300px; }
#s08 .see { position: absolute; right: 486px; top: 722px; text-align: right; font: italic var(--serif-w) 36px/1.15 var(--serif); color: var(--ink2); white-space: nowrap; }
`,
  html(ctx) {
    const band = (i) => `<div class="band" id="s08-d${i}" style="top:${i * 124}px;height:${i === 2 ? 132 : 124.5}px"><img src="${ctx.capture("dots.png")}" alt="" style="top:${-i * 124}px"></div>`;
    const rooms = {
      page: pageIn(ctx, p),
      style: gloss(p, "style") + styleIn(ctx, p),
      layout: gloss(p, "layout") + note("s08-sm", CONTAINER) + layoutIn(ctx, p),
      paint: gloss(p, "paint") + paintIn(ctx, p),
      far: `<div class="oth" id="s08-oth">ANOTHER PART<br>OF CHROME</div>` + gloss(p, "far") + `<div class="tape" id="s08-tape"></div>` + farIn(ctx, p, {
        plate: "THE FIRST WORD, DOT BY DOT",
        extra: `<div class="dots" id="s08-dots">${[0, 1, 2].map(band).join("")}</div><img id="s08-was" src="${ctx.capture("closed.png")}" alt="">`,
      }),
    };
    const over = `<div class="end" id="s08-end"><b data-layout-allow-overlap>Blink</b><i data-layout-allow-overlap>ENDS HERE</i></div>${roll("s08-roll", 0)}`;
    const left = { c: 0, r: 8, l: -6, x: -42 };
    return `${ctx.fig(4, "THE HATCH · THEN THE SAME CLICK AGAIN, 1,000 TIMES SLOWER")}
${world(ctx, p, { rooms, views: { from: near("paint"), hatch: near("far", 150), all: ALL }, at: "from", names: ["style", "layout", "paint"], read: ["far"], dark: { page: 0.7, style: 0.7, layout: 0.7, far: 0.7 }, roof: true, over })}
<div id="s08-low">
<svg class="ov">${STEPS.map(([, , x, row], i) => `<path pathLength="100" d="M${wx(x)} 486V${row ? 566 : 508}"/>`).join("")}</svg>
${STEPS.map(([n, t, x, row, how], i) => `<div class="step ${how}" style="left:${wx(x) + left[how]}px;top:${row ? 572 : 514}px">${n}${t ? `<u>${t}</u>` : ""}</div><div class="pin" id="s08-p${i}" style="left:${wx(x)}px;top:486px"></div>`).join("")}
<div class="ms" id="s08-ms">2.94</div><div class="msl">thousandths of a second<br>after the click</div><div class="msn">THE MIDDLE OF 31 CLICKS · SHOWN 1,000 TIMES SLOWER</div>
<div class="see">what<br>you see</div>
<div class="scr"><img src="${ctx.capture("open.png")}" alt=""><img id="s08-scr0" src="${ctx.capture("closed.png")}" alt=""></div>
</div><div class="runner" id="s08-run"></div>`;
  },
  motion: act(({ S, k, w, $, $$, tw, go, veil, turn, clock }) => {
    go("hatch", S + 0.1, 1.6, "power2.inOut");
    veil("paint", 0, 0.45, S + 0.5, 0.8);
    veil("far", 0.7, 0, S + 0.5, 0.8);
    tw($("#s08-roof"), { opacity: 0 }, { opacity: 0 }, S, 0.05, "none");
    tw($(".fig"), { opacity: 0, x: -14 }, { opacity: 1, x: 0 }, S + 0.9, 0.6);
    tw($("#s08-was"), { opacity: 1 }, { opacity: 1 }, S, 0.05, "none");
    // the list: from the case to the shelf, and through the hatch
    const r = $("#s08-roll");
    tw(r, { opacity: 0 }, { opacity: 1 }, S + 0.5, 0.35, "none");
    tw(r, { x: 4600, scaleX: 1 }, { x: 4742, scaleX: 1 }, S + 0.5, 0.9);
    k.rise($("#s08-end"), w("Blink") - 0.3, { y: 14, dur: 0.5 });
    tw(r, { x: 4742, scaleX: 1 }, { x: 4852, scaleX: 1 }, w("makes") - 0.1, 0.7, "power2.inOut");
    tw($("#s08-oth"), { opacity: 0, x: -16 }, { opacity: 1, x: 0 }, w("Another") - 0.05, 0.45);
    tw(r, { x: 4852, scaleX: 1 }, { x: 5030, scaleX: 1 }, w("part") - 0.1, 0.8, "power2.inOut");
    k.rise($("#s08-gl-far"), w("turns") - 0.35, { y: 14, dur: 0.5 });
    // the rollers turn it into dots
    const t = w("turns") - 0.1;
    tw(r, { x: 5030, scaleX: 1 }, { x: 5126, scaleX: 0.15 }, t, 0.6, "power1.in");
    tw(r, { opacity: 1 }, { opacity: 0 }, t + 0.45, 0.15, "none");
    turn(".K-ra", [0], [-330], 194, 392, t, 1.7, "power1.inOut");
    turn(".K-rb", [0], [330], 194, 488, t, 1.7, "power1.inOut");
    tw($("#s08-tape"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)" }, t + 0.35, 0.3, "none");
    tw($("#s08-tape"), { opacity: 1 }, { opacity: 0 }, t + 1.4, 0.3, "none");
    tw($("#s08-was"), { opacity: 1 }, { opacity: 0 }, t + 0.3, 0.25, "none");
    [0, 1, 2].forEach((i) => tw($("#s08-d" + i), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)" }, t + 0.42 + i * 0.2, 0.36, "none"));
    tw("#s08-fr-br span", { opacity: 0 }, { opacity: 1 }, t - 0.05, 0.25, "none");
    // the whole new picture: the word shrinks to its place in it (204, 222 on the 1,600 wide picture)
    const z = w("dots") + 0.42, full = 692 / 84, real = 692 / 1600, gx = 204 * real, gy = 222 * real, sc = full / real;
    tw($("#s08-pic"), { x: -gx * sc, y: -gy * sc, scale: sc }, { x: 0, y: 0, scale: 1 }, z, 0.8, "expo.out");
    tw($("#s08-dots"), { x: 0, y: 0, scale: 1 }, { x: gx, y: gy, scale: 1 / sc }, z, 0.8, "expo.out");
    tw($("#s08-dots"), { opacity: 1 }, { opacity: 0 }, z + 0.12, 0.25, "none");
    // the same click again, from further off
    const b = z + 0.6;
    go("all", b, 0.85);
    tw($("#s08-roof"), { opacity: 0 }, { opacity: 1 }, b + 0.3, 0.5, "none");
    tw(".world .gls, .world .sm, .world .nm i, #s08-oth, #s08-end i, #s08-fr-br span", { opacity: 1 }, { opacity: 0 }, b, 0.35, "none", { immediateRender: false });
    veil("paint", 0.45, 0.7, b + 0.2, 0.5);
    ["page", "far"].forEach((q) => veil(q, q === "page" ? 0.7 : 0, q === "page" ? 0 : 0.7, b + 0.2, 0.5));
    tw($("#s08-was"), { opacity: 0 }, { opacity: 1 }, b + 0.45, 0.3, "none");
    tw($("#s08-low"), { opacity: 0 }, { opacity: 1 }, b + 0.4, 0.35, "none");
    const c = w("ready") - 2.944; // 2.944 thousandths of a second, a thousand times slower
    clock($("#s08-ms"), c, 2.944, 2.944);
    tw($("#s08-run"), { opacity: 0 }, { opacity: 1 }, c - 0.25, 0.2, "none");
    // where the work is, at the start of each step: [time, x on the screen]
    const go2 = [[0, 334], [0.236, 443], [0.294, 758], [0.703, 1074], [1.452, 1101], [1.664, 1420], [1.755, 1444], [1.95, 1477], [2.884, 1640], [2.944, 1684]];
    go2.slice(1).forEach(([t1, x1], i) => tw($("#s08-run"), { x: go2[i][1] }, { x: x1 }, c + go2[i][0], t1 - go2[i][0], "none"));
    [0.236, 0.294, 0.703, 1.452, 1.664, 1.755, 1.95, 2.6, 2.884].forEach((q, i) => tw($("#s08-p" + i), { opacity: 0, scale: 0.2 }, { opacity: 1, scale: 1 }, c + q, 0.16, "back.out(2)"));
    veil("style", 0.7, 0, c + 0.2, 0.1);
    veil("layout", 0.7, 0, c + 0.294, 0.15);
    veil("paint", 0.7, 0, c + 1.4, 0.2);
    veil("far", 0.7, 0, c + 1.95, 0.25);
    tw("#s08-was, #s08-scr0", { opacity: 1 }, { opacity: 0 }, c + 2.944, 0.08, "none", { immediateRender: false });
  }),
  sfx(ctx) {
    const c = ctx.word("ready") - 2.944;
    return [
      { name: "page", at: ctx.word("makes"), vol: 0.16 },
      { name: "keys", at: ctx.word("turns") + 0.3, vol: 0.18 },
      { name: "tick", at: c, vol: 0.25 }, { name: "tick", at: c + 0.294, vol: 0.12 }, { name: "tick", at: c + 1.452, vol: 0.12 }, { name: "tick", at: c + 1.95, vol: 0.12 },
      { name: "seal", at: c + 2.94, vol: 0.26 },
    ];
  },
};
