#!/usr/bin/env bash
# The Git film's lab: one small repository, followed from its first commit to a merge, a
# mistake and the way back. Prints what the film shows. Made-up author, pinned dates, a
# scratch HOME and no system config, so every object id below comes out the same on any
# machine (the pack, lock and reflog wording can vary with the git version).
#
#   ./run.sh <empty scratch folder>      (out.txt is its output, with the folder's path cut to "...")
set -euo pipefail
D="${1:?usage: run.sh <empty scratch folder>}"
rm -rf "$D"; mkdir -p "$D/home" "$D/demo"; cd "$D/demo"
export HOME="$D/home" GIT_CONFIG_NOSYSTEM=1 GIT_PAGER=cat
export GIT_AUTHOR_NAME=Ada GIT_AUTHOR_EMAIL=ada@example.com GIT_COMMITTER_NAME=Ada GIT_COMMITTER_EMAIL=ada@example.com
at() { export GIT_AUTHOR_DATE="2026-12-16T$1:00Z" GIT_COMMITTER_DATE="2026-12-16T$1:00Z"; }
count() { echo "## objects in the store: $(find .git/objects -type f -path '*/??/*' | wc -l | tr -d ' ')"; }
say() { printf '\n=== %s\n' "$*"; }
show() { echo "\$ $*"; "$@" 2>&1 || true; }

git --version
git init -q -b main .
say "1. first commit"; at 09:00
mkdir src; printf 'hello\n' > README; printf 'int main(void)\n{\n\treturn 0;\n}\n' > src/main.c
count
show git add README src/main.c; count
show git commit -m "First commit"; count
A=$(git rev-parse HEAD)
git cat-file --batch-all-objects --batch-check='%(objecttype) %(objectname) %(objectsize) bytes'
echo "--- the name, by hand"
printf 'blob 6\0hello\n' | shasum
show git hash-object README
echo "--- the root tree"; git cat-file -p 'HEAD^{tree}'
echo "--- the src tree"; git cat-file -p HEAD:src
echo "--- the commit"; git cat-file -p HEAD

say "2. second commit: README only"; at 09:05
printf 'hello, again\n' > README
git add README
# the state in the middle of the ref change, seen from git's own reference-transaction hook
cat > .git/hooks/reference-transaction <<'H'
#!/bin/sh
[ "$1" = prepared ] || exit 0
[ -f .git/refs/heads/main.lock ] || exit 0
echo "main       $(cat .git/refs/heads/main)"
echo "main.lock  $(cat .git/refs/heads/main.lock)"
H
chmod +x .git/hooks/reference-transaction
show git commit -m "Second commit"; count
rm .git/hooks/reference-transaction
B=$(git rev-parse HEAD)
git cat-file -p HEAD; git cat-file -p 'HEAD^{tree}'
git init -q --bare -b main "$D/shared.git"
git remote add shared ../shared.git
git push -q shared main
echo "## objects in the shared repository: $(git -C "$D/shared.git" count-objects -v | awk '/^count|^in-pack/{n+=$2} END{print n}')"

say "3. the same history with one letter changed in the first README"
(
  mkdir "$D/alt"; cd "$D/alt"; git init -q -b main .; mkdir src; at 09:00
  printf 'Hello\n' > README; cp "$D/demo/src/main.c" src/main.c
  git add . ; git commit -q -m "First commit"; at 09:05; printf 'hello, again\n' > README; git commit -q -a -m "Second commit"
  for r in 'HEAD~1:README' 'HEAD~1^{tree}' 'HEAD~1' 'HEAD:README' 'HEAD:src' 'HEAD^{tree}' 'HEAD'; do
    printf '%-16s %s  ->  %s\n' "$r" "$(git -C "$D/demo" rev-parse --short "$r")" "$(git rev-parse --short "$r")"; done
)

say "4. the pointers"
show cat .git/HEAD
show cat .git/refs/heads/main
show wc -c .git/refs/heads/main
show git ls-files --stage

say "5. a lock left behind"
touch .git/index.lock; show git add README; rm .git/index.lock; count

say "6. two branches"
git switch -q -c fix; at 09:10
printf 'int main(void)\n{\n\treturn 42;\n}\n' > src/main.c; show git commit -a -m "Return 42"; count
F=$(git rev-parse HEAD)
git switch -q main; at 09:15
printf 'hello, again\nand again\n' > README; show git commit -a -m "Say it twice"; count
M=$(git rev-parse HEAD)
show git merge-base main fix
for r in README src; do printf '%-7s base %s  main %s  fix %s\n' "$r" "$(git rev-parse --short "$B:$r")" "$(git rev-parse --short "$M:$r")" "$(git rev-parse --short "$F:$r")"; done
at 09:20; show git merge -m "Merge fix" fix; count
for r in README src; do printf '%-7s merged %s\n' "$r" "$(git rev-parse --short "HEAD:$r")"; done
git cat-file -p HEAD
show git log --oneline --graph

say "7. a push: the objects it lacks, then its pointer"
echo "shared main: $(git -C "$D/shared.git" rev-parse --short main)"
show git push --progress shared main
echo "shared main: $(git -C "$D/shared.git" rev-parse --short main)"
echo "## objects in the shared repository: $(git -C "$D/shared.git" count-objects -v | awk '/^count|^in-pack/{n+=$2} END{print n}')"
count

say "8. a mistake, and the way back"; at 09:25
show git reset --hard HEAD~1; count
show git log --oneline
show git reflog -3
at 09:26; show git reset --hard 'HEAD@{1}'; count
show git log --oneline -1

say "9. every object, in order of its drawer"
git cat-file --batch-all-objects --batch-check='%(objectname) %(objecttype)'
git fsck --no-progress && echo "fsck: clean"
