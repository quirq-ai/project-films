// The map's words, in the one place they stand: frames 06 and 12 mount the same plate.

export const mapCss = (sc) => `
${sc} .st { position: absolute; font: var(--display-w) 48px/1 var(--display); color: var(--ink); white-space: nowrap; }
${sc} .st.p { color: var(--link); }
${sc} .nt { position: absolute; font: italic var(--serif-w) 32px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
${sc} .nt.l { color: var(--link); }
${sc} .fn { position: absolute; width: 50px; text-align: center; font: var(--display-w) 40px/1 var(--display); color: var(--ink); }
`;
/** The three names. */
export const mapNames = (p) => `<div class="st p" id="${p}-np" style="left:364px;top:332px">the password</div>
<div class="st" id="${p}-nf" style="left:586px;top:692px">the photos</div>
<div class="st" id="${p}-nd" style="left:1140px;top:338px;width:300px;text-align:center">the database</div>`;
/** The numbers on the three flags. */
export const mapFlags = (p) => [[266, 410, 1], [478, 790, 1], [1446, 590, 2]].map(([x, y, n], i) => `<div class="fn" id="${p}-fn${i + 1}" style="left:${x + 1}px;top:${y - 96}px">${n}</div>`).join("");
