#!/usr/bin/env bash
# The Hyperledger Fabric film's lab: one container of coffee, sold twice, and its price.
# Fabric is not on this Mac and the film may not install it, so NOTHING HERE IS FABRIC. This
# runs only the parts of one Fabric transaction that are plain arithmetic, written again from
# the source at v3.1.5: what a company signs, how a block is named, how the second sale is
# turned down, and how well a hash hides a price. Made-up companies, container and price;
# throwaway keys in the scratch folder, deleted at the end.
#
#   ./run.sh <empty scratch folder>        steps 1 to 4, about half a minute (out.txt)
#   ./run.sh <empty scratch folder> ten    step 5, every ten-digit number, some minutes (out-ten.txt)
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
D="${1:?usage: run.sh <empty scratch folder> [ten]}"
rm -rf "$D"; mkdir -p "$D/home"; cd "$D"
export HOME="$D/home" LC_ALL=C
trap 'rm -f "$D"/*.key' EXIT
PY="python3 -I $HERE/container.py"
say() { printf '\n=== %s\n' "$*"; }

if [ "${2:-}" = ten ]; then
  say "5. a ten-digit number, from its hash alone"
  $PY ten
  exit 0
fi

openssl version | cut -d' ' -f1,2
python3 --version

say "1. one sale, two signatures (the rule: 2 of 3 must sign)"
for c in grower roaster importer; do
  openssl ecparam -name prime256v1 -genkey -noout -out $c.key
  openssl ec -in $c.key -pubout -out $c.pub 2>/dev/null
done
printf 'container 7 | owner: grower -> roaster | read at block 5' > sale-a
printf 'container 7 | owner: grower -> importer | read at block 5' > sale-b
echo "the result both programs gave:"; echo "  $(cat sale-a)"
# what is signed: the result, then who is signing (default_endorsement.go:47)
sign() { cat "$1" "$2.pub" | openssl dgst -sha256 -sign $2.key -out "$1.$2.sig"; }
check() { cat "$1" "$2.pub" | openssl dgst -sha256 -verify $2.pub -signature "$3.$2.sig" 2>/dev/null || true; }
sign sale-a grower; sign sale-a roaster; sign sale-b grower; sign sale-b importer
for c in grower roaster; do
  echo "$c signs: $(xxd -p sale-a.$c.sig | tr -d '\n' | cut -c1-32)...  $(check sale-a $c sale-a)"
done
sed 's/roaster/importer/' sale-a > forged
echo "same signatures, buyer changed: grower $(check forged grower sale-a), roaster $(check forged roaster sale-a)"

say "2. the same container sold again, then both sales in one block"
echo "  $(cat sale-b)"
for c in grower importer; do echo "$c signs: $(xxd -p sale-b.$c.sig | tr -d '\n' | cut -c1-32)...  $(check sale-b $c sale-b)"; done
$PY block

say "3. the price, kept off the record: only its hash is there"
$PY price

say "4. the same price with a salt"
$PY salt
