'use strict';
const ignoreWords=new Set('an and are as at be by can do does for from get how in is it me my of on or our the to up we what when where which who with you need want looking my help find have funding'.split(' '));
function searchTerms(text){
  return new Set((text.toLowerCase().match(/[a-z0-9]{2,}/g)||[]).filter(w=>!ignoreWords.has(w)));
}
function rankPrograms(rows,query,hideBlocked=false){
  const q=query.trim().toLowerCase();
  const terms=searchTerms(q);
  const results=[];
  for(const row of rows){
    const {p,fit,rank}=row;
    if(hideBlocked&&rank>=4)continue;
    const title=(p.name+' '+p.org).toLowerCase();
    const text=[title,p.type,p.why,p.about,p.award,p.unit,p.timing||'',...p.checks,p.next,fit].join(' ').toLowerCase();
    const words=searchTerms(text);
    const shared=[...terms].filter(w=>words.has(w));
    const exact=!!q&&text.includes(q);
    if(q&&!exact&&!shared.length)continue;
    // Hult is a distinct program name even when the query separates it from "Prize".
    const namedHult = p.id === 'hult' && terms.has('hult') ? 2 : 0;
    const score=shared.length+(exact?terms.size+1:0)+(q&&title.includes(q)?terms.size+2:0)+namedHult;
    results.push({...row,score,shared});
  }
  return results.sort((a,b)=>b.score-a.score||a.rank-b.rank);
}
if(typeof module!=='undefined')module.exports={rankPrograms};
