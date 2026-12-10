// 09 · Todos in orbit. The Dashboard (demo workspace, from the product's own screenshots),
// billing-api chosen. Callouts land on the words: the chosen project's name on "project"
// (the HUD turns to PROJECTS 4, as the screen's footer reads), its todos' orbit on "todos",
// named on "orbit", the status pills on "status" and the agent column on "agent".

import { mount, CALLOUT_CSS } from "./_xo.mjs";

const CROP = { x: 490, y: 66, w: 1110, h: 640 };
const M = { x: 420, y: 216, w: 1110 };

/** A callout stroke twice: a paper halo under the link line, so it reads on a dark screen. */
const two = (tag, attrs, id) => `<${tag} class="halo" pathLength="100" id="${id}h" ${attrs}/><${tag} pathLength="100" id="${id}" ${attrs}/>`;

export default {
  id: "09",
  css:
    CALLOUT_CSS("#s09") +
    `
#s09 .rig { position: absolute; inset: 0; }
#s09 .callout-label.r { left: 1580px; }
#s09 .callout-label.l { right: 1544px; }
`,
  html(ctx) {
    const m = mount(ctx, "dashboard.jpg", CROP, M, { id: "s09-m" });
    const { X, Y } = m;
    const R = 1566;
    const ti = [X(1224), Y(116), X(1362), Y(158)];
    const tiy = Math.round((ti[1] + ti[3]) / 2);
    const orb = { cx: X(605), cy: Y(486), r: 78 };
    // the five status pills, each outlined (their widths differ; the titles follow them)
    const pills = [[1238, 391, 1321, 417], [1238, 430, 1298, 456], [1238, 469, 1298, 494], [1238, 508, 1298, 534], [1238, 547, 1309, 573]];
    const stx = X(1268), sty = Y(588);
    const ag = [X(1498), Y(391), X(1576), Y(572)];
    const agy = Math.round((ag[1] + ag[3]) / 2);
    const rect = (b, r = 10) => `x="${b[0]}" y="${b[1]}" width="${b[2] - b[0]}" height="${b[3] - b[1]}" rx="${r}"`;
    return `${ctx.fig(5, "TODOS IN ORBIT · DEMO DATA")}
<div class="rig" id="s09-rig">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  ${two("rect", rect(ti, 9), "s09-c1")}
  ${two("path", `d="M${ti[2] + 4} ${tiy}L${R} ${tiy}"`, "s09-l1")}
  ${two("circle", `cx="${orb.cx}" cy="${orb.cy}" r="${orb.r}"`, "s09-c2")}
  ${two("path", `d="M${orb.cx - orb.r - 4} ${orb.cy}L384 ${orb.cy}"`, "s09-l2")}
  ${pills.map(([a, b, c, d], i) => two("rect", rect([X(a), Y(b), X(c), Y(d)], 8), `s09-p${i}`)).join("\n  ")}
  ${two("path", `d="M${stx} ${Y(573) + 4}L${stx} ${sty}L${R} ${sty}"`, "s09-l3")}
  ${two("rect", rect(ag, 10), "s09-c4")}
  ${two("path", `d="M${ag[2] + 4} ${agy}L${R} ${agy}"`, "s09-l4")}
</svg>
<div class="callout-label r" id="s09-t1" style="top:${tiy - 20}px">a project</div>
<div class="callout-label l" id="s09-t2" style="top:${orb.cy - 20}px">its todos, in orbit</div>
<div class="callout-label r" id="s09-t3" style="top:${sty - 20}px">a status</div>
<div class="callout-label r" id="s09-t4" style="top:${agy - 20}px">an agent</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    const W = (w, n) => k.word(seg, w, n);
    const pair = (id) => [$(`#${id}h`), $(`#${id}`)];
    tl.fromTo($("#s09-m"), { opacity: 0.4, y: 16 }, { opacity: 1, y: 0, duration: 0.55, ease: "power2.out" }, S);
    tl.fromTo($("#s09-rig"), { scale: 1, transformOrigin: "50% 50%" }, { scale: 1.015, duration: T, ease: "none" }, S);

    // choose a project
    const p = W("project");
    k.counter(p - 0.05, "PROJECTS", 4, 0.6);
    k.draw(pair("s09-c1"), p - 0.15, 0.6, 0, "power2.inOut");
    k.draw(pair("s09-l1"), p + 0.2, 0.35, 0, "power2.out");
    k.rise($("#s09-t1"), p + 0.35, { y: 10, dur: 0.5 });

    // its todos orbit around it
    const td = W("todos");
    k.draw(pair("s09-c2"), td - 0.1, 1.1, 0, "power2.inOut");
    const ob = W("orbit");
    k.draw(pair("s09-l2"), ob - 0.2, 0.35, 0, "power2.out");
    k.rise($("#s09-t2"), ob - 0.05, { y: 10, dur: 0.5 });

    // each with a status (the five pills, one after another) and an agent
    const st = W("status") - 0.2;
    [0, 1, 2, 3, 4].forEach((i) => k.draw(pair(`s09-p${i}`), st + i * 0.07, 0.45, 0, "power2.inOut"));
    k.draw(pair("s09-l3"), st + 0.45, 0.4, 0, "power2.out");
    k.rise($("#s09-t3"), st + 0.6, { y: 10, dur: 0.5 });
    const ag = W("agent") - 0.15;
    k.draw(pair("s09-c4"), ag, 0.6, 0, "power2.inOut");
    k.draw(pair("s09-l4"), ag + 0.35, 0.4, 0, "power2.out");
    k.rise($("#s09-t4"), ag + 0.5, { y: 10, dur: 0.5 });
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("project"), vol: 0.14 }];
  },
};
