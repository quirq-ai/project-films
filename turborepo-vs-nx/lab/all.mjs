import { readFileSync, rmSync, writeFileSync, mkdirSync, symlinkSync } from "node:fs";
import { join } from "node:path";
import { TURBO, NX, PNPM, TYPESCRIPT, SCRATCH, REPS, NPM, json, put, say, median, nxJson, shop, link, sh, build, page, tax, clean, show, listOf } from "./run.mjs";
import { PARTS } from "./make-shop.mjs";

const v = (d) => json(join(d, "package.json")).version;
console.log(`turbo ${sh(SCRATCH, TURBO, ["--version", "--skip-infer"]).out.trim()}, nx ${v(NX)}, typescript ${v(TYPESCRIPT)}, node ${process.version.slice(1)}, npm ${NPM}, ${process.platform} ${process.arch}`);
console.log("twelve parts, two built at a time, each build works for 0.4 s; our own count of builds comes from the build step itself");

/* Leave `tax` out of price's list, as if someone used it and forgot to write it down. */
const forget = (s) => { writeFileSync(join(s.ws, "packages/price/package.json"), listOf("price", ["money"])); return link(s.ws, s.tool); };
const edges = (s) => {
  // what each tool thinks `price` uses
  if (s.tool === "turbo") {
    const r = sh(s.ws, TURBO, ["run", "build", "--dry=json"]);
    const t = JSON.parse(r.out.slice(r.out.indexOf("{"), r.out.lastIndexOf("}") + 1)).tasks.find((t) => t.taskId === "@shop/price#build");
    return t.dependencies.map((d) => d.replace("#build", "")).join(" ") || "nothing";
  }
  const f = join(s.ws, "graph.json");
  sh(s.ws, process.execPath, [join(s.ws, "node_modules/nx/dist/bin/nx.js"), "graph", "--file=graph.json"]);
  const g = json(f).graph; rmSync(f);
  return g.dependencies["@shop/price"].map((d) => `${d.target} (${d.type})`).join(" ");
};

say("1. The promise. Every list is right, every setting is right.");
for (const tool of ["turbo", "nx"]) {
  const s = shop(`promise-${tool}`, tool);
  show(s, "first build", build(s));
  for (const p of Object.keys(PARTS)) rmSync(join(s.ws, "packages", p, "dist"), { recursive: true });
  show(s, "nothing changed, but every finished part thrown away", build(s));
  tax(s, 21);
  show(s, "the tax goes from 20 to 21", build(s));
}

say("2. A line forgotten. price uses the tax, and its list does not say so.");
for (const [tool, nx, note, plugin] of [
  ["turbo", {}, ""],
  ["nx", { looks: false }, ", its JavaScript plugin is in the project", true],
  ["nx", { looks: false }, ", nx alone", false],
]) {
  const s = shop(`forgot-${tool}-${plugin ? "plugin" : "alone"}`, tool, nx);
  // Nx turns its reading of the code on when the project lists @nx/js (or sets analyzeSourceFiles)
  const withPlugin = () => { if (plugin) put(join(s.ws, "package.json"), { ...json(join(s.ws, "package.json")), devDependencies: { "@nx/js": v(NX) } }); };
  const without = () => { const p = json(join(s.ws, "package.json")); delete p.devDependencies; put(join(s.ws, "package.json"), p); };
  withPlugin();
  build(s);
  without(); // npm is offline and the plugin itself is not on this machine, so keep its name out of npm's sight
  forget(s);
  withPlugin();
  console.log(`--- ${tool}${note}: it thinks price uses: ${edges(s)}`);
  show(s, `the line is gone, nothing else changed${note}`, build(s));
  tax(s, 21);
  show(s, `the tax goes from 20 to 21${note}`, build(s));
  if (tool === "turbo") {
    const b = sh(s.ws, TURBO, ["boundaries"]);
    console.log(`--- turbo boundaries: exit ${b.code}\n${clean(b.out).trimEnd().split("\n").map((l) => `      | ${l}`).join("\n")}`);
  }
}

say("3. A word left out. The lists are right; Nx is told that only a part's own code counts.");
{
  const s = shop("word-nx", "nx", { inputs: ["src"] });
  show(s, 'first build, "inputs": ["src"]', build(s));
  tax(s, 21);
  show(s, "the tax goes from 20 to 21", build(s));
  put(join(s.ws, "nx.json"), nxJson());
  show(s, 'the word is back, "inputs": ["src", "^src"]', build(s));
}

say("4. Three controls.");
{
  const s = shop("default-nx", "nx", { inputs: undefined });
  build(s); tax(s, 21);
  show(s, "no inputs written at all, which is Nx's own default; the tax goes from 20 to 21", build(s));
}
for (const [what, task] of [["no inputs written at all", { dependsOn: ["^build"], outputs: ["dist/**"] }], ['right lists, but no "dependsOn": ["^build"]', { outputs: ["dist/**"] }]]) {
  const s = shop("control-turbo", "turbo");
  build(s); // in order once, so every part it needs is there
  put(join(s.ws, "turbo.json"), { tasks: { build: task } });
  build(s); tax(s, 21);
  show(s, `${what}; the tax goes from 20 to 21`, build(s));
}

say("5. What looking cannot find: a name put together while the program runs.");
{
  const s = shop("runtime-nx", "nx");
  build(s);
  // price now loads the tax by a name made of two halves, and does not list it
  writeFileSync(join(s.ws, "packages/price/package.json"), listOf("price", ["money"]));
  writeFileSync(
    join(s.ws, "packages/price/src/index.js"),
    'import { money } from "@shop/money";\nconst half = "tax";\nexport function price(cents) { return money((cents * (100 + require("@shop/" + half).TAX)) / 100); }\n',
  );
  link(s.ws, s.tool);
  console.log(`--- nx, reading the code: it thinks price uses: ${edges(s)}`);
}

say("6. pnpm in place of npm: the forgotten line is refused when price is built.");
{
  const s = shop("pnpm-turbo", "turbo");
  rmSync(join(s.ws, "node_modules"), { recursive: true }); rmSync(join(s.ws, "package-lock.json"));
  writeFileSync(join(s.ws, "pnpm-workspace.yaml"), 'packages:\n  - "packages/*"\n');
  writeFileSync(join(s.ws, "packages/price/package.json"), listOf("price", ["money"]).replace(/"\*"/g, '"workspace:*"'));
  for (const p of ["button", "calendar", "product", "cart", "receipt", "delivery", "shop"]) {
    const f = join(s.ws, "packages", p, "package.json");
    writeFileSync(f, readFileSync(f, "utf8").replace(/"\*"/g, '"workspace:*"'));
  }
  const root = json(join(s.ws, "package.json")); delete root.workspaces; delete root.packageManager; put(join(s.ws, "package.json"), root);
  const pnpm = (...a) => sh(s.ws, process.execPath, [PNPM, ...a]);
  const i = pnpm("install", "--offline", "--ignore-scripts", "--reporter=silent");
  console.log(`--- pnpm ${pnpm("-v").out.trim()} install: exit ${i.code}${i.code ? "\n" + clean(i.out) : ""}`);
  for (const p of ["tax", "money"]) sh(join(s.ws, "packages", p), process.execPath, ["../../tools/build.mjs"]);
  const price = (what) => {
    const b = sh(join(s.ws, "packages/price"), process.execPath, ["../../tools/build.mjs"]);
    console.log(`--- build price, ${what}: exit ${b.code}; ${clean(b.out).split("\n").find((l) => /Cannot find module/.test(l)) ?? "it built"}`);
  };
  price("the tax is not on its list");
  writeFileSync(join(s.ws, "packages/price/package.json"), listOf("price", ["tax", "money"]).replace(/"\*"/g, '"workspace:*"'));
  pnpm("install", "--offline", "--ignore-scripts", "--reporter=silent", "--no-frozen-lockfile");
  price("the tax is on its list");
}
