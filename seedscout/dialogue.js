/* Compact supervised intent model, shared by the two projects. */
(function(root){
 function fit(samples){
  const stop=new Set('a an and at by can could do does give how i in is it me of on please show the to we what which would you for are my'.split(' '));
  function words(s){
    const tokens=(s.toLowerCase().match(/[a-z]+/g)||[]).filter(w=>!stop.has(w)).map(x=>x.length>4?x.replace(/s$/,''):x);
    return [...new Set([...tokens,...tokens.slice(1).map((t,i)=>tokens[i]+' '+t)])];
  }
  const labels=Object.keys(samples),data=labels.flatMap((k,i)=>samples[k].split('|').map(s=>[i,words(s)]));
  const weights=new Map(data.flatMap(([,xs])=>xs.map(x=>[x,new Float64Array(labels.length)])));
  function predict(xs){
    const scores=new Float64Array(labels.length);
    for(const x of xs)if(weights.has(x)) weights.get(x).forEach((w,i)=>scores[i]+=w);
    const exp=scores.map(v=>Math.exp(v-Math.max(...scores))),total=exp.reduce((a,b)=>a+b);
    return Array.from(exp,v=>v/total)
  }
  // Fit multinomial logistic regression locally. No user messages enter training.
  for(let epoch=0;epoch<36;epoch++)for(const [y,xs] of data){
    const p=predict(xs);
    for(const x of xs)weights.get(x).forEach((w,k)=>weights.get(x)[k]=w+.17*((y===k?1:0)-p[k]-.012*w));
  }
  return s=>{const ps=predict(words(s)),m=Math.max(...ps);return m>.43?labels[ps.indexOf(m)]:null}
 }
 const api={fit};
 if(typeof module!=='undefined')module.exports=api;
 else root.ChatIntent=api;
})(globalThis);
