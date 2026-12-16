# Reads one file with one Python parser and prints what it heard, as JSON.
#   python3 -I heard.py <parser> <file>
import importlib.metadata, json, platform, sys
which, path = sys.argv[1], sys.argv[2]
text = open(path, encoding="utf8").read()
def version(name): return importlib.metadata.version(name)
if which == "pyyaml":
    import yaml; name, heard = f"PyYAML {yaml.__version__}", yaml.safe_load(text)
elif which == "pyyaml-c":
    import yaml; name, heard = f"PyYAML {yaml.__version__}, C loader", yaml.load(text, Loader=yaml.CSafeLoader)
elif which == "ruamel":
    from ruamel.yaml import YAML; name, heard = f"ruamel.yaml {version('ruamel.yaml')}", YAML(typ="safe").load(text)
elif which == "json":
    name, heard = f"json, Python {platform.python_version()}", json.loads(text)
elif which == "orjson":
    import orjson; name, heard = f"orjson {orjson.__version__}", orjson.loads(text)
elif which == "ujson":
    import ujson; name, heard = f"ujson {ujson.__version__}", ujson.loads(text)
elif which == "json5":
    import json5; name, heard = f"json5 {version('json5')}", json5.loads(text)
elif which == "tomllib":
    import tomllib; name, heard = f"tomllib, Python {platform.python_version()}", tomllib.loads(text)
elif which == "tomli":
    import tomli; name, heard = f"tomli {version('tomli')}", tomli.loads(text)
elif which == "toml":
    import toml; name, heard = f"toml {toml.__version__}", toml.loads(text)
elif which == "tomlkit":
    import tomlkit; name, heard = f"tomlkit {tomlkit.__version__}", json.loads(json.dumps(tomlkit.parse(text)))
print(f"{name}\t{json.dumps(heard)}")
