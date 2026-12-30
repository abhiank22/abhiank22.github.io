'use strict';
const planStages=['Researching','Preparing','Submitted','Decision received','Not pursuing'];
function cleanPlanState(raw,known){
 const result={};
 for(const id of known){
  const row=raw?.[id];
  if(!row||typeof row!=='object')continue;
  const stage=planStages.includes(row.stage)?row.stage:'Researching';
  const checked=typeof row.checked==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(row.checked)&&Number.isFinite(Date.parse(row.checked))&&new Date(row.checked).toISOString().slice(0,10)===row.checked?row.checked:null;
  result[id]={stage,checked};
 }
 return result;
}
function planPriority(p,r,record,remaining){
 if(r.rank>=4)return r.why;
 if(p.inferredYear)return 'Confirm the application year with the provider.';
 if(r.rank===1)return 'Check the published opening date before starting.';
 if(!record.checked)return 'Open the provider page and verify the current requirements.';
 if(remaining.length)return remaining[0];
 if(!p.deadline)return 'Confirm the current intake and any application cutoff.';
 return 'Confirm the cutoff time before submitting directly to the provider.';
}
function planRows(programList,savedIds,profile,completed,records,assessFn,now=new Date()){
 const clean=cleanPlanState(records,programList.map(p=>p.id));
 return programList.filter(p=>savedIds.has(p.id)).map(p=>{
  const record=clean[p.id]||{stage:'Researching',checked:null};
  const r=assessFn(p,profile,now);
  const remaining=p.checks.filter((_,i)=>!completed.has(p.id+i));
  const done=p.checks.length-remaining.length;
  const priority=planPriority(p,r,record,remaining);
  const today=new Intl.DateTimeFormat('sv-SE',{timeZone:p.zone||'America/New_York'}).format(now);
  const days=p.deadline&&!p.inferredYear?Math.round((Date.parse(p.deadline)-Date.parse(today))/86400000):null;
  const due=days===null?'Verify cycle':days<0?'Past cycle':days===0?'Due today':days===1?'Due tomorrow':days+' days left';
  const needsReview=r.rank>=4||r.rank===1||!record.checked||done!==p.checks.length;
  const inactive=['Submitted','Decision received','Not pursuing'].includes(record.stage);
  const dateKey=p.deadline&&!p.inferredYear&&r.rank<5?p.deadline:'9999-12-31';
  return {p,...r,...record,done,priority,due,remaining,total:p.checks.length,needsReview,inactive,dateKey};
 }).sort((a,b)=>Number(a.inactive)-Number(b.inactive)||Number(a.rank>=4)-Number(b.rank>=4)||a.dateKey.localeCompare(b.dateKey)||a.rank-b.rank||a.p.name.localeCompare(b.p.name));
}
function planCSV(rows){
 const q=x=>'"'+String(x??'').replaceAll('"','""')+'"';
 return [['Program','Provider','Funding type','Award','Award unit','Published deadline','Profile fit','Manual application status','Checklist items checked','Checklist items total','User source checked date','Official program page','Suggested next step','Deadline status','First open check','Remaining checklist'],...rows.map(r=>[r.p.name,r.p.org,r.p.type,r.p.award,r.p.unit,r.p.inferredYear?'Unconfirmed':r.p.deadline||'',r.fit,r.stage,r.done,r.total,r.checked||'',r.p.url,r.p.next,r.due,r.inactive?r.stage:r.priority,r.remaining.join(" | ")])].map(row=>row.map(q).join(',')).join('\r\n')+'\r\n';
}
if(typeof module!=='undefined')module.exports={planStages,cleanPlanState,planRows,planCSV};
