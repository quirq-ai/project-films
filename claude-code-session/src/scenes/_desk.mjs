// The desk of frames 05 to 10 and 18: the window on its easel, the check, the lamp and the
// notebook, each at one place (assets/plates/src/desk-geo.mjs). Nothing moves from one frame to
// the next unless the voice says so.
import { BOOK, GLASS, LAMP, WHEELS } from "../../assets/plates/src/desk-geo.mjs";
import { dashedBox, lamp } from "../../assets/plates/src/objects.mjs";
import { beam, bookName, box, glass, len, over, pl, rows, screen } from "./_kit.mjs";

export const MOUTH = lamp(LAMP.x, LAMP.y, { tilt: LAMP.tilt, reach: LAMP.reach }).mouth;
const FAR = [[BOOK.x + BOOK.w - 1, BOOK.y + 1], [BOOK.x + BOOK.w - 1, BOOK.y + BOOK.h - 1], [BOOK.x + 74, BOOK.y + BOOK.h - 1]];
export const deskCss = (sc) => `
${sc} .place path { stroke: var(--ink2); stroke-width: 2; }
${sc} .plate-svg .K-lamp, ${sc} .plate-svg .K-lamp2 { color: var(--ink); }
${sc} .glass .g { margin-top: 12px; }
`;
/** The window's place on its easel, with any content. */
export const deskWindow = (id, body, bar = "claude &nbsp;~/party") => glass(id, box(GLASS.x, GLASS.y, GLASS.w, GLASS.h), bar, body);
/** The window's content as it was when it was closed. */
export const taskWindow = (p) => glass(`${p}-win`, box(GLASS.x, GLASS.y, GLASS.w, GLASS.h), "claude &nbsp;~/party",
  screen(p).replace(/class="ln (says|lit)" id="s\d\d-w8"/g, (m) => m.replace("ln ", "ln g ")));
export const desk = (ctx, p, { light = true, named = true, lines = true } = {}) => `
<div class="sheet dim" id="${p}-sheet" style="${box(BOOK.x, BOOK.y, BOOK.w, BOOK.h)}"></div>
${light ? beam(`${p}-beam`, MOUTH, FAR) : ""}
${pl(ctx, "desk")}
${over([len(dashedBox(GLASS.x, GLASS.y, GLASS.w, GLASS.h, 15, 11), `${p}-gap`)], "place")}
${named ? bookName(`${p}-name`) : ""}
${lines ? rows(p) : ""}`;
export const C = `{ x: ${WHEELS.x}, y: ${WHEELS.y}, r: ${WHEELS.r} }`; // the wheels, for H.wheels
