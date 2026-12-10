// 07 · The file. The hook's finding again, its Source line on the live page with the
// summary/users.csv link ringed on "Links"; the link's address (llm-serving/README.md:59)
// typed out above it, its full commit hash lit on "commit"; then the file it opens, the run's
// summary/users.csv at that commit, captured live as GitHub serves it raw (10 Dec 2026).
// The peak_running column is underlined and its 39s ringed on "thirty-nine"; the user
// counts 64, 128, 256 and 512 are ringed on "sixty-four ... up".

import { mount } from "./_mount.mjs";

const HOST = "github.com/quirq-gates/llm-server-rtx-pro-6000";
const HASH = "3316529cc7ddd4378029a3258da31a3a4a20bd6f";
const PATH = "benchmarks/perf/results/qwen4-35b-a3b/20261207-212702/summary/users.csv";

// First, the finding's own Source line on the live topic page (1x of live-topic-tall).
const FC = { x: 230, y: 2120, w: 640, h: 102 };
const FM = { x: 410, y: 572, w: 1100 };
const LINK = [369, 2189, 543, 2215]; // its "summary/users.csv" link, measured live

const CROP = { x: 0, y: 6, w: 1000, h: 194 };
const M = { x: 160, y: 486, w: 1600 };
// Cell boxes measured on the raw page at 1600 px wide (1x, FACTS.md).
const HDR = [321.1, 28, 415, 43]; // peak_running
const P39 = [[822, 133, 837.6, 148], [853.3, 148, 868.9, 163], [861.1, 163, 876.8, 178], [868.9, 178, 884.6, 193]];
const USERS = [[8, 133, 23.7, 148], [8, 148, 31.5, 163], [8, 163, 31.5, 178], [8, 178, 31.5, 193]];

export default {
  id: "07",
  css: `
#s07 .link { position: absolute; left: 160px; top: 214px; width: 1600px; padding: 26px 34px 24px; box-sizing: border-box; background: var(--surface); border: 2px solid var(--ink); border-radius: 14px; box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 30px 60px -30px rgba(28,27,24,.35); }
#s07 .link .k { font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); margin-bottom: 16px; }
#s07 .link .u { font: 400 25px/1.5 "JetBrains Mono", monospace; color: var(--ink); white-space: pre; }
#s07 .link .h { position: relative; color: var(--ink); }
#s07 .link .h .hl { position: absolute; left: 0; top: 0; color: var(--link); opacity: 0; }
#s07 .link .h u { position: absolute; left: 0; right: 0; bottom: -3px; height: 3px; background: var(--link); transform-origin: 0 50%; }
#s07 .lbl { position: absolute; left: 160px; top: 448px; font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s07 .callouts path, #s07 .callouts ellipse, #s07 .callouts rect { stroke-width: 2.8; }
#s07 .flbl { position: absolute; font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
`,
  html(ctx) {
    const e = ctx.esc;
    const m = mount(ctx, "live-users-csv@2x.png", CROP, M, { id: "s07-m" });
    const f = mount(ctx, "live-topic-tall@2x.png", FC, FM, { id: "s07-f" });
    const { X, Y, s } = m;
    const lx0 = f.X(LINK[0]) - 8, ly0 = f.Y(LINK[1]) - 6, lw = Math.round((LINK[2] - LINK[0]) * f.s) + 16, lh = Math.round((LINK[3] - LINK[1]) * f.s) + 12;
    const ell = (id, [x0, y0, x1, y1], cls = "") => `<ellipse pathLength="100" class="${cls}" id="${id}" cx="${((X(x0) + X(x1)) / 2).toFixed(1)}" cy="${((Y(y0) + Y(y1)) / 2).toFixed(1)}" rx="${(((x1 - x0) * s) / 2 + 13).toFixed(1)}" ry="${(((y1 - y0) * s) / 2 + 6).toFixed(1)}"/>`;
    return `${ctx.fig(4, "THE SOURCE, OPENED · LIVE, 10 DEC 2026")}
<div class="link" id="s07-link">
  <div class="k">THE FINDING'S SOURCE LINK, PINNED TO A COMMIT</div>
  <div class="u" id="s07-u1" data-text="${e(HOST)}">${e(HOST)}</div>
  <div class="u"><span id="s07-u2a" data-text="/blob/">/blob/</span><span class="h" id="s07-h"><span id="s07-u2" data-text="${HASH}">${HASH}</span><span class="hl" id="s07-hl" data-layout-allow-overlap>${HASH}</span><u id="s07-hu"></u></span><span id="s07-u2b" data-text="/">/</span></div>
  <div class="u" id="s07-u3" data-text="${e(PATH)}">${e(PATH)}</div>
</div>
<div class="rig" id="s07-fr" style="position:absolute;inset:0">
${f.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" id="s07-ring" x="${lx0}" y="${ly0}" width="${lw}" height="${lh}" rx="12"/>
</svg>
<div class="flbl" id="s07-flbl" style="left:${FM.x}px;top:${FM.y - 46}px">THE FINDING, ON THE LIVE PAGE</div>
</div>
<div class="lbl" id="s07-lbl">SUMMARY/USERS.CSV AT THAT COMMIT, AS GITHUB SERVES IT RAW</div>
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" id="s07-hdr" d="M${X(HDR[0])} ${Y(HDR[3]) + 3}L${X(HDR[2])} ${Y(HDR[3]) + 3}"/>
  ${P39.map((b, i) => ell(`s07-p${i}`, b, "s07-p")).join("\n  ")}
  ${USERS.map((b, i) => ell(`s07-n${i}`, b, "s07-n")).join("\n  ")}
</svg>
<div class="callout-label" id="s07-t1" style="left:${X(HDR[0])}px;top:${Y(193) + 34}px">peak_running: 39, from 64 users up</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const $$ = (s) => Array.from(el.querySelectorAll(s));
    tl.fromTo($("#s07-link"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.05);
    const t0 = S + 0.25;
    k.typeOn($("#s07-u1"), t0, 0.7);
    k.typeOn($("#s07-u2a"), t0 + 0.7, 0.12);
    k.typeOn($("#s07-u2"), t0 + 0.82, 0.75);
    k.typeOn($("#s07-u2b"), t0 + 1.57, 0.05);
    k.typeOn($("#s07-u3"), t0 + 1.62, 0.9);
    k.strike($("#s07-hu"), k.word(seg, "commit") - 0.1, 0.6, 0);
    tl.fromTo($("#s07-hl"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, k.word(seg, "commit") - 0.05);
    tl.fromTo($("#s07-f"), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.1);
    tl.fromTo($("#s07-flbl"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, S + 0.2);
    k.draw([$("#s07-ring")], k.word(seg, "Links") + 0.05, 0.6, 0, "power2.inOut");
    const open = k.word(seg, "Open");
    tl.to($("#s07-fr"), { opacity: 0, y: -16, duration: 0.45, ease: "power2.in" }, open - 0.4);
    tl.fromTo($("#s07-lbl"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, open - 0.1);
    tl.fromTo($("#s07-m"), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, open - 0.15);
    const n39 = k.word(seg, "thirty-nine");
    k.draw([$("#s07-hdr")], n39 - 0.35, 0.45, 0, "power2.out");
    k.draw($$(".s07-p"), n39 - 0.1, 0.5, 0.45, "power2.inOut");
    const sf = k.word(seg, "sixty-four");
    k.draw($$(".s07-n"), sf - 0.1, 0.45, 0.6, "power2.inOut");
    k.rise($("#s07-t1"), sf + 0.1, { y: 10, dur: 0.5 });
  },
  sfx(ctx) {
    const S = ctx.seg.start;
    return [
      { name: "keys", at: S + 0.25, vol: 0.26 },
      { name: "seal", at: ctx.word("commit") - 0.05, vol: 0.2 },
      { name: "page", at: ctx.word("Open") - 0.15, vol: 0.22 },
      { name: "pencil", at: ctx.word("thirty-nine") - 0.1, vol: 0.18 },
      { name: "pencil", at: ctx.word("sixty-four") - 0.1, vol: 0.16 },
    ];
  },
};
