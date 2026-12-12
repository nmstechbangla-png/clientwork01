// এজেন্ট: খুঁজুন, পরিসংখ্যান, অ্যাডমিন। ভোটার তালিকা পিন যাচাইয়ের পর সার্ভার থেকে আসে।
(()=>{
let V=null,view='find',G='',token='',cur=null;
const SS={g:k=>{try{return sessionStorage.getItem(k)}catch(e){return null}},s:(k,v)=>{try{v===null?sessionStorage.removeItem(k):sessionStorage.setItem(k,v)}catch(e){}}};
const norm=s=>d2a(String(s||'').normalize('NFC')).toLowerCase().replace(/মোছা[ঃ:]|মোসা[ঃ:]|মো[ঃ:]|[\s.,ঃ:()\-]/g,'').replace(/ী/g,'ি').replace(/ূ/g,'ু').replace(/ণ/g,'ন').replace(/[শষ]/g,'স');
const O=a=>({s:a[0],g:a[1],n:a[2],v:String(a[3]),f:a[4],m:a[5],p:a[6],d:a[7],a:a[8],st:a[9]});
function show(){
 document.querySelectorAll('.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.v===view));
 $('adm').hidden=view!=='adm';$('lock').hidden=view==='adm'||!!V;
 $('find').hidden=view!=='find'||!V;$('stat').hidden=view!=='stat'||!V;
 if(view==='stat'&&V)stats();
}
document.querySelector('.tabs').onclick=e=>{const b=e.target.closest('button');if(b){view=b.dataset.v;show()}};

// ---------- এজেন্ট লগইন ----------
async function enter(pin){
 $('le').textContent='যাচাই হচ্ছে…';
 const r=await api({action:'agent',pin});
 if(!r.ok){$('le').textContent=r.err;SS.s('pin',null);return}
 V=r.voters.map(O);V.forEach(v=>v.k=norm(v.n)+'|'+norm(v.f)+'|'+norm(v.m)+'|'+v.v);
 SS.s('pin',pin);$('le').textContent='';$('pin').value='';show();search();
 if(!V.length)$('cnt').textContent='তালিকা এখনো আপলোড হয়নি। অ্যাডমিন → ভোটার তালিকা আপলোড।';
}
$('enter').onclick=()=>enter(d2a($('pin').value.trim()));
$('pin').onkeydown=e=>{if(e.key==='Enter')$('enter').click()};
$('out').onclick=()=>{V=null;SS.s('pin',null);$('rs').innerHTML='';show()};

// ---------- খুঁজুন ----------
function search(){
 if(!V)return;const raw=d2a($('q').value.trim()),q=norm(raw),num=/^\d{1,4}$/.test(raw);
 const L=V.filter(v=>(!G||v.g===G)&&(!raw||(num?String(v.s)===raw:q&&v.k.includes(q))));
 $('cnt').textContent=bn(L.length)+' জন'+(L.length>60?' (প্রথম ৬০ জন দেখানো হচ্ছে, নাম লিখে ছোট করুন)':'');
 $('rs').innerHTML=L.slice(0,60).map(v=>{const i=V.indexOf(v);
  if(!v.n)return`<div class="card"><b>ক্রমিক ${bn(v.s)} (${esc(v.g)})</b><p class="m">${esc(v.st)}</p></div>`;
  return`<div class="card"><div class="vr"><div><b>${esc(v.n)}</b><div class="m">${esc(v.g)} · পিতা: ${esc(v.f)}</div></div><div class="sn"><small>ক্রমিক নং</small><strong>${bn(v.s)}</strong></div></div>
  <div class="kv"><span>ভোটার নং</span><b>${bn(esc(v.v))}</b><span>মাতা</span><div>${esc(v.m)}</div><span>জন্মতারিখ</span><div>${bn(esc(v.d))}</div><span>পেশা</span><div>${esc(v.p)}</div><span>ঠিকানা</span><div>${esc(v.a)}</div></div>
  <button class="chip" data-slip="${i}">🧾 ভোটার স্লিপ</button></div>`}).join('');
}
$('q').oninput=search;
document.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{G=b.dataset.g;document.querySelectorAll('[data-g]').forEach(c=>c.classList.toggle('on',c===b));search()});

// ---------- ভোটার স্লিপ ----------
const img=s=>new Promise(r=>{if(!s)return r(null);const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=s});
async function slip(v){
 cur=v;try{await document.fonts.load('700 40px "Anek Bangla"','মেম্বার');await document.fonts.load('40px BnEmbed','মেম্বার')}catch(e){}
 const[cp,sy]=await Promise.all([img(CFG.photo),img(CFG.symbolImg)]),c=$('sc'),x=c.getContext('2d');
 const t=(s,a,b,px,w,col,wt=700)=>{do x.font=`${wt} ${px}px "Anek Bangla",BnEmbed,sans-serif`;while(x.measureText(s).width>w&&--px>14);x.fillStyle=col;x.fillText(s,a,b)};
 x.textAlign='center';x.fillStyle='#fff';x.fillRect(0,0,900,1120);x.fillStyle='#14304f';x.fillRect(0,0,900,330);x.fillStyle='#f2a922';x.fillRect(0,330,900,10);
 x.save();x.beginPath();x.arc(170,170,125,0,7);x.fillStyle='#ffe3a3';x.fill();x.clip();if(cp)x.drawImage(cp,40,48,260,260*cp.height/cp.width);x.restore();
 t(CFG.name+' ভাইকে',595,135,52,540,'#fff');t('মেম্বার হিসেবে দেখতে চাই',595,200,40,540,'#f2a922');t(CFG.ward+', '+CFG.union,595,260,30,540,'#fff',600);
 t('ভোটার স্লিপ',450,400,44,800,'#14304f');
 x.fillStyle='#fdf1d6';x.fillRect(60,430,780,190);t('ক্রমিক নং ('+v.g+')',450,480,34,740,'#5c4708',600);t(bn(v.s),450,590,110,740,'#14304f',800);
 x.textAlign='left';let y=690;for(const[k,val]of[['নাম',v.n],['ভোটার নং',bn(v.v)],['পিতা',v.f],['মাতা',v.m],['কেন্দ্র',CFG.center||'ঘোষণার পর জানানো হবে']]){t(k,70,y,30,170,'#647080',600);t(val,260,y,36,580,'#17202b');y+=70}
 x.textAlign='center';if(sy){const s=90/sy.height;x.drawImage(sy,70,1010,sy.width*s,90)}
 t(CFG.symbol?'মার্কা: '+CFG.symbol:'আপনাদের দোয়া ও সমর্থন প্রত্যাশী',450,1068,36,620,'#c8372d');
 $('slip').hidden=false;
}
$('rs').onclick=e=>{const b=e.target.closest('[data-slip]');if(b)slip(V[+b.dataset.slip])};
const blob=()=>new Promise(r=>$('sc').toBlob(r,'image/png'));
const save=b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='slip-'+cur.s+'.png';document.body.appendChild(a);a.click();a.remove()};
$('sd').onclick=async()=>save(await blob());
$('sh').onclick=async()=>{const b=await blob(),f=new File([b],'slip.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]})}catch(e){}}else save(b)};
$('sx').onclick=()=>$('slip').hidden=true;

// ---------- পরিসংখ্যান ----------
function age(d){const m=d2a(d||'').match(/(\d{1,2})\D(\d{1,2})\D(\d{4})/);if(!m)return null;const n=new Date();let a=n.getFullYear()-m[3];if(n.getMonth()+1<+m[2]||(n.getMonth()+1===+m[2]&&n.getDate()<+m[1]))a--;return a}
const bars=rows=>{const max=Math.max(1,...rows.map(r=>r[1]));return rows.map(([k,n])=>`<div class="st"><span>${esc(k)}</span><i style="width:${n/max*55}%"></i><b>${bn(n)}</b></div>`).join('')};
function stats(){
 const L=V.filter(v=>v.n),g=x=>L.filter(v=>v.g===x).length;
 const bands=[['১৮–২৫',0,25],['২৬–৩৫',26,35],['৩৬–৪৫',36,45],['৪৬–৬০',46,60],['৬০-এর বেশি',61,200]].map(([k,a,b])=>[k,L.filter(v=>{const n=age(v.d);return n!==null&&n>=a&&n<=b}).length]);
 const P={};L.forEach(v=>{const k=v.p||'অন্যান্য';P[k]=(P[k]||0)+1});
 $('stat').innerHTML=`<div class="card big"><div><b>${bn(L.length)}</b>মোট ভোটার</div><div><b>${bn(g('পুরুষ'))}</b>পুরুষ</div><div><b>${bn(g('মহিলা'))}</b>মহিলা</div></div>
 <div class="card"><h2>বয়স অনুযায়ী</h2>${bars(bands)}</div><div class="card"><h2>পেশা অনুযায়ী</h2>${bars(Object.entries(P).sort((a,b)=>b[1]-a[1]).slice(0,10))}</div>
 <p class="m">মাইগ্রেট হওয়া ${bn(V.length-L.length)}টি ক্রমিক হিসাবের বাইরে।</p>`;
}

// ---------- অ্যাডমিন ----------
const adm=async(action,more)=>{const r=await api({action,token,...more});if(!r.ok){toast(r.err);if(r.relogin)logout()}return r};
function logout(){token='';SS.s('tk',null);$('ap').hidden=true;$('al').hidden=false;$('o2w').hidden=true;$('pw').value=$('code').value=''}
$('ao').onclick=logout;
$('o1').onclick=async()=>{const b=$('o1');b.disabled=true;$('ae').textContent='পাঠানো হচ্ছে…';const r=await api({action:'otp1',pw:$('pw').value});b.disabled=false;$('ae').textContent=r.ok?r.mail+' ঠিকানায় কোড গেছে।':r.err;if(r.ok)$('o2w').hidden=false};
$('o2').onclick=async()=>{const r=await api({action:'otp2',pw:$('pw').value,code:d2a($('code').value)});if(!r.ok)return $('ae').textContent=r.err;token=r.token;SS.s('tk',token);$('ae').textContent='';panel()};
const FIELDS=[['symbol','মার্কার নাম'],['slogan','স্লোগান'],['bio','পরিচিতি'],['phone','ফোন'],['wa','হোয়াটসঅ্যাপ নম্বর'],['fb','ফেসবুক লিংক'],['office','অফিসের ঠিকানা'],['center','ভোটকেন্দ্র'],['voteDate','ভোটের তারিখ']];
let symImg='';
function panel(){
 $('al').hidden=true;$('ap').hidden=false;symImg=CFG.symbolImg||'';
 $('sf').innerHTML=FIELDS.map(([k,l])=>`<label>${l}${k==='bio'?`<textarea id="s_${k}" rows="4">${esc(CFG[k])}</textarea>`:`<input id="s_${k}" type="${k==='voteDate'?'date':'text'}" value="${esc(CFG[k])}">`}</label>`).join('');
 $('sis').textContent=symImg?'একটি মার্কার ছবি আছে।':'';
 $('pt').value=CFG.pledges.map(p=>[p.t,...p.pts].join('\n')).join('\n\n');
}
$('si').onchange=async e=>{const f=e.target.files[0];if(!f)return;const i=await img(URL.createObjectURL(f));if(!i)return toast('ছবিটি খোলা যায়নি');
 let size=240,data;do{const c=document.createElement('canvas'),s=Math.min(1,size/Math.max(i.width,i.height));c.width=Math.round(i.width*s);c.height=Math.round(i.height*s);c.getContext('2d').drawImage(i,0,0,c.width,c.height);data=c.toDataURL('image/png');size-=40}while(data.length>45000&&size>40);
 symImg=data;$('sis').textContent='ছবি নেওয়া হয়েছে, "সংরক্ষণ করুন" চাপুন।'};
$('ss').onclick=async()=>{const s={symbolImg:symImg};FIELDS.forEach(([k])=>s[k]=$('s_'+k).value.trim());const r=await adm('set_save',{settings:s});if(r.ok){Object.assign(CFG,s);toast('সংরক্ষণ হয়েছে ✓')}};
$('ps').onclick=async()=>{const list=$('pt').value.split(/\n\s*\n/).map(b=>b.split('\n').map(x=>x.trim()).filter(Boolean)).filter(b=>b.length).map(b=>({t:b[0],pts:b.slice(1)}));
 if(!list.length)return toast('ইশতেহার ফাঁকা');const r=await adm('pl_save',{pledges:list});if(r.ok){CFG.pledges=list;toast('সংরক্ষণ হয়েছে ✓')}};
$('vf').onchange=async e=>{const f=e.target.files[0];if(!f)return;const o=$('vs');
 try{const j=JSON.parse(await f.text()),list=Array.isArray(j)?j:j.voters;if(!Array.isArray(list)||!list.length)throw 0;
  const rows=list.map(v=>[v.serial,v.gender,v.name||'',v.voter_no||'',v.father||'',v.mother||'',v.profession||'',v.date_of_birth||'',v.address||'',v.status==='active'?'':v.status||'']);
  if(!confirm(bn(rows.length)+'টি এন্ট্রি আপলোড হবে। আগের তালিকা বদলে যাবে।'))return;
  o.textContent='আপলোড হচ্ছে…';const r=await adm('voters_put',{rows});o.textContent=r.ok?'✓ '+bn(r.n)+'টি এন্ট্রি জমা হয়েছে':r.err;
 }catch(x){o.textContent='ফাইলটি ঠিক নয়।'}finally{e.target.value=''}};
$('nps').onclick=async()=>{const r=await adm('pin_set',{pin:d2a($('np').value.trim())});if(r.ok){$('np').value='';toast('পিন বদলেছে ✓')}};
const NM={visit:'মোট ভিজিট',home:'হোম',make:'ব্যানার পেজ',manifesto:'ইশতেহার',drug:'মাদকবিরোধী',guide:'গাইড',form:'মতামত',chat:'সহায়তা',share:'শেয়ার',install:'ইনস্টল',ban1:'ব্যানার ১',ban2:'ব্যানার ২',ban3:'ব্যানার ৩'};
$('vl').onclick=async()=>{const r=await adm('sx_get');if(r.ok)$('vc').innerHTML=r.rows.length?bars(r.rows.map(([k,n])=>[NM[k]||k,n])):'<p class="m">এখনো কিছু নেই।</p>'};
$('ml').onclick=async()=>{const r=await adm('msgs');if(r.ok)$('ms').innerHTML=r.rows.length?r.rows.map(([t,ty,n,p,w,m])=>`<hr><b>${esc(n)}</b> · ${esc(ty)}<div class="m">${esc(new Date(t).toLocaleString('bn-BD'))} · ${esc(w)} ${p?'· <a href="tel:'+esc(String(p).replace(/[^\d+]/g,''))+'">'+esc(p)+'</a>':''}</div><p>${esc(m)}</p>`).join(''):'<p class="m">এখনো কোনো বার্তা নেই।</p>'};

loadPub().then(()=>{token=SS.g('tk')||'';if(token)panel();const p=SS.g('pin');if(p)enter(p)});
show();
})();
