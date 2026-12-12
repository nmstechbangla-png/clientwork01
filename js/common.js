// সব পেজের সাধারণ ফাংশন
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const BN='০১২৩৪৫৬৭৮৯',bn=s=>String(s).replace(/\d/g,d=>BN[d]),d2a=s=>String(s).replace(/[০-৯]/g,d=>BN.indexOf(d));
const toast=m=>{const e=$('tt');e.textContent=m;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2600)};
const SETKEYS=['symbol','symbolImg','slogan','bio','phone','wa','fb','office','center','voteDate'];
async function api(body){
 if(!CFG.formUrl)return{ok:false,err:'সার্ভার এখনো যুক্ত হয়নি।'};
 try{const r=await fetch(CFG.formUrl,{method:'POST',body:JSON.stringify(body)});return await r.json()}
 catch(e){return{ok:false,err:'ইন্টারনেট বা সার্ভারে সমস্যা। আবার চেষ্টা করুন।'}}
}
// অ্যাডমিনে বদলানো তথ্য সার্ভার থেকে এনে CFG-তে বসায়
async function loadPub(){
 try{const c=JSON.parse(localStorage.getItem('pub'));if(c)applyPub(c)}catch(e){}
 if(!CFG.formUrl)return;
 try{const o=await(await fetch(CFG.formUrl+'?a=pub')).json();if(o.ok){applyPub(o);try{localStorage.setItem('pub',JSON.stringify(o))}catch(e){}}}catch(e){}
}
function applyPub(o){for(const k of SETKEYS)if(o.settings&&k in o.settings)CFG[k]=o.settings[k];if(o.pledges&&o.pledges.length)CFG.pledges=o.pledges;document.dispatchEvent(new Event('cfg'))}
try{if(localStorage.getItem('dk')==='1')document.documentElement.dataset.theme='dark'}catch(e){}
