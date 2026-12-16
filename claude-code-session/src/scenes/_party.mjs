// The folder of frames 02 and 03: five small files with their names, and the place of the page.
import { CHECK, FILE, FILES, FOLDER, LINKS, PAGE } from "../../assets/plates/src/party-geo.mjs";
import { box, esc, glass, lab, labPx, pl, screen, X, Y, Z } from "./_kit.mjs";

export const WIN = { x: 130, y: 205, w: 750, h: 640 };
export const partyCss = (sc) => `
${sc} .glass .body { padding: 20px 26px 0 28px; font-size: 25px; line-height: 39px; }
${sc} .glass .ln { height: 39px; }
${sc} .glass .g { margin-top: 21px; }
${sc} .glass u { position: absolute; height: 3.5px; background: var(--glint); border-radius: 2px; transform-origin: 0 50%; }
${sc} .fname { letter-spacing: 0; font-size: 18px; line-height: 20px; }
${sc} .h1, ${sc} .h2, ${sc} .lk { position: absolute; white-space: nowrap; color: var(--ink); }
${sc} .h1 { font: var(--display-w) 110px/1 var(--display); letter-spacing: -0.01em; }
${sc} .h2 { font: var(--display-w) 55px/1 var(--display); }
${sc} .lk { font: var(--serif-w) 35px/44px var(--serif); border-bottom: 2px solid var(--ink); }
${sc} .plate-svg .K-place { color: var(--ink2); }
${sc} .plate-svg .K-w0, ${sc} .plate-svg .K-w1, ${sc} .plate-svg .K-w2 { color: var(--ink2); }
${sc} .plate-svg .K-w0 { color: var(--link); stroke-width: 3.4; }
`;
const CH = 15; // one sign of the window's type is 15 px wide
/** The window, with the two lines under "She is turning ninety". */
export const win = (p, n, more = "") => glass(`${p}-win`, `left:${WIN.x}px;top:${WIN.y}px;width:${WIN.w}px;height:${WIN.h}px`, "claude &nbsp;~/party",
  screen(p, n).replace(/class="ln (says|lit)" id="s\d\d-w(\d)"/g, (m, c, i) => (+i === 9 ? m : m.replace("ln ", "ln g "))))
  .replace(/<\/div><\/div>$/, `</div><u id="${p}-u0" style="left:${28 + 31 * CH}px;top:96px;width:${14 * CH}px"></u><u id="${p}-u1" style="left:${28 + 2 * CH}px;top:135px;width:${6 * CH}px"></u>${more}</div>`);
/** Top of line i of the window, from the window's own top. */
export const lineY = (i) => 60 + i * 39 + 21 * [2, 4, 6, 8].filter((g) => i >= g).length;
/** What waits in the folder for the page, and says what the folder is. */
export const waits = (p) => `
${lab(`${p}-files`, 1574, 118, "YOUR FILES", { at: "r", cls: "acc" })}
${lab(`${p}-html`, PAGE.x + PAGE.w / 2, PAGE.y + 226, "party.html", { at: "c", cls: "mut" })}
${lab(`${p}-none`, PAGE.x + PAGE.w / 2, PAGE.y + 256, "NOT WRITTEN YET", { at: "c", cls: "mut" })}
${labPx(`${p}-ex`, 132, 856, "AN EXAMPLE, MADE UP FOR THIS FILM", { cls: "mut" })}`;
export const folder = (ctx, p) => `
<div class="sheet" id="${p}-fs" style="${box(FOLDER.x + 2, FOLDER.y + 37, FOLDER.w - 4, FOLDER.h - 38)};opacity:.55"></div>
${pl(ctx, "party")}
${lab(`${p}-tab`, FOLDER.x + 22, FOLDER.y + 6, "party/", { cls: "acc0" })}
${FILES.map((f, i) => lab(`${p}-n${i}`, FILE.x + FILE.w / 2, FILE.y + i * FILE.pitch + FILE.h + 4, f, { at: "c", cls: "fname" })).join("")}`;
export const page = (p) => `
<div class="h1" id="${p}-h1" style="left:${X(PAGE.x + 34)}px;top:${Y(PAGE.y + 54)}px">Ada's party</div>
<div class="h2" id="${p}-h2" style="left:${X(PAGE.x + 37)}px;top:${Y(PAGE.y + 172)}px">Saturday, four o'clock</div>
${["The way there", "What to bring", "The songs"].map((t, i) => `<div class="lk" id="${p}-a${i}" style="left:${X(PAGE.x + 38)}px;top:${Y(LINKS[i]) - 24}px">${esc(t)}</div>`).join("")}`;
export { CHECK, PAGE, Z };
