#!/usr/bin/perl
# A listener that speaks the Postgres wire protocol and counts what it is told.
#   listener.pl NAME STATUS_FILE        prints nothing; writes "count last gaps kettles" to STATUS_FILE
# Each announcement starts with the sale number: "sale 5000 kettle ...". Pause it with STOP.
use strict; use warnings; use IO::Socket::INET;
my ($name, $status) = @ARGV;
my $s = IO::Socket::INET->new(PeerAddr => '127.0.0.1', PeerPort => 5432, Proto => 'tcp') or die "connect: $!";
binmode $s;
my $p = pack('N', 196608) . "user\0postgres\0database\0shop\0application_name\0$name\0\0";
syswrite $s, pack('N', length($p) + 4) . $p;
my ($buf, $off, $listening, $count, $last, $gaps, $kettles) = ('', 0, 0, 0, 0, 0, 0);
sub note { open my $f, '>', "$status.new" or die; print $f "$count $last $gaps $kettles\n"; close $f; rename "$status.new", $status }
while (1) {
  my $n = sysread $s, $buf, 1 << 20, length $buf;
  last unless $n;
  while (length($buf) - $off >= 5) {
    my ($t, $len) = unpack 'aN', substr($buf, $off, 5);
    last if length($buf) - $off < $len + 1;
    if ($t eq 'A') {
      my $body = substr $buf, $off + 9, 40;             # channel, NUL, the start of the payload
      if ($body =~ /^sales\0sale (\d+) (\w+)/) {
        $gaps++ if $last && $1 != $last + 1;
        $count++; $last = $1; $kettles++ if $2 eq 'kettle';
      }
    } elsif ($t eq 'Z' && !$listening) {
      my $q = "LISTEN sales\0"; syswrite $s, 'Q' . pack('N', length($q) + 4) . $q; $listening = 1;
    } elsif ($t eq 'E') { die "$name: server error\n" }
    $off += $len + 1;
  }
  substr($buf, 0, $off, ''); $off = 0;
  note();
}
note();
