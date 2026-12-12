const hit=k=>{if(!CFG.formUrl)return;try{if(sessionStorage.getItem('h_'+k))return;sessionStorage.setItem('h_'+k,'1')}catch(e){}fetch(CFG.formUrl+'?a=hit&k='+k,{mode:'no-cors'}).catch(()=>{})};
function go(t){
 document.querySelectorAll('main>section').forEach(s=>s.classList.toggle('on',s.id===t));
 document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.go===t));
 scrollTo(0,0);hit(t);document.dispatchEvent(new CustomEvent('tab',{detail:t}));
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)go(b.dataset.go)});
function render(){
 document.querySelectorAll('[data-c]').forEach(e=>e.textContent=CFG[e.dataset.c]||'');
 const s=$('sym');s.hidden=!(CFG.symbol||CFG.symbolImg);
 s.innerHTML=(CFG.symbol?'মার্কা: '+esc(CFG.symbol):'')+(CFG.symbolImg?`<img src="${esc(CFG.symbolImg)}" alt="মার্কা">`:'');
 $('mf').innerHTML=CFG.pledges.map((p,i)=>`<details class="card"${i?'':' open'}><summary>${bn(i+1)}. ${esc(p.t)}</summary><ul>${p.pts.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details>`).join('');
 const w=$('when');w.hidden=!CFG.voteDate&&!CFG.center;
 w.innerHTML=(CFG.voteDate?`<b>ভোটের তারিখ:</b> ${esc(dateBn(CFG.voteDate))}<br>`:'')+(CFG.center?`<b>ভোটকেন্দ্র:</b> ${esc(CFG.center)}`:'');
 const cd=$('cd'),days=CFG.voteDate?Math.ceil((new Date(CFG.voteDate+'T00:00:00+06:00')-Date.now())/864e5):-1;
 cd.hidden=!(days>=0);if(days>=0)cd.innerHTML=days?`🗳️ ভোটের বাকি <b>${bn(days)}</b> দিন`:'🗳️ <b>আজ ভোট</b>';
 const c=[];
 if(CFG.phone)c.push(`📞 <a href="tel:${esc(d2a(CFG.phone).replace(/[^\d+]/g,''))}">${esc(CFG.phone)}</a>`);
 if(CFG.wa)c.push(`💬 <a href="https://wa.me/${d2a(CFG.wa).replace(/\D/g,'').replace(/^0/,'880')}" target="_blank" rel="noopener">হোয়াটসঅ্যাপ</a>`);
 if(/^https:\/\//.test(CFG.fb))c.push(`📘 <a href="${esc(CFG.fb)}" target="_blank" rel="noopener">ফেসবুক</a>`);
 if(CFG.office)c.push('🏠 '+esc(CFG.office));
 $('contact').hidden=!c.length;$('contact').innerHTML='<h2>যোগাযোগ</h2>'+c.map(x=>`<p>${x}</p>`).join('');
}
const dateBn=d=>{const t=new Date(d+'T00:00:00+06:00');return isNaN(t)?d:t.toLocaleDateString('bn-BD',{timeZone:'Asia/Dhaka',day:'numeric',month:'long',year:'numeric'})};
const GUIDE=[['ভোটার নম্বর ও কেন্দ্র জেনে নিন','সহায়তা বাটন থেকে বা আমাদের স্বেচ্ছাসেবকের কাছ থেকে ক্রমিক নম্বর জেনে নিন।'],['পরিচয়পত্র সঙ্গে রাখুন','জাতীয় পরিচয়পত্র ও ভোটার স্লিপ সঙ্গে থাকলে কাজ সহজ হয়।'],['সকাল সকাল কেন্দ্রে যান','শান্তভাবে লাইনে দাঁড়ান।'],['ব্যালট নিন','কর্মকর্তা নাম যাচাই করে ব্যালট দেবেন।'],['গোপন কক্ষে সিল দিন','মেম্বার পদের ব্যালটে পছন্দের প্রতীকের ঘরে একটি সিল দিন।'],['বাক্সে ফেলুন','ব্যালট ভাঁজ করে নির্দিষ্ট বাক্সে ফেলুন।']];
$('gs').innerHTML=GUIDE.map(g=>`<li><b>${g[0]}</b><br><span class="m">${g[1]}</span></li>`).join('');
$('gs').onclick=e=>{const l=e.target.closest('li');if(l)l.classList.toggle('done')};
$('dk').onclick=()=>{const r=document.documentElement,d=r.dataset.theme!=='dark';r.dataset.theme=d?'dark':'';try{localStorage.setItem('dk',d?'1':'0')}catch(e){}};
$('share').onclick=async()=>{const t=`${CFG.name} ভাইকে ${CFG.ward}ের মেম্বার হিসেবে দেখতে চাই।`;hit('share');
 if(navigator.share){try{await navigator.share({text:t,url:CFG.site})}catch(e){}}else open('https://wa.me/?text='+encodeURIComponent(t+'\n'+CFG.site),'_blank','noopener')};
$('join').onclick=()=>{go('form');$('ft').value='স্বেচ্ছাসেবক হতে চাই'};
$('fs').onclick=async()=>{
 const name=$('fn').value.trim(),msg=$('fm').value.trim(),x=$('fx'),b=$('fs');
 if($('hp').value)return;
 if(!name||!msg&&$('ft').value!=='স্বেচ্ছাসেবক হতে চাই')return x.textContent='নাম ও বার্তা লিখুন।';
 b.disabled=true;x.textContent='পাঠানো হচ্ছে…';
 const r=await api({action:'msg',type:$('ft').value,name,phone:$('fp').value.trim(),ward:$('fw').value,msg});
 b.disabled=false;x.textContent=r.ok?'✓ পৌঁছে গেছে। ধন্যবাদ।':r.err;if(r.ok)$('fm').value='';
};
let dp;addEventListener('beforeinstallprompt',e=>{e.preventDefault();dp=e;$('inst').hidden=false});
$('inst').onclick=()=>{if(dp){dp.prompt();dp=null;$('inst').hidden=true;hit('install')}};
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
document.addEventListener('cfg',render);render();loadPub();hit('visit');
