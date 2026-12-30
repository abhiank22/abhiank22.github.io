import {documents} from './hybrid.mjs';
const names={F:'Federal Reserve · SR 26-2',G:'NIST · AI 600-1',R:'NIST · AI RMF'};
export function evidenceBrief(ids){
 if(!Array.isArray(ids)||!ids.length||ids.length>documents.length)throw Error('Choose at least one source.');
 const notes=[...new Set(ids)].map(id=>{
  const note=documents.find(d=>d.id===id);
  if(!note)throw Error('Unknown source');
  return ['## '+note.id+' · '+note.title,names[note.id[0]]+' · '+note.section,
   'Library summary',note.text,'[Open the original page]('+note.url+')',
   '- [ ] Confirm the wording on the original page.\n- [ ] Check the scope and any exceptions.\n- [ ] Record the reviewer’s conclusion.'].join('\n\n');
 });
 return ['# RiskLens evidence review','Prepared from the saved library. Each entry is a summary. Review the linked pages before recording a conclusion.',...notes].join('\n\n')+'\n';
}
export function saveEvidence(ids){
 const a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([evidenceBrief(ids)],{type:'text/markdown;charset=utf-8'}));
 a.download='RiskLens-evidence.md';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
}
