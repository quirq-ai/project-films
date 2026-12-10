// 06 · Read from the file. Above: the article's own entry for src/files.mjs (live, 10 Dec 2026).
// Below: the file it was read from, quirq-ai/galileo src/files.mjs at 10b5507, typeset line for
// line (lines 1 to 5 and the six export lines, with their real line numbers). On "opening
// comment" the comment's first paragraph and the article's paragraph are boxed and joined; on
// "exports" the six export lines and the six chips; on "link back" the View source link points
// at the file.

import { mount } from "./_mount.mjs";
import { NOLIG } from "./_wiki.mjs";

const C = { x: 276, y: 1054, w: 820, h: 244 };
const M = { x: 304, y: 206, w: 1312 };

const COMMENT = [
  [1, "/**"],
  [2, " * A files source, served read only on its own address. A folder serves its"],
  [3, " * `index.html`, or else a listing galileo makes; a single file serves that"],
  [4, " * file alone, at `/`."],
  [5, " *"],
];
const EXPORTS = [
  [56, "export function pathSegments(pathname) {"],
  [73, "export function insideSource(root, real) {"],
  [91, "export function typeOf(file) {"],
  [96, "export function looksLikeText(buffer) {"],
  [105, "export async function serveFiles(source, req, res, { page, tag, headers = {} }) {"],
  [315, "export function escapeHtml(value) {"],
];

export default {
  id: "06",
  css: `
${NOLIG}
#s06 .card { position: absolute; left: 110px; top: 650px; width: 1700px; height: 204px; background: var(--surface); border: 1.5px solid var(--line); border-radius: 10px; box-shadow: 0 1px 2px rgba(28,27,24,.05), 0 22px 44px -26px rgba(28,27,24,.4); overflow: hidden; }
#s06 .file { position: absolute; right: 112px; top: 617px; font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); }
#s06 .file b { font-weight: 600; color: var(--ink); }
#s06 .file .ul { position: absolute; left: 0; right: 0; bottom: -8px; height: 2px; background: var(--link); transform-origin: 0 50%; }
#s06 .col { position: absolute; top: 16px; }
#s06 .col.a { left: 18px; width: 840px; }
#s06 .col.b { left: 880px; width: 800px; }
#s06 .ln { display: flex; height: 28px; align-items: center; white-space: pre; font: 400 16px/28px "JetBrains Mono", monospace; }
#s06 .ln .n { flex: none; width: 40px; text-align: right; margin-right: 18px; color: var(--muted); opacity: .7; }
#s06 .ln .t { color: var(--ink2); }
#s06 .col.a .t { color: var(--muted); font-style: italic; }
#s06 .col.b .ln { overflow: hidden; }
#s06 .col.b::after { content: ""; position: absolute; right: -2px; top: 0; bottom: 0; width: 70px; background: linear-gradient(90deg, transparent, var(--surface)); }
#s06 .card .rule { position: absolute; left: 860px; top: 14px; bottom: 14px; width: 1px; background: var(--line); }
#s06 .co { position: absolute; left: 0; top: 0; overflow: visible; pointer-events: none; }
#s06 .co path, #s06 .co rect, #s06 .co ellipse { fill: none; stroke: var(--link); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 100 110; }
`,
  html(ctx) {
    const m = mount(ctx, "art-galileo-tall@2x.png", C, M, { id: "s06-m" });
    const { X, Y } = m;
    // the slash is written as an entity so the page's lint does not read "/**" as a stray CSS comment
    const line = ([n, t]) => `<div class="ln"><span class="n">${n}</span><span class="t mono-nolig">${ctx.esc(t).replace(/\//g, "&#47;")}</span></div>`;
    // card geometry (frame pixels): lines start at y 666, 28 px apart
    const LY = (i) => 666 + i * 28;
    const arrow = (d, id) => `<path pathLength="100" id="${id}" d="${d}"/>`;
    // 1 · the comment's paragraph (lines 2 to 4) and the article's paragraph
    const cBox = `<rect pathLength="100" id="s06-cbox" x="134" y="${LY(1) - 1}" width="804" height="${3 * 28 + 2}" rx="7"/>`;
    const pBox = `<rect pathLength="100" id="s06-pbox" x="${X(282)}" y="${Y(1128)}" width="${X(1084) - X(282)}" height="${Y(1184) - Y(1128)}" rx="8"/>`;
    const a1 = `M146 ${LY(1) - 3}L146 ${Y(1170)}Q146 ${Y(1156)} 166 ${Y(1156)}L${X(282) - 26} ${Y(1156)}L${X(282) - 6} ${Y(1156)}M${X(282) - 18} ${Y(1156) - 9}L${X(282) - 6} ${Y(1156)}L${X(282) - 18} ${Y(1156) + 9}`;
    // 2 · the six export lines and the six chips
    const eBox = `<rect pathLength="100" id="s06-ebox" x="986" y="${LY(0) - 1}" width="812" height="${6 * 28 + 2}" rx="7"/>`;
    const xBox = `<rect pathLength="100" id="s06-xbox" x="${X(404)}" y="${Y(1240)}" width="${X(928) - X(404)}" height="${Y(1272) - Y(1240)}" rx="7"/>`;
    const ax = X(780);
    const a2 = `M${ax} ${LY(0) - 4}L${ax} ${Y(1272) + 8}M${ax - 9} ${Y(1272) + 20}L${ax} ${Y(1272) + 8}L${ax + 9} ${Y(1272) + 20}`;
    // 3 · View source, pointing at the file
    const vs = { cx: X(481), cy: Y(1103), rx: Math.round(56 * 1.6), ry: 22 };
    const a3 = `M${vs.cx + vs.rx + 6} ${vs.cy}L1662 ${vs.cy}Q1690 ${vs.cy} 1690 ${vs.cy + 28}L1690 604M1681 592L1690 604L1699 592`;
    return `${ctx.fig(3, "READ FROM THE FILE")}
${m.html}
<div class="file" id="s06-file"><b>quirq-ai/galileo</b> · src/files.mjs · 10b5507<i class="ul"></i></div>
<div class="card" id="s06-card"><div class="rule"></div><div class="col a">${COMMENT.map(line).join("")}</div><div class="col b">${EXPORTS.map(line).join("")}</div></div>
<svg class="co" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${pBox}${cBox}${arrow(a1, "s06-a1")}
  ${eBox}${xBox}${arrow(a2, "s06-a2")}
  <ellipse pathLength="100" id="s06-vs" cx="${vs.cx}" cy="${vs.cy}" rx="${vs.rx}" ry="${vs.ry}"/>${arrow(a3, "s06-a3")}
</svg>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (q) => el.querySelector(q);
    const w = (x) => k.word(seg, x);
    tl.fromTo($("#s06-m"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S);
    tl.fromTo($("#s06-m-cam"), { scale: 1, transformOrigin: "50% 50%" }, { scale: 1.012, duration: T, ease: "none" }, S);
    // the file arrives on "read from the file itself", its lines typed on
    const at = w("read") - 0.1;
    tl.fromTo($("#s06-card"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, at);
    tl.fromTo($("#s06-file"), { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, at + 0.25);
    const lines = Array.from(el.querySelectorAll("#s06-card .ln .t"));
    lines.forEach((t, i) => k.typeOn(t, at + 0.2 + i * 0.09, 0.42));
    tl.fromTo(el.querySelectorAll("#s06-card .ln .n"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none", stagger: 0.09 }, at + 0.2);
    // 1 · its opening comment
    const c = w("opening") - 0.15;
    k.draw([$("#s06-cbox")], c, 0.5, 0, "power2.inOut");
    k.draw([$("#s06-a1")], c + 0.3, 0.6, 0, "power2.inOut");
    k.draw([$("#s06-pbox")], c + 0.65, 0.5, 0, "power2.inOut");
    // 2 · its exports
    const e = w("exports") - 0.15;
    k.draw([$("#s06-ebox")], e, 0.5, 0, "power2.inOut");
    k.draw([$("#s06-a2")], e + 0.3, 0.45, 0, "power2.inOut");
    k.draw([$("#s06-xbox")], e + 0.55, 0.5, 0, "power2.inOut");
    // 3 · and a link back
    const l = w("link") - 0.15;
    k.draw([$("#s06-vs")], l, 0.5, 0, "power2.inOut");
    k.draw([$("#s06-a3")], l + 0.3, 0.7, 0, "power2.inOut");
    k.strike([$("#s06-file .ul")], l + 0.95, 0.4, 0);
  },
  sfx(ctx) {
    const t = ctx.word("read") + 0.1;
    return [{ name: "keys", at: t, vol: 0.16 }];
  },
};
