#!/usr/bin/env python3
"""A whole harness, kept small enough to read: it writes the letter, sends it, and decides what
happens to the answer. The model never touches the file. Only this program does.

  tiny.py <base url> <ask|allow> "<the job>"       run inside the folder to work on
"""
import json, pathlib, sys, urllib.request

url, gate, job = sys.argv[1:4]


def tool(name, what, *fields):
    return {"type": "function", "function": {"name": name, "description": what,
            "parameters": {"type": "object", "properties": {f: {"type": "string"} for f in fields}}}}


tools = [tool("read", "Show a file.", "path"), tool("edit", "Replace one piece of text in a file.", "path", "old", "new")]
letter = [{"role": "system", "content": "You are a coding agent. Use the tools. Say DONE when the job is done."},
          {"role": "user", "content": job}]
sent = []

while True:
    body = json.dumps({"model": "stand-in", "messages": letter, "tools": tools}).encode()      # what the model sees
    sent.append(len(body))
    print(f"letter {len(sent)}      {len(body):>5} bytes")
    post = urllib.request.Request(url + "/v1/chat/completions", body, {"content-type": "application/json"})
    answer = json.load(urllib.request.urlopen(post))["choices"][0]["message"]
    letter.append(answer)
    if not answer.get("tool_calls"):
        print("model says   ", answer["content"])
        break
    for call in answer["tool_calls"]:
        name, a = call["function"]["name"], json.loads(call["function"]["arguments"])
        print("model asks   ", name, json.dumps(a))
        f = pathlib.Path(a["path"])
        if name == "read":
            said = f.read_text()
        elif gate == "allow":                                                                      # what it may do
            f.write_text(f.read_text().replace(a["old"], a["new"], 1)); said = "Edited " + a["path"]
        else:
            said = "Not allowed: nobody is here to say yes."
        print("harness says ", said.splitlines()[0] + (" ..." if "\n" in said else ""))
        letter.append({"role": "tool", "tool_call_id": call["id"], "content": said})
print("sent in all  ", " + ".join(map(str, sent)), "=", sum(sent), "bytes")                       # what you pay for
