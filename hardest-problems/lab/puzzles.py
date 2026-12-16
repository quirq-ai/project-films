"""The puzzles anyone can state, tried on small numbers. Trying is not proving."""
import numpy as np
def steps(n):
    s = 0; top = n
    while n != 1: n = n // 2 if n % 2 == 0 else 3 * n + 1; s += 1; top = max(top, n)
    return s, top
print("halve it or triple it and add one")
print(f"  from 7: {steps(7)[0]} steps, peak {steps(7)[1]}    from 27: {steps(27)[0]} steps, peak {steps(27)[1]:,}")
N = 10**7; known = np.zeros(N + 1, dtype=bool); known[1] = True
for s in range(2, N + 1):            # every start below ten million falls below itself, so it ends at 1
    n = s
    while n >= s: n = n >> 1 if n % 2 == 0 else (3 * n + 1) >> 1
print(f"  every start up to {N:,} ends at 1")
sv = np.ones(N + 1, dtype=bool); sv[:2] = False
for i in range(2, int(N**0.5) + 1):
    if sv[i]: sv[i*i::i] = False
P = np.flatnonzero(sv)
twins = int(np.count_nonzero(sv[P[:-1] + 2] & (P[:-1] + 2 <= N)))
print(f"primes two apart below {N:,}: {twins:,} pairs, the last {[(int(p),int(p)+2) for p in P[-400:-1] if sv[p+2]][-1]}")
small = [int(p) for p in P if p < 2000]; worst = (0, 0)
for e in range(4, 10**6 + 1, 2):
    for p in small:
        if sv[e - p]:
            if p > worst[0]: worst = (p, e)
            break
    else: raise SystemExit(f"no pair found for {e}")
print(f"every even number from 4 to {10**6:,} is a sum of two primes; hardest was {worst[1]:,}, whose smaller prime is {worst[0]}")
