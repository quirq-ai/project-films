// The stage of 16 and 17, shared so the second starts exactly where the first one stops: line 11 in
// the strip, what it says in large type, hidden="false" drawn as the switch it looks like, and the
// real page in Chrome, with the line (chrome-shown) and as it opens (chrome-kettle).
import { FILE, code, mini, miniCss, strip, stripCss } from "./_page.mjs";

export const PG = { x: 990, y: 396, w: 810 };
const K = PG.w / 400, PH = 216 * K;
export const SAID = FILE[10].replace(/<[^>]+>/g, "");
export const SW = { x: 442, y: 604, w: 250, h: 104 }; // the switch
export const HOLE = { x: PG.x + 2 * K, y: PG.y + 181 * K, w: 150 * K, h: 25 * K }; // where the line stands, or should

export const soldCss = (sc) => `
${miniCss(sc)}${stripCss(sc)}
${sc} .say { position: absolute; left: 440px; top: 360px; font: var(--display-w) 84px/.98 var(--display); letter-spacing: -0.005em; color: var(--ink); white-space: nowrap; }
${sc} .pn { position: absolute; left: ${PG.x}px; top: 352px; font: 600 22px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink2); white-space: nowrap; }
${sc} .pn.a { color: var(--link); }
${sc} .pgm { position: absolute; left: ${PG.x}px; top: ${PG.y}px; width: ${PG.w}px; height: ${PH.toFixed(1)}px; }
${sc} .pgm img { position: absolute; left: 0; top: 0; width: 100%; height: auto; }
${sc} .hole { position: absolute; left: ${HOLE.x.toFixed(1)}px; top: ${HOLE.y.toFixed(1)}px; width: ${HOLE.w.toFixed(1)}px; height: ${HOLE.h.toFixed(1)}px; box-sizing: border-box; border: 3.5px solid var(--link); border-radius: 8px; }
${sc} .hole.e { border-style: dashed; }
${sc} .sk { position: absolute; left: 440px; top: 552px; font: 600 34px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
${sc} .sw { position: absolute; inset: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke: var(--ink); stroke-width: 2.8; }
${sc} .sw rect, ${sc} .sw path { stroke-dasharray: 100 110; }
${sc} .sw .d { stroke: var(--ink2); stroke-width: 1.4; }
${sc} .kn { position: absolute; left: ${SW.x + 10}px; top: ${SW.y + 10}px; width: ${SW.h - 20}px; height: ${SW.h - 20}px; box-sizing: border-box; border-radius: 50%; border: 2.8px solid var(--ink); background: var(--surface); box-shadow: 0 10px 18px -10px rgba(28,27,24,.6); }
${sc} .of, ${sc} .tr { position: absolute; top: ${SW.y + SW.h + 18}px; font: 500 27px/1 "JetBrains Mono", monospace; color: var(--muted); white-space: nowrap; }
${sc} .of { left: ${SW.x + 10}px; }
${sc} .tr { left: ${SW.x + SW.w - 84}px; }
${sc} .of i { position: absolute; left: 0; top: 0; font-style: normal; font-weight: 700; color: var(--link); }
`;

/** The stage. id: the scene's prefix; done: the mistakes already dealt with. */
export function sold(ctx, id, done) {
  const p = `pathLength="100"`, { x, y, w, h } = SW;
  let grip = "";
  for (let i = 0; i < 12; i++) grip += `M${(x + h + 14 + i * 8).toFixed(1)} ${y + h / 2 - 8}v16`;
  return `${mini(id + "-m", { now: 5, done })}
${strip(id + "-s", 5, code(11, [["false", "bad", id + "-u"]]))}
<div class="say" id="${id}-say">${SAID.replace("until", "<br>until")}</div>
<div class="sk" id="${id}-sk">hidden</div>
<svg class="sw" viewBox="0 0 1920 1080"><g id="${id}-sw"><rect ${p} x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}"/><rect ${p} class="d" x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${h - 12}" rx="${h / 2 - 6}"/><path ${p} class="d" d="${grip}"/></g></svg>
<div class="kn" id="${id}-kn" data-x="${w - h}"></div>
<div class="of" id="${id}-of">false<i id="${id}-of2">false</i></div><div class="tr" id="${id}-tr">true</div>
<div class="pn" id="${id}-p0" data-layout-allow-overlap>KETTLE.HTML IN CHROME</div>
<div class="mount pgm" id="${id}-pg"><div class="shot"><img src="${ctx.capture("chrome-kettle.png")}" alt=""/><img id="${id}-sh" src="${ctx.capture("chrome-shown.png")}" alt=""/></div></div>`;
}
