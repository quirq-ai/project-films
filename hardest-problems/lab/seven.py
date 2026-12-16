"""The film's example, seven, carried through the problems it can be shown on."""
from fractions import Fraction as F
from math import gcd, log

r, ring, digits = 1, [], ""
while r not in ring: ring.append(r); r *= 10; digits += str(r // 7); r %= 7
print(f"1/7 = 0.{digits}...  remainders go round {' '.join(map(str, ring))} and back to 1: all six, so no run can be longer")
for k in (3, 2, 6, 4, 5): print(f"  {k}/7 = 0.{str(int(digits) * k).zfill(6)}...  the same ring, started elsewhere")

n, path = 7, [7]
while n != 1: n = n // 2 if n % 2 == 0 else 3 * n + 1; path.append(n)
print(f"halve or triple and add one, from 7: {' '.join(map(str, path))}  ({len(path) - 1} steps, peak {max(path)})")
print("primes two apart: 5 and 7.  ten as two primes: 3 + 7, or 5 + 5")

a, b, c = F(24, 5), F(35, 12), F(337, 60)
assert a * a + b * b == c * c and a * b / 2 == 7
print(f"a right triangle with sides {a}, {b} and {c} has area exactly 7")
x, y = 7 * (a + c) / b, 98 * (a + c) / b ** 2
assert y * y == x ** 3 - 49 * x
print(f"the same triangle is the point ({x}, {y}) on the curve y^2 = x^3 - 49x: both sides are {y * y}")

def rad(n):
    p, out = 2, 1
    while p * p <= n:
        if n % p == 0:
            out *= p
            while n % p == 0: n //= p
        p += 1
    return out * n
hits = [(a, c - a, c, rad(a * (c - a) * c)) for c in range(3, 1000) for a in range(1, (c + 1) // 2) if gcd(a, c) == 1 and rad(a * (c - a) * c) < c]
sums = sum(1 for c in range(3, 100) for a in range(1, (c + 1) // 2) if gcd(a, c) == 1)
print("sums a + b = c without a common factor where the different primes inside multiply to less than c:")
for a, b, c, q in [h for h in hits if h[2] < 100]: print(f"  {a} + {b} = {c}: {q} is less than {c}   (strength {log(c) / log(q):.3f})")
print(f"  that is {len([h for h in hits if h[2] < 100])} of the {sums:,} such sums below 100, and {len(hits)} below 1,000")
