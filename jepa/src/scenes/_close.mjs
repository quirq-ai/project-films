// The last row of every writings film: where to read more, where the essays' source lives, and
// who wrote them. The same words, place and look in all of them, so do not restyle it.
//
// In the closing scene (git/src/scenes/21-close.mjs is the pattern):
//   import { closeCss, closeHtml } from "./_close.mjs";
//   css:  `${closeCss("#s21")} ...`        the row sits at y 690, the credit at y 796
//   html: `... ${closeHtml("s21")}`
//   motion (it runs on its own, so paste these lines and change the ids):
//     const end = seg.voStart + seg.vo.duration;
//     k.rise($("#s21-more"), end + 0.1, { y: 16, dur: 0.7 });
//     k.rise($("#s21-url"), end + 0.35, { y: 16, dur: 0.7 });
//     k.rise($("#s21-credit"), end + 0.8, { y: 12, dur: 0.8 });
// Give the closing frame a `hold` of 4 or more, so that the row can be read and noted down.

export const closeCss = (root, top = 690) => `
${root} .links { position: absolute; left: 0; right: 0; top: ${top}px; display: flex; justify-content: center; align-items: stretch; gap: 26px; white-space: nowrap; }
${root} .links .more, ${root} .links .url { display: flex; align-items: center; gap: 14px; height: 58px; padding: 0 30px 0 26px; border: 2px solid var(--link); border-radius: 999px; box-sizing: border-box; box-shadow: 0 18px 40px -24px rgba(28,27,24,.4); }
${root} .links .more { background: var(--link); color: var(--surface); }
${root} .links .more i { font: italic var(--serif-w) 33px/1 var(--serif); }
${root} .links .more b { font: 500 28px/1 "JetBrains Mono", monospace; letter-spacing: 0.5px; }
${root} .links .url { background: var(--surface); color: var(--link); font: 500 25px/1 "JetBrains Mono", monospace; letter-spacing: 0.5px; }
${root} .links svg { width: 26px; height: 26px; stroke: currentColor; stroke-width: 2; fill: none; stroke-linecap: round; stroke-linejoin: round; flex: none; }
${root} .credit { position: absolute; left: 0; right: 0; top: ${top + 106}px; display: flex; justify-content: center; align-items: baseline; white-space: nowrap; }
${root} .credit .in { display: flex; align-items: baseline; gap: 16px; padding: 8px 24px; border-radius: 999px; background: color-mix(in oklab, var(--bg) 90%, transparent); box-shadow: 0 0 24px 10px color-mix(in oklab, var(--bg) 85%, transparent); }
${root} .credit .by { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
${root} .credit .name { font: 400 34px/1 var(--display); color: var(--ink); letter-spacing: 0.01em; }
`;

const BOOK = `<svg viewBox="0 0 24 24"><path d="M12 6.4C9 4.5 6 4.5 2.8 5.6v13c3.2-1.1 6.2-1.1 9.2.8 3-1.9 6-1.9 9.2-.8v-13C18 4.5 15 4.5 12 6.4zM12 6.4v13"/></svg>`;
const BRANCH = `<svg viewBox="0 0 24 24"><circle cx="6" cy="5.5" r="2.2"/><circle cx="6" cy="18.5" r="2.2"/><circle cx="18" cy="8" r="2.2"/><path d="M6 7.7v8.6M18 10.2c0 4-6 3-11 6.4"/></svg>`;

export const closeHtml = (id) => `<div class="links"><span class="more" id="${id}-more">${BOOK}<i>Read more on</i><b>quirq.xyz</b></span><span class="url" id="${id}-url">${BRANCH}github.com/sharmasuraj0123/writings</span></div>
<div class="credit" id="${id}-credit"><div class="in"><span class="by">WRITTEN BY</span><span class="name">Suraj Sharma · XO Labs</span></div></div>`;
