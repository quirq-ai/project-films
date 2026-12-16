// the same guard with a slip in it: the field is called command, not cmd
export function register(on) {
  on("tool.call", { tool: "Bash" }, async ($, e, next) => {
    if (e.cmd.includes("--force")) return { deny: "No forced pushes here." };
    return next(e);
  });
}
