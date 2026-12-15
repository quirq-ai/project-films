"""Checks the article's captured Kafka bytes without Kafka, and times a write against a flush.

There is no Kafka broker in this script and no Java on this Mac. The 139 bytes are the Produce
request that the article captured from a real 4.4.0 client. This code only rebuilds and tests them.
"""
import fcntl, os, signal, struct, subprocess, sys, time

# The article's capture, "The wire", Figure 3, byte for byte.
CAPTURED = bytes.fromhex(
    "00000087" "0000" "000d" "00000006" "000d" "776972652d70726f6475636572" "00"
    "00" "ffff" "000005dc" "02"
    "0cd63493624b48e29400bb6a14001f2e" "02" "00000000" "4f"
    "0000000000000000" "00000042" "ffffffff" "02" "28eba18f" "0000" "00000000" "000001a1b1660db7"
    "000001a1b1660db7" "0000000000000000" "0000" "00000000" "00000001"
    "20" "00" "00" "00" "01" "14" "68656c6c6f2d77697265" "00"
    "00" "00" "00")
BATCH = slice(58, 136)


def crc32c(data):
    crc = 0xFFFFFFFF
    for b in data:
        crc ^= b
        for _ in range(8):
            crc = (crc >> 1) ^ (0x82F63B78 if crc & 1 else 0)
    return crc ^ 0xFFFFFFFF


def uvarint(n):
    out = bytearray()
    while True:
        low = n & 0x7F
        n >>= 7
        out.append(low | (0x80 if n else 0))
        if not n:
            return bytes(out)


def varint(n):  # zigzag, as records use
    return uvarint((n << 1) ^ (n >> 63))


def compact(b):
    return uvarint(len(b) + 1) + b


def batch(value, ts, producer_id, base_seq, leader_epoch=-1, base_offset=0):
    """RecordBatch, magic 2. Field order from DefaultRecordBatch.java at 4.4.0."""
    body = b"\x00" + varint(0) + varint(0) + varint(-1) + varint(len(value)) + value + varint(0)
    record = varint(len(body)) + body
    covered = struct.pack(">hiqqqhii", 0, 0, ts, ts, producer_id, 0, base_seq, 1) + record
    tail = struct.pack(">ib", leader_epoch, 2) + struct.pack(">I", crc32c(covered)) + covered
    return struct.pack(">qi", base_offset, len(tail)) + tail


def request(records, topic_id):
    """Produce v13, from RequestHeader.json and ProduceRequest.json at 4.4.0."""
    header = struct.pack(">hhi", 0, 13, 6) + struct.pack(">h", 13) + b"wire-producer" + b"\x00"
    part = struct.pack(">i", 0) + compact(records) + b"\x00"
    topic = topic_id + b"\x02" + part + b"\x00"
    body = b"\x00" + struct.pack(">hi", -1, 1500) + b"\x02" + topic + b"\x00"
    return struct.pack(">i", len(header + body)) + header + body


def check(b):
    stored = struct.unpack(">I", b[17:21])[0]
    return stored, crc32c(b[21:])


def part_bytes():
    print("== 1. the request, rebuilt from its fields")
    b = CAPTURED[BATCH]
    rebuilt = request(batch(b"hello-wire", 1793977617847, 0, 0), CAPTURED[36:52])
    print("captured %d bytes, rebuilt %d bytes, identical: %s" % (len(CAPTURED), len(rebuilt), rebuilt == CAPTURED))
    print("the batch inside it: %d bytes, of which the message is %d" % (len(b), len(b"hello-wire")))
    print("\n== 2. the checksum (CRC-32C over batch bytes 21 to %d, %d bytes)" % (len(b) - 1, len(b) - 21))
    print("stored %08x, computed %08x" % check(b))
    stamped = bytearray(b)
    stamped[12:16] = struct.pack(">i", 0)      # the leader epoch, as the broker wrote it
    print("after the broker's stamp: %d bytes differ, stored %08x, computed %08x"
          % (sum(x != y for x, y in zip(b, stamped)), *check(stamped)))
    damaged = bytearray(stamped)
    damaged[damaged.index(b"hello-wire")] = ord("j")
    print("after one letter of the message: stored %08x, computed %08x" % check(damaged))


def writer(path):
    b = CAPTURED[BATCH]
    f = os.open(path, os.O_WRONLY | os.O_CREAT | os.O_APPEND)
    n = 0
    while True:
        os.write(f, b)                          # no flush, as Kafka's append
        n += 1
        os.write(1, b"%d\n" % n)                # said "I have it" only after the write returned


def part_kill(scratch):
    print("\n== 3. kill the writer without warning")
    path = os.path.join(scratch, "killed.log")
    p = subprocess.Popen([sys.executable, __file__, "writer", path], stdout=subprocess.PIPE)
    last = 0
    for line in p.stdout:
        last = int(line)
        if last == 5000:
            p.send_signal(signal.SIGKILL)
            break
    rest = p.stdout.read().split()
    last = int(rest[-1]) if rest else last
    p.wait()
    held = os.path.getsize(path) // 78
    print("exit %d, last one it said it had: %d, in the file afterwards: %d, lost: %d" % (p.returncode, last, held, max(0, last - held)))


def part_cost(scratch):
    print("\n== 4. a write, against a write that waits for the disk")
    b = CAPTURED[BATCH]
    runs = {"write only": (20000, []), "write, then wait for the disk": (1000, [])}
    for i in range(5):                          # the two take turns, so a busy moment hits both
        for name, (n, times) in runs.items():
            f = os.open(os.path.join(scratch, "t%d-%d.log" % (i, n)), os.O_WRONLY | os.O_CREAT | os.O_APPEND)
            t = time.perf_counter()
            for _ in range(n):
                os.write(f, b)
                if n == 1000:
                    fcntl.fcntl(f, fcntl.F_FULLFSYNC)   # on macOS, fsync alone can stop at the drive's cache
            times.append((time.perf_counter() - t) / n * 1e6)
            os.close(f)
    mid = {k: sorted(v)[2] for k, (_, v) in runs.items()}
    for k, (n, v) in runs.items():
        print("%-30s median %8.1f us each   (5 runs of %d: %s)" % (k, mid[k], n, ", ".join("%.1f" % x for x in v)))
    print("waiting for the disk took %.0f times as long" % (mid["write, then wait for the disk"] / mid["write only"]))


if __name__ == "__main__":
    if sys.argv[1] == "writer":
        writer(sys.argv[2])
    part_bytes()
    part_kill(sys.argv[1])
    part_cost(sys.argv[1])
