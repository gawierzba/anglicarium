export function remaining(deadline,now=Date.now()){return Math.max(0,Math.ceil((deadline-now)/1000))}
export function formatTime(s){return [Math.floor(s/60),s%60].map(x=>String(x).padStart(2,"0")).join(":")}
export function normalize(v){return String(v??"").normalize("NFC").trim().replace(/[‘’]/g,"'").replace(/\s+/g," ").toLowerCase()}
export function correct(q,a){return q.type==="choice"?Number.isInteger(a)&&a===q.correct:typeof a==="string"&&a.trim()!==""&&q.answers.some(v=>normalize(v)===normalize(a))}
export function score(exam,answers){const rows=exam.groups.filter(g=>g.section!=="writing").map(g=>({id:g.id,section:g.section,points:g.items.filter(q=>correct(q,answers[q.id])).length,max:g.items.length}));return {rows,points:rows.reduce((s,r)=>s+r.points,0),max:rows.reduce((s,r)=>s+r.max,0)}}

export function writingLimits(words,content){return words===0?[0,0,0,0]:[4,...Array(3).fill(words<40||content===0?0:content===1?1:2)]}
export function countWords(s){return String(s??"").trim().split(/\s+/).filter(w=>/[\p{L}\p{N}]/u.test(w)&&w!=="XYZ").length}

export function attemptKey(id){return "anglicarium.exam."+id+".v1"}
export function summaryOf(e,s,a){if(!s.finished)return null;const arr=s.writingScores;const w=Array.isArray(arr)&&arr.length===4&&arr.every((v,i)=>v!==""&&v!=null&&Number.isInteger(Number(v))&&Number(v)>=0&&Number(v)<=[4,2,2,2][i])?arr.reduce((x,v)=>x+Number(v),0):null;return{id:e.id+"-"+(s.attemptId||s.deadline),paper:e.id,finishedAt:s.finishedAt||s.deadline,automatic:a.points,writing:w,total:w===null?null:a.points+w}}
export function mergeHistory(a,e){return e?[...a.filter(x=>x.id!==e.id),e].sort((a,b)=>b.finishedAt-a.finishedAt).slice(0,100):a}
