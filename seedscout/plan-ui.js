'use strict';
function currentPlan(){return planRows(programs,saved,profile,progress,planRecords,assess)}
function renderPlan(){
 const rows=currentPlan();
 $('#planExport').disabled=!rows.length;
 $('#planSummary').innerHTML=[
  [rows.length,'Saved opportunities'],
  [rows.filter(r=>!r.inactive&&r.needsReview).length,'Open checks on active plans'],
  [rows.filter(r=>r.stage==='Submitted'||r.stage==='Decision received').length,'Submitted or decided']
 ].map(([n,label])=>'<div><strong>'+n+'</strong><span>'+label+'</span></div>').join('');
 $('#planCards').innerHTML=rows.length?rows.map(r=>{
  const p=r.p;
  return `<article class="card plancard"><div class="row"><div class="title"><p>${p.org}</p><h3><button data-detail="${p.id}">${p.name}</button></h3></div>${saveButton(p)}</div>
    <div class="tags">${badge(r)}<span class="tag kind">${p.type}</span></div>${stats(r)}
    <p class="plan-due">${r.inactive?r.stage:r.due}</p><div class="plandetail"><div><label class="formfield">Application status<select data-stage="${p.id}">${planStages.map(s=>'<option'+(s===r.stage?' selected':'')+'>'+s+'</option>').join('')}</select></label></div>
    <div><p class="planlabel">Requirements reviewed · ${r.done}/${r.total}</p><progress value="${r.done}" max="${r.total}" aria-label="Requirements reviewed"></progress><button class="link" data-detail="${p.id}">Open checklist</button><label class="plancheck"><input type="checkbox" data-source-check="${p.id}" ${r.checked?'checked':''}> I reviewed the official source${r.checked?' on '+date(r.checked):''}</label></div></div>
    <div class="plannext"><strong>${r.inactive?'Recorded status':r.rank>=4?'Resolve fit before proceeding':r.needsReview?'First open check':'Final verification'}</strong><p>${r.inactive?r.stage:r.priority}</p><div class="actions"><a class="primary" href="${p.url}" target="_blank" rel="noopener noreferrer">Official program page</a><button class="secondary" data-detail="${p.id}">Review details</button></div></div>
    </article>`;
 }).join(''):'<article class="wfempty"><h2>No saved programs yet</h2><p>Save a program from Discover or build a shortlist to start your plan.</p><div class="actions"><button class="primary" data-tab="Discover">Find opportunities</button><button class="secondary" data-tab="Workflow">Build a shortlist</button></div></article>';
}
$('#planCards').addEventListener('change',e=>{
 const t=e.target,id=t.dataset.stage||t.dataset.sourceCheck;
 if(!id||!saved.has(id))return;
 const r=planRecords[id]||{stage:'Researching',checked:null};
 if(t.dataset.stage&&planStages.includes(t.value))r.stage=t.value;
 if(t.dataset.sourceCheck)r.checked=t.checked?dayIn(Intl.DateTimeFormat().resolvedOptions().timeZone||'UTC',new Date()):null;
 planRecords[id]=r;persist();renderPlan();
 const selector=t.dataset.stage?'[data-stage="'+id+'"]':'[data-source-check="'+id+'"]';$(selector)?.focus({preventScroll:true});
});
$('#planExport').onclick=()=>{
 const url=URL.createObjectURL(new Blob([planCSV(currentPlan())],{type:'text/csv;charset=utf-8'}));
 const a=document.createElement('a');a.href=url;a.download='SeedScout-application-plan.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
};
