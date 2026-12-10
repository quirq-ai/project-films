// 07 · From a terminal. Deploy #8 of My App, run from a terminal in the local run (11 Dec
// 2026, scratch copy of the repo, stand-in docker and registry; logs/cli-deploy-8.txt). The
// lines are the real output, in order; "…" marks what is left out (the other checks lines,
// Docker's own notes, the build lines, the full 64 hex digits). The deploy prints its steps
// over about three seconds; the HUD ticks to eight as it starts (its record is kept from the
// start). On "script", the exit code (README:29: 0 only when it worked); on "password", the
// two lines that show where the password came from: the vault, over stdin.

const CMD = "node bin/liftoff.js deploy my-app";
// [text, class] in order; class "h" = step heading, "m" = left out, "pw" = password line
const OUT = [
  ["==> preflight", "h"],
  ["  Password for xo-my-app-xo-abc123+push: read from the vault", "pw"],
  ["  …", "m"],
  ["==> login", "h"],
  ["  $ docker login localhost:54391 -u xo-my-app-xo-abc123+push --password-stdin", "pw2"],
  ["  Login Succeeded", ""],
  ["==> build", "h"],
  ["  …", "m"],
  ["==> push", "h"],
  ["  latest: digest: sha256:0cd91d70e25c… size: 523", ""],
  ["==> verify", "h"],
  ["  Verified: localhost:54391 serves sha256:0cd91d70e25c… as my-app-xo-abc123/app:latest", ""],
  ["Deployed localhost:54391/my-app-xo-abc123/app:latest in 3s", "d"],
  ["  verified in the registry", ""],
];

export default {
  id: "07",
  css: `
#s07 .term { position: absolute; left: 200px; top: 214px; width: 1520px; height: 650px; border: 2px solid var(--ink); border-radius: 14px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 40px 80px -30px rgba(28,27,24,.35); overflow: hidden; }
#s07 .bar { height: 50px; display: flex; align-items: center; gap: 12px; padding: 0 22px; border-bottom: 1.5px solid var(--line); }
#s07 .bar i { width: 13px; height: 13px; border-radius: 50%; border: 1.6px solid var(--ink2); }
#s07 .bar span { margin-left: 18px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
#s07 .body { padding: 22px 34px; font: 400 21px/1 "JetBrains Mono", monospace; color: var(--ink); font-variant-ligatures: none; font-feature-settings: "calt" 0, "liga" 0; }
#s07 .ln { height: 32px; white-space: pre; }
#s07 .ps { color: var(--link); }
#s07 .o { color: var(--ink2); }
#s07 .h { color: var(--ink); font-weight: 600; }
#s07 .m { color: var(--muted); }
#s07 .d { color: var(--ink); font-weight: 600; }
#s07 .hl { position: relative; }
#s07 .hl u { position: absolute; left: 0; right: 0; bottom: -5px; height: 3px; background: var(--link); transform-origin: 0 50%; }
#s07 .tag { position: absolute; right: 230px; display: flex; align-items: center; gap: 12px; padding: 12px 22px 12px 18px; border: 2px solid var(--link); border-radius: 999px; font: 500 20px/1 "JetBrains Mono", monospace; color: var(--ink); background: var(--surface); white-space: nowrap; }
#s07 .tag em { font-style: normal; color: var(--link); }
`,
  html(ctx) {
    const e = ctx.esc;
    const q = (t) => e(t).replace(/"/g, "&quot;");
    const line = ([t, c], i) => {
      if (c === "pw") return `<div class="ln o" id="s07-o${i}">  Password for xo-my-app-xo-abc123+push: <span class="hl">read from the vault<u id="s07-u1"></u></span></div>`;
      if (c === "pw2") return `<div class="ln o" id="s07-o${i}">  $ docker login localhost:54391 -u xo-my-app-xo-abc123+push <span class="hl">--password-stdin<u id="s07-u2"></u></span></div>`;
      return `<div class="ln o ${c}" id="s07-o${i}">${e(t)}</div>`;
    };
    return `${ctx.fig(4, "liftoff deploy · LOCAL RUN, STAND-IN DOCKER")}
<div class="term" id="s07-term">
  <div class="bar"><i></i><i></i><i></i><span>A SCRATCH COPY OF quirq-ai/liftoff · MADE-UP APP my-app</span></div>
  <div class="body">
    <div class="ln"><span class="ps">$ </span><span id="s07-c" data-text="${q(CMD)}">${e(CMD)}</span></div>
    ${OUT.map(line).join("\n    ")}
    <div class="ln"><span class="ps" id="s07-p2">$ </span><span id="s07-c2" data-text="echo $?">echo $?</span></div>
    <div class="ln o d" id="s07-x">0</div>
  </div>
</div>
<div class="tag" id="s07-tag" style="top:760px">exit code <em>0</em> only when it worked</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s07-term"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    const d = k.word(seg, "deploy");
    k.typeOn($("#s07-c"), d - 0.15, 0.8);
    // the deploy runs: its lines arrive over about three seconds, as it did
    const t0 = d + 0.85;
    const outs = Array.from(el.querySelectorAll("[id^='s07-o']"));
    const step = 2.9 / outs.length;
    outs.forEach((o, i) => tl.fromTo(o, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, t0 + i * step));
    k.counter(t0 + 0.05, "DEPLOYS KEPT", 8, 0.3);
    // "a script": how a script knows it worked
    const sc = k.word(seg, "script");
    tl.fromTo($("#s07-p2"), { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none" }, Math.max(sc, t0 + 3.0));
    k.typeOn($("#s07-c2"), Math.max(sc, t0 + 3.0) + 0.05, 0.35);
    tl.fromTo($("#s07-x"), { opacity: 0 }, { opacity: 1, duration: 0.1, ease: "none" }, Math.max(sc, t0 + 3.0) + 0.5);
    tl.fromTo($("#s07-tag"), { opacity: 0, scale: 1.2, transformOrigin: "80% 50%" }, { opacity: 1, scale: 1, duration: 0.45, ease: "power4.out" }, Math.max(sc, t0 + 3.0) + 0.6);
    // "the password": it came from the vault, over stdin
    const pw = k.word(seg, "password");
    k.strike($("#s07-u1"), pw - 0.25, 0.45, 0);
    k.strike($("#s07-u2"), pw - 0.05, 0.45, 0);
  },
  sfx(ctx) {
    const d = ctx.word("deploy");
    return [
      { name: "keys", at: d - 0.15, vol: 0.3 },
      { name: "tick", at: d + 0.9, vol: 0.12 },
      { name: "tick", at: d + 3.7, vol: 0.2 },
      { name: "tick", at: ctx.word("password") - 0.2, vol: 0.18 },
    ];
  },
};
