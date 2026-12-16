// 08 · Harbor answers from the rows. Nothing on the quay is looked at: the sizes written in the
// four claimed rows are added up, one after another, into the sum under dev's column.
import { FILES, MODEL, TOTAL, bookCss, ledger, n, quay, stageCss } from "./_stage.mjs";

export default {
  id: "08",
  css: `${stageCss("#s08")}${bookCss("#s08")}
#s08 .foot { font-size: 18px; line-height: 27px; width: 530px; top: 660px; }
#s08 .foot .k { color: var(--muted); letter-spacing: 1.5px; font-size: 17px; }
#s08 .ring { position: absolute; border: 2.4px solid var(--ink); border-radius: 6px; }
#s08 .from { position: absolute; left: 1110px; top: 412px; width: 336px; height: 172px; border: 2.4px solid var(--ink); border-radius: 8px; }`,
  html(ctx) {
    return `${ctx.fig(7, MODEL)}
<div class="ttl">Harbor adds up the claims</div>
${quay(ctx, "s08")}
${ledger(ctx, "s08", { rows: 15 })}
${FILES.map((f, i) => `<i class="ring" id="s08-r${i}" style="left:1306px;top:${410 + 44 * i + 3}px;width:142px;height:27px"></i>`).join("")}
<div class="foot" id="s08-sql"><div class="k">HARBOR'S OWN SQL, v2.16.0</div><div>SELECT SUM(size) FROM blob JOIN project_blob</div><div>ON blob.id = project_blob.blob_id</div><div>AND project_id = ? ...</div></div>
<i id="s08-v" hidden data-v="${FILES.map((f) => f.bytes).join(",")}"></i>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const w = (x, n) => k.word(seg, x, n);
    const v = $("#s08-v").dataset.v.split(",").map(Number);
    k.rise($(".ttl"), S + 0.05, { y: 16, dur: 0.5 });
    k.fade($("#s08-dev-x"), S, 0.01, 0, 0);
    k.fade($("#s08-sl"), S + 0.35, 0.4);
    // what it reads from
    k.rise($("#s08-sql"), w("rows") - 0.2, { y: 10, dur: 0.5 });
    // the adding up: each size is ringed in turn, and the sum takes it
    const sum = $("#s08-dev-sum"), t0 = w("adds") - 0.15, step = 0.3;
    const o = { v: 0 };
    sum.textContent = "0";
    k.fade(sum, t0, 0.15);
    const add = (from, to, at) => tl.fromTo(o, { v: from }, { v: to, duration: 0.22, ease: "none", immediateRender: false, onUpdate: () => (sum.textContent = Math.round(o.v).toLocaleString("en-US")) }, at);
    let acc = 0;
    v.forEach((x, i) => {
      const at = t0 + i * step;
      tl.fromTo($("#s08-r" + i), { opacity: 0, scale: 1.12 }, { opacity: 1, scale: 1, duration: 0.18, ease: "power2.out" }, at);
      tl.fromTo($("#s08-r" + i), { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "none", immediateRender: false }, at + 0.75);
      add(acc, acc + x, at + 0.06);
      acc += x;
    });
  },
  sfx(ctx) {
    return [0, 1, 2, 3].map((i) => ({ name: "tick", at: ctx.word("adds") - 0.15 + i * 0.3, vol: 0.2 }));
  },
};
