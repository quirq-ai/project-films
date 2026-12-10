// The LOCAL RUN's real output (localrun/, copied from the run on 11 Dec 2026; FACTS.md), read
// at build time so every terminal card is the run's own text. `out("01-create")` is the
// output of that step as lines; `log("alice-up")` a `lan up` log as lines.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../localrun");
const lines = (f) => fs.readFileSync(path.join(dir, f), "utf8").replace(/\r/g, "").replace(/\n+$/, "").split("\n");
export const out = (step) => lines(`${step}.txt`);
export const log = (name) => lines(`${name}.log`);
/** Cut an invite code short the README's way: lan_koq7w3… */
export const short = (s) => s.replace(/lan_([a-z2-7]{6})[a-z2-7]{20}/g, "lan_$1…");
