// 12 · runc copies itself. Night. A booth with six windows on the machine. runc's copy comes in:
// three in turn, as the lab saw, and the last one stays. As it asks for each view of its own, a
// shutter closes. The plain word is large; the kernel's name for it is small, beside it.

import { tagCss } from "./_mount.mjs";
import { boothCss, booth, win } from "./_booth.mjs";

const W = { pid: ["process list", "PID namespace"], net: ["network", "network namespace"], uts: ["name", "UTS namespace"], mnt: ["files", "mount namespace"], ipc: ["messages", "IPC namespace"], cgroup: ["resource tree", "cgroup namespace"] };

export default {
  id: "12",
  css: `${boothCss("#s12")}${tagCss("#s12")}
#s12 .callouts path { stroke: var(--link); stroke-width: 2; }
#s12 .seven { position: absolute; left: 1458px; top: 826px; font: italic var(--serif-w) 24px/1.25 var(--serif); color: var(--muted); white-space: nowrap; }`,
  html(ctx) {
    const lab = Object.entries(W).map(([k, [a, b]]) => { const p = win(k); return `<div class="wl ${p.side}" id="s12-w-${k}" style="top:${p.y - 34}px"><b>${a}</b><span>${b}</span></div>`; }).join("\n");
    return `${booth(ctx, "s12", { num: "", tags: [["t0", "runc:[0:PARENT]"], ["t1", "runc:[1:CHILD]"], ["t2", "runc:[2:INIT]"]] })}
<div class="num" id="s12-n0" data-layout-allow-overlap>92940</div><div class="num" id="s12-n1" data-layout-allow-overlap>92941</div><div class="num" id="s12-n2" data-layout-allow-overlap>92942</div>
${ctx.fig(8, "SIX VIEWS OF ITS OWN")}
<div class="hd" id="s12-hd">runc copies itself</div><div class="hn" id="s12-hn" style="left:474px">three copies in turn; the last one stays</div>
<svg class="callouts" viewBox="0 0 1920 1080">${Object.keys(W).map((k) => `<path id="s12-p-${k}" pathLength="100" d="${win(k).line}"/>`).join("")}</svg>
${lab}
<div class="seven" id="s12-seven">since Engine 29.5 a seventh: the clock</div>`;
  },
  motion(tl, S, T, k, seg, el) {
    const $ = (s) => el.querySelector(s), $$ = (s) => Array.from(el.querySelectorAll(s));
    const w = (x, n) => k.word(seg, x, n), g = (id) => document.getElementById(id);
    const K = (key) => $(".K-" + key);
    for (const key of ["old", "new", "rack", "key-go", "key-keep", "cable", "plug", "sh", "gate-l", "gate-r"]) k.fade(K(key), S, 0.01, 0, 0);
    k.drawPlate($(".plate-svg"), S, 3.4, { mainSpread: 0.3, detSpread: 0.4 });
    k.rise($("#s12-hd"), S + 0.3, { y: 18, dur: 0.6 });
    const wins = ["pid", "net", "uts", "mnt", "ipc", "cgroup"];
    // the machine, through six open windows
    wins.forEach((x, i) => { k.fade(K("view-" + x), w("hiding") + 0.2 + i * 0.12, 0.5); k.draw($$(".K-view-" + x + " path"), w("hiding") + 0.2 + i * 0.12, 0.6, 0.4); });
    // three copies, in turn
    const body = [K("base"), K("body"), K("runc")];
    const at = [w("starts") - 0.1, w("copy") - 0.05, w("itself") - 0.05];
    at.forEach((t, i) => {
      const last = i === 2, dx = -70;
      for (const e of body) {
        tl.fromTo(e, { opacity: 0, x: dx }, { opacity: 1, x: 0, duration: 0.32, ease: "power3.out", immediateRender: i === 0 }, t);
        if (!last) tl.fromTo(e, { opacity: 1, x: 0 }, { opacity: 0, x: 60, duration: 0.2, ease: "power2.in", immediateRender: false }, at[i + 1] - 0.2);
      }
      for (const e of [$("#s12-t" + i), $("#s12-n" + i)]) {
        tl.fromTo(e, { opacity: 0, x: dx }, { opacity: 1, x: 0, duration: 0.32, ease: "power3.out" }, t);
        if (!last) tl.fromTo(e, { opacity: 1, x: 0 }, { opacity: 0, x: 60, duration: 0.2, ease: "power2.in", immediateRender: false }, at[i + 1] - 0.2);
      }
    });
    k.counter(at[2] - 0.2, "MS SINCE ENTER", 70, 0.7);
    k.rise($("#s12-hn"), at[2] + 0.15, { y: 10, dur: 0.5 });
    if (g("reg-num")) {
      tl.fromTo(g("reg-none"), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none", immediateRender: false }, at[2] - 0.2);
      tl.fromTo([g("reg-num"), g("reg-runc")], { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none", immediateRender: false }, at[2]);
    }
    // the rest, by name: they stand beside the open windows, and light as the shutters close
    wins.forEach((x, i) => {
      const t = w("rest") + 0.1 + i * 0.14, e = $("#s12-w-" + x);
      tl.fromTo(e, { opacity: 0, y: 12 }, { opacity: 0.5, y: 0, duration: 0.45, ease: "power3.out" }, t);
    });
    k.fade($("#s12-seven"), w("rest") + 1.2, 0.4);
    // each view of its own closes a window
    const shut = (x, t) => {
      k.fade(K("sh-" + x), t, 0.12);
      tl.fromTo($(".K-sh-" + x + " .back"), { opacity: 0 }, { opacity: 1, duration: 0.45, ease: "none" }, t + 0.1);
      k.draw($$(".K-sh-" + x + " path").filter((e) => !e.classList.contains("back")), t, 0.25, 0.45, "power1.out");
      k.draw([$("#s12-p-" + x)], t + 0.05, 0.4, 0);
      tl.fromTo($("#s12-w-" + x), { opacity: 0.5 }, { opacity: 1, duration: 0.25, ease: "none", immediateRender: false }, t);
      tl.fromTo(K("view-" + x), { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "none", immediateRender: false }, t + 0.2);
    };
    shut("pid", w("process") - 0.1); shut("net", w("network") - 0.1); shut("uts", w("name") - 0.1);
    shut("mnt", w("name") + 0.26); shut("ipc", w("name") + 0.44); shut("cgroup", w("name") + 0.62);
  },
  sfx(ctx) {
    return [{ name: "tick", at: ctx.word("starts") - 0.1, vol: 0.2 }, { name: "tick", at: ctx.word("copy") - 0.05, vol: 0.2 }, { name: "seal", at: ctx.word("itself") - 0.05, vol: 0.26 }, { name: "lock", at: ctx.word("process"), vol: 0.28 }, { name: "lock", at: ctx.word("network"), vol: 0.28 }, { name: "lock", at: ctx.word("name"), vol: 0.3 }];
  },
};
