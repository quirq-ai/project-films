// The stage that the frames share: the castle, the game's computer, the hourglass, the phone and the
// number itself. A scene asks for the parts it needs; _motion.mjs moves them.
//
// What the marks mean, all the way through:
//   the accent     the number 1797433200 and what it touches. The same letters, size and colour everywhere
//   a dashed line  something imagined
//   a warm light   something that is switched on
import { BACK, DIAL, shadowAt } from "../../assets/plates/src/castle-geo.mjs";
import { BODY, LAMP, WIN, rowY } from "../../assets/plates/src/server-geo.mjs";
import { glassArt } from "../../assets/plates/src/glass-art.mjs";
import { miniCastle } from "../../assets/plates/src/mini-art.mjs";
import { shadowArt } from "../../assets/plates/src/dial-art.mjs";

export const NUM = "1797433200";
const r1 = (n) => Math.round(n * 10) / 10;

export const stageCss = (sc) => `
${sc} { --lamp: color-mix(in oklab, oklch(0.88 0.14 88), oklch(0.86 0.14 80) calc(var(--night) * 100%)); }
${sc} .st, ${sc} .cs, ${sc} .st > svg, ${sc} .cs > svg, ${sc} .srv > svg { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; overflow: visible; }
${sc} svg { stroke-linecap: round; stroke-linejoin: round; }
${sc} svg.fl, ${sc} svg.ov { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; overflow: visible; fill: none; stroke: currentColor; color: var(--ink); }
${sc} .plate-svg .K { color: var(--ink); }
${sc} .wall, ${sc} .plain { fill: var(--surface); }
${sc} .roof { fill: color-mix(in oklab, var(--ink) 15%, var(--bg)); }
${sc} .stone { fill: color-mix(in oklab, var(--ink) 9%, var(--bg)); }
${sc} .wood { fill: color-mix(in oklab, var(--ink) 11%, var(--bg)); }
${sc} .dark { fill: color-mix(in oklab, var(--ink) calc(62% - var(--night) * 60%), var(--bg)); }
${sc} .leaf { fill: color-mix(in oklab, var(--ink) 12%, var(--bg)); }
${sc} .cast { fill: color-mix(in oklab, var(--ink) 22%, var(--bg)); stroke: none; }
${sc} .iron { fill: color-mix(in oklab, var(--ink) 44%, var(--bg)); }
${sc} .air { fill: color-mix(in oklab, var(--ink) calc(26% - var(--night) * 14%), var(--bg)); }
${sc} .ring { fill: color-mix(in oklab, var(--ink) 9%, var(--bg)); fill-rule: evenodd; }
${sc} .slot { color: color-mix(in oklab, var(--ink) 55%, var(--bg)); }
${sc} .bronze { fill: color-mix(in oklab, var(--ink) 13%, var(--bg)); }
${sc} .glassy { fill: color-mix(in oklab, var(--link) 10%, var(--surface)); }
${sc} .soil { fill: color-mix(in oklab, var(--ink) 8%, var(--bg)); }
${sc} .grain { fill: var(--surface); }
${sc} .rockf { fill: color-mix(in oklab, var(--ink) 7%, var(--bg)); stroke: none; }
${sc} .cave { fill: var(--bg); }
${sc} .cloth { fill: var(--surface); }
${sc} .grid { color: color-mix(in oklab, var(--bg) calc(80% - var(--night) * 80%), var(--ink)); }
${sc} .gridf { color: color-mix(in oklab, var(--bg) calc(80% - var(--night) * 80%), var(--ink)); fill: currentColor; }
${sc} svg text { stroke: none; }
${sc} .flag { fill: var(--surface); stroke-width: 1.8; }
${sc} .flag.won { fill: var(--link); stroke: var(--link); }
${sc} .shadow { fill: var(--ink); stroke: none; opacity: 0.42; }

${sc} .tag { position: absolute; width: 294px; height: 56px; box-sizing: border-box; border: 2.5px solid var(--link); border-radius: 9px; background: color-mix(in oklab, var(--link) 9%, var(--surface)); color: var(--link); font: 600 44px/51px "JetBrains Mono", monospace; text-align: center; white-space: nowrap; }
${sc} .tag.plainn { border-color: var(--ink); background: var(--surface); color: var(--ink); }
${sc} .lab { position: absolute; font: 500 20px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink); white-space: nowrap; }
${sc} .lab.q { color: var(--muted); font-weight: 400; }
${sc} .nt { position: absolute; padding: 3px 0 3px 18px; font: 500 18px/1.42 "JetBrains Mono", monospace; letter-spacing: 1.2px; color: var(--ink2); white-space: nowrap; }
${sc} .nt::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 3px; background: var(--ink2); }
${sc} .say { position: absolute; font: var(--display-w) 60px/1 var(--display); color: var(--ink); white-space: nowrap; }
${sc} .it { position: absolute; font: italic var(--serif-w) 32px/1.2 var(--serif); color: var(--ink2); white-space: nowrap; }
${sc} .num { position: absolute; font: var(--display-w) 150px/1 var(--display); color: var(--ink); white-space: nowrap; }
${sc} .dg { display: inline-block; width: 0.5em; text-align: center; }
${sc} .dg.c { width: 0.26em; }
${sc} .big .dg { width: 0.6em; }
${sc} .big .dg.c { width: 0.4em; }
${sc} .hl { position: absolute; height: 2.5px; background: var(--ink); transform-origin: 0 50%; }

${sc} .srv { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; }
${sc} .win { position: absolute; left: ${WIN.x + 1}px; top: ${WIN.y + 1}px; width: ${WIN.w - 2}px; height: ${WIN.h - 2}px; overflow: hidden; }
${sc} .lit { position: absolute; inset: 0; background: radial-gradient(ellipse 78% 86% at 50% 46%, color-mix(in oklab, var(--lamp) calc(15% + var(--night) * 13%), var(--surface)), color-mix(in oklab, var(--lamp) calc(5% + var(--night) * 3%), var(--surface)) 80%); }
${sc} .glowb { position: absolute; left: ${WIN.x - 190}px; top: ${WIN.y - 190}px; width: ${WIN.w + 380}px; height: ${WIN.h + 380}px; background: radial-gradient(ellipse 50% 50% at 50% 50%, color-mix(in oklab, var(--lamp) calc(var(--night) * 30%), transparent) 40%, transparent 100%); }
${sc} .drk { position: absolute; inset: 0; background: color-mix(in oklab, var(--ink) calc(16% - var(--night) * 16%), var(--bg)); }
${sc} .onoff { position: absolute; left: ${LAMP.x - 100}px; top: ${LAMP.y - 10}px; width: 74px; text-align: right; font: 600 20px/1 "JetBrains Mono", monospace; letter-spacing: 1.5px; color: var(--ink); }
${sc} .lampl { fill: var(--lamp); stroke: none; }
${sc} .lampg { fill: color-mix(in oklab, var(--lamp) 42%, transparent); stroke: none; }

${sc} .rw { position: absolute; left: 0; right: 0; height: 60px; border-top: 1.5px solid var(--line); }
${sc} .rw span { position: absolute; top: 18px; font: 400 25px/1 Inter, sans-serif; color: var(--muted); white-space: nowrap; }
${sc} .rw span.n { font: 400 25px/1 "JetBrains Mono", monospace; }
${sc} .rw.me span { color: var(--ink); font-weight: 600; font-size: 28px; top: 16px; }
${sc} .rw .bg { position: absolute; inset: 0; background: color-mix(in oklab, var(--link) 13%, transparent); border-left: 7px solid var(--link); box-sizing: border-box; }
${sc} .hd span { position: absolute; top: 12px; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 2.4px; color: var(--ink2); white-space: nowrap; }

${sc} .gls { overflow: visible; }
${sc} .gls path { fill: none; stroke: var(--ink); }
${sc} .gls .wd { fill: color-mix(in oklab, var(--ink) 14%, var(--bg)); }
${sc} .gls .gl0 { fill: color-mix(in oklab, var(--surface) 70%, transparent); stroke: none; }
${sc} .gls .sd { fill: color-mix(in oklab, var(--ink) 30%, var(--bg)); stroke-width: 1.4; }
${sc} .gls.dz path { fill: none; stroke-dasharray: 9 7; stroke-width: 2.2; }
${sc} .gls.dz .sd { fill: color-mix(in oklab, var(--ink) 9%, transparent); }

${sc} .ph { position: absolute; width: 352px; height: 668px; }
${sc} .ph > svg { position: absolute; inset: 0; width: 352px; height: 668px; overflow: visible; color: var(--ink); }
${sc} .ph .case { fill: color-mix(in oklab, var(--ink) 80%, var(--bg)); stroke: var(--ink); stroke-width: 3; }
${sc} .ph .btn { stroke: var(--ink); stroke-width: 5; }
${sc} .ph .halo { position: absolute; left: -170px; top: -120px; width: 692px; height: 908px; background: radial-gradient(ellipse 50% 50% at 50% 50%, color-mix(in oklab, var(--lamp) calc(26% + var(--night) * 10%), transparent) 45%, transparent 100%); }
${sc} .scr { position: absolute; left: 14px; top: 14px; width: 324px; height: 640px; border-radius: 34px; overflow: hidden; background: color-mix(in oklab, var(--lamp) 7%, var(--surface)); }
${sc} .scr .blk { position: absolute; inset: 0; background: color-mix(in oklab, var(--ink) calc(88% - var(--night) * 88%), var(--bg)); }
${sc} .scr .cam { position: absolute; left: 50%; top: 15px; width: 13px; height: 13px; margin-left: -6px; border-radius: 50%; background: color-mix(in oklab, var(--ink) 78%, var(--bg)); }
${sc} .scr .tm { position: absolute; left: 24px; top: 14px; font: 600 18px/1 Inter, sans-serif; color: var(--ink); }
${sc} .scr svg { position: absolute; left: 0; top: 0; width: 324px; height: 640px; overflow: visible; fill: none; stroke: currentColor; color: var(--ink); }
${sc} .scr .big { position: absolute; left: 0; right: 0; text-align: center; font: 600 56px/1 "JetBrains Mono", monospace; color: var(--ink); }
${sc} .scr .sm { position: absolute; left: 0; right: 0; text-align: center; font: 500 22px/1.25 Inter, sans-serif; color: var(--ink2); }
${sc} .scr .bt { position: absolute; left: 28px; right: 28px; height: 78px; border-radius: 18px; background: var(--ink); color: var(--surface); text-align: center; font: 600 25px/1 Inter, sans-serif; padding-top: 15px; box-sizing: border-box; }
${sc} .scr .bt small { display: block; margin-top: 8px; font: 500 18px/1 "JetBrains Mono", monospace; opacity: 0.86; }
${sc} .tap { position: absolute; width: 0; height: 0; }
${sc} .tap i { position: absolute; left: -46px; top: -46px; width: 92px; height: 92px; border-radius: 50%; border: 4px solid var(--link); box-sizing: border-box; opacity: 0; }
`;

/** Only some of a plate's keyed groups: pick(svg, ["stump", "poles"]). */
export const pick = (svg, keys) => {
  const parts = svg.split(/(?=<g class="K K-)/), head = parts.shift(), last = parts.length - 1;
  return head + parts.map((p, i) => { const key = p.match(/K K-([\w-]+)/)[1], tail = i === last ? p.slice(p.lastIndexOf("</svg>")) : ""; return keys.includes(key) ? p : tail; }).join("");
};

/** A flag that the wind moves (X.flags). From (x, y), the top of its edge at the pole. */
export const flag = (x, y, w, h, o = {}) => `<path class="flag ${o.cls ?? ""}" ${o.id ? `id="${o.id}"` : ""} data-x="${x}" data-y="${y}" data-w="${w}" data-h="${h}" data-k="${o.tail ?? 0.36}" d="M${x},${y}l${w},${r1(h * 0.36)}l-${w},${r1(h * 0.64)}Z"/>`;

const TOWER = { work: ["poles-b", "stump", "poles", "tools", "hoist", "stones"], plot: ["plot", "stones"], done: ["done", "flagpole"] };
/** The castle in its own pixels. tower: lists of the new tower's groups, or "work", "done", "plot". */
export const castle = (ctx, id, { tower = "work", extra = "", hour = 9 } = {}) => {
  const keys = [].concat(tower).flatMap((t) => TOWER[t] ?? [t]);
  return `<div class="cs" id="${id}">${ctx.plate("castle")}${keys.length ? pick(ctx.plate("tower"), keys) : ""}
<svg class="fl" viewBox="0 0 1600 1000"><g id="${id}-sh" class="shadow" transform="translate(${DIAL.x} ${DIAL.y}) rotate(${r1(-shadowAt(hour - 12))})"><path d="${shadowArt(DIAL.R * 0.8)}"/></g>${flag(BACK.cx + 1, BACK.pole + 2, 54, 26)}${flag(614, 266, 74, 38, { tail: 0.16 })}${keys.includes("flagpole") ? flag(839, 260, 62, 30, { cls: "won", id: `${id}-won` }) : ""}${extra}</svg></div>`;
};

/** The number, always the same. (x, y) is its top left corner; it is 294 by 56. */
export const tag = (id, x, y, text = NUM, cls = "") => `<div class="tag ${cls}" data-layout-allow-overlap id="${id}" style="left:${r1(x)}px;top:${r1(y)}px">${text}</div>`;

/** The game's computer. inside: what stands in its window (window pixels); over: things on top. */
export const server = (ctx, id, { inside = "", over = "", label = "", on = true } = {}) => `<div class="srv" id="${id}"><div class="glowb" id="${id}-glow"${on ? "" : ' style="opacity:0"'}></div>${ctx.plate("server")}
<div class="win"><div class="drk"></div><div class="lit" id="${id}-lit"${on ? "" : ' style="opacity:0"'}></div><div id="${id}-in">${inside}</div></div>
<svg class="ov" viewBox="0 0 1600 1000"><g id="${id}-lamp"${on ? "" : ' opacity="0"'}><circle class="lampg" cx="${LAMP.x}" cy="${LAMP.y}" r="19"/><circle class="lampl" cx="${LAMP.x}" cy="${LAMP.y}" r="${LAMP.r + 2}"/></g></svg>
<div class="onoff" id="${id}-word">${on ? "ON" : "OFF"}</div>${label ? `<div class="lab" id="${id}-name" style="left:${BODY.x + 4}px;top:${BODY.y - 38}px">${label}</div>` : ""}${over}</div>`;

/** The table in the server's window. rows: [name, what, number]; me: which row is yours. */
export const table = (id, rows, me, { head = ["CASTLE", "BUILDING", "READY AT"] } = {}) => {
  const X = [24, 232, 366];
  return `<div class="hd" id="${id}-head">${head.map((h, i) => `<span style="left:${X[i]}px">${h}</span>`).join("")}</div>${rows.map(([a, b, c], i) => `<div class="rw${i === me ? " me" : ""}" id="${id}-r${i}" style="top:${r1(rowY(i) - WIN.y - 1)}px">${i === me ? `<div class="bg" id="${id}-bg"></div>` : ""}<span style="left:${X[0]}px">${a}</span><span style="left:${X[1]}px"${i === me ? ` id="${id}-what"` : ""}>${b}</span>${c ? `<span class="n" style="left:${X[2] + 12}px">${c}</span>` : ""}</div>`).join("")}`;
};
/** Where the number stands on your row, in screen pixels. */
export const CELL = { x: WIN.x + 364, y: rowY(3) + 3 };
export const ROWS = [["Ashcombe", "well", "1797405300"], ["Birchmere", "wall", "1797418800"], ["Coldwater", "gate", "1797663600"], ["yours", "tower", ""], ["Fernhill", "barn", "1797490800"], ["Greyrock", "bridge", "1797447600"], ["Longmoor", "stable", "1797408000"]];

/** Only your row in the window, at the same place as in the table. */
export const oneRow = (id, head = ["CASTLE", "BUILDING", "READY AT"]) => {
  const y = rowY(3) - WIN.y - 1, X = [24, 232, 366];
  return `<div class="hd" id="${id}-head">${head.map((h, i) => `<span style="left:${X[i]}px;top:${y - 34}px">${h}</span>`).join("")}</div><div class="rw me" style="top:${y}px;border-bottom:1.5px solid var(--line)"><div class="bg"></div><span style="left:${X[0]}px">yours</span><span style="left:${X[1]}px">tower</span></div>`;
};

/** The hourglass around (x, y), in an svg of its own. dashed: the one you imagine. */
export const glass = (id, x, y, k, { dashed = false } = {}) => {
  const g = glassArt(k), p = (d, w, c = "") => `<path${c ? ` class="${c}"` : ""} stroke-width="${w}" d="${d}"/>`;
  const sand = `<g id="${id}-up">${p(g.top, 1.4, "sd")}</g><g id="${id}-low">${p(g.heap, 1.4, "sd")}</g>${dashed ? "" : `<g id="${id}-side" opacity="0">${p(g.topSide, 1.4, "sd")}${p(g.heapSide, 1.4, "sd")}</g><path id="${id}-dots" stroke-width="1.7" d="${g.dots}"/>`}`;
  const run = `<g id="${id}-run"><path stroke-width="${dashed ? 2 : 2.4}" style="stroke-dasharray:${dashed ? "3 8" : "5 4"}" d="M0,${r1(4 * k)}V${r1(166 * k)}"/></g>`;
  const body = dashed ? [...g.caps, ...g.caps2, ...g.posts, ...g.bulbs].map((d) => p(d, 2.2)).join("") : `${p(g.full, 0, "gl0")}`;
  const front = dashed ? "" : `${g.bulbs.map((d) => p(d, 2.8)).join("")}${p(g.gleam, 1.2)}${g.posts.map((d) => p(d, 2, "wd")).join("")}${g.caps.map((d) => p(d, 2.6, "wd")).join("")}${g.caps2.map((d) => p(d, 2, "wd")).join("")}${p(g.knots, 1.7, "wd")}${p(g.wood, 0.9)}`;
  return `<g transform="translate(${r1(x)} ${r1(y)})"><g class="gls${dashed ? " dz" : ""}" id="${id}">${body}${sand}${run}${front}</g></g>`;
};

/** A plain phone of our own. inside: what is on its screen (324 by 640). */
export const phone = (id, x, y, inside = "", { on = true } = {}) => `<div class="ph" id="${id}" style="left:${x}px;top:${y}px"><div class="halo" id="${id}-halo"${on ? "" : ' style="opacity:0"'}></div>
<svg viewBox="0 0 352 668"><path class="btn" d="M352,168v76M0,150v40M0,206v62"/><rect class="case" x="0" y="0" width="352" height="668" rx="46"/></svg>
<div class="scr"><div id="${id}-in">${inside}</div><div class="blk" id="${id}-blk" style="opacity:${on ? 0 : 1}"></div><div class="cam"></div></div></div>`;
/** Your castle on the phone's screen. */
export const onScreen = (id, tower, y = 330, k = 0.96) => `<svg viewBox="0 0 324 640" id="${id}"><g transform="translate(160 ${y})">${miniCastle(k, { tower, w: 2.3 })}</g></svg>`;

/** Rings where a finger taps. */
export const tap = (id, x, y) => `<div class="tap" id="${id}" style="left:${x}px;top:${y}px"><i></i><i></i></div>`;

/** Digits in places of their own width, so that a running clock stands still: "7:59:58". */
export const digits = (s) => [...s].map((c) => `<span class="dg${/\d/.test(c) ? "" : " c"}" data-layout-allow-overlap>${c}</span>`).join("");
