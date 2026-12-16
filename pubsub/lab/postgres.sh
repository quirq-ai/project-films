#!/bin/bash
# Runs inside the offline Postgres container, all settings at their defaults. A trigger
# announces every saved sale; the listener that writes the report stops reading; the shop
# keeps selling until Postgres refuses. Announcements are 7,900 bytes, close to the most
# Postgres allows (7,999), so that the queue can be filled in minutes and not in days.
set -eu
cd /tmp
q()  { psql -U postgres -d shop -XqtA -v ON_ERROR_STOP=1 -c "$1" 2>&1; }
say() { echo; echo "== $1"; }

say "the server"
psql -U postgres -XqtA -c "select 'postgres ' || current_setting('server_version')" | sed 's/ (.*//'
psql -U postgres -Xq -c "create database shop" -c "create database library"
psql -U postgres -d shop -Xq <<'SQL'
create table sales (sale int primary key, item text not null);
create function tell() returns trigger language plpgsql as $$
begin
  perform pg_notify('sales', rpad('sale ' || new.sale || ' ' || new.item || ' paid ', 7900, '.'));
  return new;
end $$;
create trigger announce after insert on sales for each row execute function tell();
SQL
echo "each saved sale announces itself, from a trigger, in the same transaction"

say "three listeners ask for sales"
for n in receipt box report; do perl /lab/listener.pl $n /tmp/$n.st & eval "P_$n=$!"; sleep 0.3; done
sleep 1
q "select application_name from pg_stat_activity where query = 'LISTEN sales' order by backend_start" | paste -sd' ' -

say "the first 4,999 sales, then the report stops reading, then the kettle"
add() { q "insert into sales select g, (array['mug','lamp','teapot','blanket','candle','plate','broom','basket','clock','jar'])[g % 10 + 1] from generate_series($1,$2) g"; }
add 1 4999; sleep 1
echo "receipt $(cut -d' ' -f1 receipt.st), box $(cut -d' ' -f1 box.st), report $(cut -d' ' -f1 report.st)"
kill -STOP "$P_report"
q "insert into sales values (5000, 'kettle')"

say "the shop keeps selling"
T0=$(date +%s); n=5001; step=5000; shown=0
while :; do
  if ! out=$(add $n $((n+step-1))); then
    if [ $step -gt 1 ]; then step=$((step > 100 ? 100 : 1)); continue; fi
    break
  fi
  n=$((n+step))
  if [ $step -eq 5000 ]; then
    u=$(q "select round(pg_notification_queue_usage()::numeric * 100)")
    if [ "$u" -ge $((shown+25)) ]; then shown=$((u/25*25)); echo "queue ${u}% full, $((n-1)) sales saved"; fi
    if [ "$u" -ge 99 ]; then step=100; fi
  fi
done
T1=$(date +%s)
echo "sale $((n-1)) was saved. It took $((T1-T0)) s to get here."

say "one more sale"
echo "shop=# insert into sales values ($n, 'lamp');"
q "insert into sales values ($n, 'lamp')" || true
echo "shop=# select count(*) from sales where sale = $n;"
q "select count(*) from sales where sale = $n"
echo "tried again ten times:"
no=0; for i in 1 2 3 4 5 6 7 8 9 10; do q "insert into sales values ($n, 'lamp')" >/dev/null || no=$((no+1)); done; echo "refused $no of 10"

say "another program, another database, same server"
echo "library=# notify loans, 'book 7 is back';"
psql -U postgres -d library -XqtA -c "notify loans, 'book 7 is back'" 2>&1 || true

say "what is holding it up"
echo "queue usage: $(q "select pg_notification_queue_usage()")"
echo "on disk: $(du -sm "$PGDATA/pg_notify" | cut -f1) MB in $(ls "$PGDATA/pg_notify" | wc -l) files"
q "select application_name || ': ' || coalesce(wait_event_type,'') || ' ' || coalesce(wait_event,'') from pg_stat_activity where query = 'LISTEN sales' order by 1"
echo "receipt has read up to sale $(cut -d' ' -f2 receipt.st), box $(cut -d' ' -f2 box.st), report $(cut -d' ' -f2 report.st)"

say "the report starts reading again"
kill -CONT "$P_report"
i=0; while [ "$(cut -d' ' -f2 report.st)" != "$((n-1))" ] && [ $i -lt 600 ]; do sleep 0.5; i=$((i+1)); done
sleep 1
for l in receipt box report; do set -- $(cat $l.st); echo "$l got $1 sales, the last one $2, gaps $3, kettles $4"; done
echo "every listener has read everything. The shop tries the lamp again, once a second:"
no=0; ok=""
for i in $(seq 1 30); do if q "insert into sales values ($n, 'lamp')" >/dev/null; then ok=$i; break; fi; no=$((no+1)); sleep 1; done
echo "refused $no times${ok:+, saved on try $ok}"
if [ -z "$ok" ]; then
  echo "shop=# select pg_notification_queue_usage();"
  q "select pg_notification_queue_usage()"
  echo "shop=# insert into sales values ($n, 'lamp');"
  q "insert into sales values ($n, 'lamp')" || true
  echo "saved: $(q "select count(*) from sales where sale = $n")"
fi
echo "on disk: $(du -sm "$PGDATA/pg_notify" | cut -f1) MB"
kill "$P_receipt" "$P_box" "$P_report" 2>/dev/null || true
