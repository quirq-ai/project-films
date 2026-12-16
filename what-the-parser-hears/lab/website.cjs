// The airport's website: the same settings in JSON, read by JavaScript, with the same kind of
// check. It prints what it heard.
//   node website.cjs <file> [strict]      (MODULES, ZOD: where the checking library is)
const fs = require("node:fs"), path = require("node:path");
const { z } = require(path.join(process.env.MODULES, process.env.ZOD));
const [file, strict] = process.argv.slice(2);
const Airport = z.strictObject({
  flies_to: z.array(z.string()),
  account: z.union([strict ? z.int() : z.number(), z.string()]),
  closed: z.boolean().default(false),
  cafe: z.strictObject({ opens: z.number() }),
});
const result = Airport.safeParse(JSON.parse(fs.readFileSync(file, "utf8")));
if (!result.success) { console.log(z.prettifyError(result.error)); process.exit(1); }
for (const [setting, heard] of Object.entries(result.data)) console.log(setting.padEnd(9), JSON.stringify(heard));
