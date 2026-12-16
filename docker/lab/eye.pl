# The Docker film's lab, the eye inside Docker's Linux. It runs in a container of its own that
# shares the machine's process list (--pid=host) and may look at other processes (SYS_PTRACE).
# It reads /proc as fast as it can and follows only what dockerd, containerd and their children
# start while it watches. It writes nothing and signals nothing.
#   ping                  its clock
#   go [pid ...]          start watching (and follow these too)        stop   end it and print
#   look <pid>            one process from outside: its parents, its views, the crowd around it
#   cat <pid> <path>      a file of this container's, as that process sees it
#   ls <pid> <path>       a folder of this container's, as that process sees it
use strict; use warnings; $| = 1;
my $CLOCK = { aarch64 => 113, x86_64 => 228 }->{ (split ' ', `uname -m`)[0] };   # clock_gettime
sub now { my $t = "\0" x 16; syscall($CLOCK, 0, $t); my ($s, $n) = unpack 'qq', $t; $s + $n / 1e9 }
sub slurp { open my $f, '<', $_[0] or return; my ($x, $o) = ('', 0); while (my $n = sysread $f, $x, 65536, $o) { $o += $n } $x }
sub last_pid { (split ' ', slurp('/proc/loadavg'))[4] }
sub comm { my $c = slurp("/proc/$_[0]/comm") // return; chomp $c; $c }
sub args { my $x = slurp("/proc/$_[0]/cmdline") // ''; $x =~ tr/\0/ /; $x =~ s/ +$//; $x }
sub ppid { (slurp("/proc/$_[0]/status") // '') =~ /^PPid:\t(\d+)/m ? $1 : 0 }
my (%p, %family, @log);
for my $d (glob '/proc/[0-9]*') { my ($q) = $d =~ /(\d+)/; my $c = comm($q) // next; $family{$q} = $c if $c eq 'dockerd' || $c eq 'containerd' }
my %machine = map { $_ => readlink "/proc/1/ns/$_" } qw(cgroup ipc mnt net pid time user uts);

# what a process can see and do, read from outside
sub views {
  my ($q) = @_; my %v; my $s = slurp("/proc/$q/status") // return;
  ($v{parent}) = $s =~ /^PPid:\t(\d+)/m; my ($cap) = $s =~ /^CapEff:\t(\w+)/m; ($v{filter}) = $s =~ /^Seccomp:\t(\d)/m;
  $v{powers} = unpack('%32b*', pack 'H*', $cap) . " ($cap)";
  ($v{number_inside}) = $s =~ /^NSpid:.*\t(\d+)$/m;
  my %own; for (keys %machine) { my $l = readlink("/proc/$q/ns/$_") // return; $own{$_} = $l ne $machine{$_} }
  $v{private} = join(' ', sort grep { $own{$_} } keys %own) || 'nothing';
  $v{files} = -e "/proc/$q/root/etc/alpine-release" ? "Alpine's" : "the machine's";
  my $n = slurp("/proc/$q/net/dev") // '';
  $v{cable} = $own{net} ? join(' ', grep { /^(veth|eth)/ } $n =~ /^\s*(\w+):/mg) || 'none' : "the machine's";
  $v{held} = (slurp("/proc/$q/wchan") // '') eq 'wait_for_partner' ? 'at the gate (wait_for_partner)' : 'no';
  \%v;
}
sub watch {
  my ($last, $i, $missed) = (last_pid(), 0, 0); @log = (); %p = ();
  $p{$_} = { comm => comm($_), args => args($_) } for @_;
  print "ready\n";
  while (1) {
    if (++$i % 32 == 0) { my $r = ''; vec($r, 0, 1) = 1; last if select($r, undef, undef, 0) > 0 }
    my ($t, $l) = (now(), last_pid());
    for my $q ($last + 1 .. $l) {
      my $s = slurp("/proc/$q/status"); if (!defined $s) { $missed++; next }
      my ($tg) = $s =~ /^Tgid:\t(\d+)/m; next if !$tg || $tg != $q;            # a thread, not a process
      my ($pp) = $s =~ /^PPid:\t(\d+)/m; next unless $family{$pp} || $p{$pp};
      my $c = comm($q) // next; my $x = args($q);
      $p{$q} = { comm => $c, args => $x }; push @log, [$t, 'born', $q, $pp, $c, $x];
    }
    $last = $l;
    for my $q (keys %p) {
      my $o = $p{$q}; next if $o->{gone};
      my $c = comm($q); my $t2 = now();
      if (!defined $c) { $o->{gone} = 1; push @log, [$t2, 'ends', $q, '', $o->{comm}, '']; next }
      next if $c eq '';                                                        # on its way out
      my $x = args($q);
      if ($c ne $o->{comm} || ($x ne $o->{args} && $x ne '')) {
        push @log, [$t2, 'is', $q, '', $c, $x]; $o->{comm} = $c; $o->{args} = $x if $x ne '';
      }
      $o->{follow} = 1 if $c =~ /^runc:\[/;
      next unless $o->{follow}; my $v = views($q) // next;
      for my $k (sort keys %$v) {
        next if defined $o->{v}{$k} && $o->{v}{$k} eq $v->{$k};
        push @log, [$t2, 'view', $q, $k, $c, $v->{$k}]; $o->{v}{$k} = $v->{$k};
      }
    }
  }
  print join("\t", sprintf('%.6f', $_->[0]), @$_[1 .. $#$_]), "\n" for @log;
  print "looks\t$i\t$missed\nend\n";
}
while (1) {
  my $line = ''; sysread(STDIN, $line, 512) or last; my ($do, @with) = split ' ', $line;
  if ($do eq 'ping') { printf "%.6f\n", now() }
  elsif ($do eq 'go') { watch(@with) }
  elsif ($do eq 'look') {
    my $q = $with[0];
    for (my $x = $q; $x; $x = ppid($x)) { print join("\t", 'parent', $x, ppid($x), comm($x), args($x)), "\n" }
    print join("\t", 'beside', $_, ppid($_), comm($_)), "\n" for sort { $a <=> $b } keys %family;
    my $v = views($q); print join("\t", 'view', $_, $v->{$_}), "\n" for sort keys %$v;
    my @all = map { m!(\d+)! } glob '/proc/[0-9]*'; my $kernel = grep { args($_) eq '' } @all;
    print join("\t", 'crowd', scalar(@all), $kernel), "\n";
    print join("\t", 'machine', views(1)->{powers}, (split ' ', slurp('/proc/uptime'))[0]), "\nend\n";
  }
  elsif ($do eq 'cat') { print slurp("/proc/$with[0]/root$with[1]") // '', "\nend\n" }
  elsif ($do eq 'ls') { for my $f (glob "/proc/$with[0]/root$with[1]/*") { my @s = lstat $f; (my $n = $f) =~ s!.*/!!; print join("\t", -d _ ? 'dir' : 'file', $n, -d _ ? '' : $s[7]), "\n" } print "end\n" }
}
