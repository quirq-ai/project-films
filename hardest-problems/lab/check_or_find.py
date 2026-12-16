"""Quick to check, slow to find, on the number behind 1/7. Seven has a six digit block because
7 x 142,857 is a row of six nines. So: given a longer row of nines, find what divides it, then
check the answer. Finding uses Pollard's rho method, written here; checking is one multiplication."""
import math, time, timeit
print("7 x 142,857 =", f"{7*142857:,}")
def rho(n):
    c = 1
    while True:
        x = y = 2; g = 1; c += 1; steps = 0
        while g == 1:
            q = 1; ys = y; xs = x
            for _ in range(256):
                x = (x*x + c) % n; y = (y*y + c) % n; y = (y*y + c) % n; q = q * abs(x - y) % n
            steps += 256; g = math.gcd(q, n)
        if g == n:                     # overshot: walk the last block one step at a time
            x, y, g = xs, ys, 1
            while g == 1:
                x = (x*x + c) % n; y = (y*y + c) % n; y = (y*y + c) % n; g = math.gcd(abs(x - y), n)
        if g != n: return g, steps
for nines in (17, 59):
    n = (10**nines - 1) // 9; left = n; found = []
    t = time.perf_counter()
    for p in range(2, 200000):
        while left % p == 0: found.append(p); left //= p
    walked = 0
    f, s = rho(left); walked += s; a, b = sorted((f, left // f)); find = time.perf_counter() - t
    k = 200000; check = timeit.timeit("a*b*r", globals={"a": a, "b": b, "r": 9 * math.prod(found)}, number=k) / k
    assert 9 * math.prod(found) * a * b == 10**nines - 1
    print(f"a row of {nines} nines = 9 x {' x '.join(map(str, found+[a, b]))}")
    print(f"   found in {find:.2f} s ({walked:,} steps), checked in {check*1e9:.0f} billionths of a second: finding took {find/check:,.0f} times as long")
