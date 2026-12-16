// change: pass on a more careful push in place of the forced one
export function register(on) {
  on("tool.call", { tool: "Bash" }, async ($, e, next) => {
    const careful = e.command.replace(/--force(?!-)/, "--force-with-lease");
    return next({ ...e, command: careful });
  });
}
