import {probe43} from './probe-v43.mjs';
import {retrieve as frozen42} from './search-v42.mjs';
import {chatCheck} from './chat-check.mjs';
import {retrieve as chatSearch} from './chat-search.mjs';
import {field41} from './field-v41.mjs';
import {scopeCheck} from './scope-check.mjs';
import {retrieve as v4frozen} from './hybrid-v4.mjs';
import {cases,challenges,audit,evaluate as previous} from './engine.mjs';
import {documents,retrieve,evaluate} from './hybrid.mjs';
import {evaluate as v2eval,retrieve as v2retrieve} from './hybrid-v2.mjs';
import {retrieve as v3first} from './hybrid-v3-first.mjs';
import {retrieve as v3,evaluate as v3eval} from './hybrid-v3.mjs';
import {retrieve as v4first} from './hybrid-v4-first.mjs';
import {retrieve as v4preaudit} from './hybrid-v4-preaudit.mjs';
import {challengeV4} from './challenge-v4.mjs';
import {auditV4} from './audit-v4.mjs';
import {evalFresh} from './fresh.mjs';
import {challengeV3} from './challenge-v3.mjs';
import {holdout} from './holdout.mjs';
import {evaluate as initial,challenges as original} from './baseline.mjs';
const $=s=>document.querySelector(s);
let download;
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const descriptions={probe43:"First run on 16 additional developer-authored prompts covering familiar topics. This small set measures retrieval and refusals. It has no independent labels or generated-answer scores.",retest43:"V4.3 regression check on the same 20 prompts after tuning. Compare the original run in v4.2. This measures retrieval only.",first42:"First run on 20 additional developer-labeled questions. Two valid queries missed the intended source. Independent review and model scoring are still pending.",chat42:"V4.2 retest after reviewing the 32 questions. This checks retrieval and refusals on known prompts. It does not measure generated claims or performance on unseen prompts.",field41:'32 new questions at first run on v4.1. Developer labels await independent review. Five unsupported requests surfaced evidence. Inspect the misses before relying on a result.',audit41:'V4.1 retest of the known audit after a private-results scope fix. The original v4 scores remain available. No independent review or model scoring.',scope41:'Six private outcome requests and six guidance questions. Developer regression checks include reused positive controls.',audit4first:'24 harder cases after v4 challenge tuning. First run; author-created, not independently reviewed.',audit4retest:'V4 after addressing the audit weaknesses. This is a tuned retest; one private-score miss remains.',challenge4first:'First run of v4 on 60 new author-written cases (40 answerable and 20 unsupported).',challenge4retest:'V4 after tuning on the same 60 author-written cases. Not an independent result.',challenge4v3:'Frozen v3 on the same 60 new questions.',challenge3v4:'V4 retest on the 20 earlier challenge cases.',challenge3:'Final 20-case challenge set, authored after completing the tuning set. This is the first run on those prompts. Alternative source IDs are allowed when supported.',newFirst:'First v3 run on 50 new prompts, before the follow-up scope and phrase rules.',newV2:'The frozen v2 engine on the same 50 prompts. Documents and vector index are unchanged.',newRetest:'V3 after learning from the first 50 cases. This is a retest, not an independent test.',regression3:'V3 replay of the 60 cases that informed development.',lexical:'Same 60 questions and v2 summaries, with vector scoring disabled and the same thresholds. This is a diagnostic comparison. No tuning was done for keyword scoring alone.',holdout:'Frozen v2 search on the 60 cases used to review v2. The scope check was revised after seeing three errors. This is a retest.',first:'First v2 run on these 60 synthetic cases, before the additional company and approval filters.',previous:'Original keyword engine and 19 summaries on the v1 benchmark.',audit:'Updated search on the same 20 known cases. This set informed development.',challenges:'Development questions used for tuning.',before:'Early 18-summary keyword index.',cases:'Straightforward topic matches and four unsupported requests.'};
export function run(){
 const suite=$('#suite').value;
 const newest={probe43:[chatSearch,probe43],retest43:[chatSearch,chatCheck],first42:[frozen42,chatCheck],chat42:[frozen42,field41],field41:[retrieve,field41],audit41:[retrieve,auditV4],scope41:[retrieve,scopeCheck],audit4first:[v4preaudit,auditV4],audit4retest:[v4frozen,auditV4],challenge4first:[v4first,challengeV4],challenge4retest:[v4frozen,challengeV4],challenge4v3:[v3,challengeV4],challenge3v4:[v4frozen,challengeV3],challenge3:[v3,challengeV3]};
 let r=newest[suite]?evalFresh(...newest[suite]):suite==='newFirst'?evalFresh(v3first):suite==='newV2'?evalFresh(v2retrieve):suite==='newRetest'?evalFresh(v3):suite==='regression3'?v3eval(holdout):suite==='before'?initial(original):suite==='previous'?previous(audit):v2eval({holdout,first:holdout,lexical:holdout,audit,cases,challenges}[suite],suite==='first',suite==='lexical');
 download={suite,description:descriptions[suite],...r};
 const cards=[[r.top1+'/'+r.answerable,'First result correct'],[r.recall+'/'+r.answerable,'Found in top 3'],[r.abstentions+'/'+r.unanswerable,'Correct refusals']];
 $('#scores').innerHTML='<div class="stats">'+cards.map(([v,l])=>'<div><strong>'+v+'</strong>'+l+'</div>').join('')+'</div><p>'+descriptions[suite]+(r.p95!==undefined?' Search p95 on this run was '+r.p95.toFixed(2)+' ms.':'')+'</p><label class="misses"><input type="checkbox" id="misses">Show only misses ('+r.rows.filter(x=>!x.pass).length+')</label><div class="results"></div>';
 function rows(){$('.results').innerHTML=r.rows.filter(x=>!$('#misses').checked||!x.pass).map(x=>'<div><b class="'+(x.pass?'pass':'fail')+'">'+(x.pass?'Pass':'Miss')+'</b> &nbsp;'+esc(x.question)+'<small>Expected '+(x.expected||'refusal')+' · Returned '+(x.actual.join(', ')||'refusal')+' · '+x.ms.toFixed(2)+' ms</small></div>').join('')||'<div>No misses in this set.</div>'}
 $('#misses').onchange=rows;rows()
}
$('#suite').onchange=run;$('#run').onclick=run;$('#export').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(download,null,2)],{type:'application/json'}));a.download='RiskLens-'+download.suite+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
