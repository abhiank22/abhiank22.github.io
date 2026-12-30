(function(){
const icon='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a9 9 0 0 1-9 9 10 10 0 0 1-4-.9L3 21l1.4-5A9 9 0 1 1 21 11.5Z"/><path d="M8 10h8M8 14h5"/></svg>';
function el(tag,cls='',text=''){const n=document.createElement(tag);n.className=cls;n.textContent=text;return n}
function btn(label,fn,cls='q-choice'){let b=el('button',cls,label);b.type='button';b.onclick=fn;return b}
window.mountChat=cfg=>{
 const launch=document.getElementById('ask-chat');
 launch.innerHTML=icon+'<span>'+cfg.label+'</span>';launch.hidden=false;
 launch.setAttribute('aria-expanded','false');launch.setAttribute('aria-controls','chat-panel');
 const dialog=el('dialog',cfg.kind);dialog.id='chat-panel';dialog.setAttribute('aria-labelledby','q-title');
 dialog.innerHTML='<div class="q-head"><span class="q-logo">'+icon+'</span><div><b id="q-title"></b><small id="q-mode"></small></div><button type="button" id="q-reset">New chat</button><button id="q-x" type="button" aria-label="Close chat">×</button></div><div class="q-context"></div><div class="q-body"><div class="q-welcome"></div><div class="q-log" role="log" aria-label="Conversation" aria-live="polite"></div><div class="q-options"></div></div><div class="q-bottom"><div class="q-compose"><textarea rows="2" maxlength="560" aria-label="Chat message"></textarea><button id="q-send" type="button" aria-label="Send message"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 20V4m-7 7 7-7 7 7"/></svg></button></div></div>';
 document.body.append(dialog);
 const get=s=>dialog.querySelector(s),input=get('textarea'),log=get('.q-log'),body=get('.q-body'),opts=get('.q-options'),welcome=get('.q-welcome');
 get('#q-title').textContent=cfg.name;get('#q-mode').textContent=cfg.mode;
 const web=el('button','live-toggle','Check web sources');web.type='button';
 web.setAttribute('aria-pressed','true');
 let activeWeb=new Set();
 function stopWeb(){for(const task of activeWeb)task.abort();activeWeb.clear()}
 web.onclick=()=>{
   const off=web.getAttribute('aria-pressed')==='true';
   web.setAttribute('aria-pressed',String(!off));
   if(off)stopWeb();if(!log.children.length)reset();
 };
 const bar=el('details','q-pick'),cap=el('summary','','On-device AI'),inside=el('div','q-controls');
 const about=el('small','','Qwen3 can select a key point from a matching source. Chat works without the download. Qwen3 runs on this device. For repeat visits, save the file from Hugging Face and choose it here.');
 const file=el('input');file.type='file';file.accept='.gguf';file.hidden=true;
 const choose=btn('Choose model file',()=>file.click()),fetchButton=btn('Download & run · 397 MB',()=>loadQwen(null));
 const link=el('a','','Get model file ↗');link.target='_blank';link.rel='noreferrer noopener';link.href='https://huggingface.co/unsloth/Qwen3-0.6B-GGUF/blob/main/Qwen3-0.6B-Q4_K_M.gguf';
 const info=el('small');info.setAttribute('role','status');
 let qwen=null,loading,chrome='unavailable';
 function modes(){
  cap.textContent=qwen?'Qwen3 · Running locally':loading?'Starting Qwen3…':'On-device AI';
  get('#q-mode').textContent=qwen?'Qwen3 0.6B · On device':cfg.mode;
  for(const a of log.querySelectorAll('.q-enable'))a.refresh?.()
 }
 const stopLoad=btn('Cancel',()=>loading?.abort()),off=btn('Unload model',async()=>{
  cancel();const engine=qwen;qwen=null;off.hidden=true;fetchButton.hidden=choose.hidden=false;info.textContent='Model unloaded.';modes();
  try{await engine.unload()}catch{}
 });stopLoad.hidden=off.hidden=true;
 file.onchange=()=>{if(file.files[0])loadQwen(file.files[0]);file.value=''};
 async function loadQwen(selected){
  if(qwen||loading)return;
  loading=new AbortController();cancel();modes();
  fetchButton.hidden=choose.hidden=true;stopLoad.hidden=false;
  const signal=loading.signal;
  info.textContent='Starting…';let stage='start';
  try{
    const engine=await import('./inference.mjs');
    await engine.load(selected,signal,s=>{stage=s;info.textContent=s});
    qwen=engine;info.textContent='Use the AI action below a supported answer. Reloading releases the model.';bar.open=false;
  }catch(e){
    const failedDownload=!selected&&/Downloading/.test(stage);
    info.textContent=signal.aborted?'Canceled.':failedDownload?'Download interrupted. Retry or use Get model file, then Choose model file. Chat is still available.':/Wrong file size|File verification/.test(e.message)?e.message:'Qwen3 could not start. Free up memory or try a recent desktop browser. Chat is still available.';
  }finally{
    loading=null;stopLoad.hidden=true;off.hidden=!qwen;fetchButton.hidden=choose.hidden=!!qwen;modes()
  }
 }
 inside.append(about,fetchButton,choose,file,link,stopLoad,off,info);bar.append(cap,inside);const tools=el('div','chat-tools');tools.append(web,bar);body.before(tools);
 bar.ontoggle=()=>tools.classList.toggle('open',bar.open);
 dialog.addEventListener('close',()=>loading?.abort());
 if(window.LanguageModel?.availability)LanguageModel.availability().then(v=>{chrome=v;modes()}).catch(()=>{});
 input.placeholder=cfg.placeholder;
 welcome.append(el('h2','',cfg.greeting),el('p','',cfg.intro));
 let state,base,controller,serial=0;
 function choices(xs){opts.replaceChildren(...xs.map(x=>btn(x,()=>send(x))))}
 function cancel(){serial++;controller?.abort();controller=null}
 function context(){get('.q-context').textContent=cfg.context(state)}
 function reset(){stopWeb();bar.open=false;cancel();base=cfg.base();state=cfg.init();input.value='';log.replaceChildren();welcome.hidden=false;context();choices([...cfg.prompts,...(web.getAttribute('aria-pressed')==='true'&&(!state.scope||state.scope==='all')?[cfg.kind==='seed'?'Find new funding beyond the catalog':'Check the latest OCC model risk guidance']:[])]);body.scrollTop=0;input.focus()}
 dialog.addEventListener('cancel',cancel);dialog.addEventListener('close',()=>{stopWeb();cancel();launch.setAttribute('aria-expanded','false')});
 launch.onclick=()=>{dialog.showModal();launch.setAttribute('aria-expanded','true');if(!state||base!==cfg.base())reset();
   if(cfg.isSaved)for(const z of log.querySelectorAll('[data-qid]')){
     z.disabled=cfg.isSaved(z.dataset.qid);z.textContent=z.disabled?'Saved in Plan':'Save to Plan'
   }
   input.focus()};
 window.addEventListener('start-research-chat',()=>{
   const query=document.querySelector('form textarea').value.trim();
   if(!query||dialog.open)return;
   launch.click();
   if(log.children.length)reset();
   send(query);
 });
 get('#q-x').onclick=()=>dialog.close();get('#q-reset').onclick=reset;
 dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientY<r.top||e.clientX>r.right||e.clientY>r.bottom)dialog.close()}});
 function scroll(n){body.scrollTop+=n.getBoundingClientRect().top-body.getBoundingClientRect().top-12}
 function card(c){
   const box=el('div','q-card');box.append(el('b','',c.title));
   if(c.meta)box.append(el('small','',c.meta));
   if(c.text)box.append(el('p','',c.text));
   const links=el('div','q-links');
   const a=el('a','',c.link+' ↗');a.href=c.url;a.target='_blank';a.rel='noopener noreferrer';links.append(a);
   if(c.save){
     const b=btn('',()=>{c.save();for(const z of log.querySelectorAll('[data-qid]'))if(z.dataset.qid===c.id){z.disabled=true;z.textContent='Saved in Plan'}},'q-action');
     b.dataset.qid=c.id;b.disabled=c.saved();b.textContent=b.disabled?'Saved in Plan':'Save to Plan';links.append(b)
   }
   box.append(links);return box;
 }
 function draft(box,r){
   if(!r.generate)return;
   const holder=el('div','q-ai');holder.hidden=true;box.append(holder);
   const msg=el('small'),trigger=btn('','', 'q-action');trigger.hidden=true;holder.append(trigger,msg);
   holder.classList.add('q-enable');
   holder.refresh=()=>{
     const usable=qwen||['available','downloadable','downloading'].includes(chrome);
     holder.hidden=!usable&&!loading;trigger.hidden=false;
     trigger.textContent=loading?'Model loading…':qwen?(cfg.kind==='risk'?'Pick a key point with Qwen3':'Suggest a next step with Qwen3'):!usable?'Enable local AI':chrome==='available'?cfg.ai:'Enable Chrome AI & '+cfg.ai.toLowerCase();
   };holder.refresh();
   trigger.onclick=async()=>{
     if(loading){bar.open=true;return}
     if(!qwen&&!['available','downloadable','downloading'].includes(chrome)){bar.open=true;fetchButton.focus();return}
     const use=qwen?.deviceModel||window.LanguageModel;
     cancel();const key=serial;controller=new AbortController();const ac=controller;
     const timeout=setTimeout(()=>ac.abort(),90000);
     trigger.disabled=true;msg.textContent='Preparing the on-device model…';
     const stop=btn('Cancel',()=>ac.abort(),'q-action');holder.append(stop);
     try{
       const text=await r.generate(use,ac.signal,s=>{if(key===serial)msg.textContent=s});
       if(key!==serial||ac.signal.aborted)throw Error();
       if(!text)throw Error();
       trigger.hidden=true;holder.classList.remove('q-enable');holder.replaceChildren(el('small','',(use.compact?'Qwen3 selection':'On-device AI')),el('p','',text));scroll(holder)
     }catch{msg.textContent=ac.signal.aborted?'Generation stopped.':'No supported draft returned. Use the linked sources.'}
     finally{clearTimeout(timeout);trigger.disabled=false;stop.remove()}
   }
 }
 function send(raw){
   const q=raw.trim();if(!q||q.length>560){input.focus();return}
   cancel();welcome.hidden=true;input.value='';
   const turn=el('div','q-turn'),user=el('div','q-user',q),reply=el('div','q-reply');
   turn.append(user,reply);log.append(turn);
   let r;
   try{r=cfg.respond(q,state)}catch{r={text:'I could not check that request. Try a shorter question or start a new chat.'}}
   context();
   const scope=state.scope||'all';
   const enabled=web.getAttribute('aria-pressed')==='true'&&!r.noWeb;
   const discovery=enabled&&cfg.kind==='seed'&&r.liveOnly;
   const regulatory=enabled&&cfg.kind==='risk'&&r.liveOnly;

   if(r.webNote&&enabled)reply.append(el('p','',r.webNote));
   const live=el('div','live-box');live.hidden=true;reply.append(live);
   const savedLabel=el('small','saved-label',cfg.kind==='seed'?'Saved catalog':'Research library');savedLabel.hidden=true;reply.append(savedLabel);
   const answer=el('p','',enabled&&r.liveOnly?'Checking official pages…':r.text);reply.append(answer);
   if(enabled){
     const task=new AbortController();activeWeb.add(task);turn.release=()=>{task.abort();activeWeb.delete(task)};
     import('./lookup.mjs').then(({plan,showWeb})=>{
       if(task.signal.aborted||!live.isConnected){if(r.liveOnly)answer.textContent='Web check canceled.';return}
       const ids=plan(cfg.kind,q,r,scope);
       if(!ids.length){activeWeb.delete(task);return}
       if(discovery||regulatory)answer.remove();
       else savedLabel.hidden=false;
       live.hidden=false;showWeb(live,ids,q,task.signal)
     }).catch(()=>{if(r.liveOnly)answer.remove();live.hidden=false;live.textContent='Web lookup unavailable. Try reloading the page.'});
   }

   if(r.generate)draft(reply,r);
   for(const c of r.cards||[])reply.append(card(c));
   if(cfg.kind==='risk'&&r.cards?.length){
    const ids=r.cards.map(c=>c.id);
    const download=btn('Download evidence',async()=>{
     try{(await import('./evidence.mjs')).saveEvidence(ids)}
     catch{download.textContent='Download failed · Retry'}
    },'q-action');
    reply.append(download);
   }
   choices(r.options||cfg.prompts);if(log.children.length>16){log.firstElementChild.release?.();log.firstElementChild.remove()}
   input.focus({preventScroll:true});scroll(user)
 }
 get('#q-send').onclick=()=>send(input.value);
 input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();send(input.value)}});
};
})();
