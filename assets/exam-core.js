export function remaining(deadline,now=Date.now()){return Math.max(0,Math.ceil((deadline-now)/1000))}
export function formatTime(s){return [Math.floor(s/60),s%60].map(x=>String(x).padStart(2,"0")).join(":")}
export function normalize(v){return String(v??"").normalize("NFC").trim().replace(/[‘’]/g,"'").replace(/\s+/g," ").toLowerCase()}
export function correct(q,a){return q.type==="choice"?Number.isInteger(a)&&a===q.correct:typeof a==="string"&&a.trim()!==""&&q.answers.some(v=>normalize(v)===normalize(a))}
export function score(exam,answers){const rows=exam.groups.filter(g=>g.section!=="writing").map(g=>({id:g.id,section:g.section,points:g.items.filter(q=>correct(q,answers[q.id])).length,max:g.items.length}));return {rows,points:rows.reduce((s,r)=>s+r.points,0),max:rows.reduce((s,r)=>s+r.max,0)}}
