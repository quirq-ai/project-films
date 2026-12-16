// The pieces that keep their place through the whole film: the cabinet (the core) on the left, the
// slip with the question in the lane under it, the front of the house with its one door, and the
// rooms behind it. Every scene mounts them one to one in screen pixels (assets/plates/src/geo.mjs).

import { AGENTS, BOOTH, BOX, BOXES, DOOR, PLATES, SLIP, STRIP, YS, room, way } from "../../assets/plates/src/geo.mjs";

export const FOLDERS = ["claude_code", "codex", "hermes", "openclaw", "calculator"];
export const KINDS = [
  (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" pathLength="100"/>`,
  (x, y, r) => `<rect x="${x - r * 0.92}" y="${y - r * 0.92}" width="${r * 1.84}" height="${r * 1.84}" pathLength="100"/>`,
  (x, y, r) => `<polygon points="${x},${y - r * 1.08} ${x + r * 1.14},${y + r * 0.86} ${x - r * 1.14},${y + r * 0.86}" pathLength="100"/>`,
  (x, y, r) => `<polygon points="${x},${y - r * 1.26} ${x + r * 1.26},${y} ${x},${y + r * 1.26} ${x - r * 1.26},${y}" pathLength="100"/>`,
];

// ---------------------------------------------------------------- the look
export const mapCss = (sc) => `
${sc} .map { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; }
${sc} .map .K { color: var(--ink); }
${sc} .map .K-shelld, ${sc} .map .K-frontd, ${sc} .map .K-cased, ${sc} .map .K-standd, ${sc} .map .K-carcd, ${sc} .map .K-calcd, ${sc} .map .K-knob,
${sc} .map .K-fill4, ${sc} .map .K-t0d, ${sc} .map .K-t1d, ${sc} .map .K-t2d, ${sc} .map .K-t3d, ${sc} .map .K-t4d, ${sc} .map .K-a0d, ${sc} .map .K-a1d, ${sc} .map .K-a2d, ${sc} .map .K-a3d, ${sc} .map .K-a4d { color: var(--ink2); }
${sc} svg.over { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; }
${sc} .np { position: absolute; width: ${PLATES[0].w}px; height: ${PLATES[0].h}px; display: flex; align-items: center; justify-content: center; font: var(--display-w) 25px/1 var(--display); color: var(--ink); white-space: nowrap; }
${sc} .rn { position: absolute; right: ${1920 - STRIP.x - STRIP.w}px; text-align: right; font: var(--display-w) 30px/1 var(--display); color: var(--ink); white-space: nowrap; }
${sc} .rk { position: absolute; left: ${STRIP.x}px; font: 500 17px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); white-space: nowrap; }
${sc} .rail { position: absolute; left: 121px; width: 459px; top: 446px; height: 21px; display: flex; align-items: center; justify-content: center; font: 600 16px/1 "JetBrains Mono", monospace; letter-spacing: 6px; color: var(--ink); white-space: nowrap; }
${sc} .leaf { position: absolute; left: ${DOOR.x}px; top: ${DOOR.y}px; width: ${DOOR.w}px; height: ${DOOR.h}px; transform-origin: 0 50%; background: color-mix(in oklab, var(--link) 20%, var(--surface)); border: 2.4px solid var(--link); box-sizing: border-box; }
${sc} .leaf svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; fill: none; stroke: var(--link); stroke-width: 1.8; }
${sc} .leaf svg .kn { fill: var(--link); }
${sc} .routes path { stroke: var(--link); stroke-width: 4.5; stroke-linejoin: round; stroke-linecap: round; stroke-dasharray: 100 110; }
${sc} .minis { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; clip-path: inset(0 0 0 800px); }
${sc} .mini { position: absolute; width: 52px; height: 34px; display: grid; place-items: center; background: var(--surface); border: 1.8px solid var(--ink); border-radius: 2px; box-sizing: border-box; font: italic var(--serif-w) 24px/1 var(--serif); color: var(--ink); }
${sc} .mini::after { content: ""; position: absolute; right: -9px; bottom: -7px; width: 20px; height: 11px; background: var(--link); border-radius: 2px; }
${sc} .boxes rect { stroke: var(--ink); stroke-width: 1.5; fill: var(--surface); }
${sc} .names path { stroke: var(--ink); stroke-width: 2.6; stroke-linecap: round; }
${sc} .names .n5 { stroke: var(--link); }
`;

// ---------------------------------------------------------------- the core
export const railHtml = (text, id = "") => `<div class="rail"${id ? ` id="${id}"` : ""}>${text}</div>`;

/** The 54 places, as boxes. */
export const boxesHtml = (id) => `<svg class="over boxes" id="${id}">${BOXES.map(([x, y]) => `<rect x="${x}" y="${y}" width="${BOX.w}" height="${BOX.h}" rx="2.5"/>`).join("")}</svg>`;

/** Four names in a box, as four lines of writing, as long as the names are. fifth: one more. */
const WIDTHS = [36, 16.5, 20, 26];
export const namesHtml = (id, { fifth = false } = {}) => `<svg class="over names" id="${id}">${BOXES.map(([x, y]) => `<g>${WIDTHS.map((w, i) => `<path d="M${x + 4} ${y + (fifth ? 5 : 6.5) + i * (fifth ? 5 : 5.8)}h${w}"/>`).join("")}${fifth ? `<path class="n5" d="M${x + 4} ${y + 25.5}h33"/>` : ""}</g>`).join("")}</svg>`;

// ---------------------------------------------------------------- the slip and its tag
export const slipCss = (sc) => {
  const [pw, ph] = SLIP.paper, [tx, ty, tw, th] = SLIP.tag;
  return `
${sc} .slip { position: absolute; left: ${SLIP.x}px; top: ${SLIP.y}px; width: ${SLIP.w}px; height: ${SLIP.h}px; transform-origin: 50% 50%; z-index: 4; }
${sc} .slip .paper { position: absolute; left: 0; top: 0; width: ${pw}px; height: ${ph}px; background: var(--surface); border: 2px solid var(--ink); border-radius: 3px; box-sizing: border-box; box-shadow: 0 14px 26px -16px rgba(20,18,14,.55); }
${sc} .slip .paper::before { content: ""; position: absolute; left: 12px; right: 12px; top: 8px; height: 0; border-top: 1.5px dashed var(--con); }
${sc} .slip .hole { position: absolute; left: ${pw - 24}px; top: 18px; width: 12px; height: 12px; border: 2px solid var(--ink); border-radius: 50%; box-sizing: border-box; background: var(--bg); }
${sc} .slip .q { position: absolute; left: 18px; top: 27px; font: italic var(--serif-w) 29px/38px var(--serif); color: var(--ink); white-space: nowrap; }
${sc} .slip .string { position: absolute; left: 0; top: 0; width: ${SLIP.w}px; height: ${SLIP.h}px; overflow: visible; fill: none; stroke: var(--link); stroke-width: 2.2; stroke-linecap: round; stroke-dasharray: 100 110; }
${sc} .slip .tag { position: absolute; left: ${tx}px; top: ${ty}px; width: ${tw}px; height: ${th}px; transform-origin: 8px 50%; }
${sc} .slip .tag svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; fill: color-mix(in oklab, var(--link) 16%, var(--surface)); stroke: var(--link); stroke-width: 2.2; stroke-linejoin: round; }
${sc} .slip .tag b { position: absolute; left: 27px; right: 4px; top: 0; height: ${th}px; display: flex; align-items: center; font: 600 18.5px/1 "JetBrains Mono", monospace; letter-spacing: -0.2px; color: var(--ink); white-space: nowrap; }
`;
};
const TAG_SHAPE = (w, h) => `<svg viewBox="0 0 ${w} ${h}"><path d="M14 0H${w - 3}Q${w} 0 ${w} 3V${h - 3}Q${w} ${h} ${w - 3} ${h}H14L0 ${h * 0.68}V${h * 0.32}Z"/><circle cx="13" cy="${h / 2}" r="4.6" style="fill:var(--bg)"/></svg>`;
/** The question, and the labels it carries in this scene (one shows at a time). tags: [] for none. */
export const slipHtml = (p, tags = [], { cls = "" } = {}) => {
  const [pw] = SLIP.paper, [tx, ty, tw, th] = SLIP.tag;
  return `<div class="slip ${cls}" id="${p}-slip"><div class="paper"></div><span class="hole"></span><span class="q" id="${p}-q" data-layout-allow-overlap>What is 17 times 23?</span>${tags.length ? `<svg class="string" id="${p}-string"><path d="M${pw - 18} 24C${pw + 4} 26 ${tx + 4} ${ty + 4} ${tx + 13} ${ty + th / 2}" pathLength="100"/></svg>` : ""}${tags.map((t) => `<div class="tag" id="${p}-tag-${t}">${TAG_SHAPE(tw, th)}<b data-layout-allow-overlap>${t}</b></div>`).join("")}</div>`;
};

// ---------------------------------------------------------------- the house
/** The leaf of the one door. */
export const leafHtml = (id) => `<div class="leaf" id="${id}"><svg viewBox="0 0 ${DOOR.w} ${DOOR.h}"><rect x="15" y="16" width="68" height="62"/><rect x="15" y="92" width="68" height="82"/><rect x="20" y="21" width="58" height="52"/><rect x="20" y="97" width="58" height="72"/><circle class="kn" cx="89" cy="96" r="4.6"/></svg></div>`;

/** The names on the plates over the door. */
export const platesHtml = (p, n = 4, fifth = "Calculator") => [...AGENTS, fifth].slice(0, n).map((a, i) => `<div class="np" id="${p}-np${i}" style="left:${PLATES[i].x}px;top:${PLATES[i].y}px">${a}</div>`).join("");

/** Each agent's name in its room, over the place where messages pass. */
export const roomNames = (p, n = 4, fifth = "bc") => [...AGENTS, fifth].slice(0, n).map((a, i) => `<div class="rn" id="${p}-rn${i}" style="top:${room(i).top + 11}px">${a}</div>`).join("");
export const roomKinds = (p, kinds) => kinds.map((a, i) => (a ? `<div class="rk" id="${p}-rk${i}" style="top:${room(i).top + 19}px">${a}</div>` : "")).join("");

/** The ways behind the wall, one for each room. */
export const routesHtml = (p, rooms = [0, 1, 2, 3]) => `<svg class="over routes">${rooms.map((i) => `<path id="${p}-way${i}" d="${way(i)}" pathLength="100"/>`).join("")}</svg>`;

/** The little slips in the translators' hands. They come out from behind the wall. */
export const minisHtml = (p, rooms = [0, 1, 2, 3]) => `<div class="minis">${rooms.map((i) => `<div class="mini" id="${p}-mini${i}" style="left:${BOOTH - 26}px;top:${room(i).floor - 72}px">?</div>`).join("")}</div>`;

/** The places between a translator and its agent. */
export const stripCss = (sc) => `
${sc} .st { position: absolute; left: ${STRIP.x}px; width: ${STRIP.w}px; height: ${STRIP.h}px; box-sizing: border-box; background: var(--surface); border: 1.8px solid var(--ink); border-radius: 4px; padding: 6px 13px 0; font: 400 18.4px/27px "JetBrains Mono", monospace; font-variant-ligatures: none; color: var(--ink); white-space: pre; }
${sc} .st b { font-weight: 700; color: var(--link); }
${sc} .st i { font-style: normal; color: var(--muted); }
${sc} .slot { position: absolute; left: ${STRIP.x}px; width: ${STRIP.w}px; height: ${STRIP.h}px; box-sizing: border-box; border: 2px dashed color-mix(in oklab, var(--ink) 40%, transparent); border-radius: 4px; }
`;
export const stripTop = (i) => room(i).top + STRIP.dy;
export const YROWS = YS;

// ---------------------------------------------------------------- what the lab is, in the empty room
const F = room(4).top;
export const noteCss = (sc) => `
${sc} .lab { position: absolute; left: 832px; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 0.4px; color: var(--ink2); white-space: nowrap; }
${sc} .lab b { font-weight: 700; letter-spacing: 3px; color: var(--link); }
`;
export const noteHtml = (p, third = "") => `<div class="lab" id="${p}-lab0" style="top:${F + 12}px"><b>LOCAL RUN</b></div>
<div class="lab" id="${p}-lab1" style="top:${F + 38}px">THE MODEL IS A STAND-IN THAT ALWAYS SAYS 391. THIS TESTS THE WAY THERE AND BACK.</div>
<div class="lab" id="${p}-lab2" style="top:${F + 63}px">HERMES AND OPENCLAW ARE STAND-INS TOO. CLAUDE CODE AND CODEX ARE THE REAL PROGRAMS.</div>${third ? `
<div class="lab" id="${p}-lab3" style="top:${F + 88}px">${third}</div>` : ""}`;

// ---------------------------------------------------------------- the app from outside: what you see
export const WIN = { x: 110, y: 206, w: 480, h: 510, bar: 46, row: 116 };
export const winCss = (sc) => `
${sc} .win { position: absolute; left: ${WIN.x}px; top: ${WIN.y}px; width: ${WIN.w}px; height: ${WIN.h}px; box-sizing: border-box; border: 2.2px solid var(--ink); border-radius: 12px; background: var(--surface); box-shadow: 0 30px 50px -36px rgba(28,27,24,.5); }
${sc} .win .bar { position: absolute; left: 0; right: 0; top: 0; height: ${WIN.bar}px; border-bottom: 1.5px solid var(--line); display: flex; align-items: center; gap: 9px; padding-left: 18px; font: var(--display-w) 27px/1 var(--display); color: var(--ink); }
${sc} .win .bar i { width: 11px; height: 11px; border: 1.5px solid var(--ink2); border-radius: 50%; box-sizing: border-box; }
${sc} .win .bar span { margin-left: 10px; }
${sc} .wq { position: absolute; left: ${WIN.x + 22}px; font: italic var(--serif-w) 25px/1 var(--serif); color: var(--ink); white-space: nowrap; }
${sc} .wt { position: absolute; right: ${1920 - WIN.x - WIN.w + 18}px; font: 600 16px/1 "JetBrains Mono", monospace; color: var(--link); padding: 5px 9px; border: 1.6px solid var(--link); border-radius: 5px; white-space: nowrap; }
${sc} .wa { position: absolute; left: ${WIN.x + 22}px; font: var(--display-w) 56px/1 var(--display); color: var(--link); white-space: nowrap; }
${sc} .wl { position: absolute; left: ${WIN.x + 16}px; width: ${WIN.w - 32}px; height: 0; border-top: 1.5px solid var(--line); }
${sc} .wd { position: absolute; left: ${WIN.x + 24}px; width: 62px; height: 12px; display: flex; gap: 12px; }
${sc} .wd i { width: 10px; height: 10px; border-radius: 50%; background: color-mix(in oklab, var(--ink) 34%, transparent); }
`;
export const rowY = (i) => WIN.y + WIN.bar + i * WIN.row;
/** The window, with one row for each time the question is asked. dots: an answer is on its way. */
export const winHtml = (p, { answers = false } = {}) => `<div class="win" id="${p}-win"><div class="bar"><i></i><i></i><i></i><span>XO Space</span></div></div>
${[0, 1, 2, 3].map((i) => `${i ? `<div class="wl" style="top:${rowY(i)}px"></div>` : ""}<div class="wq" id="${p}-wq${i}" style="top:${rowY(i) + 18}px">What is 17 times 23?</div><div class="wt" id="${p}-wt${i}" style="top:${rowY(i) + 14}px">${FOLDERS[i]}</div><div class="wd" id="${p}-wd${i}" style="top:${rowY(i) + 76}px"><i></i><i></i><i></i></div>${answers ? `<div class="wa" id="${p}-wa${i}" style="top:${rowY(i) + 54}px">391</div>` : ""}`).join("")}`;
