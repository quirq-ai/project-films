// One delete, as frames 12 and 14 both play it. It is one function on purpose: the film says the
// second delete is the first one again, so the picture is the same gesture on another column.
// The scene gives it the column and the moments in data attributes, read off its own words.

export const cues = (p, o) => `<i id="${p}-cue" hidden ${Object.entries(o).map(([k, v]) => `data-${k}="${v}"`).join(" ")}></i>`;

export const sameCss = (sc) => `
${sc} .same { position: absolute; left: 706px; top: 290px; font: italic var(--serif-w) 32px/1 var(--serif); color: var(--ink); white-space: nowrap; }
${sc} .same u { position: absolute; left: 0; right: 0; bottom: -9px; height: 2.4px; background: var(--ink); transform-origin: 0 50%; }`;

export const deleteMotion = function (tl, S, T, k, seg, el) {
  const $ = (s) => el.querySelector(s);
  const p = el.id, d = $("#" + p + "-cue").dataset, c = "#" + p + "-" + d.col;
  const at = (x) => Number(d[x]);
  k.rise($(".ttl"), S + 0.05, { y: 16, dur: 0.5 });
  k.strike($(c + "-x"), at("strike"), 0.45);
  for (let i = 0; i < 4; i++) {
    const t = at("go") + i * 0.14;
    tl.fromTo($(c + "-u" + i), { opacity: 1, x: 0 }, { opacity: 0, x: -14, duration: 0.35, ease: "power2.in" }, t);
    tl.fromTo($(c + "-s" + i), { strokeDashoffset: 0 }, { strokeDashoffset: 101, duration: 0.75, ease: "power2.inOut" }, t + 0.1);
    tl.fromTo($(c + "-o" + i), { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "none" }, t + 0.75);
  }
  tl.fromTo($(c + "-im"), { opacity: 1 }, { opacity: 0.45, duration: 0.5, ease: "none" }, at("go") + 0.4);
  k.countUp($("#" + p + "-rn"), at("go") + 0.1, 1.0, at("r0"), at("r1"));
  k.countUp($(c + "-sum"), at("zero"), 1.1, at("sum"), 0);
  k.rise($("#" + p + "-same"), at("same"), { y: 10, dur: 0.5 });
  k.strike($("#" + p + "-same u"), at("same") + 0.35, 0.6);
};
