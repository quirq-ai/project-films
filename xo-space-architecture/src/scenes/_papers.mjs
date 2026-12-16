// The two papers of the film. The agent's log: long folded paper with holes along its edges, in ink.
// The watcher's notes: a ruled page with a margin, in blue, because the watcher writes them.

export const paperCss = (sc) => `
${sc} .nb, ${sc} .ff { position: absolute; background: var(--surface); box-shadow: 0 2px 5px rgba(28,27,24,.05), 0 26px 50px -30px rgba(28,27,24,.5); }
${sc} .nb { border: 1.6px solid var(--con); }
${sc} .nb::before { content: ""; position: absolute; left: 30px; top: 0; bottom: 0; width: 1.6px; background: color-mix(in oklab, var(--link) 50%, transparent); }
${sc} .ph { position: absolute; left: 48px; top: 14px; font: 500 18px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--ink2); white-space: nowrap; }
${sc} .nb .rw { position: absolute; left: 31px; right: 0; top: 46px; }
${sc} .nb .r { position: relative; height: 38px; border-top: 1.3px solid var(--line); padding: 0 16px 0 17px; display: flex; align-items: center; gap: 22px; font: 500 21px/1 "JetBrains Mono", monospace; color: var(--link); white-space: nowrap; }
${sc} .ff { border-top: 1.4px dashed var(--con); border-bottom: 1.4px dashed var(--con); }
${sc} .ff::before, ${sc} .ff::after { content: ""; position: absolute; top: 0; bottom: 0; width: 28px; background: radial-gradient(circle at 14px 19px, var(--bg) 0 4.6px, var(--con) 5px 6px, transparent 6.8px) 0 0 / 28px 38px repeat-y; }
${sc} .ff::before { left: 0; border-left: 1.4px solid var(--con); border-right: 1.4px dashed var(--con); }
${sc} .ff::after { right: 0; border-right: 1.4px solid var(--con); border-left: 1.4px dashed var(--con); }
${sc} .ff .rw { position: absolute; left: 29px; right: 29px; top: 46px; }
${sc} .ff .r { position: relative; height: 38px; padding: 0 14px 0 18px; display: flex; align-items: center; gap: 16px; font: 400 20px/1 "JetBrains Mono", monospace; color: var(--muted); white-space: nowrap; }
${sc} .ff .r:nth-child(odd) { background: color-mix(in oklab, var(--ink) 4%, transparent); }
${sc} .ff .r b { font-weight: 500; color: var(--ink); }
`;

/** A list of what is running, and clippings of the real page. */
export const listCss = (sc) => `
${sc} .rl { position: absolute; background: var(--surface); border: 2px solid var(--ink); box-sizing: border-box; }
${sc} .rl .rh { height: 42px; background: var(--ink); color: var(--bg); font: 500 18px/42px "JetBrains Mono", monospace; letter-spacing: 2px; padding: 0 18px; white-space: nowrap; overflow: hidden; }
${sc} .rl .rr { position: relative; height: 38px; display: flex; align-items: center; gap: 16px; padding: 0 18px; border-bottom: 1.3px solid var(--line); font: 500 21px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
${sc} .rl .rr:last-child { border-bottom: none; }
${sc} .rl .rr u { flex: none; width: 11px; height: 11px; background: var(--ink); text-decoration: none; }
${sc} .cl { position: absolute; overflow: hidden; box-sizing: border-box; background: var(--surface); border: 1.6px solid var(--con); box-shadow: 0 2px 5px rgba(28,27,24,.05), 0 26px 50px -30px rgba(28,27,24,.5); }
${sc} .cl .sh { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; transform-origin: 0 0; }
${sc} .cl .sh img { position: absolute; left: 0; top: 0; width: 1600px; height: 1000px; display: block; }
${sc} .cl .mk { position: absolute; background: color-mix(in oklab, var(--link) 17%, transparent); border-left: 2.5px solid var(--link); }
`;

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const box = (o) => `left:${o.x}px;top:${o.y}px;width:${o.w}px;height:${o.h}px`;

/** The notes. rows: each a list of cells, already written. */
export const notes = (id, o) => `<div class="nb" id="${id}" style="${box(o)}"><div class="ph">${o.head}</div><div class="rw">${o.rows.map((r, i) => `<div class="r" id="${id}-r${i}">${r}</div>`).join("")}</div></div>`;
/** The log. */
export const log = (id, o) => `<div class="ff" id="${id}" style="${box(o)}"><div class="ph">${o.head}</div><div class="rw">${o.rows.map((r, i) => `<div class="r" id="${id}-r${i}">${r}</div>`).join("")}</div></div>`;
/** A list of what is running: the operating system's own, with made-up programs, or the screen's. */
export const list = (id, o) => `<div class="rl" id="${id}" style="${box(o)}"><div class="rh">${o.head}</div>${o.rows.map((r, i) => `<div class="rr" id="${id}-r${i}"><u></u><span>${r}</span></div>`).join("")}</div>`;
/** The programs of the EXAMPLE list, in 02 and again in 09. */
export const PROGRAMS = ["calendar", "mail", "music", "photos", "web browser"];
/** A clipping of the real page: a window on it at x, y (w by h), showing the page from sx, sy (in the
 *  page's own pixels) and s times as large. inner: marks, in the page's own pixels. */
export const clip = (ctx, id, o) => `<div class="cl" id="${id}" style="${box(o)}"><div class="sh" id="${id}-sh" style="transform:translate(${(-o.sx * o.s).toFixed(2)}px,${(-o.sy * o.s).toFixed(2)}px) scale(${o.s})">${[].concat(o.src).map((f, i) => `<img id="${id}-p${i}" src="${ctx.capture(f + "@2x.png")}" alt="">`).join("")}${o.inner ?? ""}</div></div>`;
/** One line of the log as it can be shown: its time, then its pieces with "..." where it is cut.
 *  last: how many characters of the last piece to show, if it is cut too. */
export const cutLine = (c, { last = 0 } = {}) => {
  const ps = c.cut.map((p, i, all) => esc(last && i === all.length - 1 && p.length > last ? p.slice(0, last) : p));
  return `<i>${c.t}</i><span>{... <b>${ps.join("</b> ... <b>")}</b> ...}</span>`;
};
