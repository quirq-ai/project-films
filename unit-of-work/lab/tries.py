"""Reads one published results file of the test from stdin and writes the four recorded tries at
task 14 to stdout: what each one changed in the shop, its last words, and what it used.

  curl -s https://raw.githubusercontent.com/sierra-research/tau2-bench/v2.0.0/data/tau2/results/final/\
gpt-4.1-2025-04-14_retail_default_gpt-4.1-2025-04-14_4trials.json | python3 -I tries.py > tries.json
"""
import json, re, sys
ITEM = {"4579334072": "water bottle", "1421289881": "keyboard", "6117189161": "camera",
        "4947717507": "backpack", "5796612084": "mouse"}
PAY = {"credit_card_3124723": "credit card", "paypal_9497703": "paypal"}
WRITES = {"return_delivered_order_items", "exchange_delivered_order_items", "cancel_pending_order",
          "modify_pending_order_items", "modify_pending_order_address", "modify_pending_order_payment",
          "modify_user_address"}
# The customer's closing marker is cut, the last digits of the made-up customer's card are blanked,
# and the source's long dashes are written as colons.
def words(t):
    t = re.sub(r"ending in \d{4}", "ending in ...", t)
    return t.replace("###STOP###", "").replace(" \u2013 ", ": ").replace(" \u2014 ", ": ").strip()
d = json.load(sys.stdin)
out = []
for x in sorted((x for x in d["simulations"] if x["task_id"] == "14"), key=lambda x: x["trial"]):
    agent = [m for m in x["messages"] if m["role"] == "assistant"]
    calls = [c for m in agent for c in (m.get("tool_calls") or [])]
    writes = [c for c in calls if c["name"] in WRITES]
    assert all(c["name"] == "return_delivered_order_items" for c in writes)
    last_write = max(i for i, m in enumerate(x["messages"])
                     if any(c["name"] in WRITES for c in (m.get("tool_calls") or [])))
    after = x["messages"][last_write + 1:]
    use = [m["usage"] for m in agent if m.get("usage")]
    out.append({
        "try": x["trial"] + 1,
        "orders_opened": [c["arguments"]["order_id"].strip("#") for c in calls if c["name"] == "get_order_details"],
        "returns": [{"order": c["arguments"]["order_id"].strip("#"),
                     "items": [ITEM[i] for i in c["arguments"]["item_ids"]],
                     "refund_to": PAY[c["arguments"]["payment_method_id"]]} for c in writes],
        "agent_said": words(next(m["content"] for m in after if m["role"] == "assistant" and m.get("content"))),
        "customer_said": words(next(m["content"] for m in after if m["role"] == "user" and m.get("content"))),
        "tokens": sum(u["prompt_tokens"] + u["completion_tokens"] for u in use),
        "cost": round(x["agent_cost"], 6),
        "seconds": round(x["duration"], 1),
        "passed_the_tests_own_check": x["reward_info"]["reward"] == 1,
    })
json.dump({"agent": d["info"]["agent_info"]["llm"], "customer_played_by": d["info"]["user_info"]["llm"],
           "day": min(x["start_time"] for x in d["simulations"] if x["task_id"] == "14")[:10],
           "tries": out}, sys.stdout, indent=1, ensure_ascii=False)
