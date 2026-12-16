// 11 · Counted twice, stored once. Three bars on one scale, all from the same line: what dev
// counts, what release counts, what the disk holds. The sheet is laid over the claims' lines, in
// the air above the crates, so the quay and the ledger stay where they are.
import { MODEL, TOTAL, bookCss, ledger, n, quay, stageCss } from "./_stage.mjs";
import { hatch } from "../../assets/plates/src/lib.mjs";

const DISK = 49676172; // lab 3: 4 files and 8 links
const X0 = 268, PX = 9 / 1e6; // one megabyte is 9 px
const BARS = [["dev", TOTAL, 366, "link"], ["release", TOTAL, 406, "link"], ["the disk", DISK, 460, "ink"]];
const H = 31;

export default {
  id: "11",
  css: `${stageCss("#s11")}${bookCss("#s11")}
#s11-dev-x, #s11-release-x { opacity: 0; }
#s11 .why { position: absolute; right: 86px; top: 206px; text-align: right; font: 500 19px/1.5 "JetBrains Mono", monospace; letter-spacing: 1px; color: var(--ink); white-space: nowrap; }
#s11 .sheet { position: absolute; left: 116px; top: 330px; width: 918px; height: 200px; background: var(--surface); border: 2px solid var(--ink); border-radius: 4px; box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 30px 60px -26px rgba(28,27,24,.35); }
#s11 .bar { position: absolute; left: ${X0}px; height: ${H}px; }
#s11 .bar svg { display: block; overflow: visible; }
#s11 .bar rect, #s11 .bar path { fill: none; stroke: currentColor; }
#s11 .bl { position: absolute; left: 130px; width: ${X0 - 130 - 14}px; text-align: right; font: var(--display-w) 30px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s11 .bv { position: absolute; font: 600 20px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s11 .ax { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; overflow: visible; }
#s11 .ax path { stroke: var(--ink); fill: none; stroke-width: 2; stroke-dasharray: 100 110; }
#s11 .ax .t { stroke: var(--ink2); stroke-width: 1.3; }
#s11 .at { position: absolute; top: 508px; font: 400 15px/1 "JetBrains Mono", monospace; color: var(--ink2); transform: translateX(-50%); white-space: nowrap; }
#s11 .all { position: absolute; left: 888px; top: 380px; width: 140px; font: 600 20px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s11 .all i { display: block; margin-top: 8px; font: italic var(--serif-w) 25px/1 var(--serif); color: var(--ink2); }`,
  html(ctx) {
    const bars = BARS.map(([name, v, y, c], i) => {
      const w = +(v * PX).toFixed(1);
      return `<div class="bl" id="s11-l${i}" style="top:${y + 1}px">${name}</div>
<div class="bar" id="s11-bar${i}" style="top:${y}px;width:${w}px;color:var(--${c})"><svg width="${w}" height="${H}" viewBox="0 0 ${w} ${H}"><g stroke-width="1.5">${hatch(1, 1, w - 2, H - 2, 7, -45)}</g><rect x="1" y="1" width="${w - 2}" height="${H - 2}" stroke-width="2.6"/></svg></div>
<div class="bv" id="s11-v${i}" style="left:${Math.round(X0 + w + 14)}px;top:${y + 6}px">${n(v)}</div>`;
    }).join("\n");
    const ticks = [0, 10, 20, 30, 40, 50];
    return `${ctx.fig(9, MODEL)}
<div class="ttl">Counted twice, stored once</div>
${quay(ctx, "s11", { has: "4 files + 8 links of 71 bytes" })}
${ledger(ctx, "s11", { release: true, rows: 22 })}
<div class="why">+284 BYTES OF LINKS,<br>0 OF THE IMAGE</div>
<div id="s11-sh"><div class="sheet"></div>
<svg class="ax" viewBox="0 0 1600 1000"><path pathLength="100" id="s11-zero" d="M${X0},356V500"/><path pathLength="100" class="t" d="M${X0},500H${X0 + 470}${ticks.map((t) => `M${X0 + t * 9},500v5`).join("")}"/><path pathLength="100" id="s11-br" d="M862,381h10v41h-10M872,401h8"/></svg>
${ticks.map((t) => `<div class="at" style="left:${X0 + t * 9}px">${t}${t === 50 ? " MB" : ""}</div>`).join("")}
${bars}
<div class="all" id="s11-all">${n(TOTAL * 2)}<i>in all</i></div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    k.rise($(".ttl"), S + 0.05, { y: 16, dur: 0.5 });
    tl.fromTo($("#s11-sh"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.05);
    const bar = (i, at, dur) => {
      tl.fromTo($("#s11-bar" + i), { clipPath: "inset(-4px 100% -4px 0%)" }, { clipPath: "inset(-4px 0% -4px 0%)", duration: dur, ease: "power2.inOut" }, at);
      k.fade($("#s11-v" + i), at + dur - 0.15, 0.25);
    };
    bar(0, w("project") - 0.15, 0.9);
    bar(1, w("project") + 0.15, 0.9);
    k.draw([$("#s11-br")], w("hundred") - 0.2, 0.5, 0);
    k.rise($("#s11-all"), w("hundred"), { y: 8, dur: 0.4 });
    bar(2, w("disk") - 0.1, 0.9);
  },
  sfx(ctx) {
    return [{ name: "pencil", at: ctx.word("project") - 0.1, vol: 0.18 }, { name: "pencil", at: ctx.word("disk") - 0.1, vol: 0.18 }];
  },
};
