// 10 · Release 0.3.0. The run that published the release (publish-images.yml, run 43455643656,
// 13 Nov 2026, on GitHub's ubuntu-latest runner), as an excerpt of its real log: every line is
// the log's own, "…" marks what is left out (most of the 86 checks, the temporary folder's
// path, the build output and the time stamps). The log is set dim and lights up as the
// narrator names its parts: the three images it sent on "three public images", the throwaway
// company on "fresh machine", the checks on "ran", the tally on "eighty-six"; on "first" a
// bracket joins the tally to the images, which were sent only after every check passed
// (publish-images.yml:11-12).

const LINES = [
  ["c", "$ npm run test:company"],
  ["l", "Launching Check & Sons (check.example) from node-template …"],
  ["l", "Up after 25 s."],
  ["k", "  ok    a message is a committed transaction"],
  ["k", "  ok    the company's own peer endorsed it"],
  ["k", "  ok    the block carries a hash of the message, not its words"],
  ["m", "  …"],
  ["t", "86 checks passed, 0 failed. Launch took 25 s."],
  ["o", "The throwaway company is removed."],
  ["m", "…"],
  ["s", "Sending ghcr.io/quirq-ai/fabric-chat-chaincode:0.3.0"],
  ["s", "Sending ghcr.io/quirq-ai/fabric-chat-ctl:0.3.0"],
  ["s", "Sending ghcr.io/quirq-ai/fabric-chat-app:0.3.0"],
];
const TOP = 236, BAR = 54, PAD = 26, LH = 37;
const lineY = (i) => TOP + BAR + PAD + i * LH; // top of line i

export default {
  id: "10",
  css: `
#s10 .term { position: absolute; left: 150px; top: ${TOP}px; width: 1010px; height: ${BAR + 2 * PAD + LINES.length * LH + 4}px; border: 2px solid var(--ink); border-radius: 14px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 40px 80px -30px rgba(28,27,24,.35); overflow: hidden; }
#s10 .bar { height: ${BAR}px; display: flex; align-items: center; gap: 12px; padding: 0 22px; border-bottom: 1.5px solid var(--line); }
#s10 .bar i { width: 13px; height: 13px; border-radius: 50%; border: 1.6px solid var(--ink2); }
#s10 .bar span { margin-left: 16px; font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--muted); }
#s10 .body { padding: ${PAD}px 30px; font: 400 21px/${LH}px "JetBrains Mono", monospace; color: var(--ink); }
#s10 .ln { height: ${LH}px; white-space: pre; }
#s10 .ln.c { color: var(--link); }
#s10 .ln.m { color: var(--muted); }
#s10 .ln.t b { position: relative; font-weight: 600; }
#s10 .ln.t u { position: absolute; left: 0; right: 0; bottom: -5px; height: 3px; background: var(--link); transform-origin: 0 50%; }
#s10 .rel { position: absolute; left: 1214px; top: ${TOP}px; display: flex; align-items: center; gap: 14px; padding: 14px 26px 14px 20px; border: 2px solid var(--link); border-radius: 999px; font: 500 24px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--link); background: var(--surface); }
#s10 .rel svg { width: 26px; height: 26px; stroke: var(--link); stroke-width: 2; fill: none; stroke-linejoin: round; }
#s10 .rel b { color: var(--ink); font-weight: 600; letter-spacing: 2px; }
#s10 .lab { left: 1214px; }
`,
  html(ctx) {
    const e = ctx.esc;
    const body = LINES.map(([c, s], i) => {
      if (c === "t") {
        const [a, b] = [s.slice(0, s.indexOf(".") + 1), s.slice(s.indexOf(".") + 1)];
        return `<div class="ln t" id="s10-l${i}"><b>${e(a)}<u id="s10-u"></u></b>${e(b)}</div>`;
      }
      return `<div class="ln ${c}" id="s10-l${i}">${e(s)}</div>`;
    }).join("");
    const mid = (i) => lineY(i) + LH / 2;
    const box = `<svg viewBox="0 0 24 24"><path d="M12 2.5l8.5 4.8v9.4L12 21.5l-8.5-4.8V7.3z"/><path d="M3.5 7.3L12 12l8.5-4.7M12 12v9.5"/></svg>`;
    // a bracket on the right of the terminal for the three image lines, one for the tally
    const bx = 1176;
    const br = (id, i0, i1) => `<path pathLength="100" id="${id}" d="M${bx - 10} ${lineY(i0) + 4}L${bx} ${lineY(i0) + 4}L${bx} ${lineY(i1) + LH - 4}L${bx - 10} ${lineY(i1) + LH - 4}"/>`;
    return `${ctx.fig(6, "THE RELEASE · PUBLISH RUN, 13 NOV 2026")}
<div class="rel" id="s10-rel">${box}RELEASE <b>0.3.0</b></div>
<div class="term" id="s10-term">
  <div class="bar"><i></i><i></i><i></i><span>publish-images.yml · run 43455643656 · ubuntu-latest</span></div>
  <div class="body">${body}</div>
</div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${br("s10-bi", 10, 12)}
  <path pathLength="100" id="s10-li" d="M${bx + 4} ${mid(11)}L${bx + 30} ${mid(11)}"/>
  ${br("s10-bl", 1, 2)}
  <path pathLength="100" id="s10-ll" d="M${bx + 4} ${(mid(1) + mid(2)) / 2}L${bx + 30} ${(mid(1) + mid(2)) / 2}"/>
  <path pathLength="100" id="s10-lt" d="M${bx - 10} ${mid(7)}L${bx + 30} ${mid(7)}"/>
  <path pathLength="100" id="s10-bt" d="M${bx + 52} ${mid(7) + 22}L${bx + 52} ${mid(11) - 26}M${bx + 43} ${mid(11) - 38}L${bx + 52} ${mid(11) - 26}L${bx + 61} ${mid(11) - 38}"/>
</svg>
<div class="callout-label lab" id="s10-ti" style="top:${mid(11) - 18}px;left:${bx + 40}px">three public images</div>
<div class="callout-label lab" id="s10-tl" style="top:${(mid(1) + mid(2)) / 2 - 18}px;left:${bx + 40}px">a throwaway company, on a fresh runner</div>
<div class="callout-label lab" id="s10-tt" style="top:${mid(7) - 18}px;left:${bx + 40}px">every check passed</div>
<div class="callout-label lab" id="s10-tf" style="top:${(mid(7) + mid(11)) / 2 - 18}px;left:${bx + 72}px">and only then sent</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const L = (i) => $("#s10-l" + i);
    tl.fromTo($("#s10-term"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.05);
    // the whole excerpt sits dim until its part is named
    const all = Array.from(el.querySelectorAll(".ln"));
    tl.fromTo(all, { opacity: 0 }, { opacity: 0.28, duration: 0.5, ease: "none", stagger: 0.03 }, S + 0.3);
    const lit = (idx, at, stagger = 0.06) => tl.fromTo(idx.map(L), { opacity: 0.28 }, { opacity: 1, duration: 0.3, ease: "none", stagger, immediateRender: false }, at);
    tl.fromTo($("#s10-rel"), { opacity: 0, scale: 1.3, transformOrigin: "20% 50%" }, { opacity: 1, scale: 1, duration: 0.45, ease: "power4.out" }, k.word(seg, "Release") - 0.05);
    const three = k.word(seg, "three");
    lit([10, 11, 12], three - 0.1, 0.12);
    k.draw([$("#s10-bi"), $("#s10-li")], three + 0.2, 0.45, 0.2, "power2.inOut");
    k.rise($("#s10-ti"), k.word(seg, "public") - 0.05, { y: 8, dur: 0.5 });
    const fresh = k.word(seg, "fresh");
    lit([0, 1, 2], fresh - 0.15, 0.08);
    k.draw([$("#s10-bl"), $("#s10-ll")], fresh + 0.1, 0.45, 0.2, "power2.inOut");
    k.rise($("#s10-tl"), k.word(seg, "machine") - 0.05, { y: 8, dur: 0.5 });
    lit([3, 4, 5, 6], k.word(seg, "ran") - 0.1, 0.05);
    const ef = k.word(seg, "eighty-six");
    lit([7], ef - 0.1);
    k.strike($("#s10-u"), ef - 0.05, 0.5, 0);
    k.draw([$("#s10-lt")], ef + 0.2, 0.35, 0, "power2.out");
    k.rise($("#s10-tt"), ef + 0.35, { y: 8, dur: 0.5 });
    lit([8, 9], k.word(seg, "checks") + 0.1, 0.06);
    const first = k.word(seg, "first");
    k.draw([$("#s10-bt")], first - 0.15, 0.5, 0, "power2.inOut");
    k.rise($("#s10-tf"), first + 0.05, { y: 8, dur: 0.5 });
  },
  sfx(ctx) {
    return [
      { name: "seal", at: ctx.word("Release") - 0.05, vol: 0.24 },
      { name: "tick", at: ctx.word("eighty-six") - 0.05, vol: 0.24 },
    ];
  },
};
