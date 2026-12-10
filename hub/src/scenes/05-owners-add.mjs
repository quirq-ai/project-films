// 05 · Owners add (FIG. 2). The team in the CLI's own words, from the LOCAL RUN (FACTS.md):
// ada, the first to sign in, is the owner; on "add" she adds bo, who can now push to every
// project (TEAM 1 to 2); on "Signing" cy signs in and is told he can read every project; on
// "read" his plain push is refused by the hub ("permission denied: you are not a member of
// this hub", module/src/index.ts:394-398), with a seal; on "every" bo's line is underlined.
// The gutter names who ran each command; output lines are the real ones (wrapped once).

const BLOCKS = [
  { who: "ada", cmd: "hub auth login --name ada", out: ["Signed in to ws://127.0.0.1:47630 as ada, an owner"] },
  { who: "ada", cmd: "hub member add bo", out: ["bo is a member and <u0>can push to every project</u0>"] },
  { who: "cy", cmd: "hub auth login --name cy", out: ["Signed in to ws://127.0.0.1:47630 as cy. <u1>You can read every project</u1>; ask an owner to", "add you to push (hub member add cy)"] },
  { who: "cy", cmd: "git push hub main", out: [" ! [remote rejected] main -> main (<u2>permission denied: you are not a member of this hub</u2>)"] },
];

export default {
  id: "05",
  css: `
#s05 .term { position: absolute; left: 220px; top: 250px; width: 1480px; height: 500px; border: 2px solid var(--ink); border-radius: 14px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 40px 80px -30px rgba(28,27,24,.35); overflow: hidden; }
#s05 .bar { height: 52px; display: flex; align-items: center; gap: 12px; padding: 0 22px; border-bottom: 1.5px solid var(--line); }
#s05 .bar i { width: 13px; height: 13px; border-radius: 50%; border: 1.6px solid var(--ink2); }
#s05 .bar span { margin-left: 18px; font: 500 16px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
#s05 .body { padding: 26px 34px 0 0; font: 400 24px/1.55 "JetBrains Mono", monospace; color: var(--ink); font-variant-ligatures: none; }
#s05 .blk { display: grid; grid-template-columns: 116px 1fr; margin-bottom: 16px; }
#s05 .who { padding: 6px 22px 0 0; text-align: right; font: 500 16px/1.9 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); text-transform: uppercase; }
#s05 .ln { height: 37px; white-space: pre; }
#s05 .ps { color: var(--link); }
#s05 .o { color: var(--ink2); }
#s05 .u { position: relative; color: var(--ink); }
#s05 .u i { position: absolute; left: 0; right: 0; bottom: -3px; height: 3px; background: var(--link); transform-origin: 0 50%; }
#s05 .rej { color: var(--ink); }
`,
  html(ctx) {
    const e = ctx.esc;
    const fmt = (s) => e(s).replace(/&lt;u(\d)&gt;(.*?)&lt;\/u\d&gt;/g, (_, n, t) => `<span class="u">${t}<i id="s05-u${n}"></i></span>`);
    const blocks = BLOCKS.map(
      (b, i) => `<div class="blk" id="s05-b${i}"><div class="who">${e(b.who)}</div><div><div class="ln"><span class="ps">$ </span><span id="s05-c${i}">${e(b.cmd)}</span></div>${b.out.map((o, j) => `<div class="ln o${i === 3 ? " rej" : ""}" id="s05-o${i}-${j}">${fmt(o)}</div>`).join("")}</div></div>`
    ).join("");
    return `${ctx.fig(2, "THE TEAM · LOCAL RUN, ACME")}
<div class="term" id="s05-term">
  <div class="bar"><i></i><i></i><i></i><span>ACME · LOCAL RUN · 10 DEC 2026</span></div>
  <div class="body">${blocks}</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s05-term"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    k.counter(S + 0.05, "TEAM · ACME", 1, 0.6);
    const show = (i, at, typeDur) => {
      tl.fromTo($("#s05-b" + i), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, at);
      k.typeOn($("#s05-c" + i), at + 0.05, typeDur);
      const outs = Array.from(el.querySelectorAll('[id^="s05-o' + i + '-"]'));
      tl.fromTo(outs, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none", stagger: 0.12 }, at + typeDur + 0.15);
      return at + typeDur + 0.15;
    };
    tl.fromTo($("#s05-b0"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, S + 0.2);
    const add = k.word(seg, "add") - 0.25;
    show(1, add, 0.45);
    k.counter(add + 0.75, "TEAM · ACME", 2, 0.8);
    const sg = k.word(seg, "Signing") - 0.2;
    show(2, sg, 0.5);
    const rd = k.word(seg, "read");
    k.strike($("#s05-u1"), rd - 0.1, 0.45, 0);
    const out3 = show(3, rd + 0.15, 0.4);
    k.strike($("#s05-u2"), out3 + 0.35, 0.6, 0);
    k.strike($("#s05-u0"), k.word(seg, "every") - 0.1, 0.5, 0);
  },
  sfx(ctx) {
    const rd = ctx.word("read");
    return [
      { name: "keys", at: ctx.word("add") - 0.2, vol: 0.26 },
      { name: "tick", at: ctx.word("add") + 0.5, vol: 0.2 },
      { name: "keys", at: ctx.word("Signing") - 0.15, vol: 0.24 },
      { name: "keys", at: rd + 0.2, vol: 0.24 },
      { name: "seal", at: rd + 0.75, vol: 0.26 },
    ];
  },
};
