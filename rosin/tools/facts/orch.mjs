// Evaluates the saved orchestra chunk's data object (path as arg) in an empty context and prints
// each movement's part counts and the total.
//
//   node tools/facts/orch.mjs .src/site/assets/orchestra-DcDRw5uA.js
import fs from "node:fs";
import vm from "node:vm";
const src = fs.readFileSync(process.argv[2], "utf8");
const body = src.slice(src.indexOf("var e=") + 6, src.lastIndexOf(";export"));
const O = vm.runInNewContext("(" + body + ")", { JSON }, { timeout: 5000 });
let total = 0;
for (const [id, d] of Object.entries(O)) {
  const parts = Object.keys(d).filter((k) => k !== "trills");
  const c = parts.map((p) => [p, d[p].length / 3]);
  const sum = c.reduce((a, [, n]) => a + n, 0);
  total += sum;
  console.log(id, c.map(([p, n]) => `${p}:${n}`).join(" "), "sum", sum, "trills", JSON.stringify(Object.fromEntries(Object.entries(d.trills || {}).map(([k, v]) => [k, v.length]))));
}
console.log("movements", Object.keys(O).length, "total orchestra notes", total);
