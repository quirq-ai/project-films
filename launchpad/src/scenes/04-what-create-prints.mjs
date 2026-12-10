// 04 · What create prints. The one EXAMPLE card: `xo-launchpad app create my-app --port 3000`
// was never run against Launchpad, so its output here is the CLI's own formatter
// (xo_launchpad.output.render, kind "created", output.py:47-81) on a made-up answer: my-app,
// the tests' UUID, an example.com address, the guide's xxxxxxx names, sixteen dots for the
// password (FACTS.md, F04). App, ID and URL light on "address"; the three docker lines with a
// bracket on "three"; on the second "docker" the callout for `app docker` (prints them again,
// GET only, no new password: cli.py:172, 438-439; output.py:78-79).

import { termBody, termCss, bar, geometry } from "./_term.mjs";

const LINES = [
  ["c", "xo-launchpad app create my-app --port 3000"],
  ["g", ""],
  ["o", "App: my-app"],
  ["o", "ID:  aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee"],
  ["o", "URL: https://my-app.apps.example.com"],
  ["o", ""],
  ["o", "Run these from the folder containing your Dockerfile (listen on the configured app port):"],
  ["o", ""],
  ["o", "docker login registry.xo.builders -u xo-my-app-xo-xxxxxxx+push"],
  ["o", "docker build --platform linux/amd64 -t registry.xo.builders/my-app-xo-xxxxxxx/app:latest ."],
  ["o", "docker push registry.xo.builders/my-app-xo-xxxxxxx/app:latest"],
  ["o", ""],
  ["o", "Registry password (shown once; paste at the docker login prompt):"],
  ["o", "••••••••••••••••"],
  ["o", ""],
  ["o", "Push auto-deploys only when the registry webhook is configured; otherwise use app deploy."],
];
const TM = { x: 118, y: 206, w: 1084, lh: 30, pad: 20, gap: 10 };
const { top, mid, H } = geometry(TM, LINES);
const BX = TM.x + TM.w + 16;

export default {
  id: "04",
  css: `${termCss("#s04", { font: 19, lh: TM.lh, pad: TM.pad, padX: 26 })}
#s04 .term { left: ${TM.x}px; top: ${TM.y}px; width: ${TM.w}px; height: ${H}px; }
#s04 .gap { height: ${TM.gap}px; }
#s04 .lab { left: ${BX + 54}px; }
#s04 .again { position: absolute; left: ${BX + 20}px; top: ${top(12) - 8}px; }
#s04 .again .cmd { font: 500 21px/1.3 "JetBrains Mono", monospace; color: var(--link); white-space: nowrap; }
#s04 .again .cmd b { font-weight: 500; color: var(--ink2); }
#s04 .again .callout-label { position: static; margin-top: 10px; }
`,
  html(ctx) {
    const e = ctx.esc;
    const yA = mid(4), yB = mid(9);
    return `${ctx.fig(1, "WHAT CREATE PRINTS · EXAMPLE")}
<div class="term" id="s04-term">${bar("<b>EXAMPLE</b> · NOT RUN · MADE-UP NAMES")}<div class="body">${termBody(ctx, "s04", LINES, { 4: "https://my-app.apps.example.com" })}</div></div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <path pathLength="100" id="s04-kA" d="M${BX - 8} ${yA}H${BX + 42}"/>
  <path pathLength="100" id="s04-bB" d="M${BX - 8} ${top(8) + 4}H${BX}V${top(10) + TM.lh - 4}H${BX - 8}"/><path pathLength="100" id="s04-kB" d="M${BX + 4} ${yB}H${BX + 42}"/>
</svg>
<div class="callout-label lab" id="s04-nA" style="top:${yA - 18}px">its address</div>
<div class="callout-label lab" id="s04-nB" style="top:${yB - 18}px">log in, build for linux/amd64, push</div>
<div class="again" id="s04-again"><div class="cmd"><b>$ </b>xo-launchpad app docker my-app</div><div class="callout-label">prints them again: a GET, no new password</div></div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const L = (i) => $("#s04-l" + i);
    tl.fromTo($("#s04-term"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.03);
    k.typeOn($("#s04-c0"), S + 0.15, 0.75);
    const out = [];
    for (let i = 2; i <= 15; i++) out.push(L(i));
    tl.fromTo(out, { opacity: 0 }, { opacity: 0.3, duration: 0.25, ease: "none", stagger: 0.03 }, S + 0.95);
    const lit = (idx, at, stagger = 0.06) => tl.fromTo(idx.map(L), { opacity: 0.3 }, { opacity: 1, duration: 0.3, ease: "none", stagger, immediateRender: false }, at);
    const ad = k.word(seg, "address");
    lit([2, 3, 4], ad - 0.2, 0.06);
    k.strike($("#s04-u4"), ad, 0.5, 0);
    k.draw([$("#s04-kA")], ad + 0.1, 0.3, 0, "power2.out");
    k.rise($("#s04-nA"), ad + 0.25, { y: 8, dur: 0.5 });
    const three = k.word(seg, "three");
    lit([6, 8, 9, 10], three - 0.15, 0.08);
    k.draw([$("#s04-bB"), $("#s04-kB")], three + 0.05, 0.4, 0.2, "power2.inOut");
    k.rise($("#s04-nB"), three + 0.35, { y: 8, dur: 0.5 });
    k.rise($("#s04-again"), k.word(seg, "docker", 1) - 0.25, { y: 12, dur: 0.6 });
  },
  sfx(ctx) {
    return [{ name: "keys", at: ctx.seg.start + 0.14, vol: 0.28 }];
  },
};
