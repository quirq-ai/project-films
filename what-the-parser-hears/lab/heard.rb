# Reads one file with Ruby's own YAML or JSON parser and prints what it heard, as JSON.
#   ruby heard.rb <yaml|json> <file>
require "yaml"
require "json"
which, file = ARGV
heard = which == "yaml" ? YAML.load_file(file) : JSON.parse(File.read(file))
puts "#{which == "yaml" ? "Psych #{Psych::VERSION}" : "json #{JSON::VERSION}"}, Ruby #{RUBY_VERSION}\t#{JSON.generate(heard)}"
