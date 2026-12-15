"""The arithmetic behind the film, from Hyperledger Fabric v3.1.5. This is not Fabric.

block  the block's name: SHA-256 over the DER form of (number, previous hash, data hash), as in
       protoutil/blockutils.go:40-79; then the check each company makes, as in
       core/ledger/kvledger/txmgmt/validation/validator.go:178-200
price  a private value's public hash is plain SHA-256 of its bytes:
       core/ledger/kvledger/txmgmt/rwsetutil/rwset_proto_util.go:355-362
"""
import hashlib, multiprocessing as mp, os, sys, time

sha = hashlib.sha256
PRICE = 12_864_000                      # cents: 320 bags at $402.00, $128,640.00 (made up)
SALT = "5f1d7a90c3e84b26a1f07d3c9be2648d"   # 128 bits, made up; pinned so the output repeats
money = lambda c: f"${c // 100:,}.{c % 100:02d}"


def der(number, prev, data):
    octets = lambda b: bytes([4, len(b)]) + b
    n = number.to_bytes(number.bit_length() // 8 + 1, "big")
    body = bytes([2, len(n)]) + n + octets(prev) + octets(data)
    return bytes([0x30, len(body)]) + body


def block():
    sales = [open("sale-a", "rb").read(), open("sale-b", "rb").read()]
    signed = [["grower", "roaster"], ["grower", "importer"]]
    prev = sha(b"block 7 of this made-up ledger").digest()
    for who in ("grower", "roaster", "importer"):       # three copies, one name
        name = sha(der(8, prev, sha(b"".join(sales)).digest())).hexdigest()
        print(f"{who:9} block 8 is {name[:16]}...")
    altered = [sales[0].replace(b"roaster", b"importer"), sales[1]]
    print(f"one word changed, block 8 is {sha(der(8, prev, sha(b''.join(altered)).digest())).hexdigest()[:16]}...")
    now = 5                                             # the block that last changed container 7
    for sale, who in zip(sales, signed):
        read = int(sale.split()[-1])
        ok = "too few signatures" if len(who) < 2 else "VALID" if read == now else "MVCC_READ_CONFLICT (invalid, kept)"
        print(f"{sale.decode().split('| ')[1].strip()}: {len(who)} signatures, read at block {read}, container now at block {now}: {ok}")
        if ok == "VALID":
            now = 8


def count_up(target, last):
    for n in range(1, last + 1):
        if sha(b"%d" % n).digest() == target:
            return n


def price():
    target = sha(b"%d" % PRICE).digest()
    print(f"the price: {money(PRICE)}, kept by the program as the text {PRICE}")
    print(f"on the record: {target.hex()}")
    t = time.perf_counter()
    found = count_up(target, 10**10)
    s = time.perf_counter() - t
    print(f"counting up from {money(1)}: {money(found)} matches, after {found:,} guesses, {s:.2f} s, one Python loop")


def salt():
    target = sha(b"%d%s" % (PRICE, SALT.encode())).digest()
    print(f"hashed together: {PRICE} and {SALT}")
    print(f"on the record: {target.hex()}")
    print(f"the right price alone gives: {sha(b'%d' % PRICE).hexdigest()[:16]}...  match: {sha(b'%d' % PRICE).digest() == target}")
    last = 100_000_000
    t = time.perf_counter()
    found = count_up(target, last)
    print(f"every price up to {money(last)}: {'found ' + str(found) if found else 'no match'}, {last:,} guesses, {time.perf_counter() - t:.0f} s")


TEN = int(sha(b"container 7").hexdigest(), 16) % 10**10     # picked by a hash, not by hand
STEP = 4_000_000


def chunk(start):
    target = sha(b"%010d" % TEN).digest()
    for n in range(start, start + STEP):
        if sha(b"%010d" % n).digest() == target:
            return n
    return None


def ten():
    procs = int(os.environ.get("PROCS", "4"))
    print(f"the number: {TEN:010d}; its hash: {sha(b'%010d' % TEN).hexdigest()}")
    t = time.perf_counter()
    with mp.get_context("fork").Pool(procs) as pool:
        for i, found in enumerate(pool.imap(chunk, range(0, 10**10, STEP))):
            if found is not None:
                s = time.perf_counter() - t
                pool.terminate()
                print(f"found {found:010d} after about {(i + 1) * STEP:,} guesses, {s:.0f} s, {procs} Python processes at low priority")
                return


{"block": block, "price": price, "salt": salt, "ten": ten}[sys.argv[1]]()
