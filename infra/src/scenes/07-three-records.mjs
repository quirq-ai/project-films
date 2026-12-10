// 07 · Three records (night). After the merge, three repos each wrote their own record of
// 1d90251, shown from their public data branches (FACTS.md): test-pipelines' post-submit
// bundle (run.json and verdict.json, on its write-once results branch), the gardener's tree
// status at 09:30:22 UTC, and perf's server-start record at 23:00:36 UTC. Fields are real;
// "…" marks what is left out. The counter moves to 144 when the gardener writes green.

import { acts, actsCss, card, cardCss } from "./_kit.mjs";

const H = "1d902511201b…";

export default {
  id: "07",
  css: `
${actsCss("#s07")}
${cardCss("#s07", { size: 20, lh: 1.55 })}
#s07 .card { left: 130px; width: 1660px; }
#s07 .card .hd .tag { margin-left: auto; padding: 5px 12px; border: 1.5px solid var(--link); border-radius: 999px; color: var(--link); letter-spacing: 3px; }
#s07 .card .ln .f { display: inline-block; width: 14ch; color: var(--muted); }
#s07 .tg { position: relative; }
#s07 .tg u { bottom: -3px; left: 0; right: 0; }
`,
  html(ctx) {
    const e = ctx.esc;
    const tp = card(ctx, "s07-c1", `<b>test-pipelines</b> · results branch · runs/…_47787838983_1_xo-space-postsubmit/<span class="tag" id="s07-tag">WRITE-ONCE · PUBLIC</span>`, [
      { h: `<span class="f">run.json</span>"kind": "postsubmit", "commit": "${H}", "job_status": "success", "finished_at": "2026-12-07T09:27:56Z"` },
      { h: `<span class="f">verdict.json</span><span class="tg">"counts": {"EXPECTED": 4383}, "passed": true<u id="s07-u1"></u></span>` },
    ], { style: "top:262px" });
    const gd = card(ctx, "s07-c2", `<b>gardener</b> · tree-status branch · status/xo-space.json · commit f81ffde, 7 Dec 09:30:22 UTC`, [
      { h: `"state": "open", "head": "${H}", <span class="tg">"green": "${H}"<u id="s07-u2"></u></span>` },
      { t: `"reason": "every post-submit builder's newest verdict is green"` },
    ], { style: "top:454px" });
    const pf = card(ctx, "s07-c3", `<b>perf</b> · perf-data branch · xo-space/xo-space-server-start.jsonl · recorded 7 Dec 23:00:36 UTC`, [
      { h: `"commit": "${H}", "target": "server", "detail": {"measure": "startup", "paths": ["/health"], …}` },
      { h: `"values": […, <span class="tg">{"name": "startup_p50", "unit": "s", "value": 2.0642}<u id="s07-u3"></u></span>, …], "runner": {…, "label": "ubuntu-24.04"}` },
    ], { style: "top:646px" });
    return `${ctx.fig(5, "THREE RECORDS OF 1D90251 · PUBLIC DATA BRANCHES")}
${acts("s07", ["test-pipelines", "gardener", "perf"])}
${tp}
${gd}
${pf}`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s07-c1"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.05);
    tl.fromTo([$("#s07-c1-l0"), $("#s07-c1-l1")], { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none", stagger: 0.5 }, k.word(seg, "built") - 0.1);
    k.pop($("#s07-a0"), k.word(seg, "test-pipelines") - 0.1);
    k.fade($("#s07-al"), (k.word(seg, "test-pipelines") - 0.1) - 0.1, 0.3);
    k.strike($("#s07-u1"), k.word(seg, "test-pipelines") + 0.4, 0.5, 0);
    k.pop($("#s07-tag"), k.word(seg, "permanently") - 0.1);
    const gd = k.word(seg, "gardener");
    tl.fromTo($("#s07-c2"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, gd - 0.15);
    k.pop($("#s07-a1"), gd - 0.1);
    k.counter(S + 0.3, "MIN SINCE PR #304", 142, 0.8);
    k.counter(gd + 0.2, "MIN SINCE PR #304", 144, 0.6);
    k.strike($("#s07-u2"), k.word(seg, "green") - 0.1, 0.45, 0);
    const pf = k.word(seg, "perf");
    tl.fromTo($("#s07-c3"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, pf - 0.15);
    k.pop($("#s07-a2"), pf - 0.1);
    k.strike($("#s07-u3"), k.word(seg, "server") - 0.1, 0.5, 0);
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("gardener") - 0.15, vol: 0.18 },
      { name: "tick", at: ctx.word("gardener") + 0.2, vol: 0.18 },
      { name: "page", at: ctx.word("perf") - 0.15, vol: 0.18 },
    ];
  },
};
