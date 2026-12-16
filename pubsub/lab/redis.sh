#!/bin/sh
# Runs inside the offline Redis container, with Redis's default limits. Three listeners ask for
# "sales"; the one that writes the report stops reading; the shop announces 50,000 sales of
# 1,000 bytes each.
set -eu
cd /tmp
SALES=${SALES:-50000}
KETTLE=5000
count() { grep -c '^{"sale":' "$1" || true; }
last()  { grep '^{"sale":' "$1" | tail -1 | sed 's/,"item.*//; s/[^0-9]//g'; }

echo "== the server"
redis-server --version | awk '{print "redis " $3}'
redis-cli CONFIG GET client-output-buffer-limit | tail -1 | sed 's/.*pubsub/default limit for a listener: pubsub/'

echo
echo "== three listeners ask for sales"
redis-cli SUBSCRIBE sales > receipt.out & RECEIPT=$!
redis-cli SUBSCRIBE sales > box.out     & BOX=$!
redis-cli SUBSCRIBE sales > report.out  & REPORT=$!
sleep 1
redis-cli PUBSUB NUMSUB sales | tail -1 | sed 's/^/listeners: /'

echo
echo "== the report stops reading (the program is paused, not closed)"
kill -STOP "$REPORT"

# Made-up sales. Every announcement is exactly 1,000 bytes. Sale 5,000 is the kettle.
awk -v n="$SALES" -v k="$KETTLE" 'BEGIN {
  split("mug lamp teapot blanket candle plate broom basket clock jar", it, " ");
  pad = sprintf("%1000s", ""); gsub(/ /, ".", pad);
  for (i = 1; i <= n; i++) {
    item = (i == k) ? "kettle" : it[(i % 10) + 1];
    h = "{\"sale\":" i ",\"item\":\"" item "\",\"paid\":\"yes\",\"day\":\"2026-12-16\",\"note\":\"";
    t = "\"}";
    print "PUBLISH sales \047" h substr(pad, 1, 1000 - length(h) - length(t)) t "\047";
  }
}' > shop.txt
echo "one announcement, as sent (shortened):"
sed -n "${KETTLE}p" shop.txt | sed 's/\.\.\.\.*/.../'

echo
echo "== the shop announces the first 20,000 sales"
head -n 20000 shop.txt | redis-cli > replies.txt
sort replies.txt | uniq -c | awk '{print "Redis answered " $2 " to " $1 " of them"}'
echo "what Redis is holding for each listener (bytes):"
redis-cli CLIENT LIST TYPE pubsub | sed 's/.* omem=\([0-9]*\).*/  \1/' | sort -n

echo
echo "== and the rest, up to $SALES"
A=$(redis-cli TIME | paste -sd. -)
tail -n +20001 shop.txt | redis-cli >> replies.txt
B=$(redis-cli TIME | paste -sd. -)
sort -r replies.txt | uniq -c | awk '{print "Redis answered " $2 " to " $1 " of them"}'
awk -v a="$A" -v b="$B" 'BEGIN { split(a,x,"."); split(b,y,"."); printf "30,000 sales in %.2f s; errors the shop saw: ", (y[1]-x[1]) + (y[2]-x[2])/1e6 }'
grep -ci err replies.txt || true
echo "still connected: $(redis-cli PUBSUB NUMSUB sales | tail -1)"
redis-cli INFO stats | tr -d '\r' | grep client_output_buffer_limit_disconnections
awk 'NR > 1 && $1 != p { print "the answer changed at sale " NR ": " p " before it, " $1 " from then on" } { p = $1 }' replies.txt

echo
echo "== the report starts reading again"
kill -CONT "$REPORT"
i=0; while kill -0 "$REPORT" 2>/dev/null && [ $i -lt 20 ]; do sleep 0.25; i=$((i+1)); done
sleep 0.5
THREE=$(grep -c '^3$' replies.txt)
GOT=$(count report.out)
echo "receipt got $(count receipt.out), box got $(count box.out), report got $GOT (the last one: sale $(last report.out))"
echo "sales Redis answered 3 for: $THREE"
echo "of those, the report never saw: $((THREE - GOT))"
echo "the kettle, sale $KETTLE: receipt $(grep -c '"item":"kettle"' receipt.out || true), box $(grep -c '"item":"kettle"' box.out || true), report $(grep -c '"item":"kettle"' report.out || true)"
kill "$RECEIPT" "$BOX" 2>/dev/null || true
