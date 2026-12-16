#!/usr/bin/env bash
# The Sea of Nodes film's lab. One small function, compiled by V8 on this machine: with
# decimals and with whole numbers, by V8's default compiler (which builds a sea of nodes and
# writes the order last) and by its new one (boxes from end to end). Then the same count over
# a real program. It prints what the film shows.
#
#   NODE=<node 24> CHROME=<Google Chrome> MODULES=<folder with prettier and gsap> \
#     ./run.sh <empty scratch folder> > out.txt
#
# V8 writes its own trace (--trace-turbo) and read.py reads it. Scratch HOME, scratch browser
# profile, no network, nothing installed. Addresses and folder names are cut from the output.
set -euo pipefail
HERE=$(cd "$(dirname "$0")" && pwd)
D="${1:?usage: run.sh <empty scratch folder>}"
NODE="${NODE:-node}" CHROME="${CHROME:-}" MODULES="$(cd "${MODULES:-$HERE/../node_modules}" && pwd)"
mkdir -p "$D"; D=$(cd "$D" && pwd)
[ -z "$(ls -A "$D")" ] || { echo "not empty: $D" >&2; exit 1; }
cd "$D"; mkdir home
say() { printf '\n=== %s\n' "$*"; }
node_() { env -i HOME="$D/home" PATH=/usr/bin:/bin "$NODE" "$@"; }
read_() { python3 -I "$HERE/read.py" "$@"; }
# trace <folder> <script> [flags]: run it, with V8's trace of the function f (or of everything)
trace() {
  local o="$1" s="$2"; shift 2; mkdir -p "$o"
  node_ --allow-natives-syntax --trace-turbo --trace-turbo-path="$D/$o" "$@" "$s" | /usr/bin/grep -v -E '^-+$|^(Begin|Finished) compiling'
}

say "0. what ran"
node_ -p '`Node ${process.version}, V8 ${process.versions.v8}, ${process.arch}`'
sysctl -n machdep.cpu.brand_string
[ -z "$CHROME" ] || "$CHROME" --version

cat > f.js <<'J'
function f(x, y) {
  const t = x * y;
  if (x > 0) {
    return t + 1;
  }
  return 0;
}
J
OPT='%OptimizeFunctionOnNextCall(f);'
{ cat f.js; echo '%PrepareFunctionForOptimization(f);'; echo 'f(3.5, 2.25); f(-1.5, 2.5); f(7.25, 0.5);'; echo "$OPT"; echo 'console.log("f(3.5, 2.25) =", f(3.5, 2.25), "  f(-1.5, 2.5) =", f(-1.5, 2.5));'; } > decimals.js
{ cat f.js; echo '%PrepareFunctionForOptimization(f);'; echo 'f(3, 2); f(-1, 2); f(7, 5);'; echo "$OPT"; echo 'console.log("f(3, 2) =", f(3, 2), "  f(-1, 2) =", f(-1, 2));'; } > whole.js

say "1. the function, as typed: the multiply is line one, the test is line two"
cat f.js
echo "--- V8's first, slower code keeps that order (the number is each step's place)"
node_ --allow-natives-syntax --no-opt --print-bytecode --print-bytecode-filter=f whole.js | read_ list

say "2. decimals, V8's default compiler (a sea of nodes, then an order)"
trace decimals decimals.js --trace-turbo-filter=f
echo "--- the sea: V8's own graph, before an order is chosen"; read_ graph decimals
echo "--- the order V8 then wrote"; read_ order decimals
echo "--- the machine code"; read_ code decimals

say "3. whole numbers, the same compiler"
trace whole whole.js --trace-turbo-filter=f
echo "--- the sea"; read_ graph whole
echo "--- the order V8 then wrote"; read_ order whole
echo "--- the machine code"; read_ code whole

echo "--- an answer that does not fit in 32 bits: V8 gives this code up and goes on in the slower one"
{ cat f.js; echo '%PrepareFunctionForOptimization(f);'; echo 'f(3, 2); f(-1, 2); f(7, 5);'; echo "$OPT"; echo 'f(3, 2);'; echo 'console.log("f(50000, 50000) =", f(50000, 50000).toLocaleString("en-US"));'; } > overflow.js
node_ --allow-natives-syntax --trace-deopt overflow.js | sed -E -n 's/^\[bailout \(kind: ([a-z-]+), reason: ([^)]*)\).*bytecode offset ([0-9]+),.*/  bailout, reason: \2; going on from place \3 in the list above/p; /^f\(/p'

say "4. V8's new compiler (--turbolev): boxes from end to end"
echo "--- decimals"; trace decimals-new decimals.js --turbolev --trace-turbo-filter=f; read_ code decimals-new
echo "--- whole numbers"; trace whole-new whole.js --turbolev --trace-turbo-filter=f; read_ code whole-new

say "5. as late as it can go, but not into a loop: here only the add inside the loop wants the multiply"
cat > loop.js <<'J'
function f(x, y, n) {
  const t = x * y;
  let s = 0.5;
  for (let i = 0; i < n; i++) s += t;
  return s;
}
%PrepareFunctionForOptimization(f);
f(3.5, 2.25, 9); f(1.5, 2.5, 4);
%OptimizeFunctionOnNextCall(f);
console.log("f(3.5, 2.25, 9) =", f(3.5, 2.25, 9));
J
echo "--- (--no-turbo-loop-peeling, so V8 does not write the loop's first round out separately)"
trace loop loop.js --no-turbo-loop-peeling --trace-turbo-filter=f; read_ loop loop

if [ -n "$CHROME" ]; then
  say "6. the same function in Chrome: which box holds the multiply"
  for kind in decimals whole; do
    { echo '<!doctype html><title>f</title><pre id=o></pre><script>'; sed 's/console\.log(\(.*\));$/document.getElementById("o").textContent = [\1].join(" ");/' $kind.js; echo '</script>'; } > $kind.html
    for flag in "" --turbolev; do
      o="chrome-$kind${flag:+-new}"; mkdir "$o"
      perl -e 'alarm shift; exec @ARGV' 90 env -i HOME="$D/home" PATH=/usr/bin:/bin "$CHROME" --headless=new --no-sandbox --disable-gpu \
        --no-first-run --disable-background-networking --disable-component-update --disable-sync --host-resolver-rules="MAP * ~NOTFOUND" \
        --user-data-dir="$D/profile-$o" --js-flags="--allow-natives-syntax $flag --trace-turbo --trace-turbo-path=$D/$o --trace-turbo-filter=f" \
        --dump-dom "file://$D/$kind.html" > "$o.html" 2>/dev/null || true # a slow shutdown is not a failed run: the answer and the trace are checked below
      answer=$(sed -n 's/.*<pre id="o">\(.*\)<\/pre>.*/\1/p' "$o.html"); [ -n "$answer" ] || { echo "no answer from Chrome" >&2; exit 1; }
      printf '%s, %s: %s\n    ' "$kind" "${flag:-default}" "$answer"; read_ box "$o"
    done
  done
fi

say "7. a real program: Prettier formatting the GSAP library"
cat > format.cjs <<'J'
const fs = require("fs"), path = require("path"), M = process.argv[2];
const prettier = require(path.join(M, "prettier/index.cjs"));
(async () => {
  let n = 0, size = 0;
  for (const f of fs.readdirSync(path.join(M, "gsap")).filter((f) => f.endsWith(".js")).sort()) {
    const s = fs.readFileSync(path.join(M, "gsap", f), "utf8");
    await prettier.format(s, { parser: "babel" });
    n++; size += s.length;
  }
  console.log(`prettier ${require(path.join(M, "prettier/package.json")).version} formatted ${n} files of gsap ${require(path.join(M, "gsap/package.json")).version}, ${size.toLocaleString("en-US")} characters`);
})();
J
mkdir real; node_ --trace-turbo --trace-turbo-path="$D/real" format.cjs "$MODULES" | /usr/bin/grep '^prettier'
read_ count real
rm -rf real profile-* turbo-*.cfg
