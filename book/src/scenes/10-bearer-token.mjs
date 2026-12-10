// 10 · Bearer token (night). An engraved terminal with two real exchanges from the local run
// (10 Dec 2026): the agent CLI confirming the request (the CLI reads its token from the
// environment or a file, so the command line carries none), and the same API asked without
// a token, answered 404. The output lines are the real ones; "…" marks what is left out
// (twelve fields of the request, the guest's name and email among them, and the response
// headers). The bearer header stamps on "bearer"; 404 is underlined on "not found".

const C1 = 'node tools/agent.mjs confirm ef3cbe890868 --invite-id evt_0412 --message "Invitation sent."';
const C2 = "curl -s -i localhost:47311/api/agent/state";
const OUT1 = ["{", '  "id": "ef3cbe890868",', '  "status": "confirmed",', "  …", '  "inviteId": "evt_0412"', "}"];

export default {
  id: "10",
  css: `
#s10 .term { position: absolute; left: 230px; top: 262px; width: 1460px; height: 552px; border: 2px solid var(--ink); border-radius: 14px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 40px 80px -30px rgba(28,27,24,.35); overflow: hidden; }
#s10 .bar { height: 52px; display: flex; align-items: center; gap: 12px; padding: 0 22px; border-bottom: 1.5px solid var(--line); }
#s10 .bar i { width: 13px; height: 13px; border-radius: 50%; border: 1.6px solid var(--ink2); }
#s10 .bar span { margin-left: 18px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
#s10 .body { padding: 30px 36px; font: 400 23px/1.62 "JetBrains Mono", monospace; color: var(--ink); }
#s10 .ln { height: 37px; white-space: pre; }
#s10 .ps { color: var(--link); }
#s10 .o { color: var(--ink2); }
#s10 .m { color: var(--muted); }
#s10 .gap { height: 22px; }
#s10 .nf { position: relative; color: var(--ink); font-weight: 600; }
#s10 .nf u { position: absolute; left: 0; right: 0; bottom: -4px; height: 3px; background: var(--link); transform-origin: 0 50%; }
#s10 .nt { position: absolute; right: 36px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); margin-top: 10px; }
#s10 .bearer { position: absolute; right: 230px; top: 192px; display: flex; align-items: center; gap: 12px; padding: 12px 22px 12px 18px; border: 2px solid var(--link); border-radius: 999px; font: 500 21px/1 "JetBrains Mono", monospace; color: var(--ink); background: var(--surface); white-space: pre; }
#s10 .bearer svg { width: 18px; height: 22px; stroke: var(--link); stroke-width: 2.2; fill: none; }
#s10 .bearer em { font-style: normal; color: var(--link); }
`,
  html(ctx) {
    const e = ctx.esc;
    const q = (t) => e(t).replace(/"/g, "&quot;");
    const out1 = OUT1.map((s, i) => `<div class="ln o${s.trim() === "…" ? " m" : ""}" id="s10-o${i}">${e(s)}</div>`).join("");
    return `${ctx.fig(6, "THE AGENT API · LOCAL RUN")}
<div class="bearer" id="s10-bearer"><svg viewBox="0 0 16 18"><rect x="2" y="8" width="12" height="9" rx="1.5"/><path d="M4.5 8V5.5a3.5 3.5 0 0 1 7 0V8"/></svg><span>Authorization: <em>Bearer &lt;token&gt;</em></span></div>
<div class="term" id="s10-term">
  <div class="bar"><i></i><i></i><i></i><span>BOOKING_URL=http://localhost:47311</span></div>
  <div class="body">
    <div class="ln"><span class="ps">$ </span><span id="s10-c1" data-text="${q(C1)}">${e(C1)}</span></div>
    ${out1}
    <div class="gap"></div>
    <div class="ln"><span class="ps" id="s10-p2">$ </span><span id="s10-c2" data-text="${q(C2)}">${e(C2)}</span><span class="nt" id="s10-nt">NO TOKEN</span></div>
    <div class="ln o" id="s10-r1">HTTP/1.1 <span class="nf">404 Not Found<u id="s10-u"></u></span></div>
    <div class="ln o m" id="s10-r1b">…</div>
    <div class="ln o" id="s10-r2">${e('{"error":"Not found."}')}</div>
  </div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s10-term"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s10-p2"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, k.word(seg, "Without") - 0.25);
    k.typeOn($("#s10-c1"), k.word(seg, "agent") - 0.1, 1.7);
    const outs = [0, 1, 2, 3, 4, 5].map((i) => $("#s10-o" + i));
    tl.fromTo(outs, { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none", stagger: 0.07 }, k.word(seg, "plain") - 0.1);
    tl.fromTo($("#s10-bearer"), { opacity: 0, scale: 1.25, transformOrigin: "80% 50%" }, { opacity: 1, scale: 1, duration: 0.45, ease: "power4.out" }, k.word(seg, "bearer") - 0.1);
    const wo = k.word(seg, "Without");
    k.typeOn($("#s10-c2"), wo - 0.1, 1.0);
    tl.fromTo($("#s10-nt"), { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, wo + 0.2);
    tl.fromTo($("#s10-r1"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, k.word(seg, "answer") - 0.05);
    tl.fromTo($("#s10-r1b"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, k.word(seg, "answer") + 0.08);
    tl.fromTo($("#s10-r2"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, k.word(seg, "answer") + 0.2);
    k.strike($("#s10-u"), k.word(seg, "not") - 0.05, 0.5, 0);
  },
  sfx(ctx) {
    return [
      { name: "keys", at: ctx.word("agent") - 0.1, vol: 0.3 },
      { name: "seal", at: ctx.word("bearer") - 0.05, vol: 0.22 },
      { name: "keys", at: ctx.word("Without") - 0.1, vol: 0.3 },
      { name: "tick", at: ctx.word("not") - 0.05, vol: 0.25 },
    ];
  },
};
