// 12 · One machine (night). The machine plate: the boundary, the accent, draws on "machine"
// (the HUD's LOCAL badge glows); the browser on loopback on "localhost" (the HUD padlock
// closes); the refused way out on "sends no telemetry", with the one manual exception,
// `argus pricing refresh`; the one file on "file". Under it, the real start log of the LOCAL
// RUN (HOME a scratch folder of made-up sessions), its last line marked on "localhost".

const CMD = ".venv/bin/argus start --port 47821";
const LOG = [
  "20:26:25 INFO argus: Detected adapters: claude_code",
  "20:26:25 INFO argus: Argus: ingesting recent sessions...",
  "20:26:25 INFO argus: Argus: foreground ingest complete (5/5 files), starting watcher...",
  "20:26:25 INFO argus: Loaded 3 detectors: ['cache_hit_drop', 'cost_spike', 'tool_error_rate_spike']",
];
const LAST = ["20:26:25 INFO argus: Argus running at ", "http://127.0.0.1:47821"];

export default {
  id: "12",
  css: `
#s12 .pw { position: absolute; left: 240px; top: 150px; width: 1440px; height: 900px; }
#s12 .plate-svg .K { color: var(--ink); }
#s12 .plate-svg .K text { fill: var(--ink); }
#s12 .plate-svg .K-mine { color: var(--link); }
#s12 .plate-svg .K-mine text { fill: var(--link); }
#s12 .plate-svg .K-refresh { color: var(--ink2); }
#s12 .plate-svg .K-refresh text { fill: var(--ink2); }
#s12 .plate-svg .K-file { color: var(--link); }
#s12 .plate-svg .K-file text { fill: var(--link); }
#s12 .term { position: absolute; left: 330px; top: 654px; width: 1260px; border: 2px solid var(--ink); border-radius: 14px; background: var(--surface); box-shadow: 0 40px 80px -30px rgba(0,0,0,.5); overflow: hidden; }
#s12 .bar { height: 38px; display: flex; align-items: center; gap: 10px; padding: 0 20px; border-bottom: 1.5px solid var(--line); }
#s12 .bar i { width: 11px; height: 11px; border-radius: 50%; border: 1.6px solid var(--ink2); }
#s12 .bar span { margin-left: 14px; font: 500 14px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
#s12 .body { padding: 12px 24px 14px; font: 400 17px/1 "JetBrains Mono", monospace; color: var(--ink2); }
#s12 .ln { height: 25px; line-height: 25px; white-space: pre; }
#s12 .ps { color: var(--link); }
#s12 .cmd { color: var(--ink); }
#s12 .url { position: relative; color: var(--ink); }
#s12 .url u { position: absolute; left: 0; right: 0; bottom: -3px; height: 2.5px; background: var(--link); transform-origin: 0 50%; }
`,
  html(ctx) {
    const e = ctx.esc;
    const log = LOG.map((s, i) => `<div class="ln" id="s12-o${i}">${e(s)}</div>`).join("");
    return `${ctx.fig(10, "ONE MACHINE · THE START LOG IS A LOCAL RUN")}
<div class="pw" id="s12-pw">${ctx.plate("machine")}</div>
<div class="term" id="s12-term">
  <div class="bar"><i></i><i></i><i></i><span>LOCAL RUN · HOME IS A SCRATCH FOLDER OF MADE-UP SESSIONS</span></div>
  <div class="body">
    <div class="ln"><span class="ps">$ </span><span class="cmd" id="s12-c" data-text="${e(CMD)}">${e(CMD)}</span></div>
    ${log}
    <div class="ln" id="s12-o4">${e(LAST[0])}<span class="url">${e(LAST[1])}<u id="s12-u"></u></span></div>
  </div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const svg = el.querySelector(".plate-svg");
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.4, mainSpread: 0.06, detSpread: 0.08, lblSpan: 0.6 });
    tl.fromTo($("#s12-pw"), { scale: 1.02, transformOrigin: "40% 30%" }, { scale: 1, duration: T, ease: "none" }, S);
    const SH = "path,line,circle,ellipse,rect,polyline,polygon";
    const show = (key, at, spread = 0.2, dur = 0.6) => {
      const g = svg.querySelector(".K-" + key);
      if (!g) return;
      k.draw(Array.from(g.querySelectorAll(SH)), at, dur, spread, "power2.inOut");
      tl.fromTo(Array.from(g.querySelectorAll("text")), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.06 }, at + 0.2);
    };
    const mach = k.word(seg, "machine") - 0.2;
    show("mine", mach, 0.1, 0.9);
    k.pulseMeter(mach + 0.2, 2.2);
    const lh = k.word(seg, "localhost") - 0.2;
    show("loop", lh, 0.3);
    k.lockHud(lh + 0.5);
    show("out", k.word(seg, "sends") - 0.15, 0.25);
    show("refresh", k.word(seg, "telemetry") + 0.45, 0.2);
    show("file", k.word(seg, "file") - 0.3, 0.15);
    // the start log
    const ag = k.word(seg, "Argus") - 0.2;
    tl.fromTo($("#s12-term"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, ag);
    k.typeOn($("#s12-c"), ag + 0.3, 0.8);
    const outs = [0, 1, 2, 3, 4].map((i) => $("#s12-o" + i));
    tl.fromTo(outs, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none", stagger: 0.12 }, ag + 1.2);
    k.strike($("#s12-u"), lh + 0.1, 0.5, 0);
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("Argus") + 0.1, vol: 0.26 },
      { name: "lock", at: ctx.word("localhost") + 0.3, vol: 0.22 },
      { name: "seal", at: ctx.word("file") - 0.25, vol: 0.18 },
    ];
  },
};
