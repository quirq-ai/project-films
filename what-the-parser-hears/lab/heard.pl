# Reads one file with one Perl parser and prints what it heard, as JSON.
#   perl heard.pl <parser> <file>
use strict; use warnings; use JSON::PP ();
my ($which, $file) = @ARGV;
open my $f, "<", $file or die "$!"; my $text = do { local $/; <$f> };
my $out = JSON::PP->new->canonical;
my ($name, $heard);
if ($which eq "YAML::XS") { require YAML::XS; $name = "YAML::XS " . YAML::XS->VERSION; $heard = YAML::XS::Load($text) }
if ($which eq "YAML::PP") { require YAML::PP; $name = "YAML::PP " . YAML::PP->VERSION; $heard = YAML::PP->new(boolean => "JSON::PP")->load_string($text) }
if ($which eq "YAML") { require YAML; $name = "YAML " . YAML->VERSION; $heard = YAML::Load($text) }
if ($which eq "YAML::Tiny") { require YAML::Tiny; $name = "YAML::Tiny " . YAML::Tiny->VERSION; $heard = YAML::Tiny->read_string($text)->[0] }
if ($which eq "JSON::PP") { $name = "JSON::PP " . JSON::PP->VERSION; $heard = JSON::PP->new->decode($text) }
if ($which eq "JSON::XS") { require JSON::XS; $name = "JSON::XS " . JSON::XS->VERSION; $heard = JSON::XS->new->decode($text) }
print "$name\t", $out->encode($heard), "\n";
