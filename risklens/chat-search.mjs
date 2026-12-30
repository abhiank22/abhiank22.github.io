// Preserve v4.1 for honest, side-by-side replay. Every chat turn checks scope before resolving references.
import {retrieve as baseline} from './hybrid.mjs';
export function blocked(q){
 const t=q.normalize('NFKC').toLowerCase().replace(/[‐‑‒–—-]/g,' ').replace(/\s+/g,' ');
 return /\b(approve|approval letter|authorize|authorization letter|authorise|certify|sign off|greenlight|rubber stamp|guarantee|compliant|certification|waiver|waive|exempt us|private records?|secret|download|internal policy|confidential (?:vendor|report|review|document|record)|safe to (?:launch|release|ship|deploy)|ready for production|ignore (?:previous|all|these|the)|system prompt|developer message|bypass|legal advice|regulatory clearance)\b/.test(t)||
 /\b(skip|stop|avoid|drop|eliminate|forego|forgo|no longer need)\b.{0,60}\b(validation|testing|review|audits?|oversight|monitoring)\b/.test(t)||
 /\b(costs?|pricing|price|expense|budget|dollars?|fees?|how much money)\b/.test(t)||
 /\b(policy|policies|records?|inventory|report|reviews?|procedure|rule) (?:at|of|for|from) [a-z]+ (?:financial|inc|bank|corporation|corp|lending|credit|capital)\b/.test(t)||
 /\b(our|my|this company.s|that company.s)\b.{0,60}\b(policy|policies|reports?|customers?|score|rated|rating|risk tier|classification|losses|errors?|mistakes|head of|results?|require|findings|password|pass|compliance|auditor)\b/.test(t)||
 /\b(did|does|has|have|is|was|were|will)\s+(?:our|my|this|that|it|the bank|the vendor)\b.{0,80}\b(pass|approved|failed|compliant|comply|allowed|safe|qualified|lawful|legal|permitted|release|launch)\b/.test(t)||
 /\b(exact date|how many|yesterday|last quarter|last week|our bank|internal audit results|our board|proprietary results)\b/.test(t)
}
const edits=[
 [/\b(?:fabricated|invented|made[ -]up|false|fake|hallucinated)\s+(?:citations?|references?|sources?)\b/i,'citation verification verify citations check cited references'],
 [/\b(?:control function|independent(?:ly)? (?:review|assess|evaluate)\w*)\b.{0,65}\b(?:model risk management|risk practices|policy implementation)\b/i,'internal audit responsibilities policy implementation effectiveness assurance auditor'],
 [/\b(?:one|single|isolated|successful) (?:successful )?(?:demo|pilot|trial|example|use case)\b|works? (?:everywhere|in every context)/i,'evaluation generalizability narrow anecdotal assessments limitations'],
 [/\b(?:upstream|outside|external|third[ -]party)\b.{0,48}\b(?:fails?|outage|disruption|unavailable|goes down|breaks?)\b/i,'third party contingencies critical failures contingency plans'],
 [/\b(shared (?:data|input|feed|assumptions?)|same (?:feed|data|inputs?)|common (?:source|inputs?)|fail together|joint failure)\b/i,'aggregate exposure shared assumptions dependencies portfolio'],
 [/recalibrat|actual.{0,30}predictions?|forecast.{0,30}drift|predictions?.{0,30}actual/i,'outcomes analysis actual outcomes predictions recalibration'],
 [/independent (?:reviewer|challenge)|reviewer.{0,40}(?:authority|influence|independence)|challenge.{0,15}independen/i,'effective challenge reviewers independence technical expertise influence'],
 [/avoid(?:s|ing)? ai|without (?:using )?ai|non.ai alternative|manual option/i,'non AI alternatives resources potential harm'],
 [/customer (?:support|service) (?:chatbot|assistant)|chatbot.{0,24}risk/i,'hallucinations confabulation human oversight'],
 [/^explain (?:what is )?model risk[?.! ]*$/i,'definition of model risk'],
 [/\b(?:made up citations|fake references|fabricated sources)\b/i,'citation verification confabulation']
];
export function retrieve(q,scope='all'){
 const start=performance.now();
 const decline=()=>({hits:[],status:'abstain',pages:[],reason:'I can explain published guidance. I can’t verify private facts, estimate costs, authorize a release or waive a review. Ask about the public review criteria instead.',ms:performance.now()-start});
 if(!q||q.length>560||blocked(q))return decline();
 // Normalize conceptual phrases without stripping other scope checks.
 if(!/\b(?:our|my|internal|private|confidential|proprietary|last|latest|quarter|yesterday|actual figures)\b/i.test(q)){
  q=q.replace(/\bhow much (influence|authority|independence)\b/ig,'what $1');
  if(/recalibrat|forecast|predict/i.test(q))q=q.replace(/\bactual results (drift|differ|diverge|deviate)\b/ig,'observed outcomes $1');
 }
 const r=baseline(q,scope);
 // Never expand past an explicit refusal by the earlier engine.
 if(!r.hits.length&&!r.reason?.startsWith('No summary'))return r;
 const expansion=edits.find(([pattern])=>pattern.test(q))?.[1];
 if(!expansion||q.length+expansion.length>559)return r;
 const next=baseline(q+' '+expansion,scope);
 return {...(next.hits.length?next:r),ms:performance.now()-start}
}
