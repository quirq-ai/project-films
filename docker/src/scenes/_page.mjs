// dockerd's page for one container, as frame 08 fills it in and frame 09 still has it on the desk
// when the request to start arrives. Every value is the lab's (lab/out.txt, sections 2 and 8).
import { folder } from "../../assets/plates/src/lib.mjs";

const ROWS = [["ID", "0beb89ee8392"], ["FOLDER", `<svg viewBox="0 0 74 58">${folder(2, 4, 68, 50)}</svg><code>config.v2.json</code><code>hostconfig.json</code>`], ["STATUS", "created"], ["PROCESS", "none yet"]];

/** The sheet of paper both pages are written on. */
export const sheetCss = (sc) => `
${sc} .pg { position: absolute; left: 664px; top: 330px; width: 1126px; height: 428px; background: var(--surface); border: 2px solid var(--ink); border-radius: 5px; box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 40px 80px -30px rgba(28,27,24,.35); }
${sc} .pg .top { display: flex; justify-content: space-between; align-items: center; height: 62px; padding: 0 34px; border-bottom: 2px solid var(--ink); font: 400 21px/1 "JetBrains Mono", monospace; color: var(--ink2); }
${sc} .src { position: absolute; left: 664px; top: 800px; width: 1126px; text-align: right; font: 400 19px/1 "JetBrains Mono", monospace; letter-spacing: .5px; color: var(--muted); }`;

export const pageCss = (sc) => `
${sc} .reg .top b { font-weight: 600; color: var(--link); }
${sc} .reg .rule { position: absolute; left: 244px; top: 62px; bottom: 0; width: 1.5px; background: color-mix(in oklab, var(--link) 45%, transparent); }
${sc} .reg .ro { display: flex; align-items: center; height: 91px; border-bottom: 1.5px solid var(--line); }
${sc} .reg .ro:last-child { border-bottom: 0; }
${sc} .reg .ro .rk { width: 244px; padding-left: 34px; box-sizing: border-box; font: 500 20px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
${sc} .reg .ro .rw { padding-left: 34px; font: var(--display-w) 58px/1 var(--display); color: var(--ink); display: flex; align-items: center; gap: 26px; white-space: nowrap; }
${sc} .reg .ro .rw svg { width: 74px; height: 58px; overflow: visible; color: var(--ink); }
${sc} .reg .ro .rw svg path { stroke: currentColor; stroke-width: 2.4; fill: none; }
${sc} .reg .ro .rw code { font: 400 25px/1 "JetBrains Mono", monospace; color: var(--ink2); }
${sc} .reg .ro:last-child .rw { color: var(--link); }`;

/** ids: p-pg the page, p-top its first line, p-ok the answer, p-v0 to p-v3 the values. */
export const page = (p, top, ok = "") => `<div class="pg reg" id="${p}-pg"><div class="top"><span id="${p}-top">${top}</span><b id="${p}-ok">${ok}</b></div><div class="rule"></div>${ROWS.map(([k, v], i) => `<div class="ro"><div class="rk">${k}</div><div class="rw" id="${p}-v${i}">${v}</div></div>`).join("")}</div>`;
