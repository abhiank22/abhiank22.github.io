// No chat payload leaves the device. Fetch only an explicit, digest-pinned model download.
export const url='https://huggingface.co/unsloth/Qwen3-0.6B-GGUF/resolve/main/Qwen3-0.6B-Q4_K_M.gguf';
const bytes=396705472,digest='ac2d97712095a558e31573f62f466a3f9d93990898b0ec79d7c974c1780d524a';
export async function verify(blob){
 if(blob.size!==bytes)throw Error('Wrong file size. Choose the 397 MB Qwen3-0.6B-Q4_K_M.gguf file.');
 const sum=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await blob.arrayBuffer())),x=>x.toString(16).padStart(2,'0')).join('');
 if(sum!==digest)throw Error('File verification failed. Use the linked model file.');
}
async function download(signal,status){
 status('Downloading Qwen3…');
 const r=await fetch(url,{signal,credentials:'omit',referrerPolicy:'no-referrer'});
 if(!r.ok||!r.body)throw Error('Model download unavailable. Choose a local file.');
 const reader=r.body.getReader(),parts=[];let read=0,last=-1;
 while(true){
  const {value,done}=await reader.read();if(done)break;
  read+=value.byteLength;if(read>bytes){await reader.cancel();throw Error('Unexpected model size.')}
  parts.push(value);const pct=Math.floor(100*read/bytes);
  if(last!==pct){last=pct;status('Downloading Qwen3 · '+pct+'%')}
 }
 if(read!==bytes)throw Error('Incomplete model download.');
 return new Blob(parts);
}
let instance;
export async function load(file,signal,status){
 if(instance)return;
 const blob=file||await download(signal,status);
 status('Verifying the model file…');await verify(blob);signal.throwIfAborted();
 status('Starting the local model…');
 const {Wllama}=await import('../assets/inference/wllama.js');
 const runtime=new Wllama({default:new URL('../assets/inference/wllama.wasm',import.meta.url).href},{logger:{debug(){},log(){},warn(){},error(){}}});
 runtime.setCompat(null);
 try{
  await runtime.loadModel([blob],{n_ctx:2048,n_threads:1,n_parallel:1,n_gpu_layers:0,n_batch:128,n_ubatch:128});
  signal.throwIfAborted();instance=runtime;
 }catch(e){try{await runtime.exit()}catch{} throw e}
}
export function unload(){const old=instance;instance=null;return old?.exit()}
export const deviceModel={compact:true,async create({initialPrompts}){
 const running=instance;
 if(!running)throw Error('Load the model first.');
 return {async prompt(content,{responseConstraint,signal}){
  signal.throwIfAborted();
  const out=await running.createChatCompletion({messages:[...initialPrompts,{role:'user',content:content+'\n/no_think'}],
   stream:false,temperature:0,max_tokens:80,chat_template_kwargs:{enable_thinking:false},abortSignal:signal,
   response_format:{type:'json_schema',json_schema:{name:'selection',schema:responseConstraint,strict:true}}});
  signal.throwIfAborted();
  return out.choices[0].message.content;
 },destroy(){}}
}};
