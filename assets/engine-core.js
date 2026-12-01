export function normalize(s,policy="exact"){let v=String(s??"").normalize("NFC").replace(/[‘’]/g,"'").trim().replace(/\s+/g," ").toLowerCase();if(policy==="dictation")v=v.replace(/[.!?]$/,"").trim();return v;}

export function checkAnswer(q,a){if(q.type==="choice"||q.type==="dialogue")return q.correct===a;if(q.type==="order")return Array.isArray(a)&&q.tokens.length===a.length&&a.every((v,i)=>v===q.correctOrder[i]);return typeof a==="string"&&q.answers.some(v=>normalize(v,q.type==="dictation"?"dictation":"exact")===normalize(a,q.type==="dictation"?"dictation":"exact"));}

export function recordAttempt(old,ok,now=Date.now()){const early=ok&&old?.lastCorrect&&Number.isFinite(old.due)&&old.due>now;const streak=ok?(early?Math.max(1,old.streak||1):(old?.streak||0)+1):0;const days=ok?[1,3,7,14,30][Math.min(streak-1,4)]:0;return{attempts:(old?.attempts||0)+1,correct:(old?.correct||0)+(ok?1:0),streak,lastCorrect:ok,last:now,due:early?old.due:now+(ok?days*86400000:600000)}}

export function reviewItems(questions,records,now=Date.now()){return questions.filter(q=>records[q.id]&&records[q.id].due<=now).sort((a,b)=>records[a.id].due-records[b.id].due);}
