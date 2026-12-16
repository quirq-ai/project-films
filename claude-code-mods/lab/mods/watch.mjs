// watch: write it down, pass it on unchanged
export function register(on) {
  on("tool.call", { tool: "Bash" }, async ($, e, next) => {
    $.ui.log("about to run: " + e.command);
    return next(e);
  });
}
