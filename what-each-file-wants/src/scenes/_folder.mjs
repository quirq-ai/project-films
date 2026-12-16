// The folder: five files under five tabs, in the same places from frame 02 to the last one. Each
// tab has a slip for its label. A slip stays empty until its chapter has decided what that file
// wants; then the label is written and stays (KEPT says which are filled when a frame begins).
//
// In a scene:
//   css:    ${folderCss("#s04")}
//   html:   ${folderHtml("04", { on: ["cat"] })}
//   motion: withFolder("04", function (tl, S, T, k, seg, el, F) { ... F.fill("cat", at) ... })
// withFolder() puts folderMotion's text inside the scene's motion, because motion runs on its own.

export const EDGE = 318; // the folder's edge: the tabs stand on it, the open folder hangs below
const TOP = 206, X0 = 110, X1 = 1810, GAP = 10;
const WIDE = 520, NARROW = (X1 - X0 - WIDE - 4 * GAP) / 4;

/** name, what it wants, and what gives it that. x, w: the tab, and the column under it. */
export const FILES = {
  title: { name: "title.txt", want: "to be left alone", how: "NOTHING", x: X0, w: WIDE },
  words: { name: "words.json", want: "every letter back", how: "ZIP" },
  cat: { name: "cat.jpg", want: "to look the same", how: "JPEG" },
  film: { name: "film.mp4", want: "to play anywhere", how: "H.264" },
  log: { name: "film.log", want: "any line, quickly", how: "ZIP IN 100S" },
};
["words", "cat", "film", "log"].forEach((f, i) => Object.assign(FILES[f], { x: X0 + WIDE + GAP + i * (NARROW + GAP), w: NARROW }));

/** Which labels are already written when a frame begins. */
const KEPT = { "02": [], "04": [], "05": [], "06": ["cat"], "07": ["cat"], "08": ["cat", "words"], "09": ["cat", "words"], 10: ["cat", "words"], 12: ["cat", "words"], 13: ["cat", "words", "film"], 14: ["cat", "words", "film"], 16: ["cat", "words", "film", "log"], 17: ["cat", "words", "film", "log", "title"], 18: ["cat", "words", "film", "log", "title"] };

const tab = (x, w) => `M${x} ${EDGE}L${x + 9} ${TOP + 20}Q${x + 12} ${TOP} ${x + 32} ${TOP}H${x + w - 32}Q${x + w - 12} ${TOP} ${x + w - 9} ${TOP + 20}L${x + w} ${EDGE}`;

export const folderCss = (sc) => `
${sc} .fo { position: absolute; inset: 0; pointer-events: none; }
${sc} .fo-l { position: absolute; left: 0; top: 0; width: 1920px; height: 1080px; overflow: visible; fill: none; stroke-linejoin: round; stroke-linecap: round; }
${sc} .fo-l path { stroke-dasharray: 100 110; }
${sc} .fo-l .tb { fill: color-mix(in oklab, var(--surface) 78%, var(--bg)); stroke: color-mix(in oklab, var(--ink) 62%, var(--bg)); stroke-width: 2; }
${sc} .fo-l .ta { fill: color-mix(in oklab, var(--link) 9%, var(--surface)); stroke: var(--link); stroke-width: 3; }
${sc} .fo-l .ed { stroke: var(--ink); stroke-width: 2.4; }
${sc} .fo-l .th { stroke: var(--ink2); stroke-width: 1.1; }
${sc} .fo .nm { position: absolute; top: ${TOP + 14}px; font: 500 20px/1 "JetBrains Mono", monospace; letter-spacing: 0.5px; color: var(--ink); white-space: nowrap; }
${sc} .fo .hw { position: absolute; top: ${TOP + 18}px; font: 600 14px/1 "JetBrains Mono", monospace; letter-spacing: 1.5px; color: var(--link); white-space: nowrap; text-align: right; }
${sc} .fo .sl { position: absolute; top: ${TOP + 44}px; height: 54px; border: 1.6px solid color-mix(in oklab, var(--ink) 40%, var(--bg)); border-radius: 5px; background: var(--surface); box-shadow: inset 0 0 0 4px var(--surface), inset 0 0 0 5px var(--line); }
${sc} .fo .sl i { position: absolute; left: 22px; right: 22px; bottom: 14px; border-bottom: 1.6px dotted color-mix(in oklab, var(--ink) 42%, transparent); }
${sc} .fo .wt { position: absolute; left: 0; right: 0; top: 11px; text-align: center; font: italic var(--serif-w) 30px/1 var(--serif); color: var(--link); white-space: nowrap; }
${sc} .fo .tt { position: absolute; top: ${TOP + 57}px; font: var(--display-w) 32px/1 var(--display); color: var(--ink); white-space: nowrap; }
`;

/** p: the scene's number. on: the files in hand. back: true draws the folder's sides as well. */
export function folderHtml(p, { on = [], kept = KEPT[p] } = {}) {
  const q = `pathLength="100"`, id = (f, x) => `id="s${p}-f-${f}-${x}"`;
  const f = Object.entries(FILES);
  const slip = (n, o) => { const x = n === "title" ? o.x + 262 : o.x + 18, w = n === "title" ? o.w - 262 - 18 : o.w - 36; return `<div class="sl" style="left:${x}px;width:${w}px"><i ${id(n, "dots")}${kept.includes(n) ? ' style="opacity:0"' : ""}></i><span class="wt" ${id(n, "want")}${kept.includes(n) ? "" : ' style="opacity:0"'}>${o.want}</span></div>`; };
  return `<div class="fo" id="s${p}-folder"><svg class="fo-l" viewBox="0 0 1920 1080">
${f.map(([n, o]) => `<path ${q} class="tb" ${id(n, "tab")} d="${tab(o.x, o.w)}"/><path ${q} class="ta" ${id(n, "on")}${on.includes(n) ? "" : ' style="opacity:0"'} d="${tab(o.x, o.w)}"/>`).join("\n")}
<path ${q} class="ed" id="s${p}-f-edge" d="M${X0 - 8} ${EDGE}H${X1 + 8}"/><path ${q} class="th" id="s${p}-f-edge2" d="M${X0 - 8} ${EDGE + 6}H${X1 + 8}"/></svg>
${f.map(([n, o]) => `<div class="fo-t" ${id(n, "in")}><span class="nm" style="left:${o.x + 24}px">${o.name}</span><span class="hw" ${id(n, "how")} style="right:${1920 - o.x - o.w + 24}px${kept.includes(n) ? "" : ";opacity:0"}">${o.how}</span>${n === "title" ? `<span class="tt" style="left:${o.x + 24}px">What each file wants</span>` : ""}${slip(n, o)}</div>`).join("\n")}</div>`;
}

// Runs inside the scene's motion. F.on(file, at), F.off(file, at): take a file in hand, put it
// back. F.fill(file, at): its label is written. F.dots(): the counter's steps (see below).
function folderMotion(tl, S, T, k, seg, el, p) {
  const g = (f, x) => el.querySelector("#s" + p + "-f-" + f + "-" + x);
  const fade = (e, at, a, b, dur = 0.35) => tl.fromTo(e, { opacity: a }, { opacity: b, duration: dur, ease: "none", immediateRender: false }, at);
  // The counter: megabytes of dots drawn so far. It steps every few seconds, and not during `still`.
  const MB = (t) => Math.round((t * 30 * 1920 * 1080 * 3) / 1e6);
  return {
    on: (f, at) => [].concat(f).forEach((x) => fade(g(x, "on"), at, 0, 1)),
    off: (f, at) => [].concat(f).forEach((x) => fade(g(x, "on"), at, 1, 0)),
    fill(f, at) {
      fade(g(f, "dots"), at, 1, 0, 0.2);
      tl.fromTo(g(f, "want"), { opacity: 1, clipPath: "inset(-20% 100% -20% 0%)" }, { opacity: 1, clipPath: "inset(-20% 0% -20% 0%)", duration: 0.75, ease: "power1.inOut", immediateRender: false }, at);
      tl.fromTo(g(f, "how"), { opacity: 0, x: 10 }, { opacity: 1, x: 0, duration: 0.4, ease: "power2.out", immediateRender: false }, at + 0.55);
    },
    dots(until = seg.start + seg.dur - 2) {
      for (let t = S; t <= until; t += 5) k.counter(t, "MB OF DOTS SO FAR", MB(t + 1.2), 1.2);
    },
  };
}

export const withFolder = (p, fn) => {
  const body = fn.toString();
  return (0, eval)(`(function motion(tl, S, T, k, seg, el) {
  const F = (${folderMotion.toString()})(tl, S, T, k, seg, el, "${p}");
  return (${/^(function|\()/.test(body) ? body : "function " + body})(tl, S, T, k, seg, el, F);
})`);
};
