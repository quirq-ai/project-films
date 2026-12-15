# Facts

Checked 16 Dec 2026. Article paths are in the clone at sharmasuraj0123/writings@ad5445e
(.src/writings/kafka/). The articles read Apache Kafka 4.4.0 (1156b275), which is still the
newest release (22 Oct 2026, kafka.apache.org/community/downloads; no 4.4.1 or 4.5.0 tag
exists). Each claim was read again in raw files from github.com/apache/kafka at tag 4.4.0,
then at 4.3.2 and on trunk (4.5.0-SNAPSHOT). Every default and rule below is the same in all
three. Line numbers are 4.4.0's.

There is no Java on this Mac, so no Kafka broker ran here. The article's runs are its own
(Nov 2026, real Kafka 4.4.0, small clusters on one shared machine, one run each): the numbers
compare things, and are never speeds. `lab/run.sh` checks the captured bytes and times a disk
save on this Mac, in `lab/out.txt`. It is not Kafka, and the screen says so.

## The thesis

kafka/replication, first paragraph: the ack says a record reached the memory (page cache) of
every in-sync replica and that the set met a floor, and it says nothing about disk. The film
says it as: enough machines are holding it in memory. Kafka's own documents agree: design.md:64
(written without necessarily flushing to disk), :335 (no save on every write), and
hardware-and-os.md:64 (durability "does not require syncing data to disk") and :66 (leave the
save settings at their defaults).

## Claims, by frame

| Frame | Claim | Where it was checked |
| --- | --- | --- |
| 01, 02 | "I have it" is a real answer | the captured reply to our message: error 0, base offset 0 (kafka/the-wire). It waits for every in-sync copy because the producer's default is acks=all (ProducerConfig.java:430-433; librdkafka's default is also -1, all). acks=1 answers after one copy, acks=0 never asks. The card in frame 01 names the two fields of the reply, error and base offset (ProduceResponse.json:56 and :58) |
| 04 | Added at the end, number zero | UnifiedLog.java:1276; the first one starts at 0. The captured reply says 0 |
| 04 | 139 bytes arrive, 78 are kept, 10 are yours | lab steps 1 and 2: the request rebuilt from Kafka's own schema is byte for byte the captured one; the 78-byte batch holds the 10 characters hello-wire; its checksum 28eba18f is right |
| 05 | Its number and contents never change | design.md:423. Kafka stamps only 12 bytes in front of the batch, the number and the leader's epoch (LogValidator.java:264-267), outside the checksum (DefaultRecordBatch.java:67-71). Four bytes differed in the capture, and the checksum still held (lab step 2) |
| 05 | On screen: old messages are deleted, after 7 days by default | LogConfig.java:133. So "never moved or changed" is about a message that is still there |
| 06 | New writes sit in memory first | FileRecords.java:200 is a plain write; design.md:64: handed to the system's memory. The system writes it out on its own clock |
| 07 | By default Kafka does not wait for the disk | UnifiedLog.java:1300 saves only after flush.messages, and ServerLogConfigs.java:101 and :109 default both timers to the largest possible number |
| 07 | Over fifteen thousand messages, one save | kafka/the-log, Figure 3: about 15,573 accepted at acks=all, and one save of their list, when a file filled up (12 s, one machine, 8 MiB files). At the default 1 GiB (LogConfig.java:130) there would have been none, by the code. Kafka's separate cluster records were saved 49 times, so the voice says "that list" |
| 07 | Waiting for the disk is slow | lab step 4: one 78-byte write took about 1 microsecond, and the same write waiting for the disk 4 to 5 thousandths of a second (macOS F_FULLFSYNC, this Mac). design.md:335 says "two to three orders of magnitude" for Kafka; the article could not confirm it: one pair of runs showed no drop (18,819 accepted with a save on every write, 15,572 without), a second "points the other way" (239 ms against 510 ms mean wait, with no word on which is which, credited to part 3, which does not print it), and it says its lab cannot settle it. So the voice says only "slow" |
| 08 | A crash of Kafka loses nothing | kafka/the-log: killed in the middle of writing at acks=all, the last accepted number was 15,588 and the list ended at 15,589. lab step 3 does the same to a plain writer: nothing lost |
| 08 | A power cut can take the newest messages | what memory means. design.md:335 plans for it: a copy re-syncs before it rejoins, "even if it lost unflushed data". No power cut was run, by the article or here, and the screen says so |
| 10 | One takes the new messages, the others copy them | design.md:197: every copy has the same list with the same numbers. Three machines and a fewest of two are the film's example, after Kafka's own typical case (TopicConfig.java:228-231) |
| 11 | Asking for one means it has zero | Partition.scala:1313-1321 passes the number a copy asks for to Replica.java:95, which records it as how far that copy has got. The number's name in the request is FetchOffset (FetchRequest.json:99), which the screen gives |
| 12 | Kafka answers when every copy that is keeping up has it | Partition.scala:1010 moves the line to the smallest end among the in-sync copies; :969 answers once the line passes the message; design.md:191. Only then may anyone read it (design.md:302) |
| 12 | On screen: 2,005 accepted, and none of the three copies had been told to save | kafka/replication: three copies, read 70 s later, saved up to number 0 on all three. The system may have written some out by itself |
| 13 | One of three froze, and nothing was answered for nine seconds | kafka/replication: 9,215 ms, no errors, two healthy copies, fewest set to 2. Kafka gives a silent machine 9 s (broker.session.timeout.ms, KRaftConfigs.java:40 and :44) |
| 13 | On screen: the two limits, 9 s and 30 s, are both Kafka's defaults, and the test left both alone | A machine that has gone silent is dropped after 9 s. One that is alive but slow is dropped after 30 s (replica.lag.time.max.ms, ReplicationConfigs.java:55), looked for every 15 s (ReplicaManager.scala:284-285), so after up to 45 s. The frozen copy was silent, so the first one ended the wait. The article's second run set the first limit to 120 s, and the wait was 38.2 s |
| 14 | On screen: error 19, NOT_ENOUGH_REPLICAS | Errors.java:223 (:220 at 4.3.2) |
| 14 | Two numbers, both one by default | default.replication.factor (ReplicationConfigs.java:42) and min.insync.replicas (ServerLogConfigs.java:155). Too few, and it refuses (Partition.scala:1233-1238), only for producers that ask for acks=all. A hosted Kafka may set others |
| 15 | If every machine holding it loses power together, it can be gone | design.md:339: with all of them gone the guarantee no longer holds. Not measured by the article or for this film (the article cut a file by hand to imitate it, so its count is not used), and the screen says so |
| 17 | The reader asks by number and minds its own place | design.md:157 and :197. Its place moves when messages are handed over, before any work is done (FetchCollector.java:178-185) |
| 18 | A crash before the place is saved means the work is done again | design.md:200, the usual case, and the default (a save every 5 s, ConsumerConfig.java:494-496). Save the place first instead, and a crash skips the work (design.md:199), which the screen says |
| 19 | A saved place is a message in another list | OffsetCommitValue.json, in `__consumer_offsets`; design.md:203 |
| 19 | Both count, or neither | design.md:203 and :213: results and place in one transaction. The reader of the results must ask for finished work only (isolation.level=read_committed), which is not the Java default (ConsumerConfig.java:382) |
| 20 | Twenty messages, a crash after seven: 20 in Kafka, 27 in a file | kafka/transactions, Figure 8, one run. Both took all 27 writes. Kafka can hide the seven, the file cannot, and a reader that does not ask still sees 27 |
| 20 | It only works inside Kafka | design.md:207. Outside, save the number together with the result (design.md:205), which the screen says |
| 21 | Enough machines, in memory | frames 12 to 15 |

## Left out

- A missing answer is not a no: a message that timed out was read back later. It is the next
  best fact, and it needs its own minute.
- Who becomes the new leader, what a returning copy throws away, KRaft, compaction,
  compression, partitions and keys, rebalancing, share groups, idempotence and fencing.
- The markers that end a transaction, and the bug that can lose one (KAFKA-20734).
- acks=1 losing 8,731 of 13,860 messages in a 29 s freeze: the number is the freeze times the
  rate, not a rate of loss.
