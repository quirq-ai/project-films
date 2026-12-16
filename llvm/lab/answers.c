/* Runs every version of sum that existed between two passes on the numbers 1 to 1,000. */
#include <stdio.h>
#include "table.h"
int main(void) {
  static int a[1000]; int n = sizeof V / sizeof V[0], same = 0;
  for (int i = 0; i < 1000; i++) a[i] = i + 1;
  for (int k = 0; k < n; k++) { int r = V[k].f(a, 1000); same += r == 500500;
    printf("%2d  %-28s %2d steps  answer %d\n", k, V[k].pass, V[k].steps, r); }
  printf("## %d versions, %d of them answer 500500\n", n, same);
  return 0;
}
