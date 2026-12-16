// 17 · A tenth of a second. Day. The whole run on one ruler, replayed from the key to the prompt:
// every bar starts and ends where the lab measured it. The lane of the new computer stays empty.
// Under it the bar of the one that was there all along comes in from far off the sheet.

import { PL, box, on, keyedCss, tagCss, pencil, pencilCss } from "./_mount.mjs";
import { LANE, xAt } from "../../assets/plates/src/clock-geo.mjs";

const y = (k) => on(PL, [0, LANE[k]])[1], x = (ms) => on(PL, [xAt(ms), 0])[0];
const NAMES = [["docker", "docker"], ["dockerd", "dockerd"], ["containerd", "containerd"], ["helper", "the helper"], ["runc", "runc"], ["shell", "92942"]];

export default {
  id: "17",
  css: `${keyedCss("#s17")}${tagCss("#s17")}${pencilCss("#s17")}
#s17 .pw { position: absolute; ${box(PL)}; }
#s17 .vw { position: absolute; inset: 0; -webkit-mask-image: linear-gradient(90deg, transparent 44px, #000 190px, #000 1560px, transparent 1640px); mask-image: linear-gradient(90deg, transparent 44px, #000 190px, #000 1560px, transparent 1640px); }
#s17 .plate-clock .K { color: var(--ink2); }
#s17 .plate-clock .K .solid { stroke: none; } /* a bar that runs on has no end line */
#s17 .plate-clock .K-copy, #s17 .plate-clock .K-shell { color: var(--link); }
#s17 .plate-clock .K-copy .solid { fill: color-mix(in oklab, var(--link) 12%, var(--bg)); }
#s17 .plate-clock .K-none, #s17 .plate-clock .K-under { color: var(--ink); }
#s17 .plate-clock .K-under .solid { fill: color-mix(in oklab, var(--link) 12%, var(--bg)); }
#s17 .nm { position: absolute; left: 120px; width: 396px; text-align: right; margin-top: -15px; font: 500 22px/30px "JetBrains Mono", monospace; color: var(--ink); white-space: nowrap; }
#s17 .nm.old { width: 342px; } #s17 .nm i { margin-right: 16px; font: italic var(--serif-w) 25px/30px var(--serif); color: var(--ink2); }
#s17 .nm.hot { color: var(--link); }
#s17 .ms { position: absolute; width: 80px; margin-left: -40px; top: 250px; text-align: center; font: 400 18px/1 "JetBrains Mono", monospace; color: var(--muted); }
#s17 .ph { position: absolute; left: 0; top: 296px; width: 3px; height: 366px; background: var(--link); }
#s17 .end { position: absolute; left: 1618px; top: 330px; width: 200px; }
#s17 .end b { display: block; font: var(--display-w) 128px/1 var(--display); color: var(--link); } #s17 .end i { display: block; margin-top: 4px; font: 400 18px/1.4 "JetBrains Mono", monospace; letter-spacing: 2px; color: var(--ink2); }
#s17 .runs { position: absolute; left: 1618px; top: 530px; width: 196px; font: italic var(--serif-w) 24px/1.28 var(--serif); color: var(--ink2); }
#s17 .in { position: absolute; left: 560px; font: italic var(--serif-w) 30px/1 var(--serif); color: var(--ink2); white-space: nowrap; }
#s17 .lane { position: absolute; left: 120px; font: var(--display-w) 42px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s17 .hd { position: absolute; left: 118px; top: 196px; font: var(--display-w) 56px/1 var(--display); color: var(--ink); white-space: nowrap; }
#s17 .days { position: absolute; left: 560px; top: ${y("under") + 22}px; font: var(--display-w) 46px/1 var(--display); color: var(--link); white-space: nowrap; }`,
  html(ctx) {
    return `<div class="vw"><div class="pw" id="s17-pw">${pencil(ctx, "s17", "clock", ["none", "under"])}${ctx.plate("clock")}</div></div>
${ctx.fig(12, "THE WHOLE RUN")}
<div class="hd" id="s17-hd">A tenth of a second</div>
${[0, 20, 40, 60, 80, 100].map((m) => `<div class="ms" style="left:${x(m)}px">${m}${m === 100 ? " ms" : ""}</div>`).join("")}
${NAMES.map(([k, n]) => `<div class="nm${k === "shell" ? " hot" : ""}${k === "dockerd" || k === "containerd" ? " old" : ""}" id="s17-n-${k}" style="top:${y(k)}px">${k === "dockerd" || k === "containerd" ? "<i>already running</i>" : ""}${n}</div>`).join("\n")}
<div class="ph" id="s17-ph" data-a="${x(0)}" data-b="${x(98.4)}"></div>
<div class="end" id="s17-end"><b id="s17-v" data-layout-allow-overlap>98</b><i>MS, ENTER<br>TO PROMPT</i></div>
<div class="runs" id="s17-runs">20 runs: 89 to 130, the middle one 108. The image was already here.</div>
<div class="lane" id="s17-l1" style="top:${y("none") - 22}px">a new computer</div><div class="in" id="s17-no" style="top:${y("none") - 15}px">none was started</div>
<div class="lane" id="s17-l2" style="top:${y("under") + 24}px">the one underneath</div><div class="days" id="s17-days">on for 4 days, 17 hours</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n);
    k.drawPlate($("#s17-pw > .plate-svg"), S, 2.2, { mainSpread: 0.1, detSpread: 0.2 });
    k.rise($("#s17-hd"), S + 0.1, { y: 18, dur: 0.6 });
    k.fade($$(".ms"), S + 0.25, 0.4);
    k.fade($("#s17-gh"), S + 0.4, 0.7, 0, 0.3); // two lanes with no name yet
    // the run again, from the key to the prompt: the playhead takes t0 to t1 for 0 to 98.4 ms
    const ph = $("#s17-ph"), a = Number(ph.dataset.a), b = Number(ph.dataset.b);
    const t0 = S + 0.5, t1 = w("second") + 0.15, at = (ms) => t0 + ((t1 - t0) * ms) / 98.4;
    k.fade(ph, t0 - 0.1, 0.15);
    tl.fromTo(ph, { x: a }, { x: b, duration: t1 - t0, ease: "none" }, t0);
    k.counter(t0 - 0.35, "MS SINCE ENTER", 0, 0.3);
    // the HUD clock keeps step with the playhead
    for (let i = 0; i < 49; i++) k.counter(t0 + ((t1 - t0) * i) / 49, "MS SINCE ENTER", 2 * (i + 1), (t1 - t0) / 49);
    const solid = (key) => $$(".K-" + key + " .solid");
    const lines = (key) => $$(".K-" + key + " path, .K-" + key + " line, .K-" + key + " circle").filter((e) => !e.classList.contains("solid"));
    const show = (key, ms0, ms1, name) => {
      const t = at(ms0), d = Math.max(0.25, at(ms1) - t);
      if (solid(key).length) k.fade(solid(key), t, 0.2);
      const all = lines(key);
      tl.fromTo($(".K-" + key), { clipPath: "inset(-10% 100% -10% 0%)" }, { clipPath: "inset(-10% 0% -10% 0%)", duration: d, ease: "none" }, t);
      if (name) k.fade($("#s17-n-" + name), t, 0.25);
    };
    show("docker", 0, 108, "docker"); show("dockerd", -4, 108, "dockerd"); show("containerd", -4, 108, "containerd");
    show("helper", 44.6, 108, "helper"); show("runc1", 48.2, 77.9, "runc"); show("runc2", 95.1, 98, null);
    show("copy", 70, 97.5, "shell"); show("shell", 97.5, 108, null);
    k.rise($("#s17-end"), w("tenth") - 0.1, { y: 16, dur: 0.6 });
    // the large number runs with the playhead, so that the three never disagree
    const v = $("#s17-v"), n = { ms: 0 }, t2 = w("tenth") - 0.1, from = (98.4 * (t2 - t0)) / (t1 - t0);
    v.textContent = String(Math.round(from));
    tl.fromTo(n, { ms: from }, { ms: 98, duration: t1 - t2, ease: "none", onUpdate: () => (v.textContent = String(Math.round(n.ms))) }, t2);
    k.rise($("#s17-runs"), w("passed") - 0.1, { y: 10, dur: 0.6 });
    tl.fromTo(ph, { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "none", immediateRender: false }, w("because") - 0.1);
    // the computer that did not start
    k.draw(lines("none"), w("no") - 0.1, 0.5, 0.5);
    k.rise($("#s17-l1"), w("no") - 0.1, { y: 12, dur: 0.5 });
    k.rise($("#s17-no"), w("start") - 0.1, { y: 8, dur: 0.5 });
    k.pulseMeter(w("new") - 0.2, 2.2);
    // and the one that was there all along
    const u = w("underneath") - 0.2;
    k.rise($("#s17-l2"), u, { y: 12, dur: 0.5 });
    k.fade(solid("under"), u, 0.2);
    tl.fromTo($(".K-under"), { clipPath: "inset(-10% 100% -10% 0%)" }, { clipPath: "inset(-10% 0% -10% 0%)", duration: 1.1, ease: "power2.inOut" }, u);
    k.rise($("#s17-days"), w("four") - 0.15, { y: 12, dur: 0.5 });
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("tenth") - 0.05, vol: 0.26 }, { name: "seal", at: ctx.word("second") + 0.1, vol: 0.26 }, { name: "pencil", at: ctx.word("no") - 0.1, vol: 0.16 }, { name: "seal", at: ctx.word("four") - 0.1, vol: 0.2 }];
  },
};
