'use strict';
let wfSerial=0,wfAbort,wfResult=null,wfProfileKey='';
const wfLocal=location.origin==='http://127.0.0.1:8790';
const wfEsc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function updateWorkflowProfile(){
 $('#workflowProfile').textContent=Object.values(profile).join(' · ');
 const next=JSON.stringify(profile);
 if(next!==wfProfileKey){wfProfileKey=next;wfSerial++;wfAbort?.abort();wfResult=null;$('#workflowResults').innerHTML='<article class="wfempty"><h2>Your matches</h2><p>Choose a funding preference and select Find matches to compare programs.</p></article>';$('#workflowRunStatus').textContent='';$('#workflowRehearse').disabled=false;$('#workflowActual').disabled=false;resetFlow()}
}
$('#workflowEdit').onclick=edit;
if(wfLocal){$('#workflowMode').hidden=false;$('#workflowFlow').hidden=false;$('#workflowActual').hidden=false;$('#workflowMode').textContent='Local mode can send the four profile fields and funding preference to your local n8n workflow. Find matches uses profile rules.'}
function resetFlow(){$('#workflowFlow').innerHTML=['Scout|Rank compatible catalog entries.','Reviewer|Review or defer each selected opportunity.','Planner|Prioritize approved verification steps.'].map(s=>{const [a,b]=s.split('|');return '<article><strong>'+a+'</strong><p>'+b+'</p></article>'}).join('')}
function showWorkflow(result){
 wfResult=result;
 const mode=result.mode==='rules-rehearsal'?'Based on your profile':result.mode==='n8n-no-model'?'Local n8n workflow · no candidates, model skipped':!result.trace[0].selected.length?'Local n8n · scout returned no picks, review and planning skipped':!result.trace[1].selected.length?'Local n8n · reviewer deferred all picks, planning skipped':'Local n8n · three model responses validated';
 const names=ids=>ids.map(id=>programs.find(p=>p.id===id)?.name||id).map(wfEsc).join(', ')||'None';
 $('#workflowFlow').innerHTML=result.trace.map(x=>'<article><strong>'+wfEsc(x.stage[0].toUpperCase()+x.stage.slice(1))+'</strong><p>'+wfEsc(x.decision)+'</p><small>'+names(x.selected)+(x.deferred?.length?'<br>Deferred: '+names(x.deferred):'')+(Number.isFinite(x.providerDurationMs)?'<br>Model reported '+x.providerDurationMs+' ms':'')+'</small></article>').join('');
 const records=result.shortlist.map(x=>{const p=programs.find(p=>p.id===x.id),fit=assess(p,profile);
 return '<article class="wfresult"><div class="row"><div><small>'+wfEsc(p.org)+'</small><h3>'+wfEsc(p.name)+'</h3></div><span class="tag">' + wfEsc(p.type) + '</span></div><p class="wfaward">'+wfEsc(p.award)+' · '+wfEsc(p.unit)+'</p><p>'+wfEsc(fit.why)+'</p><h4>Next steps</h4><ol>'+x.actions.map(a=>'<li>'+wfEsc(actionNames[a])+'</li>').join('')+'</ol><p>'+wfEsc(p.next)+'</p><a class="link" href="'+wfEsc(p.url)+'" target="_blank" rel="noopener noreferrer">Official program page</a></article>'}).join('');
 $('#workflowResults').innerHTML='<div class="wfsummary"><div><small>'+wfEsc(mode)+'</small><h2>'+result.shortlist.length+(result.shortlist.length===1?' opportunity':' opportunities')+' to review</h2></div><div class="wfsummaryactions">'+(result.shortlist.length?'<button class="primary" id="workflowSave">Save shortlist to plan</button>':'')+'<button class="secondary" id="workflowExport" '+(wfLocal?'':'hidden')+'>Export results</button></div></div>'+(!records?'<article class="wfempty"><h3>No matches yet</h3><p>Try All opportunities or update your founder profile.</p></article>':records)+'<details class="wfexcluded"><summary>Why other programs didn’t match ('+result.excluded.length+')</summary>'+(result.excluded.length?result.excluded.map(x=>'<div><b>'+wfEsc(programs.find(p=>p.id===x.id)?.name)+'</b><p>'+wfEsc(x.reason)+'</p></div>').join(''):'<p>No programs excluded by the profile rules.</p>')+'</details>';
 if($('#workflowSave'))$('#workflowSave').onclick=()=>{for(const item of result.shortlist)saved.add(item.id);persist();switchTab('Plan');notice('Shortlist saved to application plan')};
 $('#workflowExport').onclick=()=>{const a=document.createElement('a');const url=URL.createObjectURL(new Blob([JSON.stringify(result,null,2)],{type:'application/json'}));a.href=url;a.download='SeedScout-'+result.mode+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
}
async function runWorkflow(live){
 const id=++wfSerial;wfAbort?.abort();wfAbort=new AbortController();const input={profile:{...profile},goal:$('#workflowGoal').value};
 $('#workflowRehearse').disabled=$('#workflowActual').disabled=true;$('#workflowRunStatus').textContent=live?'Waiting for local n8n and model (up to several minutes)…':'Checking programs…';
 try{
  let result;
  if(live){const response=await fetch('/api/workflow',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(input),signal:wfAbort.signal});const payload=await response.json();if(!response.ok)throw Error(payload.error||'Local workflow unavailable.');result=validateResult(payload,input)}
  else result=rehearsal(input);
  if(id!==wfSerial)return;showWorkflow(result);$('#workflowRunStatus').textContent='';
 }catch(e){if(id===wfSerial){wfResult=null;resetFlow();$('#workflowResults').innerHTML='<article class="wfempty"><h3>Run not completed</h3><p>Check your connection to the local workflow or select Find matches.</p></article>';$('#workflowRunStatus').textContent=e.message||'Run failed.'}}
 finally{if(id===wfSerial)$('#workflowRehearse').disabled=$('#workflowActual').disabled=false}
}
$('#workflowRehearse').onclick=()=>runWorkflow(false);$('#workflowActual').onclick=()=>runWorkflow(true);
$('#workflowGoal').onchange=()=>{wfSerial++;wfAbort?.abort();wfResult=null;resetFlow();$('#workflowResults').innerHTML='<article class="wfempty"><h2>Your matches</h2><p>Select Find matches to see programs for your new preference.</p></article>';$('#workflowRunStatus').textContent='';$('#workflowRehearse').disabled=$('#workflowActual').disabled=false};
updateWorkflowProfile();
