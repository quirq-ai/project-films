// 10 · A folder. Bob's curls into alice's folder share (LOCAL RUN, localhost:8081), each group
// of lines bracketed as it is named: the listing and a file on "read" (GET and HEAD only,
// cli/up.go:202-205); a PUT refused with 405 "read-only share" on "written" (the accent); a
// path climbing out with ../ answered 404 on "nothing" (os.OpenRoot, cli/up.go:196).
// "…" marks lines left out (headers, the listing's head and tail).

import { termCss, termCard, geom } from "./_term.mjs";
import { out } from "./_run.mjs";

const T = { font: 20, lh: 31, pad: 20, padX: 26, gap: 12 };
const list = out("06-curl-list"), put = out("09-curl-put"), esc = out("08-curl-escape");
const C = {
  x: 120, y: 200, w: 900,
  lines: [
    ["c", "curl -s localhost:8081/"],
    ["m", "…"],
    ["o", list[3]], ["o", list[4]], ["o", list[5]],
    ["m", "…"],
    ["c", "curl -s localhost:8081/readme.txt"],
    ["o", out("07-curl-file")[0]],
    ["c", "curl -si -X PUT --data x localhost:8081/new.txt"],
    ["o", put[0]], ["m", "…"], ["o", put[put.length - 1]],
    ["c", "curl -si --path-as-is localhost:8081/../../etc/passwd"],
    ["o", esc[0]], ["m", "…"], ["o", esc[esc.length - 1]],
  ],
};
const g = geom({ ...T, ...C });
const RX = C.x + C.w + 22; // the brackets
const span = (a, b) => ({ top: g.top(a) + 6, bot: g.top(b) + T.lh - 6, mid: Math.round((g.top(a) + g.top(b) + T.lh) / 2) });
const B = [span(0, 7), span(8, 11), span(12, 15)];
const bracket = (b) => `M${RX} ${b.top}h18V${b.bot}h-18M${RX + 18} ${b.mid}h26`;
const LX = RX + 64; // labels and stamps

export default {
  id: "10",
  css: `${termCss("#s10", T)}
#s10 .lab { left: ${LX}px; }
#s10 .st { position: absolute; left: ${LX}px; display: flex; align-items: center; gap: 26px; }
#s10 .st .n { font: var(--display-w) 104px/1 var(--display); color: var(--ink); letter-spacing: -0.01em; }
#s10 .st .u { font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 5px; color: var(--muted); }
#s10 .st .r { height: 2px; width: 330px; margin: 12px 0 10px; background: var(--ink); transform-origin: 0 50%; }
#s10 .st .l { font: italic var(--serif-w) 29px/1.15 var(--serif); color: var(--ink2); }
#s10 .st.acc .n { color: var(--link); }
#s10 .st.acc .r { background: var(--link); }
`,
  html(ctx) {
    return `<div class="fig"><span>LOCAL RUN</span><i></i><span>BOB, IN ALICE'S FOLDER · localhost:8081</span></div>
${termCard(ctx, "s10-t", { ...C, label: "LOCAL RUN · BOB · alice/assets", under: { 11: put[put.length - 1] } })}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">${B.map((b, i) => `<path pathLength="100" id="s10-b${i}" d="${bracket(b)}"/>`).join("")}</svg>
<div class="callout-label lab" id="s10-l" style="top:${B[0].mid - 38}px">GET and HEAD: read</div>
<div class="callout-label lab" id="s10-l2" style="top:${B[0].mid + 2}px;color:var(--ink2)">a listing, a file</div>
<div class="st acc" id="s10-s1" style="top:${B[1].mid - 56}px"><div class="n">405</div><div><div class="u">METHOD NOT ALLOWED</div><div class="r" id="s10-r1"></div><div class="l">never written</div></div></div>
<div class="st" id="s10-s2" style="top:${B[2].mid - 56}px"><div class="n">404</div><div><div class="u">NOT FOUND</div><div class="r" id="s10-r2"></div><div class="l">nothing outside the folder</div></div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const L = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => $("#s10-t-l" + (a + i)));
    const fade = (els, at, st = 0.06) => tl.fromTo(els, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none", stagger: st }, at);
    tl.fromTo($("#s10-t"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }, S + 0.02);
    // hide what is typed later
    tl.fromTo(L(1, 15), { opacity: 0 }, { opacity: 0, duration: 0.01 }, S);
    k.typeOn($("#s10-t-c0"), S + 0.15, 0.5);
    fade(L(1, 5), S + 0.75);
    const read = k.word(seg, "read");
    fade([$("#s10-t-l6")], read - 0.7);
    k.typeOn($("#s10-t-c6"), read - 0.7, 0.45);
    fade([$("#s10-t-l7")], read - 0.15);
    k.draw([$("#s10-b0")], read, 0.5, 0, "power2.out");
    k.rise([$("#s10-l"), $("#s10-l2")], read + 0.2, { y: 8, dur: 0.5, stagger: 0.12 });
    const wr = k.word(seg, "written");
    fade([$("#s10-t-l8")], wr - 0.8);
    k.typeOn($("#s10-t-c8"), wr - 0.8, 0.5);
    fade(L(9, 11), wr - 0.2);
    k.strike($("#s10-t-u11"), wr + 0.1, 0.45, 0);
    k.draw([$("#s10-b1")], wr - 0.05, 0.45, 0, "power2.out");
    k.rise($("#s10-s1"), wr + 0.05, { y: 12, dur: 0.6 });
    k.strike($("#s10-r1"), wr + 0.25, 0.6, 0);
    const climb = k.word(seg, "climb");
    fade([$("#s10-t-l12")], climb - 0.7);
    k.typeOn($("#s10-t-c12"), climb - 0.7, 0.55);
    fade(L(13, 15), climb + 0.15);
    const no = k.word(seg, "nothing");
    k.draw([$("#s10-b2")], no - 0.3, 0.45, 0, "power2.out");
    k.rise($("#s10-s2"), no - 0.2, { y: 12, dur: 0.6 });
    k.strike($("#s10-r2"), no, 0.6, 0);
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.seg.start + 0.15, vol: 0.24 },
      { name: "keys", at: ctx.word("written") - 0.8, vol: 0.2 },
      { name: "seal", at: ctx.word("written") + 0.05, vol: 0.22 },
      { name: "tick", at: ctx.word("nothing") - 0.2, vol: 0.18 },
    ];
  },
};
