const CATS=[['homework','功課'],['tests','評量測驗'],['items','攜帶物品或費用']];
const BANDS=['100','≧95','≧90','≧80','≧75','≧70','≧60','60↓'];
const WEEK=['日','一','二','三','四','五','六'];
const today=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Taipei'}).format(new Date());
const $=s=>document.querySelector(s);
function el(tag,attrs,...kids){const n=document.createElement(tag);for(const k in attrs||{}){if(k.startsWith('on'))n[k]=attrs[k];else if(k==='class')n.className=attrs[k];else n.setAttribute(k,attrs[k])}n.append(...kids.flat().filter(x=>x!=null&&x!==false));return n}
function toast(t){const m=$('#msg');m.textContent=t;m.style.display='block';clearTimeout(m.t);m.t=setTimeout(()=>m.style.display='none',3500)}
async function api(fn,...args){
  try{
    if(!API_URL.startsWith('http'))throw new Error('請先在 config.js 填入 Apps Script 網址');
    const res=await fetch(API_URL,{method:'POST',body:JSON.stringify({fn,args})});
    const out=await res.json().catch(()=>{throw new Error('接口回應錯誤，請檢查部署權限是否為「所有人」')});
    if(!out.ok)throw new Error(out.error);
    return out.data;
  }catch(e){toast(e.message==='Failed to fetch'?'連不到資料庫，請檢查網址與部署權限':e.message);throw e}
}

// 預設節次時間，可在後台修改
const BELL=['08:15-09:05','09:15-10:00','10:10-11:55','11:05-11:50','13:05-13:50','14:00-14:45','14:55-15:40','16:00-16:45'];
