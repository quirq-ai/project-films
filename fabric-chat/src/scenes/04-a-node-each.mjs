// 04 · A node each. The nodes plate: the sandbox's three made-up companies as three columns,
// each its own node (network.json:17-44, host names from the app's Network tab). The frames,
// names and chaincode engrave first; each part is named on its word: the certificate
// authorities (with each company's two people) on "certificate", the peers and their CouchDB
// on "peer", the ledger inside each peer in the accent on "ledger", the orderers and their
// Raft links on "orderer".

// The plate a little smaller than the shared placement, so its top line clears the FIG line.
const P = { s: 0.86, x: 272, y: 141, w: 1376, h: 860 };

export default {
  id: "04",
  css: `
#s04 .pw { position: absolute; left: ${P.x}px; top: ${P.y}px; width: ${P.w}px; height: ${P.h}px; }
#s04 .plate-svg .K { color: var(--ink); }
#s04 .plate-svg .K text { fill: var(--ink2); }
`,
  html(ctx) {
    return `${ctx.fig(1, "A NODE EACH · THE SANDBOX")}
<div class="pw" id="s04-pw">${ctx.plate("nodes")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const ledger = k.word(seg, "ledger");
    k.drawPlate(svg, S, T, { acc: ledger - 0.1, accSpread: 0.5, lbl: 0.9, mainSpread: 0.12, detSpread: 0.16 });
    tl.fromTo(el.querySelector("#s04-pw"), { scale: 1.02, transformOrigin: "50% 40%" }, { scale: 1, duration: T, ease: "none" }, S);
    const keys = [["ca", "certificate", -0.15], ["peer", "peer", -0.15], ["ord", "orderer", -0.15]];
    for (const [g0, w, off] of keys) {
      const g = svg.querySelector(".K-" + g0);
      if (!g) continue;
      const t = k.word(seg, w) + off;
      k.draw(Array.from(g.querySelectorAll("path,line,rect,circle,ellipse")), t, 0.6, 0.45, "power2.inOut");
      const tx = Array.from(g.querySelectorAll("text"));
      if (tx.length) tl.fromTo(tx, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out", stagger: 0.04 }, t + 0.2);
    }
  },
  sfx(ctx) {
    return [{ name: "seal", at: ctx.word("certificate") + 0.1, vol: 0.16 }];
  },
};
