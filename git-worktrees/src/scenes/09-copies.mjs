// 09 · The history was never the trouble. Five full copies: a desk for each agent, and a small
// cabinet under each desk. Below, a column for each desk with the work it can see: only its own.
// Then the five cabinets leave their desks and become the one cabinet, in its old place. Git adds
// commit after commit to it and takes none away, so every desk can see the work of all five.

import { CAB, COPY, CX, FIVE, JOBS, SHOP, css, floor, icon, motion, note, num, over, stage, stroke, tags, threads } from "./_room.mjs";

const ROW = (r) => 671 + r * 41.5, CW = 172, CH = 35;

export default {
  id: "09",
  css: `${css("#s09")}
#s09-agents { clip-path: inset(0 0 640px 0); }
#s09 .work { position: absolute; width: ${CW}px; height: ${CH}px; box-sizing: border-box; border: 2px solid var(--ink); border-radius: 5px; background: var(--surface); color: var(--ink); display: flex; align-items: center; justify-content: center; gap: 10px; font: 500 20px/1 "JetBrains Mono", monospace; white-space: nowrap; }
#s09 .ov .no { stroke: var(--muted); stroke-width: 1.8; stroke-dasharray: 7 8; }
#s09 .ov .place { stroke: var(--con); stroke-width: 1.8; stroke-dasharray: 10 10; }`,
  html(ctx) {
    const cells = JOBS.flatMap((_, c) => JOBS.map((j, r) => ({ c, r, j, own: c === r })));
    return `${ctx.fig(5, "THE WORK THAT EACH DESK CAN SEE")}
${over([`<path class="place" id="s09-place" d="M1445,242H1791V278H1786V614H1450V278H1445Z"/>`])}
${stage(ctx, "s09", "agents")}${threads("s09", 524)}${stage(ctx, "s09", "desks", "copies", "cabinet")}${floor("s09")}${tags("s09")}
${over(cells.filter((x) => !x.own).map((x) => `<rect class="no" data-c="${x.c}" x="${CX[x.c] - CW / 2 + 1}" y="${ROW(x.r) + 1}" width="${CW - 2}" height="${CH - 2}" rx="5"/>`), "s09-none")}
${cells.map((x) => `<div class="work ${x.own ? "own" : "all"}" data-c="${x.c}" style="left:${CX[x.c] - CW / 2}px;top:${ROW(x.r)}px">${icon(x.j, 23)}<span>${x.j}</span></div>`).join("")}
${num("s09-five", 5, ["HISTORIES, EACH WITH", "ONLY ITS OWN WORK"], "sm")}${num("s09-one", 1, ["HISTORY, WITH THE", "WORK OF ALL FIVE"], "ok sm")}
${note("s09-note", ["GIT'S OWN REPOSITORY:", "A FULL COPY 412 MB,", "A WORKTREE 64 MB"])}`;
  },
  motion: motion((tl, S, T, k, seg, el, H, D) => {
    const { $, $$, w } = H, J = D.JOBS;
    // five copies, one after the other
    const t0 = w("copy", 0) - 0.2;
    H.show("#s09-place", S + 0.2, 0.5);
    J.forEach((j, i) => {
      const t = t0 + i * 0.42;
      H.draw(`#s09-desks .K-k-${j}`, t, 0.8);
      H.draw(`#s09-desks .K-p-${j}`, t + 0.25, 0.5);
      H.draw(`#s09-copies .K-c-${j}`, t + 0.35, 0.8);
      H.rise($$(".work.own")[i], t + 0.75, { y: 12, dur: 0.4 });
      tl.fromTo($$("#s09-agents .K")[i], { y: 150 }, { y: 0, duration: 0.6, ease: "back.out(1.2)" }, t + 0.1);
    });
    // five histories, and each desk sees its own work and nothing else
    H.rise("#s09-five", w("five", 1) - 0.12, { y: 14 });
    H.show("#s09-none rect", w("no") - 0.1, 0.25, { stagger: 0.035 });
    $$("#s09-agents .eyes").forEach((e, i) => {
      H.look(e, w("see") - 0.1 + i * 0.05, [0, 0], [i < 2 ? 6 : i > 2 ? -6 : 6, 0]);
      H.look(e, w("work") + 0.2, [i < 2 ? 6 : i > 2 ? -6 : 6, 0], [0, 0]);
    });
    // the five cabinets become the one
    const go = w("history") - 0.1, d = 1.0;
    J.forEach((j, i) => {
      const o = `${D.CX[i] - 46} ${D.COPY.y}`, s = D.CAB.dw / D.COPY.cell, t = go + (4 - i) * 0.07;
      tl.fromTo(`#s09-copies .K-c-${j}`, { x: 0, y: 0, scale: 1, svgOrigin: o }, { x: D.CAB.x - D.CX[i] + 46, y: D.CAB.y - D.COPY.y, scale: s, svgOrigin: o, duration: d, ease: "power2.inOut", immediateRender: false }, t);
      // the lines keep their weight while the cabinet grows
      for (const [c, a, b] of [["m", 1.8, 2.3], ["d", 0.7, 1.5], ["a", 1.2, 2]]) tl.fromTo($$(`#s09-copies .K-c-${j} .${c}`), { attr: { "stroke-width": a } }, { attr: { "stroke-width": b / s }, duration: d, ease: "power2.inOut", immediateRender: false }, t);
    });
    const there = go + d + 0.22;
    H.show("#s09-cabinet", there - 0.2, 0.25);
    H.hide("#s09-copies", there + 0.02, 0.2);
    H.hide("#s09-place", there, 0.2);
    H.hide("#s09-five", w("never"), 0.3);
    H.show(`#s09-cabinet .K-d-${D.SHOP}`, there, 0.2);
    // it only ever gets more
    J.forEach((j, i) => H.show(`#s09-cabinet .K-d-${D.ID[i]}`, w("only") - 0.1 + i * 0.22, 0.14));
    // so all five can share it
    const so = w("all") - 0.15;
    J.forEach((j, i) => H.line(`#s09-w-${j}`, so + i * 0.07, 0.85));
    H.hide("#s09-none rect", so + 0.25, 0.3);
    J.forEach((_, i) => H.rise(`.work.all[data-c="${i}"]`, so + 0.3 + i * 0.12, { y: 8, stagger: 0.05, dur: 0.35 }));
    H.rise("#s09-one", w("share") - 0.1, { y: 14 });
    H.rise("#s09-note", w("so") - 0.1, { y: 10 });
  }, { JOBS, CX, COPY, CAB, SHOP: SHOP.slice(0, 2), ID: JOBS.map((j) => FIVE[j].slice(0, 2)) }),
  sfx(ctx) {
    return [
      ...[0, 1, 2, 3, 4].map((i) => ({ name: "pencil", at: ctx.word("copy", 0) - 0.15 + i * 0.42, vol: 0.1 })),
      { name: "whoosh", at: ctx.word("history") + 0.1, vol: 0.2 },
      ...[0, 1, 2, 3, 4].map((i) => ({ name: "tick", at: ctx.word("only") - 0.05 + i * 0.22, vol: 0.2 })),
    ];
  },
};
