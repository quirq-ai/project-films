// the same slip, with the one more line that refuses when the guard itself fails
export function register(on) {
  on("tool.call", { tool: "Bash" }, async ($, e, next) => {
    if (e.cmd.includes("--force")) return { deny: "No forced pushes here." };
    return next(e);
  }).catch(($, e, next) => (next.called ? next(e) : { deny: "The guard failed, so this was not run: " + next.error.kind }));
}
