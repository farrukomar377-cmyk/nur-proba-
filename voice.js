// Записанный живой женский голос: voice/<язык>_<код>.mp3. Нет записи — читает голос телефона.
const Voice=(()=>{
 const idx=typeof VOICE_INDEX==='undefined'?{}:VOICE_INDEX, known=new Set();
 for(const[pack,list]of Object.entries(idx))for(const h of list)known.add((pack==='en'?'en_':'ru_')+h);
 const code=s=>{let h=0x811c9dc5;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),0x01000193)>>>0;return h.toString(16).padStart(8,'0')};
 // имена записей для всех предложений текста или null, если хоть одной нет
 function find(text,ln='ru'){const parts=ln==='en'?[String(text)]:String(text).split(/(?<=[.!?…])\s+|(?<=,)\s+(?=а )/).filter(x=>/[А-Яа-яЁё0-9]/.test(x));
  const ids=parts.map(p=>`${ln}_${code(p)}`);return ids.length&&ids.every(i=>known.has(i))?ids:null}
 const blobs=new Map(),url=id=>{if(!blobs.has(id)){if(blobs.size>60)for(const[k,v]of blobs){v.then(u=>URL.revokeObjectURL(u),()=>{});blobs.delete(k);break}
   const p=fetch(`voice/${id}.mp3`).then(r=>{if(!r.ok)throw r.status;return r.blob()}).then(b=>URL.createObjectURL(b));p.catch(()=>blobs.delete(id));blobs.set(id,p)}return blobs.get(id)};
 const el=new Audio();let token=0,done=null,open=false;
 function stop(){token++;el.onended=el.onerror=null;el.pause();const d=done;done=null;d?.(true)}
 // iPhone разрешает звук только после касания: при первом касании «открываем» проигрыватель тишиной
 const unlock=()=>{if(open)return;open=true;if(done)return;el.src='data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQIAAAAAAA==';el.play().catch(()=>{open=false})};
 for(const e of['touchend','click'])addEventListener(e,unlock,true);
 // обещание: true — прозвучало или остановлено, false — записи нет (например, без интернета)
 function play(ids,rate=1){rate*=.92;   // чуть медленнее, чтобы ребёнок успевал
  stop();const mine=token;return new Promise(res=>{done=res;let i=0;
   const end=ok=>{if(mine!==token)return;done=null;res(ok)};
   const next=()=>{if(mine!==token)return;if(i>=ids.length)return end(true);
    url(ids[i++]).then(u=>{if(mine!==token)return;el.src=u;el.defaultPlaybackRate=el.playbackRate=rate;el.onended=()=>setTimeout(next,200);el.onerror=()=>end(false);el.play().catch(()=>end(false))},()=>end(false))};
   next()})}
 // заранее сохранить записи раздела, чтобы голос работал без интернета
 const warmed=new Set();
 async function warm(packs){if(!navigator.serviceWorker?.controller||navigator.connection?.saveData)return;
  for(const p of packs){if(warmed.has(p)||!idx[p])continue;warmed.add(p);const list=[...idx[p]];
   const one=async()=>{while(list.length){const h=list.pop();try{await(await fetch(`voice/${p==='en'?'en_':'ru_'}${h}.mp3`)).blob()}catch(e){warmed.delete(p);return}}};
   await Promise.all([one(),one(),one()])}}
 return{find,play,stop,warm}
})();
