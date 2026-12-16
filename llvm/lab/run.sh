#!/usr/bin/env bash
# The LLVM film's lab: one six-line function, followed through this Mac's own compiler from
# its characters to its bytes. Everything the film shows comes out of this one compiler
# (Apple clang), never from the articles' listings, which no compiler printed.
#
#   ./run.sh <empty scratch folder>      (out.txt is its output, with the folder's path cut to "...")
#
# Needs only what is already here: Xcode's clang and swiftc, rustc if it is installed, python3.
# Scratch HOME, made-up data. The counts repeat on any Mac with the same clang; the times do not.
set -euo pipefail
D="${1:?usage: run.sh <empty scratch folder>}"
LAB="$(cd "$(dirname "$0")" && pwd)"
RUSTC="$(ls -d "$HOME"/.rustup/toolchains/stable-*/bin/rustc 2>/dev/null | head -1 || true)"
rm -rf "$D"; mkdir -p "$D/home"; cd "$D"
export HOME="$D/home"
cp "$LAB/sum.c" .
say() { printf '\n=== %s\n' "$*"; }
code() { objdump -d --no-show-raw-insn "$1" | sed -n '/>:$/,$p'; }
size_of() { size -m "$1" | sed -n 's/.*__text): \([0-9]*\).*/\1/p'; }

clang --version | head -2
echo "chip: $(sysctl -n machdep.cpu.brand_string), macOS $(sw_vers -productVersion)"

say "1. the file"
cat sum.c
echo "## characters: $(wc -c < sum.c | tr -d ' '), lines: $(wc -l < sum.c | tr -d ' ')"

say "2. the words"
clang -fsyntax-only -Xclang -dump-tokens sum.c 2> words.txt
cut -f1 words.txt | sed "s/^[a-z_]* //" | paste -s -d ' ' -
/usr/bin/grep -vc '^eof' words.txt | sed 's/^/## words and signs: /'
echo "## by kind: $(/usr/bin/grep -cE "^(int|for|return) " words.txt) keywords, $(/usr/bin/grep -c '^identifier' words.txt) names, $(/usr/bin/grep -c '^numeric' words.txt) numbers, $(/usr/bin/grep -vcE "^(int|for|return|identifier|numeric_constant|eof) " words.txt) signs"

say "3. the tree"
clang -fsyntax-only -fno-color-diagnostics -Xclang -ast-dump sum.c > tree.txt
python3 "$LAB/versions.py" tree tree.txt

say "4. the first list of steps (what clang writes before any pass runs)"
clang -O2 -S -emit-llvm -fno-discard-value-names -Xclang -disable-llvm-passes sum.c -o first.ll
python3 "$LAB/versions.py" steps first.ll

say "5. the passes"
clang -O2 -c sum.c -o plain.o -Xclang -fdebug-pass-manager 2> log.txt
clang -O2 -c sum.c -o named.o -fno-discard-value-names -mllvm -print-changed -mllvm -filter-print-funcs=sum 2> changed.txt
awk '/Instruction Selection/{exit} /^\*\*\* IR/{print}' changed.txt > middle.txt
ran=$(/usr/bin/grep -c 'IR Dump After' middle.txt); none=$(/usr/bin/grep -c 'omitted because no change' middle.txt)
echo "## pass runs: $ran (the log also names $(( $(/usr/bin/grep -c 'Running pass:' log.txt) - ran )) containers), changed sum: $((ran - none)), found nothing to change: $none"
echo "## different passes among them: $(/usr/bin/grep 'IR Dump After' middle.txt | sed -E 's/^\*\*\* IR Dump After ([A-Za-z0-9]+).*/\1/' | sort -u | wc -l | tr -d ' ')"
cmp plain.o named.o && echo "## the log does not change the result: both objects are identical"

say "6. every version between two passes, compiled and run on the numbers 1 to 1,000"
clang -O2 -c sum.c -o /dev/null -fno-discard-value-names -mllvm -print-changed -mllvm -filter-print-funcs=sum -mllvm -print-module-scope 2> modules.txt
python3 "$LAB/versions.py" build modules.txt v
python3 "$LAB/versions.py" order middle.txt v/table.h > order.txt   # saved as lab/order.txt: the film's strip of ticks
python3 "$LAB/versions.py" steps v/sum_01.ll > after7.txt           # saved as lab/after7.txt: the list between run 7 and run 8
python3 "$LAB/versions.py" steps v/sum_22.ll > before95.txt; python3 "$LAB/versions.py" steps v/sum_23.ll > after95.txt   # saved in lab/: the list on both sides of LoopVectorize
for f in v/*.ll; do clang -O2 -Xclang -disable-llvm-passes -Wno-override-module -x ir "$f" -c -o "${f%.ll}.o"; done
clang -O2 -I v "$LAB/answers.c" v/*.o -o answers
./answers

say "7. the twelve steps (after the pass SROA)"
tidy=$(/usr/bin/grep -n '"SROA"' v/table.h | head -1 | sed -E 's/.*\{(sum_[0-9]+),.*/\1/')
python3 "$LAB/versions.py" steps "v/$tidy.ll"

say "8. the finished list (after the last pass)"
clang -O2 -S -emit-llvm -fno-discard-value-names sum.c -o last.ll
python3 "$LAB/versions.py" steps last.ll
clang -O2 -c sum.c -o /dev/null -Rpass=loop-vectorize 2>&1 | head -1

say "9. this chip's instructions"
python3 "$LAB/versions.py" names changed.txt
clang -O2 -c sum.c -o sum.o; code sum.o
echo "## instructions: $(code sum.o | /usr/bin/grep -cE '^ +[0-9a-f]+:'), bytes: $(size_of sum.o)"
echo "--- the bytes, as they lie in the file"
bytes_of() { python3 - "$1" <<'P'
import re, subprocess, sys
words = re.findall(r"^\s+[0-9a-f]+: ([0-9a-f]{8})\b", subprocess.run(["objdump", "-d", sys.argv[1]], capture_output=True, text=True).stdout, re.M)
raw = open(sys.argv[1], "rb").read(); code = b"".join(int(w, 16).to_bytes(4, "little") for w in words)
assert code in raw, "the instructions do not lie in the file as printed"
for i in range(0, len(code), 16): print(" ".join(f"{x:02x}" for x in code[i : i + 16]))
P
}
bytes_of sum.o
echo "--- names left in the file"; nm sum.o
echo "--- no rewrites (-O0): $(clang -O0 -c sum.c -o sum0.o; code sum0.o | /usr/bin/grep -cE '^ +[0-9a-f]+:') instructions, $(size_of sum0.o) bytes"
code sum0.o
echo "--- the 12-step version: $(code "v/$tidy.o" | /usr/bin/grep -cE '^ +[0-9a-f]+:') instructions, $(size_of "v/$tidy.o") bytes"
code "v/$tidy.o"

say "10. the same file for an Intel or AMD chip"
clang -target x86_64-apple-macos13 -O2 -c sum.c -o intel.o; objdump -d intel.o | sed -n '/>:$/,$p'
echo "## bytes: $(size_of intel.o)"
clang -target x86_64-apple-macos13 -O2 -c sum.c -o /dev/null -Rpass=loop-vectorize 2>&1 | head -1

say "11. the same loop with decimals"
sed 's/int s = 0/float s = 0/; s/^int sum(int \*a/float sum(float *a/' sum.c | tee fsum.c
clang -O2 -c fsum.c -o fsum.o; code fsum.o
echo "## single adds in a row in the main loop: $(code fsum.o | awk '/fadd/{n++} END{print n-1}')"

say "12. times, on this Mac, for 1,000 numbers"
clang -O0 -Dsum=sum_O0 -c sum.c -o t0.o
sed "s/@$tidy/@sum_tidy/" "v/$tidy.ll" > tidy.ll; clang -O2 -Xclang -disable-llvm-passes -Wno-override-module -x ir tidy.ll -c -o t1.o
clang -O2 -Dsum=sum_O2 -c sum.c -o t2.o
clang -O0 -Dsum=fsum_O0 -c fsum.c -o t3.o; clang -O2 -Dsum=fsum_O2 -c fsum.c -o t4.o
clang -O2 -fassociative-math -fno-signed-zeros -fno-trapping-math -Dsum=fsum_free -c fsum.c -o t5.o
clang -O2 "$LAB/time.c" t0.o t1.o t2.o t3.o t4.o t5.o -o time
./time

say "13. other languages write the same kind of list"
cat > sum.swift <<'E'
public func sum(_ a: [Int32]) -> Int32 {
  var s: Int32 = 0
  for x in a { s &+= x }
  return s
}
E
cat > sum.rs <<'E'
#[no_mangle]
pub fn sum(a: &[i32]) -> i32 {
    let mut s = 0;
    for x in a { s += x; }
    s
}
E
swiftc --version 2>/dev/null | head -1
swiftc -O -emit-ir -module-name demo sum.swift -o swift.ll
echo "--- Swift's loop:"; sed -n '/^vector.body:/,/^$/p' swift.ll | head -14
if [ -n "$RUSTC" ]; then
  "$RUSTC" -vV | /usr/bin/grep -E '^(release|LLVM)'
  "$RUSTC" --crate-type=lib --emit=llvm-ir -C opt-level=2 -C codegen-units=1 sum.rs -o rust.ll
  echo "--- Rust's loop:"; sed -n '/^vector.body:/,/^$/p' rust.ll | head -24
fi
