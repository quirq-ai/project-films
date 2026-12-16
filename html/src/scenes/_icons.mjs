// The film's two ideas as two small drawings: the rule book (a rule for every mistake) and the
// cabinet with one drawer out (a ready answer for every gap). They stand for the chapters in 02 and
// come back for the answer in 23. Viewbox 250 x 210.

const p = `pathLength="100"`;
const page = (x0, dir) => [72, 92, 112, 132].map((y, i) => `M${x0} ${y + (dir < 0 ? -i * 0 : 0)}h${dir * [74, 66, 78, 52][i]}`).join("");
export const BOOK = `
<path ${p} d="M125 50C98 32 54 30 14 40V168C54 158 98 160 125 178C152 160 196 158 236 168V40C196 30 152 32 125 50Z"/>
<path ${p} d="M125 50V178"/>
<path ${p} class="d" d="M14 176C54 166 98 168 125 186C152 168 196 166 236 176M14 183C54 173 98 175 125 193C152 175 196 173 236 183"/>
<path ${p} class="d" d="${page(32, 1)}"/>
<path ${p} class="d" d="M146 72h70M146 112h74M146 132h50"/>
<path ${p} class="a" d="M146 92h68"/>`;

const cells = [];
for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) if (!(r === 1 && (c === 2 || c === 3))) cells.push(`M${14 + c * 44.4 + 15} ${22 + r * 42 + 21}h14`);
export const DRAWER = `
<path ${p} d="M14 22H236V190H14Z"/>
<path ${p} class="d" d="M14 64H103M192 64H236M14 106H103M192 106H236M14 148H236M58.4 22V190M102.8 22V64M102.8 124V190M147.2 22V50M147.2 124V190M191.6 22V64M191.6 124V190"/>
<path ${p} class="d" d="${cells.join("")}"/>
<path ${p} class="a" d="M94 74H200V124H94Z"/>
<path ${p} class="a" d="M106 74V48H188V74M118 60h44"/>
<path ${p} class="a" d="M134 102h26"/>`;

export const iconCss = (sc) => `
${sc} .ic { overflow: visible; fill: none; stroke: var(--ink); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; }
${sc} .ic path { stroke-dasharray: 100 110; }
${sc} .ic .d { stroke: var(--ink2); stroke-width: 1.8; }
${sc} .ic .a { stroke: var(--link); stroke-width: 3.6; }
`;
