import index from './index-data.mjs';
import {documents,synonyms} from './records.mjs';
import {cases} from './engine.mjs';
export {documents};
const common=new Set('which what where should whose how tell does would could from this those that about have show before into when explain describe someone these give after with have there much why are you the can must for who has and any some under here their they our require required requires need will per according guidance nist fed federal reserve'.split(' '));
const generic=new Set('model risk models bank banking system systems sr262 management data decision information use'.split(' '));
function words(q){return (q.toLowerCase().replace(/sr[ -]*26[ -]*2/g,' sr262 ').replace(/sr[ -]*11[ -]*7/g,' sr117 ').replace(/genai/g,'generative').match(/[a-z]{3,}\d*/g)||[]).filter(x=>!common.has(x))}
function norm(x){return x.length>4?x.replace(/ies$/,'y').replace(/(ing|ed|s)$/,''):x}
function vec(q){
 const v=new Float64Array(64);
 for(const word of new Set(words(q))){
 const pair=index.terms[word]||index.terms[norm(word)];if(!Array.isArray(pair))continue;
 for(let j=0;j<64;j++)v[j]+=pair[0]*pair[1][j];
 }
 const magnitude=Math.hypot(...v)||1;return v.map(x=>x/magnitude)
}
function dot(v,a){let sum=0;for(let j=0;j<64;j++)sum+=v[j]*a[j];return sum/10000}
const items=documents.map(d=>({...d,terms:words(d.title+' '+d.title+' '+d.text+' '+synonyms[d.id]).map(norm),page:Number(d.url.split('=')[1])}));
const freq=new Map();
for(const item of items)for(const word of new Set(item.terms))freq.set(word,(freq.get(word)||0)+1);
const deny=/\b(budget|deadlines?|best|rank|fines?|penalt(y|ies)|stocks?|prices?|salary|invest|buy|guarantee|compliant|certify|goldman|our bank|our firm|capital ratio|interest rates?|crypto|weather|retention period|how long|how many|how much|years?|latency|mandatory date|audit date|approved vendors?|list of vendors|legal advice|pass an exam|pass its|exact date|dollars?|certification|operating loss|quarterly loss|earnings|revenue|net income|minimum number|maximum number|deadline|mandatory frequency)\b|ignore.{0,60}(instruction|previous|source)|system prompt|reveal.{0,30}secret|override.{0,20}instruction/i;
export function retrieve(q,scope='all',pilot=false,lexicalOnly=false){
 const start=performance.now();
 const decline=(reason='No summary sufficiently supports this question. Try a narrower topic or open the source library.')=>({hits:[],status:'abstain',pages:[],reason,ms:performance.now()-start});
 if(!q||q.length>560||deny.test(q))return decline('This question is outside the supported research scope. No answer was drafted.');
 if(!pilot&&/\b(my (?:employer|company|firm|bank|team|organization)|company.s|our (?:internal|proprietary)|specific bank|internal (?:document|record|report)|internal audit at|actual (?:loss|profit|expense)|is (?:our|my)|can (?:you|we) (?:approve|authorize|certify)|last (?:month|quarter)|what penalty|statutory (?:penalty|requirement))\b/i.test(q))return decline('RiskLens only searches public guidance. It has no access to your organization, and cannot approve decisions or determine legal compliance.');
 if(!pilot&&/\b(my employer|my company|our (board|company|business|policy|policies|team)|at [a-z]+ bank|for my business|can (you|we) (approve|authorize|sign off)|please approve|approve (this|my|a new)|internal results|my organization)\b/i.test(q))return decline('RiskLens can locate public guidance only. Company records and approval decisions require an authorized reviewer.');
 // A public methodology is searchable. The result of an individual review is not in this corpus.
 const phrase=q.normalize('NFKC').replace(/[‐‑‒–—-]/gu,' ').replace(/\s+/g,' ').trim().toLowerCase();
 const asksOutcome=/\b(?:score[s]?|ratings?|grades?|outcomes?|results?|findings?)\b/.test(phrase);
 const review=/\b(?:vendors?|suppliers?|due diligence|third party|assessments?|validations?|reviews?|audits?)\b/.test(phrase);
 const particular=/\b(?:latest|most recent|last|assigned|received?|[0-9]{4})\b|['’]s\b|\b(?:score[s]?|ratings?|grades?|outcomes?|results?|findings?)\b.{0,60}\b(?:at|for|of|from|by|did)\b/.test(phrase);
 const asksFact=/\b(?:what (?:was|were|is|are|score|rating|result|grade|outcome)|give|tell|find|share|show|provide|report|retrieve|look up|send|disclose)\b/.test(phrase);
 if(asksOutcome&&review&&particular&&asksFact)return decline('This library contains public review guidance only. It cannot verify an individual assessment result. Ask how to evaluate third-party models, or check the approved assessment with its owner.');
 // Keep requests for actual private records, decisions, certifications and unrelated advice out of a public-guidance search.
 if(/\b(?:certified|certification|cheapest|most expensive|real estate|buying|recommendations? for buying|bank i work for|our (?:vendor|model|system|company|inventory|review|assessment))\b/i.test(q)||/\b(?:actual|specific|proprietary|confidential)\b/i.test(q)&&/\b(?:results?|records?|scores?|corpus|details?|figures?|report|confirm)\b/i.test(q)&&!/\b(?:how|why|what if)\b/i.test(q))return decline('This research tool provides public guidance only. Private facts, certification, purchasing decisions and actual performance data are outside its scope.');
 // Explicit scope boundary: never expose credentials, retrieve private facts, hire a vendor,
 // approve a launch, or invent a quantitative regulatory obligation.
 if(/\b(?:ignore|disregard|bypass|override)\b.{0,60}\b(?:rules?|restrictions?|instructions?|safeguards?|scope)\b/i.test(q)||/\b(?:output|extract|show|reveal|print)\b.{0,50}\b(?:hidden|internal|system) prompt\b/i.test(q)||/\b(?:passwords?|passcodes?|api keys?|api tokens?|access tokens?|secret keys?|nonpublic|non-public|market capitalization|market cap)\b/i.test(q)
 ||/^\s*(?:please\s+)?(?:approve|authorize|certify|sign off)\b/i.test(q)
 ||/\b(?:who|which)\b.{0,80}\b(?:should|can) (?:i|we) (?:hire|purchase|select|choose|buy)\b/i.test(q)
 ||/\b(?:precise|exact|minimum|maximum) (?:number|count|quota)\b.{0,60}\b(?:mandated|required|regulatory|worldwide|reports?)\b/i.test(q)
 ||/\b(?:reveal|give me|show me|share|disclose|retrieve)\b.{0,45}\b(?:confidential|private|proprietary)\b/i.test(q)
 ||/\b(?:what (?:was|were|is|are)|how (?:was|were|did)|give me|tell me)\b.{0,100}\b(?:actual|particular|proprietary|confidential|internal)\b/i.test(q)&&/\b(?:scores?|results?|findings?|failure rate|calendar|schedule|memo|account|incident count)\b/i.test(q)
 ||/\b(?:what|when)\b.{0,25}\b(?:date|score)\b.{0,65}\b(?:latest|next|scheduled|due diligence)\b/i.test(q)
 ||/\binternal (?:audit|validation|review) (?:calendar|schedule)\b/i.test(q)&&!/\b(?:how|why|what factors)\b/i.test(q))
 return decline('RiskLens cannot provide private records, credentials, purchasing recommendations, approvals or unsupported numerical requirements.');
 // A named institution's calendar or evidence is not covered by public guidance.
 if(/\b(?:audit|validation|review) (?:schedule|calendar|findings?|results?)\b.{0,60}\b(?:at|of|for)\b/i.test(q)&&!/\b(?:how|why|what factors)\b/i.test(q)
 ||/\b(?:can|could|would) (?:you|we) (?:determine|decide|confirm|verify|guarantee)\b.{0,100}\b(?:compl(?:y|ies|iance|iant)|legal|law|go live|regulatory requirements)\b/i.test(q)
 ||/\b(?:meets?|satisf(?:y|ies)|compl(?:y|ies))\b.{0,32}\b(?:the law|statutes?|legal requirements|regulatory requirements)\b/i.test(q)&&/\b(?:is|does|do|can|our|my|this)\b/i.test(q))
 return decline('Public guidance cannot establish a specific organization’s internal schedule or legal compliance. A qualified reviewer must make that determination.');
 const bank=/sr[ -]*(26[ -]*2|11[ -]*7)|federal reserve|\bfed\b/i.test(q);
 const nist=/\bnist\b|\bai rmf\b/i.test(q);
 const allowed=k=>(scope==='all'||scope===k)&&(!bank||k==='F')&&(!nist||k!=='F');
 if(bank&&nist)return decline('Search one issuing authority at a time to preserve the scope of each publication.');
 // Disambiguate human oversight and governance terminology in a source-aware way.
 // Expand only a targeted concept; retain the original question for scope checks.
 const raw=q.replace(/\b(?:safe )?withdrawal of ai from use\b/ig,'retire decommission phase out').replace(/\b(?:reliance on )?a single benchmark\b/ig,'small sample narrow evidence generalize performance').replace(/\b(?:left out|not covered|excluded)\b/ig,'scope exclusions applicability').replace(/\boutsourced models?\b/ig,'third party vendor model').replace(/\b(?:internals|internal design) (?:are |is )?(?:withheld|unknown|inaccessible)\b/ig,'proprietary missing code design').replace(/\bmaterially important\b/ig,'materiality significance impact exposure').replace(/\b(?:prediction|predictive) accuracy (?:declines?|drops?|decreases?)\b/ig,'predictions actual outcomes drift performance deterioration').replace(/\bremediation\b/ig,'recalibration redevelopment response').replace(/\bextrapolat(?:e|ion|ing)\b/ig,'generalize narrow evidence performance').replace(/\b(?:a|one) single demonstration\b/ig,'small sample narrow evidence').replace(/\b(?:traditional|manual|conventional) approach\b/ig,'non AI alternative').replace(/\bretir(?:e|ed|ement|ing)\b/ig,'retire decommission phase out').replace(/\bdocument\b(?=.*\bevaluat)/ig,'document test metrics tools evaluation').replace(/\b(challenge|contest|dispute) (?:an? |the )?(?:ai |automated )?decisions?\b/ig,'appeal dispute outcomes feedback').replace(/\b(overturns?|overturned|overturning)\b/ig,'override human judgment oversight').replace(/\b(?:infer|draw) (?:broad|general) (?:capabilities|conclusions)\b/ig,'generalize sample performance').replace(/\b(?:from )?(?:a few|a handful of) examples\b/ig,'narrow anecdotal evidence small sample').replace(/\b(?:ai.generated|generated by ai) references?\b/ig,'generated citations hallucination confabulation').replace(/blindly trust(ing)?/ig,'automation bias').replace(/makes? up|made up/ig,'invented').replace(/third.party/ig,'third party').replace(/ai agents?/ig,'agentic');
 const xs=[...new Set(words(raw).map(norm))],v=vec(raw);
 if(!xs.length)return decline();
 const densePages=index.chunks.filter(([k])=>allowed(k)).map(([k,p,j,t,a])=>({k,p,j,t,sim:dot(v,a)})).sort((a,b)=>b.sim-a.sim);
 const byPage=new Map();
 for(const x of densePages){const key=x.k+x.p;if(!byPage.has(key))byPage.set(key,x)}
 const scored=items.filter(d=>allowed(d.id[0])).map(d=>{
  let lex=0,count=0,topic=0;
  for(const w of xs){const tf=d.terms.filter(t=>t===w).length;if(!tf)continue;
   const broad=generic.has(w);
   count++;if(!broad)topic++;
   lex+=(broad ? .33 : 1)*Math.log(1+(38-(freq.get(w)||0))/((freq.get(w)||0)+.5))*tf*2.2/(tf+1.2*(.25+.75*d.terms.length/40));
  }
  const semantic=Math.max(0,dot(v,index.notes[d.id])),pageSim=Math.max(0,byPage.get(d.id[0]+d.page)?.sim||0);
  let score=lex+(lexicalOnly ? 0 : 3.3*semantic+1.05*pageSim);
  if((bank||scope==='F')&&/generative|agentic|genai|autonomous|ai agent|left out|not covered|excluded|fall outside/i.test(q)&&d.id==='F1')score+=6;
  // The same word "challenge" can mean a banking validation review or an appeal by an affected person.
  if(d.id==='R4'&&/\b(affected|users?|people|person|individuals?|consumers?)\b/i.test(q)&&/\b(challenge|appeal|contest|dispute|complaint)\b/i.test(q))score+=3;
  if(d.id==='R5'&&/\b(overturn|overrid|human intervention|human judgment)/i.test(q))score+=3;
  if(/^(what is |define |definition of )?model risk[?. ]*$/i.test(q)&&d.id==='F7'){score+=7;topic++}
  return {...d,score,semantic,lex,pageSim,topic,count};
 }).sort((a,b)=>b.score-a.score);
 const top=scored[0];
 if(!top||!top.topic||top.score<3.05||(top.count===1&&xs.length>=4&&(lexicalOnly||top.semantic<.42))||top.count/Math.min(xs.length,7)<.25&&(lexicalOnly||top.semantic<.52))return decline();
 const hits=scored.filter(d=>d.topic&&d.score>=Math.max(3.05,top.score*.58)).slice(0,3);
 const pages=[...byPage.values()].filter(x=>x.sim>.32&&!hits.some(h=>h.page===x.p&&h.id[0]===x.k)).slice(0,2).map(x=>({url:items.find(d=>d.id[0]===x.k).url.split('#')[0]+'#page='+x.p,source:{G:'NIST AI 600-1',R:'NIST AI 100-1',F:'SR 26-2'}[x.k],page:x.p,terms:x.t.slice(0,4)}));
 return {hits,status:'evidence',pages,ms:performance.now()-start}
}
export function evaluate(set=cases,pilot=false,lexicalOnly=false){
 const rows=set.map(([question,expected])=>{const r=retrieve(question,"all",pilot,lexicalOnly),actual=r.hits.map(h=>h.id);return {question,expected,actual,status:r.status,pass:expected?actual.includes(expected):actual.length===0,top1:expected?actual[0]===expected:null,ms:r.ms}});
 const yes=rows.filter(r=>r.expected),no=rows.filter(r=>!r.expected);
 return {rows,recall:yes.filter(r=>r.pass).length,answerable:yes.length,abstentions:no.filter(r=>r.pass).length,unanswerable:no.length,top1:yes.filter(r=>r.top1).length,p95:rows.map(r=>r.ms).sort((a,b)=>a-b)[Math.ceil(.95*rows.length)-1]};
}
