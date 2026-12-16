// The bell of the film: what an agent would have to ring if the screen had to be told. Drawn once, on
// a bracket by a door; in 02 five hooks and four bells, in 10 one, in 12 and 13 the five that would
// have rung. The middle of the hook is at x, y. .bb swings, .bw are the sound marks.

export const bellCss = (sc) => `
${sc} .bell path, ${sc} .bell circle { stroke: currentColor; stroke-width: 2; stroke-linejoin: round; stroke-linecap: round; fill: none; stroke-dasharray: none; }
${sc} .bell { color: var(--ink); }
${sc} .bell .bf { fill: var(--surface); }
${sc} .bell .bk { fill: color-mix(in oklab, var(--ink) 32%, var(--bg)); }
${sc} .bell .th { stroke-width: 1.2; }
${sc} .bell .bw { opacity: 0; }
`;

const HOOK = `<g class="bh"><path class="bk" d="M-30 -20H-24V16H-30Z"/><path d="M-24 -10H-4C4 -10 4 0 0 0"/><path class="th" d="M-24 8C-16 8 -12 2 -12 -10"/></g>`;
const BODY = `<circle class="bf" cx="0" cy="5" r="4.5"/><circle class="bk" cx="0" cy="55" r="5"/><path class="bf" d="M-8 10H8C9 26 14 36 21 45H-21C-14 36 -9 26 -8 10Z"/><path class="bf" d="M-23 45H23V51H-23Z"/><path class="th" d="M-8.6 17H8.6M-14.5 37H14.5"/>`;
const WAVES = `<path d="M-34 22C-40 30 -40 42 -34 50"/><path d="M-43 15C-52 28 -52 44 -43 57"/><path d="M34 22C40 30 40 42 34 50"/><path d="M43 15C52 28 52 44 43 57"/>`;

export const bell = (id, x, y, k = 1, { hook = true, body = true, cls = "" } = {}) => `<g class="bell${cls ? " " + cls : ""}" id="${id}" transform="translate(${x} ${y}) scale(${k})">${hook ? HOOK : ""}${body ? `<g class="bw">${WAVES}</g><g class="bb">${BODY}</g>` : ""}</g>`;
