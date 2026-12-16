// 13 · A snapshot set aside. Main goes on filling, a change every minute and a half, and the Chrome
// people use is something else. So a picture is taken of the whole trunk, code and rules together,
// and the copy slides aside and stands still: a release branch.

import { act } from "./_act.mjs";
import { page, pageCss } from "./_page.mjs";
import { AT, AT2, mini, TR, trunk, trunkCss, trunkPlace } from "./_trunk.mjs";

export const N13 = 34; // the sheets in main when the snapshot is taken
const V = { x: AT.x - 30, y: AT.y - 4, w: TR.w + 60, h: TR.h + 14 }, c = 56;
const DAYS = [["12 OCT", 0], ["26 OCT", 14], ["9 NOV", 28], ["30 NOV", 49], ["14 DEC", 63]].map(([t, d]) => ({ t, x: 176 + d * 25 }));
const GAPS = ["two weeks", "two weeks", "three, over a holiday", "two weeks"];
const LY = 838;
export default {
  id: "13",
  css: `${trunkCss("#s13")}${pageCss("#s13")}
#s13 .view { stroke-width: 5; }
#s13 .flash { position: absolute; left: ${V.x}px; top: ${V.y}px; width: ${V.w}px; height: ${V.h}px; background: #fff; border-radius: 10px; }
#s13 #s13-use { left: 1290px; width: 470px; text-align: center; top: 548px; }
#s13 .ne { stroke-width: 9; }
#s13 #s13-n { left: 114px; top: 704px; font-size: 176px; }
#s13 #s13-nt { left: 300px; top: 752px; font-size: 42px; }
#s13 #s13-can { left: 302px; top: 816px; }
#s13 #s13-main { left: ${AT.x}px; width: ${TR.w}px; text-align: center; top: 694px; }
#s13 #s13-rel { left: ${AT2.x}px; width: ${TR.w}px; text-align: center; top: 694px; color: var(--link); }
#s13 .cal { stroke: var(--ink); stroke-width: 2.4; }
#s13 .cal .w { stroke-width: 1.4; }
#s13 .dt { width: 140px; text-align: center; top: ${LY + 14}px; font-size: 18px; }
#s13 .gp { width: 300px; text-align: center; top: ${LY - 40}px; font-size: 29px; color: var(--ink2); }
#s13 .ours { color: var(--link); font-weight: 700; }
`,
  html(ctx) {
    return `${ctx.fig(11, "A SNAPSHOT OF MAIN")}
<div id="s13-you">${page(ctx, "s13", { quiet: "158-quiet.png", cursor: "158-cursor.png", x: 1290, y: 258, w: 470 })}<div class="word" id="s13-use">the Chrome you use</div>
<svg class="wire"><path pathLength="100" class="ne" id="s13-e0" d="M1048 382H1160"/><path pathLength="100" class="ne" id="s13-e1" d="M1048 424H1160"/><path pathLength="100" class="ne" id="s13-e2" d="M1136 330L1072 476"/></svg></div>
${trunkPlace("s13-w", AT2)}
${trunk(ctx, "s13b", { at: AT2, tag: "RELEASE", n: N13, fix: 30 })}
${trunk(ctx, "s13", { tag: "MAIN", n: 36, fix: 30 })}
<svg class="wire"><g id="s13-view">${[[V.x, V.y, 1, 1], [V.x + V.w, V.y, -1, 1], [V.x + V.w, V.y + V.h, -1, -1], [V.x, V.y + V.h, 1, -1]].map(([x, y, a, b]) => `<path pathLength="100" class="view" style="stroke-dashoffset:0;stroke-dasharray:none" d="M${x} ${y + b * c}V${y}H${x + a * c}"/>`).join("")}</g></svg>
<div class="flash" id="s13-flash"></div>
<div id="s13-sec"><div class="num" id="s13-n">93</div><div class="say" id="s13-nt">seconds from one change to the next, on average</div><div class="lab" id="s13-can">CANARY, A DAILY TEST VERSION, IS MADE FROM MAIN.</div></div>
<div class="word" id="s13-main">main goes on changing</div><div class="word" id="s13-rel">a release branch</div>
<svg class="wire cal"><path pathLength="100" class="cal" id="s13-line" d="M${DAYS[0].x - 56} ${LY}H${DAYS[4].x + 59}"/></svg>
${DAYS.map((d, i) => `<div id="s13-d${i}">${mini(`s13-m${i}`, { x: d.x - 42, y: LY - 55, w: 84, fix: i > 1 }).replace('class="mn"', 'class="mn tiny"')}<div class="lab dt${i === 2 ? " ours" : ""}" style="left:${d.x - 70}px">${d.t}</div></div>`).join("")}
${GAPS.map((g, i) => `<div class="say gp" id="s13-g${i}" style="left:${(DAYS[i].x + DAYS[i + 1].x) / 2 - 150}px">${g}</div>`).join("")}`;
  },
  motion: act(({ S, T, k, w, tw, hold, show, gone, rise, hop, line, fig, $, $$, G }) => {
    fig();
    tw("#s13-tk", { opacity: 0, x: -24 }, { opacity: 1, x: 0 }, S + 0.05, 0.7, "power3.out");
    // main is not the Chrome you use
    hold("#s13b-tk", { opacity: 0 });
    hold("#s13-page .cur", { opacity: 1 });
    for (let i = 0, t = S + 0.4; t < w("So"); i++, t += 0.5) tw("#s13-page .cur", { opacity: i % 2 ? 0 : 1 }, { opacity: i % 2 ? 1 : 0 }, t, 0.001, "none");
    [0, 1].forEach((i) => line("#s13-e" + i, w("isn't") - 0.05 + i * 0.1, 0.3));
    line("#s13-e2", w("isn't") + 0.25, 0.25);
    tw("#s13-page", { opacity: 0, x: 50 }, { opacity: 1, x: 0 }, w("Chrome") - 0.35, 0.6, "power3.out");
    rise("#s13-use", w("Chrome") - 0.05, 16);
    // it fills and fills
    const drop = (i, at) => { tw("#s13-s" + i, { y: -190, opacity: 0 }, { y: 0, opacity: 1 }, at, 0.42, "power2.in"); tw("#s13-pile", { y: 0 }, { y: 2.5 }, at + 0.4, 0.06, "none"); tw("#s13-pile", { y: 2.5 }, { y: 0 }, at + 0.46, 0.2, "power2.out"); };
    const c = w("changes") - 0.15;
    tw("#s13-n", { opacity: 0, y: 30 }, { opacity: 1, y: 0 }, c, 0.5, "power3.out");
    rise("#s13-nt", c + 0.2, 12);
    show("#s13-can", c + 0.7, 0.4);
    drop(31, c); drop(32, w("two") - 0.2); drop(33, w("hold") - 0.35);
    for (let i = 0; i < 6; i++) { const at = w("won't") + i * 0.13; tw("#s13-tk", { rotation: i ? (i % 2 ? 0.5 : -0.5) : 0 }, { rotation: i === 5 ? 0 : i % 2 ? -0.5 : 0.5 }, at, 0.13, "sine.inOut", { transformOrigin: "50% 100%" }); }
    // every two weeks
    const b = w("So") - 0.1;
    gone("#s13-you", b, 0.35);
    gone("#s13-sec", b, 0.35);
    line("#s13-line", b + 0.2, 1.0);
    for (let i = 0; i < 5; i++) tw("#s13-d" + i, { opacity: 0, y: 12 }, { opacity: 1, y: 0 }, b + 0.3 + i * 0.16, 0.4, "power3.out");
    for (let i = 0; i < 4; i++) show("#s13-g" + i, b + 0.55 + i * 0.16, 0.35);
    tw("#s13-w", { opacity: 0 }, { opacity: 0.34 }, b + 0.45, 0.6, "none");
    // a snapshot, set aside
    const p = w("snapshot");
    tw("#s13-view", { opacity: 0, scale: 1.07 }, { opacity: 1, scale: 1 }, p - 0.35, 0.35, "power2.out", { transformOrigin: "50% 50%" });
    tw("#s13-flash", { opacity: 0 }, { opacity: 0.45 }, p, 0.18, "sine.out");
    tw("#s13-flash", { opacity: 0.45 }, { opacity: 0 }, p + 0.18, 0.55, "sine.inOut");
    tw("#s13b-tk", { opacity: 0 }, { opacity: 1 }, p + 0.14, 0.04, "none");
    gone("#s13-view", p + 0.55, 0.3);
    tw("#s13b-tk", { x: G.dx }, { x: 0 }, w("set") - 0.2, 1.0, "power3.inOut");
    tw("#s13-w", { opacity: 0.34 }, { opacity: 0 }, w("set") + 0.35, 0.35, "none");
    hold("#s13b-tag", { opacity: 0 });
    drop(34, w("aside") + 0.35);
    rise("#s13-main", w("aside") + 0.35, 14);
    // and it has a name
    tw("#s13b-tag", { rotation: -34, opacity: 0, y: -20 }, { rotation: 0, opacity: 1, y: 0 }, w("release") - 0.15, 1.0, "elastic.out(1, 0.45)");
    rise("#s13-rel", w("release") - 0.05, 16);
    drop(35, w("branch") + 0.25);
  }, { dx: AT.x - AT2.x }),
  sfx(ctx) {
    return [
      ...["changes", "two", "hold"].map((x) => ({ name: "page", at: ctx.word(x) + 0.1, vol: 0.12 })),
      { name: "lock", at: ctx.word("snapshot") + 0.1, vol: 0.36 },
      { name: "whoosh", at: ctx.word("set") - 0.1, vol: 0.16 },
      { name: "tick", at: ctx.word("release"), vol: 0.2 },
    ];
  },
};
