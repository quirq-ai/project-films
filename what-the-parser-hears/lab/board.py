# The airport's departures board. It reads the settings file and shows what the parser heard.
import json, sys, tomllib, yaml

read = {"yaml": yaml.safe_load, "json": json.load, "toml": lambda f: tomllib.loads(f.read())}
path = sys.argv[1]
airport = read[path.rsplit(".")[-1]](open(path))

for place in airport["flies_to"]:
    print(f"{place!s:6} {'cancelled' if airport.get('closed') else 'on time'}")
cafe = airport["cafe"]
print(f"cafe   {'closed' if cafe.get('closed') else 'opens at %d' % cafe['opens']}")
