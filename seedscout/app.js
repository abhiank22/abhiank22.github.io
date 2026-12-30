'use strict';
const $=s=>document.querySelector(s);
const paths={
  bookmark:'M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4z',
  compass:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M16 8l-2 6-6 2 2-6z',
  calendar:'M4 5h16v16H4z M8 3v4m8-4v4M4 10h16M8 14h2m4 0h2M8 17h2',
  help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M9 9a3 3 0 1 1 4 3c-1 .5-1 1-1 2m0 3h.01',
  filter:'M3 7h4m4 0h10M3 17h10m4 0h4M7 5h4v4H7zM13 15h4v4h-4z',
  search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0 M16 16l6 6',
  shield:'M12 2l8 3v6q0 7-8 11-8-4-8-11V5zM8.5 11l2.5 2.5 5-5',
  school:'M2 9l10-6 10 6H2zm3 3v6m5-6v6m4-6v6m5-6v6M2 21h20',
  pen:'M4 16L17 3l4 4L8 20l-5 1zM14 6l4 4',
  money:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M15 8h-4a2 2 0 1 0 0 4h2a2 2 0 1 1 0 4H9m3-10v12',
  check:'M4 12l5 5L20 6',close:'M6 6l12 12M6 18L18 6',
  external:'M14 4h6v6m0-6L10 14m0-9H4v15h15v-6'
};
function icon(key,size=18,fill=false){
  return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="'+(fill?'currentColor':'none')+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[key]+'"/></svg>';
}
document.querySelectorAll('[data-icon]').forEach(b=>b.insertAdjacentHTML('afterbegin',icon(b.dataset.icon)));
$('#magnify').innerHTML=icon('search',20);
const modal=$('#modal'), key='seedscout.v1';
let profile={...defaults}, saved=new Set(), progress=new Set(), tab='Discover', timer, planRecords={};
const warn=()=>$('#warning').textContent='Browser storage unavailable. Changes will only last until this page closes.';
try{
  const data=JSON.parse(localStorage.getItem(key)||'{}');
  for(const [k,values] of Object.entries(fields)) if(values.includes(data?.profile?.[k])) profile[k]=data.profile[k];
  saved=new Set(programs.filter(p=>data?.saved?.includes(p.id)).map(p=>p.id));
  planRecords=cleanPlanState(data?.planRecords,programs.map(p=>p.id));
  progress=new Set(Array.isArray(data?.progress)?data.progress:[]);
}catch{warn()}
function persist(){
  try{localStorage.setItem(key,JSON.stringify({profile,saved:[...saved],progress:[...progress],planRecords}))}catch{warn()}
}
function notice(msg){
  $('#toast').textContent=msg;
  clearTimeout(timer);
  timer=setTimeout(()=>$('#toast').textContent='',2400);
}
function date(d){
  return new Date(d+'T12:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'});
}
const groups={
  'Profile fit':['Likely fit','Coming soon','Check fit','Missing criteria','Past cycle'],
  'Funding type':['Grant','Competition','Program','Fellowship'],
  'Availability':['Duke only','Across campuses']
};
const selected=Object.keys(groups).map(()=>new Set());
const facet=(r,i)=>[r.fit,r.p.type,r.p.campus?'Duke only':'Across campuses'][i];
const match=(r,except)=>selected.every((s,i)=>i===except||!s.size||s.has(facet(r,i)));
function reset(){
  selected.forEach(s=>s.clear());
  $('#hideBlocked').checked=false;
  $('#query').value='';
  $('#sort').value=tab==='Deadlines'?'date':'fit';
  render();
}
function switchTab(t){
  tab=t;
  const heading={Discover:['Find startup funding','See which programs fit your venture and what to do next.'],Saved:['Saved programs','Compare your picks or open Plan to track each application.'],Deadlines:['Upcoming deadlines','Browse programs with confirmed dates across the catalog.']}[t];
  if(heading){$('#discoverHero h1').textContent=heading[0];$('#discoverHero p').textContent=heading[1]}
  document.title='SeedScout · '+(t==='Workflow'?'Shortlist':t);
  window.scrollTo(0,0);
  $('#workflowView').hidden=t!=='Workflow';$('#planView').hidden=t!=='Plan';$('#discoverHero').hidden=['Workflow','Plan'].includes(t);$('#discoverLayout').hidden=['Workflow','Plan'].includes(t);
  document.querySelectorAll('nav button').forEach(b=>b.dataset.tab===t?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
  if(t==='Workflow'){if(typeof updateWorkflowProfile==='function')updateWorkflowProfile();return}
  if(t==='Plan'){render();return}
  reset();
}
function saveButton(p){
  const yes=saved.has(p.id);
  return `<button data-save="${p.id}" class="save" aria-pressed="${yes}" aria-label="${yes?'Unsave':'Save'} ${p.name}">${icon('bookmark',20,yes)}</button>`;
}
const badge=r=>`<span class="tag r${r.rank}">${r.rank===0?icon('check',15):''}${r.fit}</span>`;
function timing(r){
  const p=r.p;
  if(p.inferredYear)return 'Jan 6 – Feb 19 · Verify year';
  if(p.opens && dayIn(p.zone,new Date())<p.opens)return 'Opens '+date(p.opens)+' · Due '+date(p.deadline);
  if(p.deadline)return (r.rank===5?'Closed ':'Due ')+date(p.deadline)+(p.time?' · '+p.time:'');
  return p.timing;
}
function stats(r){
  return `<div class="stats"><span>${icon('money')}<strong>${r.p.award}</strong> ${r.p.unit}</span><span>${icon('calendar')}${timing(r)}</span></div>`;
}
function card(r){
  const {p}=r;
  const done=p.checks.filter((_,i)=>progress.has(p.id+i)).length;
  return `<article class="card"><div class="row"><div aria-hidden="true" class="mark" style="--color:${p.color}">${p.mark}</div>
    <div class="title"><p>${p.org}</p><h3><button data-detail="${p.id}">${p.name}</button></h3></div>${saveButton(p)}</div>
    ${stats(r)}<p class="why">${r.why}</p>
    ${r.shared.length?'<p class="matched">Matched words · '+r.shared.slice(0,6).join(', ')+'</p>':''}<div class="foot"><div class="tags">${badge(r)}<span class="tag kind">${p.type}</span>${done?'<span class="tag">'+done+'/'+p.checks.length+' checked</span>':''}</div>
    <button class="more" data-detail="${p.id}">View details</button></div></article>`;
}
function render(){
  $('#count').textContent=saved.size;
  if(tab==='Plan'){if(typeof renderPlan==='function')renderPlan();return}
  if(tab==='Workflow'){if(typeof updateWorkflowProfile==='function')updateWorkflowProfile();return}
  const focus=document.activeElement?.dataset?.filter;
  $('#edit').innerHTML=icon('school')+'<b>'+profile.school+'</b><i></i><span class="degree">'+profile.degree+'</span><i></i>'+profile.team+'<i></i>'+profile.stage+'<span class="edit">'+icon('pen',15)+' Edit</span>';
  const q=$('#query').value.trim().toLowerCase();
  const candidates=programs.map(p=>({p,...assess(p,profile)})).filter(r=>{
    if(tab==='Saved'&&!saved.has(r.p.id))return false;
    if(tab==='Deadlines'&&(!r.p.deadline||r.p.inferredYear||r.rank===5))return false;
    return true;
  });
  const rows=rankPrograms(candidates,q,$('#hideBlocked').checked);
  $('#filters').innerHTML=Object.entries(groups).map(([name,values],i)=>
    '<fieldset><legend>'+name+'</legend>'+values.map((v,j)=>{
      const num=rows.filter(r=>match(r,i)&&facet(r,i)===v).length;
      return `<label><input type="checkbox" data-filter="${i}-${j}" value="${v}" ${selected[i].has(v)?'checked':''}>${v}<small>${num}</small></label>`;
    }).join('')+'</fieldset>').join('');
  if(focus) $('[data-filter="'+focus+'"]')?.focus({preventScroll:true});
  const items=rows.filter(r=>match(r));
  const order=$('#sort').value;
  if(order==='date'){
    const dateKey=r=>r.rank===5?'zz':r.p.inferredYear?'z':r.p.deadline||'z';
    items.sort((a,b)=>dateKey(a).localeCompare(dateKey(b)));
  }
  if(order==='name')items.sort((a,b)=>a.p.name.localeCompare(b.p.name));
  const n=items.length;
  $('#total').textContent=n+' '+(tab==='Discover'?(n===1?'opportunity':'opportunities'):(tab==='Saved'?'saved program':'upcoming deadline')+(n===1?'':'s'));
  const needSave=tab==='Saved'&&!saved.size;
  $('#cards').innerHTML=items.map(card).join('')||`<div class="empty"><h3>${needSave?'Save your first program':'No matching programs'}</h3><p>${needSave?'Select the bookmark on any program to save it here.':'Try another search or view the full catalog.'}</p><button class="secondary" id="all">Explore all programs</button></div>`;
  if($('#all'))$('#all').onclick=()=>switchTab('Discover');
}
function dialog(title,html){
  modal.innerHTML=`<div class="row"><h2 id="dialogTitle">${title}</h2><button class="close" aria-label="Close">${icon('close',20)}</button></div>${html}`;
  $('.close').onclick=()=>modal.close();
  if(!modal.open)modal.showModal();
  modal.scrollTop=0;
}
function edit(){
  const labels=['University','Degree level','Student team size','Venture stage'];
  dialog('Founder profile',`<p>Your choices change the order and fit notes. Saved programs stay on this device.</p><form id="profileForm">${Object.entries(fields).map(([k,options],i)=>
    '<label class="formfield">'+labels[i]+'<select name="'+k+'">'+options.map(v=>'<option '+(profile[k]===v?'selected':'')+'>'+v+'</option>').join('')+'</select></label>').join('')}
    <div class="actions"><button class="primary">Update matches</button><button type="button" class="secondary" id="cancel">Cancel</button></div></form>`);
  $('#cancel').onclick=()=>modal.close();
  $('#profileForm').onsubmit=e=>{
    e.preventDefault();
    const next=Object.fromEntries(new FormData(e.target));
    const changed=Object.keys(fields).some(k=>profile[k]!==next[k]);
    if(changed&&(progress.size||Object.values(planRecords).some(r=>r.checked))&&!confirm('Changing your profile clears your checklist and source checks. Continue?'))return;
    if(changed){progress.clear(); for(const r of Object.values(planRecords))r.checked=null;}
    profile=next;persist();modal.close();reset();
    notice(changed?'Updated matches · Recheck program requirements':'Profile saved');
  };
  $('#profileForm').insertAdjacentHTML('beforeend','<p>Changing your profile resets checklist and source checks.</p>');
}
function details(id){
  const p=programs.find(a=>a.id===id);
  const r={p,...assess(p,profile)};
  const link=(href,title,cls='link')=>`<a class="${cls}" href="${href}" target="_blank" rel="noopener noreferrer">${title}${icon('external',16)}</a>`;
  dialog(p.name,`<div class="tags">${badge(r)}<span class="tag">${p.type}</span>${saveButton(p)}</div>${stats(r)}
    <p>${r.why}</p><p>${p.about}</p>
    ${p.id==='medici'?'<p><strong>Location</strong> Grants are limited to teams based in North America. Confirm where your team is based with the fund.</p>':''}
    ${p.id==='hult'?'<p><strong>Investment terms</strong> The winning startup gives up equity. Check the agreement before comparing this prize to a grant.</p>':''}
    ${p.id==='pioneer'?'<p><strong>Before writing</strong> Read the applicant AI policy on the official guidelines page and confirm your institution’s role.</p>':''}
    ${p.id==='efest'&&profile.team==='5+ students'?'<p><strong>Check team size</strong> Up to five people may enter. Confirm the exact number on the competition team.</p>':''}

    <h3>What to confirm</h3>${p.checks.map((c,i)=>`<label class="check"><input type="checkbox" data-step="${id+i}" ${progress.has(id+i)?'checked':''}>${c}</label>`).join('')}
    <h3>Next step</h3><p>${p.next}</p>
    ${p.more?link(p.more,'Additional rules'):''}
    <div class="actions">${link(p.url,'Official program page','primary')}${p.apply?link(p.apply,'Application','secondary'):''}
    ${p.deadline&&!p.inferredYear&&r.rank!==5?'<button class="secondary" id="ics">Add deadline to calendar</button>':''}</div>
    <p>Reviewed ${date(p.reviewed||reviewed)}</p>`);
  if($('#ics'))$('#ics').onclick=()=>{
    const url=URL.createObjectURL(new Blob([calendar(p)],{type:'text/calendar;charset=utf-8'}));
    const a=document.createElement('a');a.href=url;a.download=p.id+'.ics';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
  };
}
function help(){
  dialog('How matching works',`<p>SeedScout covers selected Duke programs and opportunities available across campuses. Edit your profile to see which programs match. Use Shortlist to narrow the options and Plan to record your progress.</p>
    <h3>Search by need</h3><p>Try “prototype materials” or “community project”. Best match favors names, exact phrases and shared words, including checklist items. Word matches can include exclusions. Review each program’s rules.</p><h3>How to read the labels</h3><p>Likely fit means the basic profile looks compatible. Check fit means a program has extra conditions. Missing criteria flags a campus or team mismatch. Coming soon and Past cycle refer to published dates.</p>
    <p>Deadlines lists dated opportunities across the catalog, even if your team needs changes. Calendar events are all-day markers. Confirm the exact cutoff on the official page.</p>
    <h3>Official sources</h3><p>Each program shows when its source was last reviewed. The catalog is updated manually. Open any program for its source, suggested next step and checklist.</p>
    <p>A prize pool is shared across awards. Providers decide final eligibility.</p>
    <p><a class="link" href="/projects/seedscout/">Project documentation and results</a></p><h3>Local data</h3><p>SeedScout stores your profile, bookmarks, checklists and manual plan statuses in this browser. No account is required.</p>
    <button class="secondary" id="clear">Clear local data</button>`);
  $('#clear').onclick=()=>{if(confirm('Reset your profile and delete all saved programs, plan statuses and checklist answers?')){profile={...defaults};progress.clear();saved.clear();planRecords={};persist();modal.close();switchTab('Discover')}};
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(!b)return;
  const {save,detail,tab:t}=b.dataset;
  if(t)switchTab(t);
  if(detail)details(detail);
  if(save){
    if(saved.has(save)){
      const record=planRecords[save];
      if(record&&(record.checked||record.stage!=='Researching')&&!confirm('Remove this program from your plan and delete its application status and source review?'))return;
      saved.delete(save);delete planRecords[save]}else saved.add(save);
    persist();render();
    if(modal.open) {
      b.outerHTML=saveButton(programs.find(p=>p.id===save));
      modal.querySelector('.save').focus({preventScroll:true});
    }else{
      notice(saved.has(save)?'Saved to your plan':'Removed from saved');
      $('[data-save="'+save+'"]')?.focus({preventScroll:true});
    }
  }
});
$('#filters').onchange=e=>{
  const i=Number(e.target.dataset.filter[0]);
  if(e.target.checked)selected[i].add(e.target.value);else selected[i].delete(e.target.value);
  render();
};
modal.onchange=e=>{
  const step=e.target.dataset.step;
  if(!step)return;
  if(e.target.checked)progress.add(step);else progress.delete(step);
  persist();render();
};
$('#reset').onclick=reset;
$('#query').oninput=render;
$('#hideBlocked').onchange=render;
$('#sort').onchange=render;
$('#help').onclick=help;
$('#sources').onclick=()=>dialog('Official sources',
  '<p>Open a provider’s page to see its current terms. Dates show our last review.</p>'+
  programs.map(p=>'<p><a class="link" href="'+p.url+'" target="_blank" rel="noopener noreferrer">'+p.name+' '+icon('external',15)+'</a> · '+date(p.reviewed||reviewed)+'</p>').join(''));
$('#edit').onclick=edit;
const compact=matchMedia('(max-width:960px)');
function toggle(hide){
  $('#filters').hidden=hide;$('#filterToggle').setAttribute('aria-expanded',String(!hide));
}
$('#filterToggle').onclick=()=>toggle(!$('#filters').hidden);
compact.onchange=()=>toggle(compact.matches);
toggle(compact.matches);
switchTab('Discover');
document.addEventListener('visibilitychange',()=>{if(!document.hidden)render()});
// Public walkthrough
if(location.hash==='#pioneer')details('pioneer');
