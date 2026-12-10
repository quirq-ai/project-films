// 01 · Two seconds. The hook, a LOCAL RUN of quirq-ai/hub at 37485d1 (FACTS.md, Local run):
// bo's plain `git push hub main` to site at 06:25:05 UTC, its real output, and the three other
// copies that were following the hub (all on one laptop; the cards name whose copy it is), each printing the commit two seconds later (their own
// log lines, with the measured delay after the push returned). The push types on at once; the
// three lines travel on "Two"; the copies receive it on "later", in the order they really did
// (bo's folder, ada, euler).

const PUSH = "git push hub main";
const OUT = [
  ["hub: uploading 3 objects to site", ""],
  ["hub: sent 3 objects (0.0 MiB)", ""],
  ["To hub://127.0.0.1:47630/site", ""],
];
const COPIES = [
  { id: "a", who: "ADA · HER COPY OF SITE", cmd: "hub project sync --watch --auto", line: "pulled", dt: "+2.09 s", y: 250 },
  { id: "b", who: "BO · THE WHOLE HUB, IN ONE FOLDER", cmd: "hub sync --watch --auto", line: "site: pulled", dt: "+2.04 s", y: 430 },
  { id: "e", who: "EULER · THE AGENT, EVERY PROJECT", cmd: "hub agent run euler", line: "site: pulled", dt: "+2.11 s", y: 610 },
];

export default {
  id: "01",
  css: `
#s01 .lr { position: absolute; left: 120px; top: 168px; display: flex; align-items: center; gap: 14px; font: 400 17px/1 "JetBrains Mono", monospace; letter-spacing: 4px; color: var(--muted); }
#s01 .lr b { font-weight: 500; color: var(--ink2); }
#s01 .lr i { display: block; width: 40px; height: 1.5px; background: var(--line); }
#s01 .term { position: absolute; left: 120px; top: 330px; width: 760px; height: 340px; border: 2px solid var(--ink); border-radius: 14px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 40px 80px -30px rgba(28,27,24,.35); overflow: hidden; }
#s01 .bar { height: 52px; display: flex; align-items: center; gap: 12px; padding: 0 22px; border-bottom: 1.5px solid var(--line); }
#s01 .bar i { width: 13px; height: 13px; border-radius: 50%; border: 1.6px solid var(--ink2); }
#s01 .bar span { margin-left: 18px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
#s01 .bar em { margin-left: auto; font: 500 18px/1 "JetBrains Mono", monospace; font-style: normal; color: var(--ink2); }
#s01 .body { padding: 30px 36px; font: 400 25px/1.6 "JetBrains Mono", monospace; color: var(--ink); font-variant-ligatures: none; }
#s01 .ln { height: 44px; white-space: pre; }
#s01 .ps { color: var(--link); }
#s01 .o { color: var(--ink2); }
#s01 .oid { color: var(--link); font-weight: 600; }
#s01 .copy { position: absolute; left: 1010px; width: 800px; height: 150px; border: 2px solid var(--line); border-radius: 14px; background: var(--surface); box-shadow: 0 1px 2px rgba(28,27,24,.05), 0 24px 50px -28px rgba(28,27,24,.35); padding: 20px 26px; box-sizing: border-box; }
#s01 .who { font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
#s01 .cmd { margin-top: 14px; font: 400 19px/1 "JetBrains Mono", monospace; color: var(--ink2); white-space: nowrap; }
#s01 .arr { position: absolute; left: 26px; bottom: 22px; font: 500 25px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: pre; font-variant-ligatures: none; }
#s01 .dt { position: absolute; right: 26px; bottom: 22px; font: 600 22px/1 "JetBrains Mono", monospace; color: var(--link); }
#s01 .listen { position: absolute; right: 26px; top: 20px; display: flex; align-items: center; gap: 10px; font: 500 14px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
#s01 .listen b { width: 9px; height: 9px; border-radius: 50%; background: var(--link); }
#s01 .hd { position: absolute; left: 1012px; top: 206px; font: 400 15px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); white-space: nowrap; }
#s01 .hl { position: absolute; inset: -2px; border: 2px solid var(--link); border-radius: 14px; }
`,
  html(ctx) {
    const e = ctx.esc;
    const out = OUT.map(([t], i) => `<div class="ln o" id="s01-o${i}">${e(t)}</div>`).join("");
    const copies = COPIES.map(
      (c) => `<div class="copy" id="s01-c${c.id}" style="top:${c.y}px"><div class="who">${e(c.who)}</div><div class="cmd">$ ${e(c.cmd)}</div><div class="listen" id="s01-l${c.id}"><b></b>FOLLOWING</div><div class="arr" id="s01-r${c.id}">06:25:07  ${e(c.line)} <span class="oid">199efb2</span></div><div class="dt" id="s01-d${c.id}">${e(c.dt)}</div><div class="hl" id="s01-h${c.id}" data-layout-allow-overlap></div></div>`
    ).join("");
    const y = (c) => c.y + 75;
    return `<div class="lr" id="s01-lr"><b>LOCAL RUN</b><i></i><span>ACME, A DEMO HUB · QUIRQ-AI/HUB 37485D1</span></div>
<div class="term" id="s01-term">
  <div class="bar"><i></i><i></i><i></i><span>BO · HIS COPY OF SITE</span><em>06:25:05</em></div>
  <div class="body">
    <div class="ln"><span class="ps">$ </span><span id="s01-cmd">${e(PUSH)}</span></div>
    ${out}
    <div class="ln o" id="s01-o3">   b931cde..<span class="oid">199efb2</span>  main -&gt; main</div>
  </div>
</div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${COPIES.map((c) => `<path pathLength="100" id="s01-p${c.id}" d="M884 505C944 505 950 ${y(c)} 1004 ${y(c)}"/>`).join("\n  ")}
</svg>
<div class="hd" id="s01-hd">EVERY OTHER COPY · SECONDS AFTER THE PUSH RETURNED</div>
${copies}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s01-term"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    tl.fromTo($("#s01-lr"), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }, S + 0.1);
    k.typeOn($("#s01-cmd"), S + 0.25, 0.75);
    const outs = [0, 1, 2, 3].map((i) => $("#s01-o" + i));
    tl.fromTo(outs, { opacity: 0 }, { opacity: 1, duration: 0.18, ease: "none", stagger: 0.16 }, S + 1.15);
    k.fade($("#s01-hd"), S + 0.6, 0.5);
    for (const [i, id] of ["a", "b", "e"].entries()) {
      tl.fromTo($("#s01-c" + id), { opacity: 0, x: 26 }, { opacity: 1, x: 0, duration: 0.6, ease: "power3.out" }, S + 0.45 + i * 0.12);
    }
    // the push travels on "Two", and lands on "later" in the real order: bo, ada, euler
    const two = k.word(seg, "Two");
    k.draw([$("#s01-pb"), $("#s01-pa"), $("#s01-pe")], two - 0.15, 0.7, 0.12, "power2.inOut");
    const land = k.word(seg, "later") - 0.05;
    for (const [i, id] of ["b", "a", "e"].entries()) {
      const t = land + i * 0.09;
      tl.fromTo($("#s01-r" + id), { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.3, ease: "power2.out" }, t);
      tl.fromTo($("#s01-d" + id), { opacity: 0, scale: 1.3, transformOrigin: "100% 50%" }, { opacity: 1, scale: 1, duration: 0.35, ease: "power3.out" }, t + 0.1);
      tl.fromTo($("#s01-l" + id), { opacity: 1 }, { opacity: 0.35, duration: 0.3, ease: "none" }, t);
      tl.fromTo($("#s01-h" + id), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, t);
    }
  },
  sfx(ctx) {
    const S = ctx.seg.start;
    const land = ctx.word("later") - 0.05;
    return [
      { name: "keys", at: S + 0.25, vol: 0.3 },
      { name: "tick", at: land, vol: 0.22 },
      { name: "tick", at: land + 0.09, vol: 0.22 },
      { name: "tick", at: land + 0.18, vol: 0.22 },
    ];
  },
};
