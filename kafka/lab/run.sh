#!/bin/sh
# Run: sh lab/run.sh > lab/out.txt   (from kafka/). Not a Kafka broker: see wire.py.
set -eu
here=$(cd "$(dirname "$0")" && pwd)
scratch=$(mktemp -d "$here/../.hyperframes/lab.XXXXXX")
trap 'rm -rf "$scratch"' EXIT
export HOME="$scratch"
echo "date: $(date +%Y-%m-%d)   machine: $(uname -sm), $(sysctl -n machdep.cpu.brand_string), $(python3 --version)"
python3 -I "$here/wire.py" "$scratch"
