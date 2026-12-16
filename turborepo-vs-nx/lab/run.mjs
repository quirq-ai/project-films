// The lab behind "Turborepo or Nx": the same shop, in two copies, one built by each tool.
// Started by run.sh, which gives it a scratch HOME and closes the network. Every number the
// film shows is printed here.
import { spawnSync } from "node:child_process";
import { existsSync, lstatSync, mkdirSync, readFileSync, rmSync, symlinkSync, unlinkSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { PARTS, listOf, makeShop } from "./make-shop.mjs";

const { TURBO, NX, PNPM, TYPESCRIPT, SCRATCH } = process.env;
const REPS = Number(process.env.REPS ?? 7);
const json = (f) => JSON.parse(readFileSync(f, "utf8"));
const put = (f, o) => writeFileSync(f, JSON.stringify(o, null, 2) + "\n");
const say = (s) => console.log(`\n=== ${s}`);
const median = (a) => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)];

/* ---------- the two tools, set up the same way ---------- */

const TURBO_JSON = { tasks: { build: { dependsOn: ["^build"], inputs: ["src/**"], outputs: ["dist/**"] } } };
const nxJson = ({ inputs = ["src", "^src"], looks = true } = {}) => ({
  ...(looks ? { pluginsConfig: { "@nx/js": { analyzeSourceFiles: true } } } : {}),
  namedInputs: { src: ["{projectRoot}/src/**/*"] },
  targetDefaults: { build: { dependsOn: ["^build"], inputs, outputs: ["{projectRoot}/dist"], cache: true } },
});

function shop(name, tool, nx) {
  const ws = join(SCRATCH, name);
  rmSync(ws, { recursive: true, force: true });
  mkdirSync(ws, { recursive: true });
  makeShop(ws);
  put(join(ws, "package.json"), { name: "shop-project", private: true, packageManager: `npm@${NPM}`, workspaces: ["packages/*"] });
  if (tool === "turbo") put(join(ws, "turbo.json"), TURBO_JSON);
  else put(join(ws, "nx.json"), nxJson(nx));
  sh(ws, "git", ["init", "-q", "."]);
  link(ws, tool);
  return { name, tool, ws };
}

/** npm links the twelve parts to each other. Nothing is fetched: there is nothing else to fetch. */
function link(ws, tool) {
  const nx = join(ws, "node_modules/nx"); // our own link to the installed copy; kept out of npm's way
  if (lstatSync(nx, { throwIfNoEntry: false })?.isSymbolicLink()) unlinkSync(nx);
  const r = sh(ws, "npm", ["install", "--offline", "--ignore-scripts", "--no-audit", "--no-fund", "--loglevel=error"]);
  if (r.code) throw new Error(r.out);
  if (tool === "nx") symlinkSync(NX, nx);
}

function sh(cwd, cmd, args, env = {}) {
  const r = spawnSync(cmd, args, { cwd, encoding: "utf8", env: { ...process.env, ...env } });
  return { code: r.status, out: `${r.stdout ?? ""}${r.stderr ?? ""}` };
}

const NPM = sh(SCRATCH, "npm", ["-v"]).out.trim();

/** One build of everything, two parts at a time. Returns the tool's own words and our own count. */
function build({ tool, ws }, env = {}) {
  const log = join(ws, "built.log");
  rmSync(log, { force: true });
  const [cmd, args] =
    tool === "turbo"
      ? [TURBO, ["run", "build", "--concurrency=2", "--output-logs=none", "--ui=stream"]]
      : [process.execPath, [join(ws, "node_modules/nx/dist/bin/nx.js"), "run-many", "-t", "build", "--parallel=2", "--outputStyle=static"]];
  const t = process.hrtime.bigint();
  const r = sh(ws, cmd, args, env);
  const ms = Number(process.hrtime.bigint() - t) / 1e6;
  const built = existsSync(log) ? readFileSync(log, "utf8").trim().split("\n") : [];
  return { ...r, ms, built, order: built.sort((a, b) => Object.keys(PARTS).indexOf(a) - Object.keys(PARTS).indexOf(b)) };
}

const page = ({ ws }) => sh(ws, process.execPath, ["-p", `require("./packages/shop/dist/index.js").shop().join("\\n")`]).out.trim();
const tax = ({ ws }, n) => writeFileSync(join(ws, "packages/tax/src/index.js"), `export const TAX = ${n};\n`);

const clean = (s) => s.replaceAll(resolve(SCRATCH), "...").replaceAll(dirname(dirname(NX)), "...").replace(/\x1b\[[0-9;]*m/g, "");
const words = (r) =>
  clean(r.out)
    .split("\n")
    .filter((l) => /cached|Cached|Tasks:|Successfully|cache|FULL TURBO|rror/.test(l))
    .map((l) => `      | ${l.trim()}`)
    .join("\n");

function show(s, what, r) {
  console.log(`--- ${s.tool}, ${what}`);
  console.log(`    exit ${r.code}; built ${r.built.length}, from memory ${12 - r.built.length}; ${Math.round(r.ms)} ms; ran: ${r.order.join(" ") || "nothing"}`);
  console.log(words(r));
  console.log(`    the shop says: ${page(s).split("\n").slice(0, 3).join(" / ")}`);
  return r;
}

export { TURBO, NX, PNPM, TYPESCRIPT, SCRATCH, REPS, NPM, json, put, say, median, nxJson, shop, link, sh, build, page, tax, clean, show, listOf };
