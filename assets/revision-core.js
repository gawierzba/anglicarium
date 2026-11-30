export function bankItems(lessons){return lessons.flatMap(l=>l.questions.map(q=>({...q,module:l.module,lessonId:l.id,lessonTitle:l.title,refs:[...new Set([...(q.requirementIds||l.requirementIds),...(q.grammarIds||l.grammarIds)])]})))}

export function stats(items,records,now=Date.now()){let attempted=0,correct=0,weak=0,due=0;for(const q of items){const r=records[q.id];if(!r||!r.attempts)continue;attempted++;if(r.lastCorrect)correct++;else weak++;if(r.due<=now)due++}return{total:items.length,attempted,correct,weak,due}}

export function shuffle(items,random=Math.random){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}

export function balanced(items,limit,random=Math.random){const pools=new Map;for(const q of shuffle(items,random)){if(!pools.has(q.module))pools.set(q.module,[]);pools.get(q.module).push(q)}const out=[],seen=new Set;while(out.length<limit){let added=false;for(const pool of pools.values()){while(pool.length){const q=pool.shift();const source=q.audio||q.passage;if(source&&seen.has(source))continue;if(source)seen.add(source);out.push(q);added=true;break}if(out.length>=limit)break}if(!added)break}return out}

export function recommendations(items,records,limit=15,now=Date.now()){const due=items.filter(q=>records[q.id]?.attempts&&records[q.id].due<=now).sort((a,b)=>Number(records[a.id].lastCorrect)-Number(records[b.id].lastCorrect)||records[a.id].due-records[b.id].due);const unseen=items.filter(q=>!records[q.id]?.attempts);const result=due.slice(0,limit);if(result.length<limit)result.push(...balanced(unseen,limit-result.length));return result}

export function printable(q){return !q.audio&&!q.transcript&&["choice","text","order","dialogue"].includes(q.type)}

export function selectWorksheet(items,module,limit){return balanced(items.filter(q=>printable(q)&&(module==="all"||q.module===module)),limit)}
