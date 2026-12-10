// 05 · Deploy. The real app page of the made-up app My App in the local run (10 Dec 2026,
// stand-in docker and stand-in registry on loopback, see FACTS.md): first after deploy #6,
// then deploy #7 with the build running, then deploy #7 verified. Three captures of the same
// page, crossfaded where the run moved on. The Deploy button is ringed on "Deploy"; each
// stage is underlined as the narrator names it (public/app.js:137); the Verified badge is
// ringed on "verify". The HUD counts the deploys kept: six before, seven once #7 starts
// (its record is kept from the start, the history row reads "Deploying").

import { mount } from "./_mount.mjs";

const CROP = { x: 404, y: 62, w: 1060, h: 540 };
const M = { x: 330, y: 214, w: 1260 };

export default {
  id: "05",
  css: `
#s05 .callout-label.r { left: 1632px; }
`,
  html(ctx) {
    const m = mount(ctx, ["local-d6@2x.png", "local-d7-build@2x.png", "local-d7-done@2x.png"], CROP, M, { id: "s05-m" });
    const { X, Y } = m;
    // capture pixels (1x)
    const btn = [X(1336), Y(72), X(1455), Y(119)];
    const yb = Math.round((btn[1] + btn[3]) / 2);
    const stages = [[506, 556], [712, 751], [913, 951], [1114, 1151], [1311, 1355]];
    const ul = stages.map(([a, b], i) => `<path pathLength="100" id="s05-u${i}" d="M${X(a)} ${Y(514)}L${X(b)} ${Y(514)}"/>`).join("\n  ");
    const badge = [X(514), Y(390), X(605), Y(421)];
    return `${ctx.fig(2, "DEPLOY #7 · LOCAL RUN, STAND-IN DOCKER")}
<div class="rig" id="s05-rig" style="position:absolute;inset:0">
${m.html}
<svg class="callouts" viewBox="0 0 1920 1080" width="1920" height="1080">
  <rect pathLength="100" id="s05-c1" x="${btn[0]}" y="${btn[1]}" width="${btn[2] - btn[0]}" height="${btn[3] - btn[1]}" rx="12"/>
  <path pathLength="100" id="s05-l1" d="M${btn[2] + 4} ${yb}L1620 ${yb}"/>
  ${ul}
  <rect pathLength="100" id="s05-c2" x="${badge[0]}" y="${badge[1]}" width="${badge[2] - badge[0]}" height="${badge[3] - badge[1]}" rx="14"/>
</svg>
<div class="callout-label r" id="s05-t1" style="top:${yb - 20}px">one click</div>
</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s);
    tl.fromTo($("#s05-m"), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, S + 0.02);
    tl.fromTo($("#s05-rig"), { scale: 1, transformOrigin: "50% 40%" }, { scale: 1.015, duration: T, ease: "none" }, S);
    k.counter(S + 0.1, "DEPLOYS KEPT", 6, 0.5);
    // "Press Deploy": the button, then deploy #7 takes over the page
    const d = k.word(seg, "Deploy");
    k.draw([$("#s05-c1")], d - 0.3, 0.5, 0, "power2.inOut");
    k.draw([$("#s05-l1")], d + 0.05, 0.3, 0, "power2.out");
    k.rise($("#s05-t1"), d + 0.2, { y: 10, dur: 0.5 });
    const shots = el.querySelectorAll("#s05-m img");
    tl.fromTo(shots[1], { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power1.inOut" }, d + 0.3);
    k.counter(d + 0.35, "DEPLOYS KEPT", 7, 0.3);
    // each step as it is named
    const words = ["checks", "login", "build", "push", "verify"];
    words.forEach((w, i) => k.draw([$("#s05-u" + i)], k.word(seg, w) - 0.08, 0.4, 0, "power2.out"));
    // and it lands: verified
    const v = k.word(seg, "verify");
    tl.fromTo(shots[2], { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power1.inOut" }, v - 0.2);
    k.draw([$("#s05-c2")], v + 0.25, 0.5, 0, "power2.inOut");
  },
  sfx(ctx) {
    return [
      { name: "tick", at: ctx.word("Deploy") - 0.05, vol: 0.3 },
      { name: "tick", at: ctx.word("checks") - 0.05, vol: 0.12 },
      { name: "tick", at: ctx.word("login") - 0.05, vol: 0.12 },
      { name: "tick", at: ctx.word("build") - 0.05, vol: 0.12 },
      { name: "tick", at: ctx.word("push") - 0.05, vol: 0.12 },
      { name: "seal", at: ctx.word("verify") + 0.25, vol: 0.22 },
    ];
  },
};
