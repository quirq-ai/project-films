"""Which primes are like seven? 1/p written in decimals repeats after k digits, and k is never
more than p - 1. "Full length" means k = p - 1, as for 7 (six digits). Exact test, no sampling:
10 must not reach 1 early, that is 10^((p-1)/q) != 1 mod p for every prime q dividing p - 1."""
import sys, time
import numpy as np

ARTIN = 0.3739558136192022880547280543464  # the share Artin's 1927 rule predicts for base 10
TOP = int(float(sys.argv[1])) if len(sys.argv) > 1 else 10**7

def block(p):
    r, seen, digits = 1, {}, ""
    while r not in seen:
        seen[r] = len(digits); r *= 10; digits += str(r // p); r %= p
    return digits[seen[r]:]

print("1/p by hand")
for p in (7, 11, 13, 17, 19):
    b = block(p); print(f"  1/{p:<3} repeats after {len(b):>2} of at most {p-1:>2}  {'FULL' if len(b)==p-1 else 'short'}  {b}")

t = time.time()
spf = np.zeros(TOP + 1, dtype=np.int32)          # smallest prime factor of every number
for i in range(2, int(TOP**0.5) + 1):
    if spf[i] == 0:
        s = spf[i*i::i]; s[s == 0] = i
primes = np.flatnonzero(spf == 0); primes = primes[primes >= 2]

def full(p):
    if p in (2, 5): return False
    m = p - 1
    while m > 1:
        q = int(spf[m]) or m
        if pow(10, (p - 1) // q, p) == 1: return False
        while m % q == 0: m //= q
    return True

marks = [10**k for k in range(2, 12) if 10**k <= TOP]; n = hit = 0; last = None; small = []
print(f"\nprimes whose decimal runs the full length\n  {'below':>12} {'primes':>9} {'full':>9}  share")
k = 0
for p in map(int, primes):
    while k < len(marks) and p > marks[k]:
        print(f"  {marks[k]:>12,} {n:>9,} {hit:>9,}  {hit/n:.6f}"); k += 1
    n += 1
    if full(p):
        hit += 1; last = p
        if p < 100: small.append(p)
while k < len(marks):
    print(f"  {marks[k]:>12,} {n:>9,} {hit:>9,}  {hit/n:.6f}"); k += 1
print(f"  expected share if Hooley's theorem applies: {ARTIN:.6f}")
print(f"  below 100: {small}\n  largest found: {last:,}\n  took {time.time()-t:.0f} s")
