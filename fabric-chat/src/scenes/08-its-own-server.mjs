// 08 · Its own server. Off the sandbox: the sign-in page of a company's own server (the
// project's screenshot docs/screens/company-sign-in.png, Dune Freight) on the left; on the
// right, the template it starts from, set as a card: the template repository
// quirq-ai/fabric-chat-node (gh repo view, 10 Dec 2026), its three files with the template
// README's own descriptions (node-template/README.md:7-11), and the one command, typed on
// "runs" (README.md:151). On "own" the page's footer is ringed: "Dune Freight runs this chat
// on its own Hyperledger Fabric 2.5.16 node."

import { mount } from "./_mount.mjs";

const CROP = { x: 760, y: 318, w: 640, h: 712 };
const M = { x: 176, y: 230, w: 550 };

export default {
  id: "08",
  css: `
#s08 .tpl { position: absolute; left: 800px; top: 246px; width: 980px; height: 588px; border: 2px solid var(--ink); border-radius: 16px; background: var(--surface); box-shadow: 0 2px 6px rgba(28,27,24,.06), 0 40px 80px -30px rgba(28,27,24,.35); }
#s08 .hd { height: 84px; display: flex; align-items: center; gap: 18px; padding: 0 34px; border-bottom: 1.5px solid var(--line); }
#s08 .hd .repo { font: 500 25px/1 "JetBrains Mono", monospace; color: var(--ink); }
#s08 .hd .pill { padding: 8px 14px; border: 2px solid var(--link); border-radius: 999px; font: 500 15px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--link); }
#s08 .hd .meta { margin-left: auto; font: 400 15px/1 "JetBrains Mono", monospace; letter-spacing: 3px; color: var(--muted); }
#s08 .files { padding: 26px 34px 8px; }
#s08 .f { height: 74px; display: flex; align-items: center; gap: 20px; }
#s08 .f svg { width: 30px; height: 34px; stroke: var(--ink2); stroke-width: 1.8; fill: none; stroke-linecap: round; stroke-linejoin: round; flex: none; }
#s08 .f .nm { width: 230px; font: 500 27px/1 "JetBrains Mono", monospace; color: var(--ink); }
#s08 .f .ds { font: italic var(--serif-w) 29px/1.1 var(--serif); color: var(--ink2); }
#s08 .rule { margin: 10px 34px 0; height: 1.5px; background: var(--line); }
#s08 .cmd { padding: 30px 34px 0; height: 70px; font: 500 32px/1 "JetBrains Mono", monospace; color: var(--ink); white-space: pre; }
#s08 .cmd .ps { color: var(--link); }
#s08 .nt { padding: 18px 34px 0; font: italic var(--serif-w) 28px/1.32 var(--serif); color: var(--ink2); }
`,
  html(ctx) {
    const m = mount(ctx, "repo-company-sign-in.png", CROP, M, { id: "s08-m" });
    const { X, Y } = m;
    const file = `<svg viewBox="0 0 20 24"><path d="M3 2.5h9l5 5V21.5H3z"/><path d="M12 2.5v5h5"/></svg>`;
    const run = `<svg viewBox="0 0 20 24"><rect x="2" y="3" width="16" height="18" rx="2"/><path d="M6 10l3 2.5L6 15M11 16h4"/></svg>`;
    const rows = [["company.json", "the one file you fill in", file], ["chat", "the command that starts the server", run], ["compose.yaml", "the list of what runs", file]];
    // the footer: "Dune Freight runs this chat on its own Hyperledger Fabric 2.5.16 node. Every
    // message is a transaction, signed with its author's own key."
    const r = [X(781) - 8, Y(955) - 6, X(1379) + 8, Y(1010) + 6];
    return `${ctx.fig(4, "A COMPANY'S OWN SERVER")}
${m.html}
<div class="tpl" id="s08-tpl">
  <div class="hd"><span class="repo">quirq-ai/fabric-chat-node</span><span class="pill">TEMPLATE</span><span class="meta">PUBLIC · MIT</span></div>
  <div class="files">${rows.map(([n, d, ic], i) => `<div class="f" id="s08-f${i}">${ic}<span class="nm">${n}</span><span class="ds">${d}</span></div>`).join("")}</div>
  <div class="rule" id="s08-rule"></div>
  <div class="cmd"><span class="ps" id="s08-ps">$ </span><span id="s08-c">./chat up</span></div>
  <div class="nt" id="s08-nt">About 25 seconds later it has its own root key and certificate authority, and a one-time link for its first administrator.</div>
</div>
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" id="s08-r" x="${r[0]}" y="${r[1]}" width="${r[2] - r[0]}" height="${r[3] - r[1]}" rx="10"/>
</svg>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s08-m"), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, S + 0.05);
    tl.fromTo($("#s08-m-cam"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: 1.4, ease: "power2.out" }, S);
    tl.fromTo($("#s08-tpl"), { opacity: 0, x: 40 }, { opacity: 1, x: 0, duration: 0.8, ease: "power3.out" }, k.word(seg, "copies") - 0.15);
    k.rise([$("#s08-f0"), $("#s08-f1"), $("#s08-f2")], k.word(seg, "three-file") - 0.1, { y: 12, dur: 0.5, stagger: 0.18 });
    k.strike($("#s08-rule"), k.word(seg, "template"), 0.6, 0);
    const runs = k.word(seg, "runs");
    tl.fromTo($("#s08-ps"), { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "none" }, runs - 0.2);
    k.typeOn($("#s08-c"), runs - 0.05, 0.7);
    k.rise($("#s08-nt"), k.word(seg, "command") + 0.35, { y: 10, dur: 0.6 });
    k.draw([$("#s08-r")], k.word(seg, "own") - 0.15, 0.6, 0, "power2.inOut");
  },
  sfx(ctx) {
    return [
      { name: "page", at: ctx.word("copies") - 0.1, vol: 0.18 },
      { name: "keys", at: ctx.word("runs") - 0.05, vol: 0.28 },
      { name: "pencil", at: ctx.word("own") - 0.15, vol: 0.16 },
    ];
  },
};
