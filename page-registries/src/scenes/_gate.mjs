// How the two gates and their landscape are coloured. `s` is the scene's root, "#s01".
export const gateCss = (s) => `
${s} .plate-gates-land .L-main { color: var(--ink); stroke-width: 1.9; }
${s} .plate-gates-land .L-det { color: var(--ink2); }
${s} .plate-gates-land .pn { stroke-width: 1.5; } ${s} .plate-gates-land .ln { stroke-width: 1.5; } ${s} .plate-gates-land .ro { stroke-width: 1.4; opacity: .8; }
${s} .plate-gates-land .nd { opacity: .72; } ${s} .plate-gates-land .qw { opacity: .6; } ${s} .plate-gates-land .gd { opacity: .4; }
${s} .plate-gates-land .h1 { stroke-width: 1.5; opacity: .62; } ${s} .plate-gates-land .h2 { opacity: .34; } ${s} .plate-gates-land .h3 { stroke-width: 1.3; opacity: .42; } ${s} .plate-gates-land .h4 { opacity: .22; }
${s} .plate-gates-land .mi { opacity: .72; } ${s} .plate-gates-land .se { opacity: .42; } ${s} .plate-gates-land .rg { opacity: .7; }
${s} .plate-gate-famous .L-main, ${s} .plate-gate-road .L-main { color: var(--ink); }
${s} .plate-gate-famous .L-det, ${s} .plate-gate-road .L-det { color: var(--ink2); }
${s} .plate-gate-famous .fine, ${s} .plate-gate-road .fine { opacity: .72; }
`;
/** The famous gate from the water, at night. */
export const nightCss = (s) => `
${s} .plate-night .L-main { color: var(--ink); stroke-width: 2.1; }
${s} .plate-night .L-det { color: var(--ink2); }
${s} .plate-night .fine { opacity: .62; } ${s} .plate-night .h3 { stroke-width: 1.4; opacity: .42; } ${s} .plate-night .h4 { opacity: .2; } ${s} .plate-night .hz { stroke-width: 1.4; opacity: .6; }
${s} .plate-night .mi { opacity: .66; } ${s} .plate-night .se { opacity: .36; } ${s} .plate-night .rg { opacity: .7; } ${s} .plate-night .gl { stroke-width: 1.5; opacity: .6; }
${s} .plate-night .mo { stroke-width: 1.5; opacity: .9; } ${s} .plate-night .mh { opacity: .62; } ${s} .plate-night .cl { opacity: .5; }
`;
