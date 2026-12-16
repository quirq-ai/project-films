# What the airport's program expects: which settings there are, and what kind each one is.
import json, sys, tomllib, yaml
from pydantic import BaseModel, ValidationError

class Cafe(BaseModel, extra="forbid"):
    opens: int

class Airport(BaseModel, extra="forbid"):
    flies_to: list[str]
    account: int | str
    closed: bool = False
    cafe: Cafe

read = {"yaml": yaml.safe_load, "json": json.load, "toml": lambda f: tomllib.loads(f.read())}
path = sys.argv[1]
try:
    airport = Airport(**read[path.rsplit(".")[-1]](open(path)))
except ValidationError as error:
    sys.exit(str(error))
for setting, heard in airport:
    print(f"{setting:9} {heard}")
