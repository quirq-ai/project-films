# Facts

Checked 16 Dec 2026. Article paths are in the clone at sharmasuraj0123/writings (.src/writings/pubsub/);
the five parts are dated 4 December 2026. Each claim was followed to its source at today's newest
release, read as raw files on the web:

| System | The article read | Newest on 16 Dec 2026, checked here | Run here |
| --- | --- | --- | --- |
| Redis | 8.12.0 | 8.12.2 (pubsub.c and config.c are byte for byte the same) | 7.4.11 |
| NATS | nats-server 2.15.3 | 2.15.4 (the brake and the cut are unchanged) | no |
| Postgres | 19.0 and 18.7 | 19.0 (released 19 Nov 2026) | 16.2 |
| Google Cloud Pub/Sub | Go client 2.9.0 and the API files | the API file, the docs and the price page, read today | no |
| gossipsub | go-libp2p-pubsub 0.19.0 | 0.19.0 | no |
| Ethereum | not mentioned | consensus-specs; Prysm 7.4.0 | no |

Runs are on this Mac, in throwaway containers with no network, made-up sales and the servers'
default limits: `lab/run.sh`, output in `lab/out.txt`. The sizes of the piles came out the same
in every run (Redis four times, Postgres three); times did not.

## The thesis

Article hub (pubsub/index.html) and part 5, Figure 7, the row "Who pays": every system is defined by
where it puts the buffer and who pays when a subscriber falls behind. The film says it as: somebody
has to hold the messages, and somebody has to pay.

## Claims, by frame

| Frame | Claim | Where it was checked |
| --- | --- | --- |
| 02 | One announcement, a copy to each program that asked; the sender names a subject, not a receiver | lab, Redis: three `SUBSCRIBE sales`, one `PUBLISH sales`, the answer is 3. pubsub/one-publish |
| 03 | One listener of three stops reading | lab: the report's process is paused (`kill -STOP`), not closed |
| 04 | Its copies pile up in the middle | lab, Redis: after 20,000 sales the server holds 0, 0 and 17,982,008 bytes for the three listeners. 17,298 sales: 20,000 less the 2,702 already handed to the report's connection |
| 06 | Redis keeps a pile in memory for each listener and cuts the slow one off at 32 MB | config.c:187 (8.12.2): `{1024*1024*32, 1024*1024*8, 60}  /* pubsub */`; networking.c:5548 and 5617-5630. redis.conf: `client-output-buffer-limit pubsub 32mb 8mb 60`. lab: `CONFIG GET` gives the same default in 7.4.11. Also cut at 8 MB if it stays above that for 60 s |
| 06 | Its pile is thrown away | lab: the report reads 2,702 sales that were already in its own connection, then "Server closed the connection". The server's log: omem=33565048, "scheduled to be closed ASAP for overcoming of output buffer limits" |
| 07 | Thirty-two thousand sales, the kettle among them | lab: 34,988 sales answered 3, the report got 2,702, so 32,286 never reached it. The kettle is sale 5,000: receipt 1, box 1, report 0. Sales of 1,000 bytes each |
| 07 | For each one Redis had told the shop it went to all three | lab: `PUBLISH` answered 3 for sales 1 to 34,988, then 2. Redis docs, PUBLISH: "the number of clients that the message was sent to". Errors the shop saw: 0. Redis docs, Pub/sub: at-most-once delivery. The server does log the cut; the shop's only sign is 3 turning into 2 |
| 08 | NATS slows the shop once the pile is three-quarters full | client.go:2725 (2.15.4): `if c.out.pb > c.out.mp/4*3 && c.out.stc == nil`; stalledWait at 3853, called at 4094 for client publishers only; 2 ms a wait, 5 ms at the limit, at most 10 ms a pass (124-126). The limit is 64 MB (const.go:107). On by default; `no_fast_producer_stall` swaps the brake for drops (docs.nats.io, configuration) |
| 08 | "a few milliseconds, every time"; turn the brake off and the slow one's messages are dropped (on screen) | the waits above, 2 to 5 ms each; `no_fast_producer_stall`, docs.nats.io |
| 09 | One stuck listener made the shop twenty times slower | measured for the article, Dec 2026, one run: about 98,000 messages a second, then about 4,500, from about 50,600 messages on (pubsub/one-publish, Figure 8). The article warns that the ratio depends on the test: another of its tests gave 110 |
| 09 | After ten seconds NATS cut the listener off anyway | const.go:137: `DEFAULT_FLUSH_DEADLINE = 10 * time.Second`; handleWriteTimeout, client.go:2036-2089, closes clients. The article's log: MaxPending exceeded at 07:33:54.6, WriteDeadline of 10s exceeded at 07:34:00.7. What was waiting is dropped (markConnAsClosed, skipFlushOnClose) |
| 10 | Postgres cuts nobody off; one pile for all its listeners | LISTEN and NOTIFY. async.c:21 (19.0): "There is one central queue in disk-based storage"; one for the whole server, every database |
| 10 | Up to eight gigabytes | docs for 19, NOTIFY: "The queue is quite large (8GB in a standard installation)". guc_parameters.dat: max_notify_queue_pages, 1,048,576 pages of 8 KB; the setting exists since 17, before that 8 GB was fixed. lab: `pg_notify` holds 8,193 MB when full |
| 10 | A restart empties it (on screen) | async.c, the notes at the top of the file, 16.2 and 19.0: "Since notifications are not expected to survive database crashes, we can simply clean out the pg_notify data at any reboot"; AsyncShmemInit: "During start or reboot, clean out the pg_notify directory." |
| 10 | 260,001 held when the pile is a quarter full (the counter) | lab: usage reached 25% with 265,000 sales saved and the report stopped after 4,999 |
| 10 | A message stays until the slowest has read it | asyncQueueAdvanceTail, async.c:2867-2896 (19.0): the tail is the minimum over every listener. In 19 a listener on another subject no longer holds the pile back; one that stopped reading this subject still does |
| 11 | We filled it; the next sale was refused | lab: the report stops after sale 4,999; 1,053,500 sales are saved in under a minute, so 1,048,501 wait for the report. Then `insert into sales values (1053501, 'lamp');` gives `ERROR:  too many notifications in the NOTIFY queue`, and the row is not there (count 0). Refused 10 of 10. Announcements were 7.9 KB, near the most allowed, to fill it in a minute; short ones would take about 200 million |
| 11 | Saving and announcing are one step | lab: a trigger calls pg_notify in the same transaction as the insert. async.c:1331-1344 (19.0): the error comes before the commit, so the whole transaction rolls back. Docs: "transactions calling NOTIFY will fail at commit" |
| 12 | It refused everyone on that server with news to announce | lab: another program, in another database: `notify loans, 'book 7 is back';` gives the same error. The article got 223 refusals of 223 on 19.0. A sale saved without an announcement would still work |
| 12 | The bill moved: the report, the shop, everyone | the three runs above. In Postgres no message was lost: when the report read again it got all 1,053,500, no gaps |
| 14 | One more listener that writes every message down, once, in order | JetStream, stream.go:5326 (2.15.4), subscribeToStream: the store subscribes to the subject like any listener, then writes. pubsub/keeping-the-messages |
| 14 | Redis and NATS both have one | Redis Streams: "acts like an append-only log" (redis.io). JetStream is inside nats-server ("adds a persistence layer on top") |
| 15 | A bookmark, not a pile; not cut off, just behind; the kettle is still there | lab, Redis Streams, the same 50,000 sales written once: receipt and box have read 50,000; the report has read 4,999 and is behind by 45,001; the next thing it gets is the kettle. JetStream: consumer.go:454, `sseq // next stream sequence` |
| 16 | From the middle, slow and crashed look the same | the middle only sees that no acknowledgement came: lab, pending 1 and idle. pubsub/leases-and-acks |
| 17 | Google lends a message; no "done" in time and it goes out again | pubsub.proto:1552-1572 and the docs: acknowledgement deadline 10 s by default, 10 to 600 s. "After the deadline passes ... Pub/Sub attempts to redeliver the message". Google's own libraries keep renewing the loan for up to an hour while the program is alive (docs, lease management) |
| 17 | A slow report may count the kettle twice | docs: "messages may sometimes be delivered out of order or more than once"; at-least-once by default, exactly-once is opt-in, pull only, one region. The same rule run here in Redis Streams: no acknowledgement, 0 messages to claim after 5 s, the kettle again after 10 s, handed over 2 times |
| 18 | Seven days, unless you ask for longer | pubsub.proto:1582-1588: "Defaults to 7 days. Cannot be more than 31 days or less than 10 minutes." Docs: after that Pub/Sub "might discard" it, read or not |
| 18 | After the first day it charges rent | price page, 16 Dec 2026: storage fees for unacknowledged messages older than 1 day, $0.27 per GiB a month |
| 20 | No middle: each computer tells a few neighbours | gossipsub.go:53-55 (0.19.0): 6 neighbours, 5 to 12. Ethereum's rules require gossipsub (consensus-specs, phase0/p2p-interface.md), with 8 |
| 21 | A small pile for a slow neighbour, then the rest is dropped | pubsub.go:632: 32 waiting per neighbour; rpc_queue.go, ErrQueueFull; gossipsub.go:1613, "queue full"; a dropped message is not sent to that neighbour again. Measured for the article, Dec 2026: 1,000 sent, the stalled neighbour got 36, the sender never waited. It may still arrive from another neighbour. 32 is this library's default: Prysm, an Ethereum client, sets 1,000 |

## What the screen must add

A simple line hides each of these, so the screen says it:

- Every limit is a default and can be changed.
- Redis: or 8 MB for 60 seconds. The only sign for the shop: 3 became 2.
- NATS: the brake can be turned off; then messages to the slow listener are dropped instead.
- Postgres: 7.9 KB a sale, to fill it in a minute. The pile does not survive a restart (frame 10).
- The loan: 10 seconds is the default, and Google's libraries renew it for up to an hour.
- Gossip: 32 in this library, 1,000 in Prysm; a dropped message may still come from another neighbour.

## Words the narrator must say right

Redis is said "RED-iss" and Postgres "POST-gress": both respelled in src/script.mjs and proved by the
hearing check. NATS is said as "gnats".

## Found while checking, not in the film

Once the Postgres pile is completely full, it stays shut after every listener has caught up. In the
lab all three had read everything, and the lamp was still refused 30 times in 30 seconds. One
`select pg_notification_queue_usage();` freed it, and the next insert was saved. The reason is in
async.c, the same in 16.2 and 19.0 (lines 1403 and 2156 in 19.0): the tail only moves when a sender
commits or when someone calls that function, and while the pile is full no sender can commit. The
article reports usage dropping back to 0; if it read the usage with this function, which is my
inference, reading it is what freed it. Run on 16.2 only. The film does not say the shop recovers by
itself.

## Left out

- What an acknowledgement is worth after a power cut (JetStream, replicas, fsync): true and
  important, but it is the kafka film's subject.
- Wildcards, queue groups, clusters, ordering keys, exactly-once, peer scoring: none of them happens
  to the kettle.
- The client libraries' own piles (NATS's Go client drops at 500,000 messages or 64 MB of its own).
- The history (The Information Bus, 1993).
