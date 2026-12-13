// অ্যাডমিনের নতুন ট্যাব (ভার্সন ১১): ভোট কেন্দ্র, সমর্থন ও রেফারেল, জরিপ ও টাইমলাইন, বিশ্লেষণ, এআই সহকারী, ব্যাকআপ
// admin.js-এর পরে লোড হয়; লগইন (ইউজারনেম + পাসওয়ার্ড) আগের মতোই।
(function(){
const B=()=>$('abd'),ld=()=>{B().innerHTML='<p class="m">লোড হচ্ছে…</p>'},ok=m=>toast(m||'সংরক্ষিত ✓');
const I=a=>`<input style="${IS}" ${a}>`,TA=(a,v,r)=>`<textarea style="${IS};min-height:${r||70}px;resize:vertical" ${a}>${esc(v||'')}</textarea>`;
const lines=t=>String(t||'').split('\n').map(x=>x.trim()).filter(Boolean);
const bar=(l,v,mx,c)=>`<div style="margin:8px 0"><div style="display:flex;justify-content:space-between;font-size:14px"><span>${l}</span><b>${a2b(v)}</b></div><div style="height:8px;border-radius:99px;background:var(--ln,#dde5e0);overflow:hidden"><div style="height:100%;width:${mx?Math.round(v/mx*100):0}%;background:${c||'var(--c,#0a5c43)'}"></div></div></div>`;
const todayBD=()=>new Date(Date.now()+6*36e5).toISOString().slice(0,10);
const NEW=['cen','sup','pl','an','ai','bk'];
// ---- ট্যাব তালিকা ও মূল রাউটার ----
admTabs=function(){const T=[['msg','📩 বার্তা'],['vol','🙋 স্বেচ্ছাসেবক'],['pr','🛠️ সমস্যা'],['ev','🗓️ কর্মসূচি'],['cen','📍 ভোট কেন্দ্র'],['sup','🤝 সমর্থন'],['pl','🗳️ জরিপ'],['st','⚙️ সেটিং'],['vt','🗳️ ভোটার লিস্ট'],['sec','🔐 লগিন ও পিন'],['news','📰 খবর'],['vid','🎬 ভিডিও'],['cn','📝 কনটেন্ট'],['sx','📊 পরিসংখ্যান'],['an','📈 বিশ্লেষণ'],['ai','🤖 সহকারী'],['bk','💾 ব্যাকআপ']];
 return `<div class="ch" id="atb">${T.map(t=>`<button data-t="${t[0]}"${admTab==t[0]?' class="on"':''}>${t[1]}</button>`).join('')}<button data-t="out">বের হন</button></div><div id="abd"></div>`};
const _main=admMain;
admMain=async function(){if(NEW.indexOf(admTab)<0)return _main();
 $('v3').innerHTML=admTabs();$('atb').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.t==='out'){admTok=null;admRows=[];admSeen=null;return adm()}admTab=b.dataset.t;admMain()};
 ld();try{await H[admTab]()}catch(x){B().innerHTML='<p class="err">'+esc(x.message)+'</p>'}};
const H={};
const ctSave=async(key,value)=>{const r=await admApi({action:'ct_save',key,value});if(!r.ok)throw new Error(r.err||'সংরক্ষণ হয়নি');return r};

// ===== ভোট কেন্দ্র =====
let CE=[];
H.cen=async()=>{const r=await admApi({action:'st_get'});CE=((r.content||{}).centers||[]).map(c=>Object.assign({n:'',w:'',ar:'',a:'',m:'',g:'',gp:''},c));cenShow()};
const wardSel=(v,at)=>`<select style="${IS}" ${at}><option value="">ওয়ার্ড</option>${["মোল্লাপাড়া", "মুন্সীপাড়া", "মন্ডলপাড়া", "অন্যান্য"].map(n=>`<option${v===n?' selected':''}>${n}</option>`).join('')}</select>`;
function cenShow(){B().innerHTML=`<div class="h2" style="margin-top:0">📍 ভোট কেন্দ্র</div><p class="m" style="margin:0 0 6px">নির্বাচন কমিশনের তালিকা এলে এখানে দিন। সাইটের গাইড পেজ, চ্যাটবট ও ভোটার স্লিপে দেখাবে। "এলাকা" ঘরে ওই কেন্দ্রের আওতাভুক্ত এলাকার নামগুলো (যেমন: শ্রীধর পুর, আলী হাসিম পুর) কমা দিয়ে লিখলে স্লিপে সঠিক কেন্দ্র দেখাবে।</p>
<details class="card r" style="padding:10px"><summary><b>⚡ একসাথে অনেকগুলো যোগ করুন</b></summary><p class="m" style="margin:6px 0">প্রতি লাইনে একটি কেন্দ্র, এই ক্রমে (| দিয়ে আলাদা):<br><code>কেন্দ্রের নাম | ওয়ার্ড নম্বর | এলাকা | ঠিকানা | ম্যাপ লিংক | এজেন্টের নাম | এজেন্টের ফোন</code><br>শেষের ঘরগুলো ফাঁকা রাখা যায়।</p>${TA('id="cbk"','',90)}<button class="pri" id="cbb">যোগ করুন</button></details>
<div id="cel">${CE.map((c,i)=>`<article class="card r" style="padding:12px;margin-top:10px"><label>কেন্দ্রের নাম${I(`data-i="${i}" data-k="n" value="${esc(c.n)}"`)}</label><label>ওয়ার্ড${wardSel(c.w,`data-i="${i}" data-k="w"`)}</label><label>আওতাভুক্ত এলাকা${I(`data-i="${i}" data-k="ar" value="${esc(c.ar)}" placeholder="কমা দিয়ে এলাকার নাম"`)}</label><label>ঠিকানা/অবস্থান${I(`data-i="${i}" data-k="a" value="${esc(c.a)}"`)}</label><label>ম্যাপ লিংক (ঐচ্ছিক, Google Maps)${I(`data-i="${i}" data-k="m" value="${esc(c.m)}" placeholder="https://maps.app.goo.gl/..."`)}</label><label>কেন্দ্র এজেন্ট${I(`data-i="${i}" data-k="g" value="${esc(c.g)}"`)}</label><label>এজেন্টের ফোন${I(`data-i="${i}" data-k="gp" value="${esc(c.gp)}" inputmode="tel"`)}</label><button class="pri" data-del="${i}" style="background:#b3261e;margin-top:8px">🗑 মুছুন</button></article>`).join('')||'<div class="em">এখনো কোনো কেন্দ্র যোগ করা হয়নি।</div>'}</div>
<button class="pri" id="cea" style="margin-top:10px">➕ নতুন কেন্দ্র</button><button class="pri" id="ces" style="margin-top:8px">💾 সংরক্ষণ করুন (${a2b(CE.length)}টি)</button><p class="err" id="ae"></p>`;
 $('cel').oninput=e=>{const t=e.target;if(t.dataset.k)CE[+t.dataset.i][t.dataset.k]=t.value};$('cel').onchange=$('cel').oninput;
 $('cel').onclick=e=>{const b=e.target.closest('[data-del]');if(b&&confirm('এই কেন্দ্র মুছবেন?')){CE.splice(+b.dataset.del,1);cenShow()}};
 $('cea').onclick=()=>{CE.push({n:'',w:'',ar:'',a:'',m:'',g:'',gp:''});cenShow();scrollTo(0,document.body.scrollHeight)};
 $('cbb').onclick=()=>{const L=lines($('cbk').value);let n=0;L.forEach(l=>{const p=l.split('|').map(x=>x.trim());if(!p[0])return;const w=d2a(p[1]||'').match(/\d/);CE.push({n:p[0],w:w?'ওয়ার্ড '+w[0]:'',ar:p[2]||'',a:p[3]||'',m:p[4]||'',g:p[5]||'',gp:p[6]||''});n++});if(n){toast(a2b(n)+'টি যোগ হয়েছে। এবার সংরক্ষণ করুন।');cenShow()}};
 $('ces').onclick=async()=>{const v=CE.filter(c=>c.n.trim());admSay('সংরক্ষণ হচ্ছে…');try{await ctSave('centers',v);admSay('সংরক্ষিত ✓ — ওয়েবসাইটে এক মিনিটের মধ্যে দেখাবে।')}catch(x){admSay(x.message)}}}

// ===== সমর্থন ও রেফারেল =====
H.sup=async()=>{const[a,b]=await Promise.all([admApi({action:'sp_list'}),admApi({action:'rf_list'})]),S=a.rows||[],R=b.rows||[],w={};
 S.forEach(r=>{const k=r[2]||'ওয়ার্ড জানা নেই';w[k]=(w[k]||0)+1});const ks=Object.keys(w).sort((x,y)=>w[y]-w[x]),mx=Math.max(1,...ks.map(k=>w[k])),td=S.filter(r=>r[0]===todayBD()).length;
 B().innerHTML=`<div class="h2" style="margin-top:0">🤝 সমর্থন জানিয়েছেন · মোট ${a2b(S.length)} জন (আজ ${a2b(td)})</div><p class="m" style="margin:0 0 6px">সাইটে সমর্থন জানানো মানুষের নাম ও ওয়ার্ড। ফোন নম্বর নেওয়া হয় না।</p>${ks.map(k=>bar(esc(k),w[k],mx)).join('')||'<div class="em">এখনো কেউ সমর্থন জানায়নি।</div>'}
<details class="card r" style="padding:10px;margin-top:10px"><summary><b>সাম্প্রতিক নামের তালিকা</b></summary>${S.slice(0,200).map(r=>`<div style="padding:6px 0;border-bottom:1px solid var(--ln,#dde5e0)"><b>${esc(r[1])}</b> <span class="m">${esc(r[2])} · ${esc(r[0])}</span></div>`).join('')}</details>
<div class="h2" style="margin-top:18px">📣 রেফারেল লিডারবোর্ড</div><p class="m" style="margin:0 0 6px">কার নিজের লিংকে কতজন ঢুকেছে (শুধু গণনা)। যারা বেশি মানুষ আনছেন তাদের ধন্যবাদ জানান।</p>${R.length?R.slice(0,30).map((r,i)=>`<div class="card r" style="padding:10px;margin-top:6px;display:flex;justify-content:space-between;gap:10px"><span>${a2b(i+1)}. <b>${esc(r[1])}</b></span><b>${a2b(r[2])} ভিজিট</b></div>`).join(''):'<div class="em">এখনো কেউ নিজের লিংক বানায়নি।</div>'}
<button class="pri" id="spc" style="margin-top:10px">📋 সমর্থকদের তালিকা কপি করুন</button>`;
 $('spc').onclick=()=>{const t=S.map(r=>r[1]+' — '+r[2]).join('\n');navigator.clipboard&&navigator.clipboard.writeText(t).then(()=>toast('কপি হয়েছে ✓'))}};

// ===== জরিপ ও টাইমলাইন =====
let TL=[],PQ='';
H.pl=async()=>{const[r,pr]=await Promise.all([admApi({action:'st_get'}),admApi({action:'pl_get'})]),c=r.content||{},p=(c.poll||[])[0]||{q:'',o:[]};TL=(c.timeline||[]).map(x=>Object.assign({y:'',t:'',x:''},x));PQ=p.q||'';
 const cn=pr.poll||[],tot=p.o.reduce((a,_,i)=>a+(cn[i]||0),0);
 B().innerHTML=`<div class="h2" style="margin-top:0">🗳️ জনমত জরিপ</div><p class="m" style="margin:0 0 6px">হোম পেজে দেখাবে। যেমন: "আপনার এলাকায় সবচেয়ে জরুরি কী?" — ফল দেখে ইশতেহার ও প্রচারের অগ্রাধিকার ঠিক করতে পারবেন। প্রশ্ন ফাঁকা রেখে সংরক্ষণ করলে জরিপ লুকিয়ে যাবে।</p>
<label>প্রশ্ন${I(`id="plq" value="${esc(p.q)}" placeholder="আপনার এলাকায় সবচেয়ে জরুরি কী?"`)}</label><label>বিকল্প (প্রতি লাইনে একটি, সর্বোচ্চ ৮টি)${TA('id="plo"',(p.o||[]).join('\n'),110)}</label>
<button class="pri" id="pls">💾 জরিপ সংরক্ষণ</button>${p.q?`<div class="h2" style="margin-top:14px">এখনকার ফল (মোট ${a2b(tot)} জন)</div>${p.o.map((t,i)=>bar(esc(t),cn[i]||0,Math.max(1,...p.o.map((_,j)=>cn[j]||0)))).join('')}<button class="pri" id="plr" style="background:#667;margin-top:8px">↩ ফল শূন্য করুন</button>`:''}
<div class="h2" style="margin-top:22px">🕰️ সজল ভাইয়ের পথচলা (টাইমলাইন)</div><p class="m" style="margin:0 0 6px">সালসহ গুরুত্বপূর্ণ কাজ/ঘটনা লিখুন। ফাঁকা থাকলে সাইটে এই অংশ দেখাবে না।</p><div id="tll">${TL.map((x,i)=>`<article class="card r" style="padding:12px;margin-top:10px"><label>সাল/সময়${I(`data-i="${i}" data-k="y" value="${esc(x.y)}" placeholder="যেমন: ২০২৪"`)}</label><label>শিরোনাম${I(`data-i="${i}" data-k="t" value="${esc(x.t)}"`)}</label><label>বিবরণ (ঐচ্ছিক)${TA(`data-i="${i}" data-k="x"`,x.x,70)}</label><button class="pri" data-del="${i}" style="background:#b3261e;margin-top:6px">🗑 মুছুন</button></article>`).join('')}</div>
<button class="pri" id="tla" style="margin-top:10px">➕ নতুন ঘটনা</button><button class="pri" id="tls" style="margin-top:8px">💾 টাইমলাইন সংরক্ষণ</button><p class="err" id="ae"></p>`;
 $('pls').onclick=async()=>{const q=$('plq').value.trim(),o=lines($('plo').value).slice(0,8);if(q&&o.length<2)return admSay('অন্তত দুটি বিকল্প লিখুন।');admSay('সংরক্ষণ হচ্ছে…');
  try{await ctSave('poll',q?[{q,o}]:[]);if(q&&PQ&&q!==PQ&&confirm('নতুন প্রশ্ন দিয়েছেন। আগের ভোটের গণনা শূন্য করবেন?'))await admApi({action:'pl_reset'});admSay('সংরক্ষিত ✓');setTimeout(admMain,600)}catch(x){admSay(x.message)}};
 const rb=$('plr');if(rb)rb.onclick=async()=>{if(!confirm('সব ভোটের গণনা শূন্য হয়ে যাবে। নিশ্চিত?'))return;try{await admApi({action:'pl_reset'});ok('শূন্য করা হয়েছে');admMain()}catch(x){admSay(x.message)}};
 $('tll').oninput=e=>{const t=e.target;if(t.dataset.k)TL[+t.dataset.i][t.dataset.k]=t.value};
 $('tll').onclick=e=>{const b=e.target.closest('[data-del]');if(b&&confirm('মুছবেন?')){TL.splice(+b.dataset.del,1);H.plShowTL()}};
 $('tla').onclick=()=>{TL.push({y:'',t:'',x:''});H.plShowTL();scrollTo(0,document.body.scrollHeight)};
 $('tls').onclick=async()=>{admSay('সংরক্ষণ হচ্ছে…');try{await ctSave('timeline',TL.filter(x=>x.t.trim()));admSay('সংরক্ষিত ✓ — ওয়েবসাইটে এক মিনিটের মধ্যে দেখাবে।')}catch(x){admSay(x.message)}}};
// টাইমলাইন যোগ/মুছলে পুরো পেজ আবার না এনে স্থানীয় ডেটা দিয়ে আঁকা
H.plShowTL=()=>{
 const box=$('tll');box.innerHTML=TL.map((x,i)=>`<article class="card r" style="padding:12px;margin-top:10px"><label>সাল/সময়${I(`data-i="${i}" data-k="y" value="${esc(x.y)}" placeholder="যেমন: ২০২৪"`)}</label><label>শিরোনাম${I(`data-i="${i}" data-k="t" value="${esc(x.t)}"`)}</label><label>বিবরণ (ঐচ্ছিক)${TA(`data-i="${i}" data-k="x"`,x.x,70)}</label><button class="pri" data-del="${i}" style="background:#b3261e;margin-top:6px">🗑 মুছুন</button></article>`).join('')};

// ===== বিশ্লেষণ =====
const LBL={w1:'ওয়ার্ড ১',w2:'ওয়ার্ড ২',w3:'ওয়ার্ড ৩',w4:'ওয়ার্ড ৪',w5:'ওয়ার্ড ৫',w6:'ওয়ার্ড ৬',w7:'ওয়ার্ড ৭',w8:'ওয়ার্ড ৮',w9:'ওয়ার্ড ৯',ban1:'ব্যানার ১',ban2:'ব্যানার ২',ban3:'ব্যানার ৩',ban4:'ব্যানার ৪',ban5:'ব্যানার ৫',support:'সমর্থন জানানো',poll:'জরিপে ভোট',center:'ভোট কেন্দ্র খোঁজা',qr:'QR পোস্টার',ref:'নিজের লিংক বানানো',wa:'হোয়াটসঅ্যাপে মেসেজ',easy:'বড় অক্ষর মোড',probchat:'চ্যাটে সমস্যা জমা',slip:'ভোটার স্লিপ',chat:'চ্যাট খোলা',share:'শেয়ার',install:'অ্যাপ ইনস্টল',visit:'মোট ভিজিট'};
H.an=async()=>{const r=await admApi({action:'sx_get'}),R=r.rows||[],tot={},w7={},lim=new Date(Date.now()-7*864e5+6*36e5).toISOString().slice(0,10);
 R.forEach(x=>{tot[x[1]]=(tot[x[1]]||0)+x[2];if(x[0]>=lim)w7[x[1]]=(w7[x[1]]||0)+x[2]});
 const grp=(ks,col)=>{const L=ks.map(k=>[k,tot[k]||0]),mx=Math.max(1,...L.map(x=>x[1]));return L.map(x=>bar(LBL[x[0]],x[1],mx,col)).join('')};
 B().innerHTML=`<div class="h2" style="margin-top:0">📈 কোথায় মানুষের আগ্রহ (গত ৬০ দিন)</div><p class="m" style="margin:0 0 6px">শুধু গণনা, কোনো ব্যক্তিগত তথ্য নয়। নতুন ফিচারের গণনা এই আপডেটের পর থেকে শুরু হয়েছে।</p>
<div class="h2">📍 কোন ওয়ার্ডের তথ্য বেশি দেখা হয়েছে</div>${grp(['w1','w2','w3','w4','w5','w6','w7','w8','w9'])}<p class="m">যে ওয়ার্ডে আগ্রহ কম, সেখানে স্বেচ্ছাসেবক পাঠিয়ে প্রচার বাড়ান।</p>
<div class="h2" style="margin-top:16px">🖼️ কোন ব্যানার ডিজাইন বেশি ব্যবহার হয়েছে</div>${grp(['ban1','ban2','ban3','ban4','ban5'],'var(--acc,#c8962e)')}
<div class="h2" style="margin-top:16px">⚙️ ফিচার ব্যবহার</div>${grp(['slip','chat','probchat','center','support','poll','qr','ref','wa','share','install','easy'])}
<div class="h2" style="margin-top:16px">গত ৭ দিন</div><div style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px">${['visit','slip','support','share'].map(k=>`<div class="card r" style="padding:12px;text-align:center"><div class="m">${LBL[k]}</div><b style="font-size:24px">${a2b(w7[k]||0)}</b></div>`).join('')}</div><button class="pri" id="anr" style="margin-top:12px">🔄 নতুন করে আনুন</button>`;
 $('anr').onclick=admMain};

// ===== এআই সহকারী (অ্যাডমিনের জন্য) =====
const cache={},get=async(a,ttl)=>{const c=cache[a];if(c&&Date.now()-c.t<(ttl||45000))return c.v;const v=await admApi({action:a});cache[a]={t:Date.now(),v};return v};
const isToday=iso=>{try{return new Date(+new Date(iso)+6*36e5).toISOString().slice(0,10)===todayBD()}catch(e){return false}};
const cnt=(L,f)=>{const m={};L.forEach(x=>{const k=f(x)||'জানা নেই';m[k]=(m[k]||0)+1});return Object.entries(m).sort((a,b)=>b[1]-a[1])};
const list=e=>e.map(x=>`• ${esc(x[0])}: <b>${a2b(x[1])}</b>`).join('<br>');
const INT=[
 [/রিপোর্ট|সারসংক্ষেপ|সারাংশ|আজকের পরিস্থিতি|সব কেমন/,async()=>{const t=await report();return{h:t.replace(/\n/g,'<br>'),t}}],
 [/ওয়ার্ড.*(সমস্যা|অভিযোগ)|(সমস্যা|অভিযোগ).*ওয়ার্ড|কোথায়.*সমস্যা/,async()=>{const P=(await get('pr_list')).rows||[],U=P.filter(r=>r[7]!=='সমাধান হয়েছে');return{h:'অমীমাংসিত সমস্যা ওয়ার্ড অনুযায়ী (মোট '+a2b(U.length)+'):<br>'+(list(cnt(U,r=>r[4]))||'কিছু নেই 🎉')}}],
 [/বিষয়|ধরন|কী ধরনের|কোন ধরনের/,async()=>{const P=(await get('pr_list')).rows||[];return{h:'সমস্যার বিষয় অনুযায়ী (মোট '+a2b(P.length)+'):<br>'+(list(cnt(P,r=>r[5]))||'এখনো কোনো সমস্যা আসেনি।')}}],
 [/পুরনো|পুরোনো|অমীমাংসিত|সমাধান হয়নি|বাকি আছে|দেরি/,async()=>{const P=((await get('pr_list')).rows||[]).filter(r=>r[7]!=='সমাধান হয়েছে').sort((a,b)=>new Date(a[1])-new Date(b[1])).slice(0,6);return{h:P.length?'সবচেয়ে পুরনো অমীমাংসিত সমস্যা:<br>'+P.map(r=>`• নম্বর <b>${a2b(r[0])}</b> · ${esc(r[5])} · ${esc(r[4]||'ওয়ার্ড জানা নেই')} · ${a2b(Math.max(0,Math.floor((Date.now()-new Date(r[1]))/864e5)))} দিন আগে (${esc(r[7])})`).join('<br>'):'সব সমস্যা সমাধান হয়ে গেছে 🎉'}}],
 [/সমস্যা/,async()=>{const P=(await get('pr_list')).rows||[],n=P.filter(r=>r[7]==='নতুন').length,c=P.filter(r=>r[7]==='চলমান').length,d=P.filter(r=>r[7]==='সমাধান হয়েছে').length,td=P.filter(r=>isToday(r[1])).length;return{h:`সমস্যা মোট <b>${a2b(P.length)}</b>টি — আজ এসেছে <b>${a2b(td)}</b>টি।<br>🟡 নতুন ${a2b(n)} · 🔵 চলমান ${a2b(c)} · 🟢 সমাধান ${a2b(d)}`}}],
 [/স্বেচ্ছাসেবক|ভলান্টিয়ার|কর্মী/,async()=>{const M=((await get('list')).rows||[]).filter(r=>r[1]==='স্বেচ্ছাসেবক হতে চাই'),m=Object.fromEntries(cnt(M,r=>(d2a(String(r[4]||'')).match(/\d/)||[''])[0]));const all=[1,2,3,4,5,6,7,8,9].map(n=>['ওয়ার্ড '+a2b(n),m[n]||0]);const low=all.slice().sort((a,b)=>a[1]-b[1]).slice(0,3);return{h:`স্বেচ্ছাসেবক আবেদন মোট <b>${a2b(M.length)}</b> জন।<br>${list(all.map(x=>[x[0],x[1]]))}<br><br>⚠️ সবচেয়ে কম: ${low.map(x=>esc(x[0])+' ('+a2b(x[1])+')').join(', ')}`}}],
 [/সমর্থক|সমর্থন/,async()=>{const S=(await get('sp_list')).rows||[];return{h:`সমর্থন জানিয়েছেন মোট <b>${a2b(S.length)}</b> জন, আজ <b>${a2b(S.filter(r=>r[0]===todayBD()).length)}</b> জন।<br>${list(cnt(S,r=>r[2]).slice(0,9))}`}}],
 [/রেফারেল|লিডার|লিংক/,async()=>{const R=(await get('rf_list')).rows||[];return{h:R.length?'সবচেয়ে বেশি মানুষ এনেছেন:<br>'+R.slice(0,5).map((r,i)=>`${a2b(i+1)}. <b>${esc(r[1])}</b> — ${a2b(r[2])} ভিজিট`).join('<br>'):'এখনো কেউ নিজের লিংক বানায়নি।'}}],
 [/ভিজিট|দর্শক|কতজন.*ঢুক|সাইট|ট্রাফিক/,async()=>{const R=(await get('sx_get')).rows||[],td=todayBD(),lim=new Date(Date.now()-7*864e5+6*36e5).toISOString().slice(0,10),s=(k,f)=>R.filter(x=>x[1]===k&&f(x[0])).reduce((a,x)=>a+x[2],0);return{h:`আজ ভিজিট <b>${a2b(s('visit',d=>d===td))}</b>, গত ৭ দিনে <b>${a2b(s('visit',d=>d>=lim))}</b>।<br>স্লিপ বের হয়েছে আজ ${a2b(s('slip',d=>d===td))}টি (৭ দিনে ${a2b(s('slip',d=>d>=lim))}), চ্যাট খোলা আজ ${a2b(s('chat',d=>d===td))} বার।`}}],
 [/বাড়ি|ঘরে ঘরে|যোগাযোগ|কভারেজ/,async()=>{const rows=(await get('hs_get')).rows||[];if(!window.HSX||!window.HSX.build())return{h:'বাড়ির হিসাব দেখতে আগে পিন দিয়ে ভোটার তালিকা খুলুন।'};
  const H2=HSX.build().H,done=new Set(rows.filter(r=>r[1]).map(r=>r[0])),by={};H2.forEach(h=>{const k='ওয়ার্ড '+a2b(h.w);by[k]=by[k]||[0,0];by[k][0]++;if(done.has(h.key))by[k][1]++});
  const sup=rows.filter(r=>r[1]==='সমর্থন জানিয়েছেন').length;return{h:`শিটে ব্যাকআপ থাকা হিসাবে ${a2b(done.size)}টি বাড়িতে যাওয়া হয়েছে (মোট ${a2b(H2.length)}), সমর্থন জানিয়েছেন ${a2b(sup)}টি বাড়ি।<br>`+Object.keys(by).sort().map(k=>`• ${k}: ${a2b(by[k][1])}/${a2b(by[k][0])} (${a2b(Math.round(by[k][1]*100/by[k][0]))}%)`).join('<br>')+'<br><small>(ফোনে যে অবস্থা লেখা আছে কিন্তু শিটে ব্যাকআপ হয়নি, তা এখানে ধরা হয় না।)</small>'}}],
 [/বার্তা|মতামত|মেসেজ/,async()=>{const M=(await get('list')).rows||[];return{h:`বার্তা মোট <b>${a2b(M.length)}</b>টি, আজ <b>${a2b(M.filter(r=>isToday(r[0])).length)}</b>টি।<br>${list(cnt(M,r=>r[1]))}`}}]
];
async function report(){const[P,M,S,X]=await Promise.all([get('pr_list'),get('list'),get('sp_list'),get('sx_get')]),pr=P.rows||[],td=todayBD(),vis=((X.rows||[]).find(x=>x[0]===td&&x[1]==='visit')||[0,0,0])[2],sl=((X.rows||[]).find(x=>x[0]===td&&x[1]==='slip')||[0,0,0])[2];
 return `📊 আজকের রিপোর্ট (${a2b(td)})\n• সাইট ভিজিট: ${a2b(vis)} · স্লিপ বের হয়েছে: ${a2b(sl)}\n• নতুন সমস্যা আজ: ${a2b(pr.filter(r=>isToday(r[1])).length)} · অমীমাংসিত মোট: ${a2b(pr.filter(r=>r[7]!=='সমাধান হয়েছে').length)}\n• নতুন সমর্থক আজ: ${a2b((S.rows||[]).filter(r=>r[0]===td).length)} (মোট ${a2b((S.rows||[]).length)})\n• নতুন বার্তা আজ: ${a2b((M.rows||[]).filter(r=>isToday(r[0])).length)} · স্বেচ্ছাসেবক আবেদন মোট: ${a2b((M.rows||[]).filter(r=>r[1]==='স্বেচ্ছাসেবক হতে চাই').length)}`}
H.ai=async()=>{const Q=['📊 আজকের রিপোর্ট','🛠️ নতুন সমস্যা কয়টা','⏳ পুরনো অমীমাংসিত সমস্যা','📍 কোন ওয়ার্ডে সমস্যা বেশি','🙋 কোন ওয়ার্ডে স্বেচ্ছাসেবক কম','🤝 কতজন সমর্থন জানিয়েছেন','👁️ আজ ভিজিট কত','🏠 বাড়িতে যাওয়ার অগ্রগতি'];
 B().innerHTML=`<div class="h2" style="margin-top:0">🤖 অ্যাডমিন সহকারী</div><p class="m" style="margin:0 0 6px">সাইটের তথ্য নিয়ে বাংলায় প্রশ্ন করুন। উত্তর শিটের আসল তথ্য থেকে আসে।</p><div class="ch" id="aiq">${Q.map(q=>`<button>${q}</button>`).join('')}</div><div id="aim" style="margin-top:10px;display:grid;gap:8px"></div><div style="display:flex;gap:8px;margin-top:10px"><input id="aii" style="${IS};margin:0" placeholder="যেমন: কোন ওয়ার্ডে সমস্যা বেশি?"><button class="pri" id="ais" style="width:80px;margin:0">পাঠান</button></div>`;
 const box=$('aim'),add=(h,me,txt)=>{const d=document.createElement('div');d.style.cssText='padding:10px 12px;border-radius:12px;max-width:92%;line-height:1.55;'+(me?'justify-self:end;background:var(--br,#0a5c43);color:#fff':'background:var(--soft,#e8f3ee)');d.innerHTML=h;
  if(txt){const a=document.createElement('div');a.style.cssText='margin-top:8px;display:flex;gap:8px';a.innerHTML='<button class="mc" style="margin:0">📋 কপি</button><button class="mc" style="margin:0">💬 হোয়াটসঅ্যাপ</button>';a.children[0].onclick=()=>navigator.clipboard&&navigator.clipboard.writeText(txt).then(()=>toast('কপি হয়েছে ✓'));a.children[1].onclick=()=>open('https://wa.me/?text='+encodeURIComponent(txt),'_blank','noopener');d.appendChild(a)}
  box.appendChild(d);d.scrollIntoView({block:'nearest',behavior:'smooth'})};
 add('আসসালামু আলাইকুম! আমি আপনার সাইটের তথ্য দেখে উত্তর দিতে পারি। নিচের বোতাম চাপুন বা প্রশ্ন লিখুন।');
 const ask=async t=>{t=String(t).trim();if(!t)return;add(esc(t),1);const it=INT.find(x=>x[0].test(t));if(!it)return add('প্রশ্নটি ঠিক বুঝিনি। এভাবে জিজ্ঞেস করতে পারেন: “আজকের রিপোর্ট”, “কোন ওয়ার্ডে সমস্যা বেশি”, “কতজন সমর্থন জানিয়েছেন”, “আজ ভিজিট কত”, “বাড়িতে যাওয়ার অগ্রগতি”।');
  const w=document.createElement('div');w.className='m';w.textContent='দেখছি…';box.appendChild(w);try{const r=await it[1]();w.remove();add(r.h,0,r.t)}catch(x){w.remove();add('তথ্য আনা যায়নি: '+esc(x.message))}};
 $('aiq').onclick=e=>{const b=e.target.closest('button');if(b)ask(b.textContent.replace(/^[^ঀ-৿]+/,''))};
 $('ais').onclick=()=>{const v=$('aii').value;$('aii').value='';ask(v)};$('aii').onkeydown=e=>{if(e.key==='Enter')$('ais').click()}};

// ===== ব্যাকআপ =====
const dl=(name,obj)=>{const b=new Blob([JSON.stringify(obj,null,1)],{type:'application/json'}),u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)};
H.bk=async()=>{let last='';try{last=localStorage.getItem('bk')||''}catch(e){}
 B().innerHTML=`<div class="h2" style="margin-top:0">💾 ব্যাকআপ</div><p class="m" style="margin:0 0 8px">সাইটের সব তথ্য (বার্তা, সমস্যা, কর্মসূচি, সমর্থক, কেন্দ্র ইত্যাদি) আপনার Google Sheet-এ থাকে। সপ্তাহে অন্তত একবার ব্যাকআপ রাখুন।${last?`<br><b>শেষ ব্যাকআপ:</b> ${esc(last)}`:''}</p>
<button class="pri" id="bk1">⬇ সব তথ্য ফাইলে নামান (JSON)</button><p class="m" style="margin:4px 0 12px;font-size:13px">নিজের ফোন/কম্পিউটারে সংরক্ষণ হবে। খবরের ছবি এতে থাকে না।</p>
<button class="pri" id="bk2" style="background:var(--br2,#0f7a59)">☁ Google Drive-এ শিটের কপি রাখুন</button><p class="m" style="margin:4px 0 12px;font-size:13px">আপনার Drive-এ একটি তারিখসহ কপি তৈরি হবে। প্রথমবার না হলে Apps Script-এ <code>authorize</code> আবার চালাতে হবে।</p>
<button class="pri" id="bk3" style="background:#667">🏠 এই ফোনের বাড়ি-যোগাযোগের তথ্য নামান</button><p class="err" id="ae"></p>`;
 const stamp=()=>{try{localStorage.setItem('bk',new Date().toLocaleString('bn-BD'))}catch(e){}};
 $('bk1').onclick=async()=>{admSay('আনা হচ্ছে…');try{const r=await admApi({action:'bk_all'});if(!r.ok)throw new Error(r.err||'হয়নি');dl('sojol-site-backup-'+todayBD()+'.json',r);stamp();admSay('ফাইল নামানো হয়েছে ✓')}catch(x){admSay(x.message)}};
 $('bk2').onclick=async()=>{admSay('কপি হচ্ছে…');try{const r=await admApi({action:'bk_drive'});if(!r.ok)throw new Error(r.err||'হয়নি');stamp();admSay('Drive-এ কপি হয়েছে ✓')}catch(x){admSay(x.message)}};
 $('bk3').onclick=()=>{dl('house-contact-'+todayBD()+'.json',window.HSX?HSX.get():{});admSay('নামানো হয়েছে ✓')}};
})();
