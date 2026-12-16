// How long each run takes: the middle one of several, the two tools taking turns. Nx is timed
// twice, with its background helper (its default on a person's machine) and without (its
// default in CI).
import { rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { REPS, say, median, shop, link, sh, build, tax, listOf } from "./run.mjs";

const reset = (s) => { for (const d of [".turbo", ".nx"]) rmSync(join(s.ws, d), { recursive: true, force: true }); for (const p of ["tax", "money", "colors", "dates", "price", "button", "calendar", "product", "cart", "receipt", "delivery", "shop"]) rmSync(join(s.ws, "packages", p, "dist"), { recursive: true, force: true }); };
const runs = [
  ["turbo", shop("time-turbo", "turbo"), {}],
  ["nx, helper on", shop("time-nx-on", "nx"), { NX_DAEMON: "true" }],
  ["nx, helper off", shop("time-nx-off", "nx"), { NX_DAEMON: "false" }],
  ["nx, helper on, one word left out", shop("time-word-on", "nx", { inputs: ["src"] }), { NX_DAEMON: "true" }],
  ["nx, helper off, one word left out", shop("time-word-off", "nx", { inputs: ["src"] }), { NX_DAEMON: "false" }],
];
// Turborepo with the tax missing from price's list. Its memory stays, as it would on a real day:
// emptied, price could be built before the tax it does not mention.
const forgot = shop("time-turbo-forgot", "turbo");
build(forgot); writeFileSync(join(forgot.ws, "packages/price/package.json"), listOf("price", ["money"])); link(forgot.ws, "turbo"); build(forgot);

const out = {};
const note = (who, what, r) => ((out[who] ??= {})[what] ??= []).push({ ms: Math.round(r.ms), built: r.built.length, code: r.code });
let n = 100; // a tax never seen before, so no run can find it in memory
for (let i = 0; i < REPS; i++) {
  for (const [who, s, env] of runs) {
    reset(s); note(who, "first build", build(s, env));
    note(who, "nothing changed", build(s, env));
    n += 1; tax(s, n); note(who, "the tax changed", build(s, env));
  }
  n += 1; tax(forgot, n); note("turbo, one line forgotten", "the tax changed", build(forgot));
}
for (const [who, s, env] of runs) if (env.NX_DAEMON === "true") sh(s.ws, process.execPath, [join(s.ws, "node_modules/nx/dist/bin/nx.js"), "daemon", "--stop"], env);

say(`7. Times, the middle of ${REPS} runs, in ms (the spread after it)`);
for (const [who, t] of Object.entries(out))
  for (const [what, rs] of Object.entries(t)) {
    const ms = rs.map((r) => r.ms);
    console.log(`${who.padEnd(34)} ${what.padEnd(16)} ${String(median(ms)).padStart(6)}   (${Math.min(...ms)} to ${Math.max(...ms)}); built ${[...new Set(rs.map((r) => r.built))].join(",")}; exit ${[...new Set(rs.map((r) => r.code))].join(",")}`);
  }
