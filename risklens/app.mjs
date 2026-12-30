import {saveEvidence} from './evidence.mjs';
import {retrieve as chatSearch} from './chat-search.mjs';
import {documents,retrieve,evaluate} from './hybrid.mjs';
import {generate} from './draft.mjs';
import {brief} from './brief.mjs';
const $=s=>document.querySelector(s);
const localEdition=location.origin==='http://127.0.0.1:8787';
const paths={book:'M12 6Q6 3 2 5V20Q6 18 12 21Q18 18 22 20V5Q17 3 12 6V21',chat:'M5 4H19Q22 4 22 7V16Q22 19 19 19H9L3 22V7Q3 4 5 4Z M8 10H17M8 14H14',bars:'M4 19V12M10 19V5M16 19V9M22 19V3',file:'M5 3H14L20 9V21H5Z M14 3V9H20 M9 13H16M9 17H14',search:'M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10 M15 15L21 21',plus:'M5 12H19 M12 5V19',down:'M6 9L12 15L18 9',bank:'M2 8L12 3L22 8Z M5 11V17M10 11V17M14 11V17M19 11V17 M2 21H22',check:'M12 2L21 6V12Q20 19 12 22Q4 19 3 12V6Z M8 12L11 15L16 9',layers:'M12 3L22 8L12 13L2 8Z M2 12L12 17L22 12 M2 16L12 21L22 16',menu:'M3 5H21M3 12H21M3 19H21'};
function icon(k){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+(k==='lens'?'<circle cx="11" cy="11" r="9" stroke="#80b1ff" stroke-width="2.3"/><path d="M6 12L10 8L13 13L17 9M18 18L22 22" stroke="white" stroke-width="2.1"/>':'<path d="'+paths[k]+'"/>')+'</svg>'}
document.querySelectorAll('i').forEach(i=>i.innerHTML=icon(i.dataset.i));
const sources=[['F','Revised Guidance on Model Risk Management','Federal Reserve · SR 26-2 · 2026','bank'],['G','Generative Artificial Intelligence Profile','NIST · AI 600-1 · 2024','layers'],['R','AI Risk Management Framework 1.0','NIST · AI 100-1 · 2023','book']];
const examples=[['bank','Does SR 26-2 cover generative AI?'],['check','How should we verify AI-generated citations?'],['layers','What are the four core functions of the AI RMF?']];
const area=$('textarea'),scope=$('#scope'),out=$('#answer');
let historyRows=[],current,token=0,controller;
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function wave(){let c=$('#wave'),w=c.clientWidth,h=c.clientHeight;if(!w)return;c.width=w*2;c.height=h*2;let ctx=c.getContext('2d');ctx.scale(2,2);let g=ctx.createLinearGradient(0,0,w,0);g.addColorStop(0,'#609bff00');g.addColorStop(.36,'#5591ee42');g.addColorStop(.73,'#2362d7a5');g.addColorStop(1,'#4483f090');ctx.strokeStyle=g;ctx.lineWidth=.85;
for(let i=0;i<58;i++){let f=i/57;ctx.beginPath();ctx.moveTo(0,h*(.5+f*.5));ctx.bezierCurveTo(w*.39,h*(.24+f*.43),w*.48,h*(1.05-f*.8),w*.71,h*(.42-f*.29));ctx.bezierCurveTo(w*.86,h*(.015-f*.21),w*.98,h*(.15+f*.58),w*1.22,h*(.13+f*.3));ctx.stroke()}}
window.addEventListener('resize',wave);
function card(d){return '<article><h3>'+d.title+'</h3><small class="meta">'+d.id+' · '+d.section+'</small><p>'+d.text+'</p><a href="'+d.url+'" target="_blank" rel="noopener noreferrer">Open original PDF</a></article>'}
for(const [id,name,meta,k] of sources){
let list=documents.filter(d=>d.id.startsWith(id));
let b=document.createElement('button');b.className='doc '+id;b.innerHTML='<i>'+icon(k)+'</i><span>'+name+'<small>'+meta+'</small></span><span>'+list.length+' summaries</span>';b.onclick=()=>location.hash='sources-'+id;$('#shelf').append(b);
$('#catalog').insertAdjacentHTML('beforeend','<div id="sources-'+id+'"><h2>'+name+'</h2><small>'+meta+'</small>'+list.map(card).join('')+'</div>')}
for(let [k,q] of examples){let b=document.createElement('button');b.innerHTML='<i>'+icon(k)+'</i>'+q;b.onclick=()=>ask(q,scope.value);$('#suggest').append(b)}
function cancel(){token++;controller?.abort()}
function reset(){cancel();out.innerHTML='';area.value='';scope.value='all';$('#start').hidden=false;current=null}
function showHistory(){$('#clear').hidden=!historyRows.length;$('.history').hidden=!historyRows.length;$('#recent').replaceChildren();for(let item of historyRows){let b=document.createElement('button');b.textContent=item.q;b.title=item.q;b.onclick=()=>{location.hash='research';ask(item.q,item.scope);window.scrollTo(0,0)};$('#recent').append(b)}}
$('#clear').onclick=()=>{historyRows=[];showHistory();reset();setMenu(false)};
$('#fresh').onclick=()=>{location.hash='research';setMenu(false);reset();requestAnimationFrame(()=>area.focus());window.scrollTo(0,0)};
$('form').onsubmit=e=>{e.preventDefault();if(area.value.trim())ask(area.value.trim(),scope.value);else area.focus()};
area.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();$('form').requestSubmit()}};
function ask(q,s){
 cancel();const serial=token;current={q,scope:s};scope.value=s;area.value=q;$('#start').hidden=true;
 historyRows=[current,...historyRows.filter(x=>x.q!==q||x.scope!==s)].slice(0,6);showHistory();
 const r=chatSearch(q,s);
 out.innerHTML='<div class="row"><h2>'+(r.hits.length?'Research results':'Insufficient evidence')+'</h2></div>';
 if(!r.hits.length){out.insertAdjacentHTML('beforeend','<article><p>'+r.reason+'</p><a href="#sources">Browse available topics</a></article>');return}
 const lead=r.hits[0];
 out.insertAdjacentHTML('beforeend','<p class="asked">“'+esc(q)+'”</p><div class="reading"><div class="row"><b>' + esc(lead.title) + '</b><a target="_blank" rel="noopener noreferrer" href="'+lead.url+'">'+lead.id+' · Open PDF</a></div><p>'+esc(lead.text)+'</p><small>'+esc(lead.section)+'</small><div id="generate" class="gen"></div></div>');
 const follow=document.createElement('button');
 follow.textContent='Continue in chat';follow.className='continue';
 follow.onclick=()=>window.dispatchEvent(new Event('start-research-chat'));
 const download=document.createElement('button');
 download.className='continue export-evidence';download.textContent='Download evidence ('+r.hits.length+')';
 download.title='Save the matching library summaries and page links as Markdown';
 download.onclick=()=>saveEvidence(r.hits.map(h=>h.id));
 out.querySelector('.reading').append(follow,download);
 follow.hidden=$('#ask-chat').hidden;
 if(follow.hidden)window.addEventListener('research-chat-ready',()=>{follow.hidden=false},{once:true});
 if(r.hits.length>1)out.insertAdjacentHTML('beforeend','<h2>Other matching summaries</h2>'+r.hits.slice(1).map(card).join(''));
 if(r.pages.length)out.insertAdjacentHTML('beforeend','<details class="trace"><summary>Explore related PDF pages</summary>'+r.pages.map(p=>'<div><a target="_blank" rel="noopener noreferrer" href="'+p.url+'">'+p.source+' · PDF p. '+p.page+'</a><small>'+esc(p.terms.join(' · '))+'</small></div>').join('')+'</details>');
 setupAI(q,r.hits,serial)
}
async function setupAI(q,hits,serial){
 const box=$('#generate');box.replaceChildren();

 let state;try{state=await globalThis.LanguageModel?.availability()}catch{}
 if(serial!==token)return;
 if(!['available','downloadable','downloading'].includes(state)){box.hidden=true;return}
 box.innerHTML='<button id="generateBtn">'+(state==='available'?'Draft cited answer':'Enable AI and draft answer')+'</button>'+(state==='available'?'':'<p><small>Chrome may download a large model. Use an unmetered connection.</small></p>');
 $('#generateBtn').onclick=async()=>{
  controller=new AbortController();const signal=controller.signal;
  box.innerHTML='<button id="stop">Cancel</button> <small id="progress">Preparing model…</small>';$('#stop').onclick=()=>controller.abort();
  try{
   const response=await generate(LanguageModel,q,hits,signal,msg=>{if(serial===token&&$('#progress'))$('#progress').textContent=msg});
   if(serial!==token)return;
   showDraft(box,response,hits,q,'Chrome Gemini Nano');
  }catch{if(serial===token){box.innerHTML='<small>'+(signal.aborted?'Generation canceled.':'Unable to generate a supported draft on this device.')+'</small> <button id="retry">Retry</button>';$('#retry').onclick=()=>setupAI(q,hits,serial)}}
 }
}
function showDraft(box,response,hits,q,provider){
 box.innerHTML='<b>'+provider+' draft</b>';
 if(!response.claims){const message=response.status==='model-abstained'?'The model declined to draft an answer. Review the evidence directly.':response.status==='model-rejected'?'Draft rejected by structural or content checks. Review the evidence directly.':'Draft withheld. Review the evidence directly.';box.insertAdjacentHTML('beforeend','<p>'+message+'</p>');const btn=document.createElement('button');btn.textContent='Export test outcome';btn.onclick=()=>saveJSON({question:q,provider,status:response.status??'withheld',model:response.model??null,digest:response.digest??null,inference:response.inference,total:response.total,sourceIds:hits.map(h=>h.id),recorded:new Date().toISOString()},'RiskLens-draft-review.json');box.append(btn);return}
 for(const c of response.claims)box.insertAdjacentHTML('beforeend','<p>'+esc(c.sentence)+' <a target="_blank" rel="noopener noreferrer" href="'+hits.find(x=>x.id===c.id).url+'">['+c.id+']</a></p>');
 box.insertAdjacentHTML('beforeend','<details class="draftreview"><summary>Review and export this draft</summary></details>');
 const panel=box.querySelector('.draftreview');
 response.claims.forEach((claim,i)=>{
  const div=document.createElement('div');div.innerHTML='<label for="rating-'+i+'">Claim '+(i+1)+' · '+claim.id+'</label><p>'+esc(claim.sentence)+'</p><select id="rating-'+i+'" aria-label="Claim '+(i+1)+' rating"><option value="unreviewed">Not reviewed</option><option value="supported">Supported by cited page</option><option value="unsupported">Unsupported / incorrect</option><option value="uncertain">Uncertain</option></select>';panel.append(div);
 });
 const b=document.createElement('button');b.textContent='Export review';b.onclick=()=>{
 const claims=response.claims.map((c,i)=>({...c,sourceUrl:hits.find(h=>h.id===c.id).url,review:panel.querySelector('#rating-'+i).value}));
 saveJSON({question:q,provider,claims,model:response.model??null,digest:response.digest??null,inference:response.inference,total:response.total,reviewed:claims.every(c=>c.review!=='unreviewed'),recorded:new Date().toISOString()},'RiskLens-draft-review.json');
 };panel.append(b)
}
function saveJSON(value,name){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(value,null,2)],{type:'application/json'}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
async function loadEvaluation(){
 $('#scores').textContent='Loading evaluations…';
 try{const mod=await import('./evaluation.mjs');mod.run()}
 catch{$('#scores').textContent='Could not load this evaluation. Select Run to retry.';$('#run').onclick=loadEvaluation}
}
$('#prd').innerHTML=brief;function setMenu(open){
 $('aside').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',String(open))
}
$('#menu').onclick=()=>{setMenu(!$('aside').classList.contains('open'));if($('aside').classList.contains('open'))$('nav a').focus()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('aside').classList.contains('open')){setMenu(false);$('#menu').focus()}});
document.addEventListener('click',e=>{if(!e.target.closest('aside,#menu')||e.target.closest('#recent button'))setMenu(false)});

function route(){let path=location.hash.slice(1),id=path.split('-')[0];if(!['research','sources','eval','brief','architecture'].includes(id))id='research';document.querySelectorAll('section').forEach(s=>s.hidden=s.id!==id);document.querySelectorAll('nav a').forEach(a=>{let on=a.hash==='#'+id;a.classList.toggle('active',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});$('#page').textContent=({research:'Research',sources:'Sources',architecture:'Architecture',brief:'Product brief',eval:'Evaluations'})[id];document.title='RiskLens AI · '+$('#page').textContent;setMenu(false);if(id==='eval')loadEvaluation();if(id==='research')wave();window.scrollTo(0,0);if(/^sources-[FGR]$/.test(path))document.getElementById(path).scrollIntoView()}
area.disabled=false;$('form .primary').disabled=false;$('#boot').remove();
window.onhashchange=route;document.querySelector('nav').onclick=()=>setMenu(false);showHistory();route()

area.addEventListener('input',()=>{if(current){cancel();out.replaceChildren();current=null;$('#start').hidden=false}});
scope.onchange=()=>{if(area.value.trim())ask(area.value.trim(),scope.value)};
// Public walkthrough
if(location.hash==='#vendor')ask('How should a bank review a vendor model?','all');
