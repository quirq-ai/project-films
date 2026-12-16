"""One task of the kind called NP-hard: the shortest round trip through every town. Twelve towns
made up for the film. The shortest trip is worked out exactly (Held and Karp's method), not by
trying them all, and the film draws it. Coordinates are the film's own, y counted downward."""
from math import dist, factorial
TOWNS = [(14, 96), (46, 30), (70, 122), (98, 70), (118, 14), (140, 138), (158, 88), (186, 34), (206, 112), (232, 66), (262, 24), (268, 130)]
n = len(TOWNS); d = [[dist(a, b) for b in TOWNS] for a in TOWNS]
best = {(1 << k, k): (d[0][k], 0) for k in range(1, n)}
for m in range(2, 1 << n, 2):
    for k in range(1, n):
        if m >> k & 1 and m != 1 << k:
            best[m, k] = min((best[m ^ (1 << k), j][0] + d[j][k], j) for j in range(1, n) if j != k and m >> j & 1)
full = (1 << n) - 2
length, k = min((best[full, j][0] + d[j][0], j) for j in range(1, n))
m, trip = full, []
while k: trip.append(k); m, k = m ^ (1 << k), best[m, k][1]
trip = [0] + trip[::-1]
greedy, left = [0], set(range(1, n))
while left: greedy.append(min(left, key=lambda j: d[greedy[-1]][j])); left.remove(greedy[-1])
walk = sum(d[greedy[i]][greedy[(i + 1) % n]] for i in range(n))
print(f"{n} towns can be visited in {factorial(n - 1) // 2:,} different round trips")
print(f"the shortest: {' '.join(map(str, trip))} and back, length {length:.1f}")
print(f"always going to the nearest town left gives {walk:.1f}, {100 * (walk / length - 1):.0f}% longer")
