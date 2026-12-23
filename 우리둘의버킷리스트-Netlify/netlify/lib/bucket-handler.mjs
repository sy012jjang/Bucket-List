import { randomBytes, createHash } from 'node:crypto';

const allowed=new Set(Array.from({length:22},(_,i)=>String(i+1).padStart(2,'0')));
const tokenRx=/^[a-f0-9]{48}$/;
const storeKey=t=>createHash('sha256').update(t).digest('hex');
const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store','x-content-type-options':'nosniff'}});
function validPatch(value){
 if(!value||typeof value!=='object'||Array.isArray(value))throw Error('invalid patch');
 const patch={};
 for(const [k,v] of Object.entries(value)){
  if(k==='done'&&typeof v==='boolean')patch.done=v;
  else if(k==='date'&&typeof v==='string'&&(v===''||/^\d{4}-\d{2}-\d{2}$/.test(v)))patch.date=v;
  else if(k==='memo'&&typeof v==='string'&&v.length<=500)patch.memo=v;
  else throw Error('invalid value');
 }
 return patch;
}
function cleanEntries(entries){
 if(!entries||typeof entries!=='object'||Array.isArray(entries))throw Error('invalid entries');
 const out={};for(const [id,p] of Object.entries(entries)){if(!allowed.has(id))throw Error('invalid id');out[id]=validPatch(p)}return out;
}
async function readBody(req){const declared=Number(req.headers.get('content-length')||0);if(declared>65000)throw Error('too large');const s=await req.text();if(s.length>65000)throw Error('too large');return JSON.parse(s)}
export function createHandler(getBucketStore){return async req=>{
  try{
   const auth=req.headers.get('authorization')||'',match=/^Bearer ([a-f0-9]{48})$/.exec(auth),token=match?.[1];
   if(req.method==='GET'&&!auth)return json({available:true});
   if(auth&&!token)return json({error:'Invalid link'},401);
   const store=getBucketStore();
   if(req.method==='POST'&&!token){let entries;try{const body=await readBody(req);entries=cleanEntries(body.entries||{})}catch{return json({error:'Invalid data'},400)}
    for(let tries=0;tries<3;tries++){const newToken=randomBytes(24).toString('hex');const result=await store.setJSON(storeKey(newToken),{entries},{onlyIfNew:true});if(result.modified)return json({token:newToken,entries},201)}
    return json({error:'Could not create a room'},503);
   }
   if(!tokenRx.test(token||''))return json({error:'Missing link'},401);
   const key=storeKey(token);
   if(req.method==='GET'){const doc=await store.get(key,{type:'json',consistency:'strong'});return doc?json({entries:doc.entries||{}}):json({error:'Room not found'},404)}
   if(req.method==='PATCH'){
    let id,patch;try{const body=await readBody(req);id=body.id;if(!allowed.has(id))throw Error('bad id');patch=validPatch(body.patch);if(!Object.keys(patch).length)throw Error('empty')}catch{return json({error:'Invalid change'},400)}
    // Conditional writes preserve different items and fields written by both phones.
    for(let tries=0;tries<6;tries++){
     const doc=await store.getWithMetadata(key,{type:'json',consistency:'strong'});
     if(!doc)return json({error:'Room not found'},404);
     const entries={...(doc.data.entries||{})};entries[id]={done:false,date:'',memo:'',...(entries[id]||{}),...patch};
     const result=await store.setJSON(key,{entries},{onlyIfMatch:doc.etag});if(result.modified)return json({entries});
    }
    return json({error:'Please retry'},409);
   }
   return json({error:'Method not allowed'},405);
  }catch(e){console.error('Bucket storage request failed',e?.name||'Error');return json({error:'Storage unavailable'},503)}
}}
