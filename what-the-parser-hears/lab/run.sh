#!/usr/bin/env bash
# The lab of the film "What the parser hears": every board, reading, error and count it shows.
#   bash lab/run.sh > lab/out.txt          (about a minute)
# It only uses programs that were already on this Mac. It works on one made-up settings file, in a
# scratch folder with a scratch HOME, and touches no network.
set -uo pipefail
exec 2>&1                                       # what a program complains about belongs in the output
cd "$(dirname "$0")"; LAB=$PWD
S="${LAB%/lab}/.hyperframes/scratch/lab.$$"; mkdir -p "$S/home"; cd "$S"

# ---- the programs, and where they are on this Mac
PY=$(command -v python3)                        # a Python with PyYAML
CONDA=${CONDA:-/opt/anaconda3/bin/python3}      # one with ruamel.yaml, ujson, json5, toml, tomlkit, pydantic
BREW=${BREW:-/opt/homebrew/bin/python3.9}       # one with orjson
NODE=$(command -v node); export MODULES=$(npm root -g)
export JS_YAML=vercel/node_modules/js-yaml YAML_JS=mint/node_modules/yaml JSONC=mint/node_modules/jsonc-parser
export SMOL=vercel/node_modules/smol-toml ZOD=vercel/node_modules/zod
CARGO=$(ls "$HOME"/.rustup/toolchains/stable-*/bin/cargo | head -1)
export HOME="$S/home" KUBECONFIG=/dev/null CARGO_HOME="$S/home/cargo" RUSTUP_HOME="$S/home/rustup"
export PYTHONDONTWRITEBYTECODE=1
KUBE=$(kubectl version --client 2> /dev/null | sed -n 's/Client Version: v//p')
COMPOSE=$(docker-compose version --short)

# ---- asking one of them: what it heard, and how many lines of warning it gave
ask() { local label=$1 out code; shift
  out=$("$@" 2> err.txt); code=$?
  if [ $code = 0 ]; then printf '%-11s %-28s %s   warnings: %s\n' "$label" "${out%%$'\t'*}" "${out#*$'\t'}" "$(wc -l < err.txt | tr -d ' ')"
  else printf '%-11s refuses: %s\n' "$label" "$(complaint < err.txt)"; fi; }
# the line of an error message that says what is wrong, with the paths cut
complaint() { grep -v '^ *at \|^Traceback\|^ *File "\|^ *raise \|^ *return ' \
  | grep -m1 '[Ee]rror\|malformed\|Document:\|^yaml:\|Expecting\|Incompatible' \
  | sed "s|$S/||g; s|$LAB/||g; s|^/[^ ]*rb:[0-9]*:in [^ ]*: ||" | cut -c1-160; }
airport_of() { "$CONDA" -I -c 'import functools, json, sys
d = functools.reduce(lambda d, k: d[int(k) if k.isdigit() else k], sys.argv[3:], json.load(open(sys.argv[2])))
print(sys.argv[1] + "\t" + json.dumps({k: d[k] for k in ("flies_to", "account", "closed", "cafe") if k in d}))' "$@"; }

# ---- three tools read their own kinds of file, so the airport goes inside one
first() { grep '^%' "$1" && echo '---'; true; }                      # a %YAML line has to stay on top
rest() { grep -v '^%\|^---$' "$1"; }
compose() {                                                          # under a name Compose leaves alone
  { first "$1"; printf 'services:\n  web: {image: none}\nx-airport:\n'; rest "$1" | sed 's/^\(.\)/  \1/'; } > compose.yaml
  docker-compose -f compose.yaml config --format json > c.json && airport_of "Compose $COMPOSE" c.json x-airport; }
kube() {                                                             # -f: given the file; -k: given its folder
  mkdir -p k; echo 'resources: [airport.yaml]' > k/kustomization.yaml
  { first "$2"; printf 'apiVersion: example.com/v1\nkind: Airport\nmetadata: {name: airport}\n'; rest "$2"; } > k/airport.yaml
  local what=k; [ "$1" = -f ] && what=k/airport.yaml
  kubectl label --local --dry-run=client "$1" $what seen=yes -o json > k.json && airport_of "kubectl $KUBE, $1" k.json; }
cargo_toml() {                                                       # under the key Cargo keeps for others
  mkdir -p crate/src; : > crate/src/lib.rs
  { printf '[package]\nname = "a"\nversion = "0.0.1"\nedition = "2021"\n\n[package.metadata.airport]\n'
    sed 's/^\[cafe\]/[package.metadata.airport.cafe]/' "$1"; } > crate/Cargo.toml
  "$CARGO" metadata --no-deps --offline --format-version 1 --manifest-path crate/Cargo.toml > m.json \
    && airport_of "Cargo $("$CARGO" --version | cut -d' ' -f2)" m.json packages 0 metadata airport; }
jsc() { osascript -l JavaScript -e 'function run(a) { ObjC.import("Foundation")
  return "JSON.parse, JavaScriptCore\t" + JSON.stringify(JSON.parse($.NSString.stringWithContentsOfFileEncodingError(a[0], 4, null).js)) }' "$S/$1"; }
jq_at() { printf '%s\t' "$("$1" --version)"; "$1" -c . "$2"; }
sqlite() { /usr/bin/sqlite3 :memory: "select 'SQLite ' || sqlite_version() || char(9) || json(readfile('$1'))"; }

ten_yaml() {
  ask Python     "$PY" -I "$LAB/heard.py" pyyaml "$1"
  ask Python     "$CONDA" -I "$LAB/heard.py" ruamel "$1"
  ask Ruby       /usr/bin/ruby "$LAB/heard.rb" yaml "$1"
  ask JavaScript "$NODE" "$LAB/heard.cjs" js-yaml "$1"
  ask JavaScript "$NODE" "$LAB/heard.cjs" yaml "$1"
  ask Perl       /usr/bin/perl "$LAB/heard.pl" YAML::XS "$1"
  ask Perl       /usr/bin/perl "$LAB/heard.pl" YAML::PP "$1"
  ask Perl       /usr/bin/perl "$LAB/heard.pl" YAML "$1"
  ask Docker     compose "$1"
  ask Kubernetes kube -f "$1"
  ask ' the same' kube -k "$1"; }
thirteen_json() {
  ask Python     "$PY" -I "$LAB/heard.py" json "$1"
  ask Python     "$BREW" -I "$LAB/heard.py" orjson "$1"
  ask Python     "$CONDA" -I "$LAB/heard.py" ujson "$1"
  ask Python     "$CONDA" -I "$LAB/heard.py" json5 "$1"
  ask Ruby       /usr/bin/ruby "$LAB/heard.rb" json "$1"
  ask Perl       /usr/bin/perl "$LAB/heard.pl" JSON::PP "$1"
  ask Perl       /usr/bin/perl "$LAB/heard.pl" JSON::XS "$1"
  ask JavaScript "$NODE" "$LAB/heard.cjs" json "$1"
  ask JavaScript jsc "$1"
  ask JavaScript "$NODE" "$LAB/heard.cjs" jsonc "$1"
  ask jq         jq_at /opt/anaconda3/bin/jq "$1"
  ask jq         jq_at /usr/bin/jq "$1"
  ask SQLite     sqlite "$1"; }
six_toml() {
  ask Python     "$PY" -I "$LAB/heard.py" tomllib "$1"
  ask Python     "$CONDA" -I "$LAB/heard.py" tomli "$1"
  ask Python     "$CONDA" -I "$LAB/heard.py" toml "$1"
  ask Python     "$CONDA" -I "$LAB/heard.py" tomlkit "$1"
  ask JavaScript "$NODE" "$LAB/heard.cjs" smol-toml "$1"
  ask Rust       cargo_toml "$1"; }
show() { echo "\$ $*"; }
board() { show python3 board.py "$1"; "$PY" -I "$LAB/board.py" "$1"; echo "exit $?"; }

echo "== 0. What ran, and when"
date '+%d %b %Y'; sw_vers -productVersion | sed 's/^/macOS /'

# ---- one small settings file, said three ways
cat > airport.yaml <<'F'
# A small airport
flies_to: [DK, NO, SE]
account: 12345678901234567

cafe:
  opens: 7
F
cat > airport.json <<'F'
{
  "flies_to": ["DK", "NO", "SE"],
  "account": 12345678901234567,
  "cafe": { "opens": 7 }
}
F
cat > airport.toml <<'F'
# A small airport
flies_to = ["DK", "NO", "SE"]
account = 12345678901234567

[cafe]
opens = 7
F

echo; echo "== 1. The file, and the board"
show cat airport.yaml; cat airport.yaml
board airport.yaml

echo; echo "== 2. The same file, ten programs (Kubernetes asked twice: given the file, given its folder)"
ten_yaml airport.yaml
echo "-- left out of the ten: it doesn't read a list in brackets, and hears one long word"
ask Perl /usr/bin/perl "$LAB/heard.pl" YAML::Tiny airport.yaml

echo; echo "== 3. NO in quote marks"
sed 's/NO/"NO"/' airport.yaml > quoted.yaml; sed -n 2p quoted.yaml
ten_yaml quoted.yaml

echo; echo "== 4. A first line that says which edition of YAML the file is in"
for v in 1.2 1.1; do { echo "%YAML $v"; echo "---"; cat airport.yaml; } > edition.yaml; echo "-- %YAML $v"; ten_yaml edition.yaml; done

echo; echo "== 5. JSON with the quote marks left out"
sed 's/"DK", "NO", "SE"/DK, NO, SE/' airport.json > bare.json; sed -n 2p bare.json
thirteen_json bare.json

echo; echo "== 6. JSON as it should be: the countries, and the account"
show cat airport.json; cat airport.json
thirteen_json airport.json

echo; echo "== 7. The whole numbers around it, as JavaScript hears them"
"$NODE" -e 'for (let n = 12345678901234564n; n <= 12345678901234570n; n++) console.log(String(n), "->", JSON.stringify(JSON.parse(String(n))))'
"$NODE" -e 'console.log("every whole number has a place of its own up to", Number.MAX_SAFE_INTEGER.toLocaleString("en-US"))'

echo; echo "== 8. TOML with the quote marks left out"
sed 's/"DK", "NO", "SE"/DK, NO, SE/' airport.toml > bare.toml; sed -n 2p bare.toml
six_toml bare.toml

echo; echo "== 9. TOML as it should be: the account is still a bare number"
show cat airport.toml; cat airport.toml
six_toml airport.toml
echo "-- the whole complaint from JavaScript"; "$NODE" "$LAB/heard.cjs" smol-toml airport.toml | sed '/^$/d'

echo; echo "== 10. The account in quote marks"
sed 's/= 12345678901234567/= "12345678901234567"/' airport.toml > quoted.toml; show cat quoted.toml; cat quoted.toml
six_toml quoted.toml

echo; echo "== 11. It snows: one more line, at the bottom"
{ cat quoted.toml; printf '\nclosed = true\n'; } > snow.toml; show cat snow.toml; cat snow.toml
six_toml snow.toml
board snow.toml
echo "-- the same line, above the heading"
awk '/^\[cafe\]/ { print "closed = true\n" } { print }' quoted.toml > meant.toml; show cat meant.toml; cat meant.toml
six_toml meant.toml
board meant.toml

echo; echo "== 12. A program that says what it expects (Python)"
"$CONDA" -I -c 'import pydantic; print("pydantic", pydantic.VERSION)'
for f in airport.yaml snow.toml meant.toml; do show python3 check.py $f; "$CONDA" -I "$LAB/check.py" $f; echo "exit $?"; done

echo; echo "== 13. The website, with the same check (JavaScript), and what it heard"
echo "zod $("$NODE" -p 'JSON.parse(require("fs").readFileSync(process.env.MODULES + "/" + process.env.ZOD + "/package.json")).version')"
show node website.cjs airport.json; "$NODE" "$LAB/website.cjs" airport.json; echo "exit $?"
echo "-- told to refuse any number too big for JavaScript to be sure of"
show node website.cjs airport.json strict; "$NODE" "$LAB/website.cjs" airport.json strict; echo "exit $?"

cd "$LAB"; rm -rf "$S"
