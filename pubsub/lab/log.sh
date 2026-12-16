#!/bin/sh
# Runs inside the same offline Redis container, after redis.sh. The same 50,000 sales, but
# written to a log (Redis Streams) and read by three groups, each with its own place in it.
set -eu
cd /tmp
KETTLE=5000
sed "s/^PUBLISH sales /XADD book * m /" shop.txt > book.txt

echo "== the shop writes each sale once; three listeners read, each from its own place"
for g in receipt box report; do redis-cli XGROUP CREATE book $g 0 MKSTREAM >/dev/null; done
read_all() { while [ -n "$(redis-cli XREADGROUP GROUP "$1" "$1-1" COUNT 1000 NOACK STREAMS book '>' | head -1)" ]; do :; done; }
head -n $((KETTLE-1)) book.txt | redis-cli >/dev/null
for g in receipt box report; do read_all $g; done
echo "after 4,999 sales everyone is up to date, and the report stops reading"
tail -n +$KETTLE book.txt | redis-cli > added.txt
echo "the shop writes the kettle and 45,000 more; errors the shop saw: $(grep -ci err added.txt || true)"
for g in receipt box; do read_all $g; done
echo "entries in the log: $(redis-cli XLEN book)"
redis-cli --csv XINFO GROUPS book | tr -d '"' | sed 's/name,/\n/g' | awk -F, 'NF > 5 { for (i = 2; i < NF; i++) { if ($i == "entries-read") r = $(i+1); if ($i == "lag") l = $(i+1) } print "  " $1 ": has read " r ", behind by " l }'

echo
echo "== the report comes back and takes the next message"
one() { grep -o '{"sale":[0-9]*,"item":"[a-z]*"' | sed 's/$/, ...}/'; }
redis-cli XREADGROUP GROUP report report-1 COUNT 1 STREAMS book '>' | one
echo "then it goes quiet: no acknowledgement"
sleep 5
echo "after 5 s a second copy of the report asks for anything unfinished for 10 s: $(redis-cli XAUTOCLAIM book report report-2 10000 0 COUNT 1 | one | wc -l | tr -d ' ') messages"
sleep 5.2
echo "after 10 s it asks again:"
redis-cli XAUTOCLAIM book report report-2 10000 0 COUNT 1 | one
echo "times the kettle was handed to the report: $(redis-cli XPENDING book report - + 1 | tail -1)"
