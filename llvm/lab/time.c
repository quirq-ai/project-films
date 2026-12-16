/* Times a few builds of sum on the same 1,000 numbers. Every call waits for the answer of the
   one before it (the next pointer depends on it), so calls cannot overlap inside the chip.
   This Mac was busy with other work, so the builds take turns for 400 rounds and each figure is
   the best of its 4,000 runs of 500 calls. */
#include <stdio.h>
#include <string.h>
#include <time.h>
#define N 1000
#define CALLS 500
#define RUNS 10
#define ROUNDS 400
int sum_O0(int *, int), sum_tidy(int *, int), sum_O2(int *, int);
float fsum_O0(float *, int), fsum_O2(float *, int), fsum_free(float *, int);
static double now(void) { return (double)clock_gettime_nsec_np(CLOCK_UPTIME_RAW); }
static long zero(int r) { long z; __asm__ volatile("eor %0, %1, %1" : "=r"(z) : "r"((long)r)); return z; }
static int bits(float f) { int q; memcpy(&q, &f, 4); return q; }
static int a[N], b[N];
static float f[N], g[N];
static double ints(int (*fn)(int *, int)) {
  int (*volatile call)(int *, int) = fn; double best = 1e18; int r = 0;
  for (int k = 0; k < RUNS; k++) { double t = now(); for (int c = 0; c < CALLS; c++) r = call(a + zero(r), N);
    double d = (now() - t) / CALLS; if (d < best) best = d; }
  return best;
}
static double floats(float (*fn)(float *, int)) {
  float (*volatile call)(float *, int) = fn; double best = 1e18; float r = 0;
  for (int k = 0; k < RUNS; k++) { double t = now(); for (int c = 0; c < CALLS; c++) r = call(f + zero(bits(r)), N);
    double d = (now() - t) / CALLS; if (d < best) best = d; }
  return best;
}
static void low(double *best, double d) { if (d < *best) *best = d; }
int main(void) {
  for (int i = 0; i < N; i++) { a[i] = b[N - 1 - i] = i + 1; f[i] = g[N - 1 - i] = 1.0f / (i + 1); }
  double tick = 1e18, t0 = 1e18, t1 = 1e18, t2 = 1e18, g0 = 1e18, g2 = 1e18, gf = 1e18;
  for (int k = 0; k < ROUNDS; k++) {
    long x = 1, y = 3; double t = now();
    for (int c = 0; c < 2000; c++) __asm__ volatile(".rept 50\n add %0, %0, %1\n .endr" : "+r"(x) : "r"(y));
    low(&tick, (now() - t) / 1e5);
    low(&t0, ints(sum_O0)); low(&t1, ints(sum_tidy)); low(&t2, ints(sum_O2));
    low(&g0, floats(fsum_O0)); low(&g2, floats(fsum_O2)); low(&gf, floats(fsum_free));
  }
  printf("one tick (an add that waits for the add before it): %.3f ns\n", tick);
  printf("whole numbers 1 to 1,000\n");
  printf("  no rewrites (clang -O0)             %6.1f ns  %5.2f numbers a tick\n", t0, N * tick / t0);
  printf("  the 12-step version                 %6.1f ns  %5.2f numbers a tick  %4.1f times faster than no rewrites\n", t1, N * tick / t1, t0 / t1);
  printf("  all rewrites (clang -O2)            %6.1f ns  %5.2f numbers a tick  %4.1f times faster than 12 steps, %.1f than no rewrites\n", t2, N * tick / t2, t1 / t2, t0 / t2);
  printf("decimals 1/1 to 1/1,000 (float)\n");
  printf("  no rewrites (clang -O0)             %6.1f ns\n", g0);
  printf("  all rewrites (clang -O2)            %6.1f ns  %4.1f times slower than whole numbers\n", g2, g2 / t2);
  printf("  and told that order does not matter %6.1f ns\n", gf);
  printf("the same numbers, first to last and last to first\n");
  printf("  whole numbers  %d  %d\n", sum_O2(a, N), sum_O2(b, N));
  printf("  decimals       %.7f  %.7f\n", fsum_O2(f, N), fsum_O2(g, N));
  return 0;
}
