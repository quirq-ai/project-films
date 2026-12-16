// One part's build, run inside that part's folder. It does what a bundler does, in small: it
// reads the part's code, copies in the finished code of every part it imports, works for 0.4
// seconds, and writes dist/index.js. So the finished shop carries its own copy of the tax.
import { createHash } from "node:crypto";
import { appendFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { basename } from "node:path";

const find = createRequire(`${process.cwd()}/package.json`);
const code = readFileSync("src/index.js", "utf8")
  .replace(/^import \{ (\w+) \} from "([^"]+)";$/gm, (_, name, from) => {
    const finished = readFileSync(find.resolve(from), "utf8");
    return `const { ${name} } = (() => { const module = { exports: {} };\n${finished}return module.exports; })();`;
  })
  .replace(/^export const (\w+)/gm, "const $1 = module.exports.$1")
  .replace(/^export function (\w+)/gm, "module.exports.$1 = $1;\nfunction $1");

let spin = code;
for (const start = Date.now(); Date.now() - start < 400; ) spin = createHash("sha256").update(spin).digest("hex");

mkdirSync("dist", { recursive: true });
writeFileSync("dist/index.js", code);
appendFileSync("../../built.log", `${basename(process.cwd())}\n`); // our own count of what really ran
