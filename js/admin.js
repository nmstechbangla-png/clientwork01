// এজেন্ট পেজের অ্যাডমিন ট্যাব। লগিন: ইউজারনেম + পাসওয়ার্ড (Apps Script: apps-script/Code.gs)
let admTok=null,admUser='',admTab='msg',admRows=[],admSeen=null,admEv=[],admSt={},admPr=[];
const admSay=m=>$('ae')?$('ae').textContent=m:toast(m),admTy=['মতামত','সমস্যা জানান','স্বেচ্ছাসেবক হতে চাই','স্লিপ অনুরোধ','ভুল তথ্য','ভোট দিয়েছে'],STS=['নতুন','চলমান','সমাধান হয়েছে'];
const IS='width:100%;min-height:42px;border:1.5px solid var(--ln,#ccd);border-radius:10px;padding:6px 10px;font:inherit;background:transparent;color:inherit;margin:4px 0';
async function admApi(b){if(!CFG.formUrl)throw new Error('formUrl নেই');const rs=await fetch(CFG.formUrl,{method:'POST',body:JSON.stringify(Object.assign({token:admTok},b))}),tx=await rs.text();let r;try{r=JSON.parse(tx)}catch(e){throw new Error('Apps Script থেকে ভুল উত্তর: '+tx.replace(/<[^>]*>/g,' ').trim().slice(0,80)+' — নতুন Code.gs পেস্ট করে New version Deploy করেছেন কিনা দেখুন।')}
 if(r.relogin){admTok=null;adm();throw new Error(r.err)}return r}
function adm(){if(admTok)return admMain();
 $('v3').innerHTML=`<div class="h2" style="margin-top:0">🔐 অ্যাডমিন লগিন</div><label for="aus">ইউজারনেম</label><input id="aus" autocomplete="username" autocapitalize="none" spellcheck="false" style="${IS}"><label for="apw">পাসওয়ার্ড</label><input id="apw" type="password" autocomplete="current-password" style="${IS}"><button class="pri" id="ag">লগিন করুন</button><p class="err" id="ae"></p>`;
 $('ag').onclick=admLogin;$('aus').onkeydown=$('apw').onkeydown=e=>{if(e.key==='Enter')admLogin()}}
async function admLogin(){const user=$('aus').value.trim(),pw=$('apw').value;if(!user||!pw)return admSay('ইউজারনেম ও পাসওয়ার্ড লিখুন।');admSay('যাচাই হচ্ছে…');
 try{const r=await admApi({action:'login',user,pw});if(!r.ok)return admSay(r.err);admTok=r.token;admUser=r.user;admMain()}
 catch(x){admSay(x.message.indexOf('fetch')>=0?'Apps Script লিংকে পৌঁছানো যায়নি। Deploy-এ Who has access: Anyone আছে কিনা এবং config.js-এর formUrl ঠিক কিনা দেখুন।':x.message)}}
function admTabs(){const T=[['msg','📩 বার্তা'],['vol','🙋 স্বেচ্ছাসেবক'],['pr','🛠️ সমস্যা'],['ev','🗓️ কর্মসূচি'],['st','⚙️ সেটিং'],['vt','🗳️ ভোটার লিস্ট'],['sec','🔐 লগিন ও পিন'],['news','📰 খবর'],['vid','🎬 ভিডিও'],['cn','📝 কনটেন্ট'],['sx','📊 পরিসংখ্যান']];
 return `<div class="ch" id="atb">${T.map(t=>`<button data-t="${t[0]}"${admTab==t[0]?' class="on"':''}>${t[1]}</button>`).join('')}<button data-t="out">বের হন</button></div><div id="abd"></div>`}
async function admMain(){$('v3').innerHTML=admTabs();$('atb').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.t==='out'){admTok=null;admRows=[];admSeen=null;return adm()}admTab=b.dataset.t;admMain()};
 const bd=$('abd');bd.innerHTML='<p class="m">লোড হচ্ছে…</p>';
 try{
  if(admTab==='msg'||admTab==='vol'){const r=await admApi({action:'list'});admRows=r.rows||[];admTab==='msg'?admShow(admRows):admVol(admRows)}
  else if(admTab==='ev'){const r=await admApi({action:'ev_get'});admEv=r.events||[];admEvShow()}
  else if(admTab==='pr'){const r=await admApi({action:'pr_list'});admPr=r.rows||[];admPrShow()}
  else if(admTab==='news')await admNews();else if(admTab==='vid')await admVid();else if(admTab==='cn')await admCn();else if(admTab==='sx')await admSx();
  else if(admTab==='vt')admVoters();
  else if(admTab==='sec')admSec();
  else if(admTab==='st'){const r=await admApi({action:'st_get'});admSt=r.settings||{};admStShow()}
 }catch(x){bd.innerHTML='<p class="err">'+esc(x.message)+'</p>'}}
const admClk=e=>{const b=e.target.closest('[data-u]');if(!b)return;b.dataset.u.startsWith('tel')?location.href=b.dataset.u:open(b.dataset.u,'_blank','noopener')};
const admCt=r=>{const p=String(r[3]||'').replace(/\D/g,'');return p?`<div class="ac" style="padding:0"><button data-u="tel:${p}">📞 ${esc(r[3])}</button><button data-u="https://wa.me/${p.replace(/^0/,'880')}">💬 হোয়াটসঅ্যাপ</button></div>`:''};
function admShow(rows,f=''){admRows=rows;if(admSeen===null){try{admSeen=+localStorage.getItem('admSeen')||0;localStorage.setItem('admSeen',Date.now())}catch(e){admSeen=0}}const nw=r=>new Date(r[0]).getTime()>admSeen;const l=rows.filter(r=>!f||r[1]==f),n=t=>a2b(rows.filter(r=>r[1]==t).length);
 $('abd').innerHTML=`<div class="h2" style="margin-top:0">মোট ${a2b(rows.length)}টি বার্তা · নতুন ${a2b(rows.filter(nw).length)}টি</div>
<div class="ch" id="af"><button data-f=""${f?'':' class="on"'}>সব</button>${admTy.map(t=>`<button data-f="${t}"${f==t?' class="on"':''}>${t} (${n(t)})</button>`).join('')}</div>
<div id="al">${l.map(r=>`<article class="card r" style="padding:12px;margin-top:10px"><div class="sub">${nw(r)?'<span class="tag m">নতুন</span> ':''}${esc(new Date(r[0]).toLocaleString('bn-BD'))} · <b>${esc(r[1])}</b></div><div class="nm">${esc(r[2])}${r[4]?' · '+esc(r[4]):''}</div><p style="margin:6px 0">${esc(r[5])}</p>${admCt(r)}</article>`).join('')||'<div class="em">কোনো বার্তা নেই।</div>'}</div><button class="pri" id="ar">🔄 রিফ্রেশ</button>`;
 $('af').onclick=e=>{const b=e.target.closest('button');if(b)admShow(admRows,b.dataset.f)};$('al').onclick=admClk;$('ar').onclick=admMain}
// স্বেচ্ছাসেবক: ওয়ার্ড অনুযায়ী
function admVol(rows){const v=rows.filter(r=>r[1]==='স্বেচ্ছাসেবক হতে চাই'),g={};v.forEach(r=>{const w=r[4]||'ওয়ার্ড জানা নেই';(g[w]=g[w]||[]).push(r)});
 const ks=Object.keys(g).sort((a,b)=>a.localeCompare(b,'bn',{numeric:true}));
 $('abd').innerHTML=`<div class="h2" style="margin-top:0">স্বেচ্ছাসেবক · মোট ${a2b(v.length)} জন</div><div class="ch">${ks.map(k=>`<button onclick="document.getElementById('vg${ks.indexOf(k)}').scrollIntoView({behavior:'smooth'})">${esc(k)} (${a2b(g[k].length)})</button>`).join('')}</div>`+
 (ks.map((k,i)=>`<div class="h2" id="vg${i}" style="margin-top:14px">${esc(k)} — ${a2b(g[k].length)} জন</div>`+g[k].map(r=>`<article class="card r" style="padding:12px;margin-top:8px"><div class="nm">${esc(r[2])}</div><p style="margin:4px 0" class="m">${esc(r[5])}</p>${admCt(r)}</article>`).join('')).join('')||'<div class="em">এখনো কোনো স্বেচ্ছাসেবক নেই।</div>')+`<button class="pri" id="avc" style="margin-top:10px">📋 তালিকা কপি করুন</button>`;
 $('abd').onclick=admClk;$('avc').onclick=()=>{const t=ks.map(k=>k+':\n'+g[k].map(r=>'  '+r[2]+' — '+r[3]).join('\n')).join('\n\n');navigator.clipboard&&navigator.clipboard.writeText(t).then(()=>toast('কপি হয়েছে ✓'))}}
// কর্মসূচি
function admEvShow(){const L=admEv.slice().sort((a,b)=>String(a.d).localeCompare(String(b.d)));admEv=L;
 $('abd').innerHTML=`<div class="h2" style="margin-top:0">আসন্ন কর্মসূচি</div><p class="m" style="margin:0 0 6px">এখানে বদলালে ওয়েবসাইটে দেখাবে; শিটে ব্যাকআপ থাকবে।</p><div id="evl">${L.map((e,i)=>`<article class="card r" style="padding:12px;margin-top:10px"><label>তারিখ<input type="date" data-i="${i}" data-k="d" value="${esc(e.d)}" style="${IS}"></label><label>সময়<input data-i="${i}" data-k="t" value="${esc(e.t)}" placeholder="যেমন: বিকাল ৪টা" style="${IS}"></label><label>স্থান<input data-i="${i}" data-k="p" value="${esc(e.p)}" placeholder="যেমন: খয়েরহুদা স্কুল মাঠ" style="${IS}"></label><label>কর্মসূচির নাম<input data-i="${i}" data-k="n" value="${esc(e.n)}" style="${IS}"></label><label>বিবরণ (ঐচ্ছিক)<input data-i="${i}" data-k="x" value="${esc(e.x)}" style="${IS}"></label><button class="pri" data-del="${i}" style="background:#b3261e;margin-top:6px">🗑 মুছুন</button></article>`).join('')||'<div class="em">কোনো কর্মসূচি নেই।</div>'}</div>
<button class="pri" id="eva" style="margin-top:10px">➕ নতুন কর্মসূচি</button><button class="pri" id="evs" style="margin-top:8px">💾 সংরক্ষণ করুন</button><p class="err" id="ae"></p>`;
 $('evl').oninput=e=>{const t=e.target;if(t.dataset.k)admEv[+t.dataset.i][t.dataset.k]=t.value};
 $('evl').onclick=e=>{const b=e.target.closest('[data-del]');if(b&&confirm('মুছে ফেলবেন?')){admEv.splice(+b.dataset.del,1);admEvShow()}};
 $('eva').onclick=()=>{admEv.push({id:'e'+Date.now(),d:'',t:'',p:'',n:'',x:''});admEvShow();scrollTo(0,document.body.scrollHeight)};
 $('evs').onclick=async()=>{const ok=admEv.filter(e=>e.d&&e.n);if(ok.length<admEv.length&&!confirm('তারিখ বা নাম ফাঁকা থাকা কর্মসূচি বাদ যাবে। চালিয়ে যাবেন?'))return;admSay('সংরক্ষণ হচ্ছে…');try{const r=await admApi({action:'ev_save',events:ok});admSay(r.ok?'সংরক্ষিত ✓ — ওয়েবসাইটে এক মিনিটের মধ্যে দেখাবে।':r.err)}catch(x){admSay(x.message)}}}
// সমস্যা ট্র্যাকার
function admPrShow(){const L=admPr;
 $('abd').innerHTML=`<div class="h2" style="margin-top:0">নাগরিকের সমস্যা · ${a2b(L.length)}টি</div><p class="m" style="margin:0 0 6px">অবস্থা বদলে সংরক্ষণ করুন। নাগরিক নম্বর দিয়ে সাইটে অবস্থা দেখতে পাবেন।</p>`+(L.map((r,i)=>`<article class="card r" style="padding:12px;margin-top:10px"><div class="sub"><b>নম্বর ${a2b(r[0])}</b> · ${esc(new Date(r[1]).toLocaleString('bn-BD'))}${r[4]?' · '+esc(r[4]):''}</div><div class="nm">${esc(r[2])} — ${esc(r[5])}</div><p style="margin:6px 0">${esc(r[6])}</p>${admCt(r)}<select data-i="${i}" data-k="s" style="${IS}">${STS.map(s=>`<option${r[7]==s?' selected':''}>${s}</option>`).join('')}</select><input data-i="${i}" data-k="n" value="${esc(r[8]||'')}" placeholder="মন্তব্য (নাগরিক দেখতে পাবেন)" style="${IS}"><button class="pri" data-sv="${i}">💾 সংরক্ষণ</button></article>`).join('')||'<div class="em">এখনো কোনো সমস্যা জমা পড়েনি।</div>');
 $('abd').onclick=async e=>{admClk(e);const b=e.target.closest('[data-sv]');if(!b)return;const i=+b.dataset.sv,c=b.parentNode,st=c.querySelector('select').value,nt=c.querySelector('input').value;b.textContent='…';
  try{const r=await admApi({action:'pr_set',id:String(L[i][0]),status:st,note:nt});if(r.ok){L[i][7]=st;L[i][8]=nt;toast('সংরক্ষিত ✓')}else toast(r.err)}catch(x){toast(x.message)}b.textContent='💾 সংরক্ষণ'}}
// সেটিং: ভোটের তারিখ, নোটিশ, ওয়ার্ডের তথ্য
function admStShow(){const S=admSt,W=[8];
 $('abd').innerHTML=`<div class="h2" style="margin-top:0">ওয়েবসাইট সেটিং</div><label>ভোটের তারিখ ও সময় (কাউন্টডাউন)<input type="datetime-local" id="s_vd" value="${esc(S.voteDate||'')}" style="${IS}"></label><label>হোমপেজের নোটিশ (ঐচ্ছিক)<input id="s_nt" value="${esc(S.notice||'')}" placeholder="যেমন: আগামীকাল সন্ধ্যায় উঠান বৈঠক" style="${IS}"></label>
<label>মার্কার নাম<input id="c_symbol" value="${esc(S.symbol||'')}" style="${IS}"></label><label>ফোন<input id="c_phone" value="${esc(S.phone||'')}" style="${IS}"></label><label>হোয়াটসঅ্যাপ নম্বর<input id="c_wa" value="${esc(S.wa||'')}" style="${IS}"></label><label>যোগাযোগকারীর নাম<input id="c_contact" value="${esc(S.contact||'')}" style="${IS}"></label><label>ফেসবুক লিংক<input id="c_fb" value="${esc(S.fb||'')}" style="${IS}"></label><label>অফিসের ঠিকানা/ফোন<input id="c_office" value="${esc(S.office||'')}" style="${IS}"></label><div class="h2" style="margin-top:14px">ওয়ার্ডের তথ্য</div><p class="m" style="margin:0 0 6px">প্রতি ওয়ার্ডের সমস্যা ও কাজ কমা (,) বা নতুন লাইন দিয়ে লিখুন।</p>`+W.map(n=>`<details class="card r" style="padding:10px;margin-top:8px"><summary><b>ওয়ার্ড ${a2b(n)}</b></summary><label>প্রধান সমস্যা<textarea id="s_p${n}" rows="3" style="${IS}">${esc(S['ward'+n+'p']||'')}</textarea></label><label>কাজ / পরিকল্পনা<textarea id="s_w${n}" rows="3" style="${IS}">${esc(S['ward'+n+'w']||'')}</textarea></label></details>`).join('')+`<button class="pri" id="sts" style="margin-top:10px">💾 সংরক্ষণ করুন</button><p class="err" id="ae"></p>`;
 $('sts').onclick=async()=>{const o={voteDate:$('s_vd').value,notice:$('s_nt').value};['symbol','phone','wa','contact','fb','office'].forEach(k=>o[k]=$('c_'+k).value.trim());W.forEach(n=>{o['ward'+n+'p']=$('s_p'+n).value;o['ward'+n+'w']=$('s_w'+n).value});admSay('সংরক্ষণ হচ্ছে…');try{const r=await admApi({action:'st_save',settings:o});admSay(r.ok?'সংরক্ষিত ✓ — ওয়েবসাইটে এক মিনিটের মধ্যে দেখাবে।':r.err)}catch(x){admSay(x.message)}}}

{const s=document.createElement('script');s.src='js/admin2.js?v10';document.head.appendChild(s)}

// ---------- ভোটার তালিকা আপলোড ----------
function admVoters(){
 $('abd').innerHTML=`<div class="h2" style="margin-top:0">ভোটার তালিকা আপডেট</div><p class="m">JSON ফাইল বেছে নিন। নতুন আপলোডে আগের তালিকা বদলে যাবে। তালিকা শুধু আপনার Google Sheet-এ থাকে।</p><input type="file" id="vf" accept=".json,application/json"><p class="err" id="ae"></p>
`;
 $('vf').onchange=async e=>{const f=e.target.files[0];if(!f)return;
  try{const j=JSON.parse(await f.text()),list=Array.isArray(j)?j:j.voters;if(!Array.isArray(list)||!list.length)return admSay('ফাইলটি ঠিক নয়।');
   const rows=list.map(v=>[v.serial,v.gender,v.name||'',v.voter_no||'',v.father||'',v.mother||'',v.profession||'',v.date_of_birth||'',v.address||'',v.status==='active'?'':v.status||'']);
   if(!confirm(a2b(rows.length)+'টি এন্ট্রি আপলোড হবে। আগের তালিকা বদলে যাবে।'))return;
   admSay('আপলোড হচ্ছে…');const r=await admApi({action:'voters_put',rows});admSay(r.ok?'✓ '+a2b(r.n)+'টি এন্ট্রি জমা হয়েছে। নতুন তালিকা দেখতে পেজটি রিফ্রেশ করুন।':r.err)
  }catch(x){admSay(x.message||'ফাইলটি পড়া যায়নি।')}finally{e.target.value=''}};}
// ---------- ইউজার, পাসওয়ার্ড ও এজেন্ট পিন ----------
function admSec(){
 $('abd').innerHTML=`<div class="h2" style="margin-top:0">ইউজার ও পাসওয়ার্ড বদলান</div><label for="cu">ইউজারনেম</label><input id="cu" value="${esc(admUser)}" autocapitalize="none" spellcheck="false" style="${IS}"><label for="cp1">নতুন পাসওয়ার্ড (না বদলালে খালি রাখুন)</label><input id="cp1" type="password" autocomplete="new-password" style="${IS}"><label for="cp2">নতুন পাসওয়ার্ড আবার</label><input id="cp2" type="password" autocomplete="new-password" style="${IS}"><label for="cp0">বর্তমান পাসওয়ার্ড</label><input id="cp0" type="password" autocomplete="current-password" style="${IS}"><button class="pri" id="cs">সংরক্ষণ করুন</button>
<div class="h2" style="margin-top:18px">এজেন্ট পিন বদলান</div><input id="np" inputmode="numeric" maxlength="6" placeholder="নতুন ৬ সংখ্যার পিন" style="${IS}"><button class="pri" id="nps">পিন বদলান</button><p class="err" id="ae"></p>`;
 $('cs').onclick=async()=>{const user=$('cu').value.trim(),pw=$('cp1').value,old=$('cp0').value;
  if(!old)return admSay('বর্তমান পাসওয়ার্ড দিন।');if(pw!==$('cp2').value)return admSay('নতুন পাসওয়ার্ড দুই ঘরে মেলেনি।');
  try{const r=await admApi({action:'cred_set',user,pw,old});if(!r.ok)return admSay(r.err);admTok=r.token;admUser=r.user;$('cp0').value=$('cp1').value=$('cp2').value='';admSay('সংরক্ষিত ✓')}catch(x){admSay(x.message)}};
 $('nps').onclick=async()=>{const p=d2a($('np').value.trim());if(!/^\d{6}$/.test(p))return admSay('৬ সংখ্যার পিন দিন।');
  try{const r=await admApi({action:'pin_set',pin:p});if(!r.ok)return admSay(r.err);try{sessionStorage.setItem('vp',p)}catch(e){}$('np').value='';admSay('পিন বদলেছে ✓')}catch(x){admSay(x.message)}}}
