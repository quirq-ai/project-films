// The world plate (assets/plates/src/day.mjs) as the scenes use it: a window on the sheet, the
// camera positions, the colours, and which groups a scene shows.
//
// Screen x = cam[0] + cam[2] * plate x, the same for y. A scene moves the sheet with
// tl.fromTo("#sNN-w", ...) between positions; motion() runs on its own, so it writes the numbers.
//   BASE  [120, 200, 1.05]   everything, from you to your workspace   x 10, y 8 in the window
//   HOUSE [-218, 198, 1.74]  the program's house alone                x -328, y 6
//   JOB   [-267, 10, 1.35]   the third worker and the table of jobs   x -377, y -182
export const VIEW = { x: 110, y: 192, w: 1700, h: 690 };

const DET = "groundld groundrd housed diald deskd benchd1 benchd2 benchd3 bodyd1 bodyd2 bodyd3 vaultd td1 td2 td3 boxd diskd youd shutd1 shutd2 shutd3".split(" ");
const OURS = "r1 r2 r3 r4 r5 r3b r5b ask scan".split(" ");
const NAMES = "n-program n-database n-you n-box n-disk".split(" ");
const of = (sc, keys) => keys.map((k) => `${sc} .plate-day .K-${k}`).join(", ");

/** The house, its workers, the database: the groups that always come together. */
export const HOUSE = "house housed bell dial diald desk deskd".split(" ");
export const WORKERS = [1, 2, 3].flatMap((n) => [`cone${n}`, `bench${n}`, `benchd${n}`, `body${n}`, `bodyd${n}`, `head${n}`, `lamp${n}`, `bulb${n}`]);
export const SHUT = "shut1 shut2 shut3 shutd1 shutd2 shutd3".split(" ");
export const VAULT = "pipes vault vaultd t1 t2 t3 td1 td2 td3 old1 old2 old3 old3b".split(" ");
export const GROUND = "groundl groundld groundr groundrd".split(" ");
export const YOU = "you youd table laptop".split(" ");
export const BOX = "box boxd win eye winfill prompt".split(" ");
export const DISK = "disk diskd cable".split(" ");
export const PLOT = "plot pegs".split(" ");

/** css for a scene that shows only `show` of the world. view: its own window, if not VIEW. */
export const worldCss = (sc, show, v = VIEW, fade = 46) => `
${sc} .wv { position: absolute; left: ${v.x}px; top: ${v.y}px; width: ${v.w}px; height: ${v.h}px; overflow: hidden; -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 ${fade}px, #000 calc(100% - ${fade}px), transparent 100%); mask-image: linear-gradient(90deg, transparent 0, #000 ${fade}px, #000 calc(100% - ${fade}px), transparent 100%); }
${sc} .world { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; transform-origin: 0 0; }
${sc} .plate-day .K { display: none; color: var(--ink); }
${of(sc, show)} { display: inline; }
${sc} .plate-day .K text { fill: currentColor; }
${of(sc, DET)} { color: var(--ink2); }
${of(sc, ["old1", "old2", "old3", "old3b"])} { color: color-mix(in oklab, var(--ink) 24%, var(--bg)); }
${of(sc, OURS)} { color: var(--link); }
${["r1", "r2", "r3", "r4", "r5"].map((k) => `${sc} .plate-day .K-${k} text`).join(", ")} { fill: var(--ink); }
${of(sc, NAMES)} { color: var(--muted); }
${of(sc, ["cone1", "cone2", "cone3", "bulb1", "bulb2", "bulb3", "prompt", "winfill"])} { color: var(--link); }
${sc} .tint { opacity: 0.2; }
${sc} .cone { opacity: 0.13; }
${of(sc, ["plot"])} { color: var(--con); }
${of(sc, ["pegs", "r3e", "r5e"])} { color: var(--ink2); }
`;

/** The clock's two hands, drawn by the scene so that they can turn: angles in degrees. */
export const hands = (id, h, m, cx = 530, cy = 174, r = 34) => `
<g id="${id}-h" transform="rotate(${h} ${cx} ${cy})"><path pathLength="100" d="M${cx},${cy + r * 0.14}L${cx},${cy - r * 0.48}" stroke-width="3.4"/></g>
<g id="${id}-m" transform="rotate(${m} ${cx} ${cy})"><path pathLength="100" d="M${cx},${cy + r * 0.18}L${cx},${cy - r * 0.76}" stroke-width="2.2"/></g>
<circle pathLength="100" cx="${cx}" cy="${cy}" r="${r * 0.07}" fill="currentColor" stroke="none"/>`;
/** Angles for a time of day. */
export const at = (h, m, s = 0) => [((h % 12) + m / 60 + s / 3600) * 30, (m + s / 60) * 6];

/** A plate without the groups a scene never shows: what is switched off stays out of the page. */
export const only = (svg, keep) => svg.replace(/<g class="K K-([\w-]+)"[^>]*>[\s\S]*?<\/g>/g, (m, key) => (keep(key) ? m : ""));

/** The window with the sheet in it. over: extra svg drawn on the sheet, in plate units. */
export const world = (ctx, id, over, show) => `<div class="wv" id="${id}-wv"><div class="world" id="${id}-w">${only(ctx.plate("day"), (key) => show.includes(key)).replace(/<\/svg>\s*$/, `<g class="over" id="${id}-over" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${over}</g></svg>`)}</div></div>`;
