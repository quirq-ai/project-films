"""Did the jobs an agent finished use more than the jobs it failed? Reads one published run of the
test from stdin, writes one line of JSON. bills.sh feeds it every run; bills.jsonl is the result.

finished = the test's own pass mark (reward 1). failed = graded, and anything less. Tokens are the
agent's own, read and written. chance_failed_used_more: pick one failed and one finished job at
random; how often is the failed one the bigger user? (0.5 is a coin toss.) same_job_ratio: only jobs
that the agent failed in some tries and finished in others, failed over finished.
"""
import json,sys,statistics as st,collections
d=json.load(sys.stdin); run,dom=sys.argv[1],sys.argv[2]
def tk(x): return sum((m['usage'].get('prompt_tokens') or 0)+(m['usage'].get('completion_tokens') or 0) for m in x['messages'] if m['role']=='assistant' and m.get('usage'))
rows=[]; ungraded=0
for x in d['simulations']:
    r=(x.get('reward_info') or {}).get('reward')
    if r is None or not x.get('messages'): ungraded+=1; continue
    rows.append((x['task_id'],1 if r==1 else 0,tk(x),x.get('agent_cost') or 0,x['termination_reason']))
def both(rows):
    P=[r for r in rows if r[1]]; F=[r for r in rows if not r[1]]
    w=lambda i:sum(1 if f[i]>p[i] else .5 if f[i]==p[i] else 0 for f in F for p in P)/(len(F)*len(P))
    by=collections.defaultdict(lambda:([],[]))
    for r in rows: by[r[0]][0 if r[1] else 1].append(r[2])
    mix=[(st.mean(f),st.mean(p)) for p,f in by.values() if p and f]
    return dict(finished=len(P),failed=len(F),tok_fin=round(st.mean(r[2] for r in P)),tok_fail=round(st.mean(r[2] for r in F)),
      cost_fin=round(st.mean(r[3] for r in P),4),cost_fail=round(st.mean(r[3] for r in F),4),
      med_tok_fin=round(st.median(r[2] for r in P)),med_tok_fail=round(st.median(r[2] for r in F)),
      chance_failed_used_more=round(w(2),3),same_job_ratio=round(sum(a for a,_ in mix)/sum(b for _,b in mix),3) if mix else None,same_job_n=len(mix),total_cost=round(sum(r[3] for r in rows),2))
out={'run':run,'domain':dom,'agent':d['info']['agent_info']['llm'],'sims':len(d['simulations']),'ungraded':ungraded,'all':both(rows)}
clean=[r for r in rows if r[4]!='infrastructure_error' and r[2]>0]
if len(clean)!=len(rows): out['without_machine_errors']=both(clean)
print(json.dumps(out))
