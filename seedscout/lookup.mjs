import {sources} from './sources.mjs';
const groups=[
 [/deadline|when|cutoff|due|clos|apply|application|date/i,/deadline|by (?:[a-z]+ )?\d|closes?|due|cutoff|opens?|application|20\d\d/i],
 [/eligible|eligibility|qualify|team|solo|founder/i,/eligib|must|founder|team|students?|require/i],
 [/award|amount|how much|grant|prize|fund/i,/award|prize|fund|grant|\$/i],
 [/model risk|supervis|guidance/i,/model risk|supervisory|guidance/i],
 [/generative|genai|hallucinat|citation/i,/generative|confabulat|hallucinat|citation|genai/i],
 [/framework|rmf|govern/i,/framework|rmf|govern/i],
 [/new|recent|latest|today|updated|change/i,/revised|release|announc|publish|updated|20\d\d|effective/i]
];
export function plan(kind,q,r,scope='all'){
 if(r.noWeb||/^(hello|hi|help|hey|start|what can you do)[?!. ]*$/i.test(q))return [];
 const ids=(r.cards||[]).map(c=>c.id);
 const unique=a=>[...new Set(a)].filter(k=>Object.hasOwn(sources,k)).slice(0,3);
 if(r.liveIds)return unique(r.liveIds);
 if(kind==='seed'){
  if(/venturewell.{0,24}(?:opportunities|news|other programs)|beyond the catalog|new (?:grants|funding|opportunities)|latest (?:grants|funding|opportunities)/i.test(q))return unique(['events','accelerators','duke']);
  if(/startup sprint/i.test(q))return unique(['duke']);
  if(ids.length){
   const dates=/deadlines?|when|cutoff|due|close|date/i.test(q);
   const urls=ids.map(id=>dates&&id==='mitcep'?'mitapply':id);
   if(ids.includes('pioneer')&&dates)urls.unshift('events');
   return unique(urls)
  }
  return /duke|competition|grants?|funding|programs?|fellowship|accelerator|startup/i.test(q)?unique(/duke/i.test(q)?['duke','showcase','launch']:['events','accelerators']):[];
 }
 if(scope!=='all')return ids.length||/risk|model|framework|guidance|nist|sr 26|updates?|\bai\b/i.test(q)?unique([scope]):[];
 let topics=[];
 if(/\bocc\b|comptroller/i.test(q))return unique(['occ','F']);
 if(/\bsec\b|securities and exchange/i.test(q))return unique(['sec']);


 if(/\bfed\b|federal reserve|supervisory|sr 26|model risk/i.test(q))topics.push('F','fednews');
 if(/\bnist\b|ai rmf|ai governance/i.test(q))topics.push('framework','R');
 if(/generative|genai/i.test(q))topics.unshift('G');
 if(!ids.length&&!topics.length&&/regulatory updates|regulator news|regulatory news/i.test(q))topics=['fednews','sec','occ'];
 return unique([...topics.slice(0,1),...ids.map(i=>i[0]),...topics.slice(1)]);
}
const months='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.toLowerCase().split(' ');
export function deadline(line,known){
 if(!known||!/deadline|applications? (?:are )?(?:closes?|due)|apply by|submit by/i.test(line))return '';
 if(/early bird|priority|extended until further notice/i.test(line))return '';
 const dates=Array.from(line.matchAll(/\b(20\d\d-\d\d-\d\d)|\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(20\d\d)\b/gi));
 if(dates.length!==1)return '';
 const [,iso,m,d,y]=dates[0],date=iso||[y,String(1+months.indexOf(m.toLowerCase())).padStart(2,'0'),d.padStart(2,'0')].join('-');
 return date===known?'The listed date also appears on the provider page.':'Possible date change. The saved deadline is '+known+'. Review the provider’s exact cutoff before planning.';
}
export function best(lines,q,id){
 const keywords=[...new Set(q.toLowerCase().match(/[a-z0-9]{3,}/g)||[])].filter(w=>!['what','the','does','how','are','for','with','from','can','and','show','this','about','that','have','when','please','find','latest','which','any','there','more','get'].includes(w));
 let bestLine='',max=0;
 if(id==='events'&&/pioneer|e.team|competitions close|deadline|cutoff|due|when/i.test(q)){
  const start=lines.findIndex(l=>/e.team program/i.test(l)&&/applications/i.test(l));
  if(start!==-1){
   const relevant=lines.slice(start+1,start+7);
   const cutoff=relevant.findIndex(l=>/apply by/i.test(l));
   if(cutoff!==-1&&!relevant.slice(0,cutoff).some(x=>/accelerator|fellowship|(?:now )?accepting applications/i.test(x)))return lines[start]+' … '+relevant[cutoff];
  }
  return '';
 }
 if(id==='events'&&/new|other|beyond|latest|opportunities/i.test(q)){
  const lead=lines.find(l=>/accepting applications|applications (?:are )?(?:open|now open)/i.test(l)&&!/e.team|^applications/i.test(l));
  if(lead){
   const after=lines.slice(lines.indexOf(lead)+1,lines.indexOf(lead)+6);
   const end=after.findIndex(x=>/apply by/i.test(x));
   return end>=0&&!after.slice(0,end).some(x=>/accepting applications|applications are open/i.test(x))?lead+' … '+after[end]:lead;
  }
 }
 if(id==='duke'&&/new|other|beyond|latest|opportunities/i.test(q))return lines.find(x=>/reopen|registration/i.test(x))||'';
 if(id==='accelerators'&&/new|other|beyond|latest|opportunities/i.test(q))return lines.find(l=>/accelerator|fellowship/i.test(l)&&/supports|offers|helps|provides|gives/i.test(l))||'';

 for(const line of lines){
  const low=line.toLowerCase();
  if(/citations?|references?/i.test(q)&&!/citations?|references?|confabulat|fabricat/i.test(line))continue;
  if(/deadlines?|due date|cutoff|when (?:is|does|do)|clos(?:e|es|ing) soon/i.test(q)&&(!/\d/.test(line)||!/deadline|due|open|close|apply|application|submit|by |accepted|through|cutoff/i.test(line)))continue;
  if(id==='sec'&&/\bai\b|model risk|artificial intelligence/i.test(q)&&!/(\bai\b|model risk|artificial intelligence)/i.test(line))continue;
  const score=keywords.reduce((v,w)=>v+(low.includes(w)?2:0),0)+groups.reduce((v,[a,b])=>v+(a.test(q)&&b.test(line)?3:0),0)
   +(/deadline|due|date|close|when|apply/i.test(q)&&/deadline|apply by|applications? (?:are )?(?:due|close)/i.test(line)&&/\d/.test(line)?10:0)
   +(/events|accelerators/.test(id)&&/grant|accelerator|competition|funding|challenge|fellowship/i.test(line)?3:0);
  const priority=score
   +(score&&/^(?:the (?:revised|office)|this document|this publication)|goal of the ai rmf/i.test(line)?3:0)
   +(/when|deadline|clos|due|date/i.test(q)&&/regular|final deadline/i.test(line)?6:0)
   -(/early bird|priority deadline/i.test(line)&&!/early bird|priority deadline/i.test(q)?7:0)
   -(/\?$/.test(line)?3:0);
  if(priority>max){bestLine=line;max=priority}
 }
 return bestLine;
}
export async function fetchSource(id,q,signal){
 if(!Object.hasOwn(sources,id))throw Error('unknown');
 const r=await fetch('https://ankola-public-sources.lushoats4.chatgpt.site/api/sources?id='+encodeURIComponent(id),{signal,cache:'no-store',referrerPolicy:'no-referrer'});
 if(!r.ok)throw Error('unavailable');
 const data=await r.json();
 if(data.id!==id||!Array.isArray(data.lines)||!Number.isFinite(Date.parse(data.checked)))throw Error('invalid');
 const excerpt=best(data.lines,q,id);
 return {excerpt,checked:data.checked,flag:deadline(excerpt,sources[id].date),cached:data.cached}
}
export function showWeb(box,ids,question,signal){
 const add=(parent,tag,text,cls='')=>{const node=document.createElement(tag);node.className=cls;node.textContent=text;parent.append(node);return node};
 const timer=new AbortController(),stop=()=>timer.abort();
 signal.addEventListener('abort',stop,{once:true});
 const timeout=setTimeout(stop,11000);
 box.replaceChildren();
 const header=add(box,'div','','live-head');
 const title=add(header,'strong','Checking official pages…');
 const status=add(box,'small','');status.setAttribute('role','status');
 let loaded=0,found=0;
 const requests=ids.map(async id=>{
  const source=sources[id],row=add(box,'div','','live-source');
  const link=add(row,'a',source.title);
  link.href=source.url;link.target='_blank';link.rel='noopener noreferrer';
  try{
   const result=await fetchSource(id,question,timer.signal);
   if(signal.aborted)return;
   loaded++;
   add(row,'small','Retrieved '+new Date(result.checked).toLocaleString(undefined,{month:'short',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit',timeZoneName:'short'})+(result.cached?' · Cached':''));
   if(result.excerpt){found++;add(row,'p','“'+result.excerpt+'”');if(result.flag)add(row,'small',result.flag,'date-note')}
   else add(row,'small','No matching passage. Open the source for details.');
  }catch{add(row,'small',signal.aborted?'Check canceled.':'Couldn’t read this page. Open it directly.')}
 });
 Promise.allSettled(requests).then(()=>{
  clearTimeout(timeout);signal.removeEventListener('abort',stop);
  title.textContent=found?'From official websites':loaded?'Official pages':'Source links';
  status.textContent=signal.aborted?'Web check stopped.':!loaded?'Live check unavailable. No updates verified.':loaded+' of '+ids.length+(ids.length===1?' page retrieved':' pages retrieved')+(found?' · Excerpts':' · No matching excerpts');
  if(loaded!==ids.length&&!signal.aborted){
   const retry=add(header,'button','Retry','q-action');signal.addEventListener('abort',()=>retry.remove(),{once:true});retry.type='button';
   retry.onclick=()=>showWeb(box,ids,question,signal);
  }
 })
}
