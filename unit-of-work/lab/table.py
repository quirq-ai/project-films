"""Makes bills.txt from bills.jsonl: what finished and failed tries used, run by run.   python3 table.py > bills.txt"""
import json, os

rows = [json.loads(l) for l in open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "bills.jsonl"))]
NAMES = {"claude-opus-5": "Claude Opus 5", "claude-fable-5": "Claude Fable 5", "gpt-5-6-sol": "GPT-5.6-sol", "grok-4-5": "Grok 4.5",
         "qwen3-8-max": "Qwen 3.8 Max", "claude-opus-4-8": "Claude Opus 4.8", "kimi-k3": "Kimi K3", "glm-5-2": "GLM-5.2", "inkling": "Inkling",
         "claude-opus-4-5": "Claude Opus 4.5", "claude-sonnet-4-5": "Claude Sonnet 4.5", "gpt-5-2": "GPT-5.2, high", "gpt-5-2-none": "GPT-5.2, none",
         "glm-5-think": "GLM-5", "qwen3.5-397b-a17b-think": "Qwen3.5", "gemini-3-flash": "Gemini 3 Flash", "gemini-3-pro": "Gemini 3 Pro"}
money = lambda v: f"${v:.2f}" if v else "-"

print("""Finished or failed: what did the agent use? Made from bills.jsonl (bills.sh, 16 Dec 2026).
Tokens and cost are averages for one try. Cost is the run's own figure, '-' where it gives none.
'same job' is failed / finished over only the jobs an agent failed in some tries and finished in others.
'share' is how much of all the tokens a run used went into tries that failed.
""")
for dom, head in (("banking_knowledge", "BANK JOBS, runs of 4 Aug 2026"), ("retail", "SHOP JOBS, runs of 26 Feb and 2 March 2026"), ("airline", "AIRLINE JOBS, the same runs")):
    print(f"=== {head}\n{'agent':18s} {'finished':>8s} {'failed':>6s} {'tokens, finished':>17s} {'failed':>10s} {'ratio':>6s} {'cost, finished':>15s} {'failed':>8s} {'same job':>9s} {'share':>6s}")
    mine = [r for r in rows if r["domain"] == dom]
    more = fin = fail = used_fin = used_fail = half = 0
    for r in mine:
        a = r["all"]
        good, bad = a["finished"] * a["tok_fin"], a["failed"] * a["tok_fail"]
        ratio, share = a["tok_fail"] / a["tok_fin"], bad / (good + bad)
        more += ratio > 1; half += share > 0.5; fin += a["finished"]; fail += a["failed"]; used_fin += good; used_fail += bad
        print(f"{NAMES[r['run'].split('_')[0]]:18s} {a['finished']:8d} {a['failed']:6d} {a['tok_fin']:17,d} {a['tok_fail']:10,d} {ratio:6.2f} "
              f"{money(a['cost_fin']):>15s} {money(a['cost_fail']):>8s} {a['same_job_ratio']:9.2f} {100*share:5.1f}%")
    print(f"a failed try used more than a finished one in {more} of {len(mine)} runs")
    print(f"{fail:,} of {fin+fail:,} graded tries failed ({100*fail/(fin+fail):.1f}%), and took {used_fail/1e9:.2f} of {(used_fin+used_fail)/1e9:.2f} billion tokens ({100*used_fail/(used_fin+used_fail):.1f}%); more than half in {half} of {len(mine)} runs\n")
