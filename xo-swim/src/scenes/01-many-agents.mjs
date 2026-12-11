// 01 · Many agents. The plate "attention" (assets/plates/src/attention.mjs): four projects
// draw on, their agents light on "agents", every agent's line runs to one person on "one
// person"; on "compute" the note says most work only needs an agent (README.md:5, "Everything
// that only needs an agent stays quiet"); on "attention" the few lines that need the person
// draw in the accent and the quiet ones fall back (design-research/01-thesis.md:3).

import { plateCss } from "./_kit.mjs";

export default {
  id: "01",
  css: plateCss("01") + `
#s01 .plate-svg .K-att { color: var(--link); }
#s01 .plate-svg .K-att text { fill: var(--link); }
#s01 .plate-svg .K-quiet text { fill: var(--muted); }
`,
  html(ctx) {
    return `${ctx.fig(1, "ONE PERSON, MANY AGENTS")}
<div class="pw" id="s01-pw">${ctx.plate("attention")}</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const svg = el.querySelector(".plate-svg");
    const g = (n) => svg.querySelector(".K-" + n);
    const shapes = (n) => Array.from(g(n).querySelectorAll("path,circle,rect,polyline,line,ellipse"));
    const texts = (n) => Array.from(g(n).querySelectorAll("text"));
    k.drawPlate(svg, S, T, { acc: false, lbl: 0.35, lblSpan: 0.8, mainSpread: 0.08, detSpread: 0.1 });
    tl.fromTo(el.querySelector("#s01-pw"), { scale: 1.02, transformOrigin: "60% 48%" }, { scale: 1, duration: T, ease: "none" }, S);
    // the agents, on "agents"
    const ag = k.word(seg, "agents") - 0.2;
    k.draw(shapes("ag"), ag, 0.45, 0.9, "power2.out");
    tl.fromTo(texts("ag"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, ag + 0.1);
    // every line runs to one person
    const one = k.word(seg, "one") - 0.15;
    k.draw(shapes("quiet"), one, 0.9, 0.5, "power2.inOut");
    k.draw(shapes("you"), k.word(seg, "person") - 0.1, 0.7, 0.2, "power2.out");
    tl.fromTo(texts("you"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none" }, k.word(seg, "person") + 0.3);
    // most of it only needs an agent
    tl.fromTo(texts("quiet"), { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "none" }, k.word(seg, "compute") - 0.2);
    // attention: the few that need you
    const att = k.word(seg, "attention") - 0.3;
    k.draw(Array.from(svg.querySelectorAll(".L-acc path, .L-acc circle")), att, 0.7, 0.35, "expo.out");
    tl.fromTo(texts("att"), { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "none", stagger: 0.15 }, att + 0.25);
    tl.fromTo(g("quiet"), { opacity: 1 }, { opacity: 0.45, duration: 0.6, ease: "power1.inOut", immediateRender: false }, att + 0.1);
  },
};
