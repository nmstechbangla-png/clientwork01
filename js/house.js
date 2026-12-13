// এজেন্ট পেজ (শুধু পিন দিয়ে ঢোকা প্রতিনিধিদের জন্য): বাড়ি ভিত্তিক ভোটার তালিকা + ঘরে ঘরে যোগাযোগ ট্র্যাকার
// তথ্য নতুন করে কোথাও জমা হয় না: তালিকা আগের মতোই এই পেজের ভেতরের ডেটা থেকে বানানো হয়।
// যোগাযোগের অবস্থা (বাড়ির নাম + অবস্থা + মন্তব্য) ফোনে থাকে; অ্যাডমিন লগইন করা থাকলে শিটে ব্যাকআপ নেওয়া যায়।
(function(){
const $=id=>document.getElementById(id),Q=s=>document.querySelector(s);
const STS=['','যোগাযোগ হয়েছে','সমর্থন জানিয়েছেন','দ্বিধায় আছেন','ফেরত যেতে হবে'];
const LS={g:(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}},s:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let IX=null,SM=LS.g('hs',{}),DR=new Set(LS.g('hsd',[])),F={w:'',a:'',q:'',s:'',o:'size',n:40},HL=[];
const hkey=raw=>String(raw).normalize('NFC').replace(/\([^)]*\)/g,'').replace(/\s+/g,'').replace(/ী/g,'ি').replace(/ূ/g,'ু').replace(/ণ/g,'ন').replace(/(বাড়িয়া|বাড়ি|বাড়)$/,'');
const nz=s=>String(s).normalize('NFC').toLowerCase().replace(/\s+/g,'').replace(/ী/g,'ি').replace(/ূ/g,'ু').replace(/ণ/g,'ন');
function build(){if(IX&&IX.n===db.r.length)return IX;
 const by=new Map();
 db.r.forEach(r=>{if(r.mig||!r.nm)return;const raw=(r.ad||'').split(',')[0].trim()||'ঠিকানা জানা নেই',k=hkey(raw)||'?',id=r.a+'|'+k;let h=by.get(id);
  if(!h){h={id,k,name:raw,a:r.a,w:r.w,m:[]};by.set(id,h)}h.m.push(r)});
 const H=[...by.values()];H.forEach(h=>{h.key=db.areas[h.a][0]+'|'+h.k;h.nn=nz(h.name);h.f=h.m.filter(x=>x.g).length});
 IX={n:db.r.length,H};return IX}
window.HSX={build:()=>db?build():null,get:()=>SM,keyOf:h=>h.key};
const yr=d=>{const m=String(d||'').match(/(\d{4})$/);return m?new Date().getFullYear()-(+m[1]):''};
const st=h=>(SM[h.key]||[])[0]||'';
function apply(){const H=build().H,t=nz(F.q);
 HL=H.filter(h=>(!F.w||String(h.w)===F.w)&&(F.a===''||String(h.a)===F.a)&&(!t||h.nn.includes(t)||h.m.some(x=>nz(x.nm).includes(t)))&&(!F.s||(F.s==='_none'?!st(h):F.s==='_done'?!!st(h):st(h)===F.s)));
 HL.sort(F.o==='name'?(a,b)=>a.name.localeCompare(b.name,'bn'):(a,b)=>b.m.length-a.m.length||a.name.localeCompare(b.name,'bn'));return HL}
function css(){if($('hcss'))return;const s=document.createElement('style');s.id='hcss';s.textContent=`
.hc{border:1px solid var(--line);border-radius:14px;padding:12px;margin-top:10px;background:var(--card)}
.hh{display:flex;justify-content:space-between;gap:10px;align-items:flex-start}.hh b{font-size:17px}.hn{flex:none;min-width:38px;text-align:center;border-radius:99px;padding:2px 10px;background:var(--soft);color:var(--br2);font-weight:700}
.hs{font-size:13px;color:var(--mut);margin:2px 0 6px}.hc summary{cursor:pointer;color:var(--br2);font-weight:600;padding:6px 0}
.hc table{font-size:13.5px}.hc td,.hc th{padding:6px 4px;text-align:left;border-bottom:1px solid var(--line)}.hc td:last-child{white-space:nowrap}
.hr2{display:grid;grid-template-columns:1fr;gap:6px;margin-top:8px}.hr2 select,.hr2 input{min-height:42px}
.hb{display:flex;gap:8px;flex-wrap:wrap}.hb button{flex:1;min-width:110px;min-height:42px;border:1.5px solid var(--line);background:var(--card);color:var(--ink);border-radius:10px;font:inherit;font-weight:600;cursor:pointer}
.hp{height:10px;border-radius:99px;background:var(--line);overflow:hidden;margin:6px 0}.hp i{display:block;height:100%;background:var(--br2)}
.hst{font-size:12px;font-weight:600;border-radius:99px;padding:1px 10px;border:1px solid var(--line);color:var(--mut)}.hst.on{background:var(--soft);color:var(--br2);border-color:var(--br2)}
.hsum{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}.hsum div{border:1px solid var(--line);border-radius:10px;padding:8px;text-align:center;font-size:12.5px;color:var(--mut)}.hsum b{display:block;font-size:20px;color:var(--ink)}`;
 document.head.appendChild(s)}
function mount(){const bar=Q('.tb');if(!bar||$('t5'))return;css();
 bar.insertAdjacentHTML('beforeend','<button id="t5">🏠 বাড়ি</button>');
 const v=document.createElement('section');v.id='v5';v.className='card';v.hidden=true;v.style.cssText='margin-top:-30px;position:relative';($('v4')||$('v3')).after(v);
 const off=()=>{$('v5').hidden=true;$('t5').className=''};
 $('t5').onclick=()=>{[1,2,3,4].forEach(i=>{const e=$('v'+i),t=$('t'+i);if(e)e.hidden=true;if(t)t.className=''});$('v5').hidden=false;$('t5').className='on';shell()};
 [1,2,3,4].forEach(i=>{const t=$('t'+i);t&&t.addEventListener('click',off)})}
function opts(){const wa=[8].map(n=>`<option value="${n}"${F.w==n?' selected':''}>ওয়ার্ড ${a2b(n)}</option>`).join('');
 const ar=db.areas.map((a,i)=>(!F.w||a[1]==F.w)?`<option value="${i}"${F.a===String(i)?' selected':''}>${esc(a[0])}</option>`:'').join('');return{wa,ar}}
function shell(){if(typeof db==='undefined'||!db)return;const o=opts();
 $('v5').innerHTML=`<div class="h2" style="margin-top:0">🏠 বাড়ি ভিত্তিক তালিকা</div><p class="m" style="margin:0 0 8px;font-size:13.5px">ঘরে ঘরে যাওয়ার জন্য: ওয়ার্ড/এলাকা বেছে প্রতিটি বাড়ির সদস্য দেখুন এবং যোগাযোগের অবস্থা লিখে রাখুন। এই তালিকা শুধু আপনার জন্য, অন্যকে দেবেন না।</p>
<div class="g2"><div><label for="hw">ওয়ার্ড</label><select id="hw"><option value="">সব ওয়ার্ড</option>${o.wa}</select></div><div><label for="ha">এলাকা</label><select id="ha"><option value="">সব এলাকা</option>${o.ar}</select></div></div>
<div class="g2"><div><label for="hq">বাড়ি বা সদস্যের নাম</label><input id="hq" value="${esc(F.q)}" placeholder="যেমন: মুন্সি বাড়ি"></div><div><label for="hf">অবস্থা</label><select id="hf"><option value="">সব</option><option value="_none"${F.s==='_none'?' selected':''}>যাওয়া হয়নি</option><option value="_done"${F.s==='_done'?' selected':''}>যাওয়া হয়েছে (যেকোনো)</option>${STS.slice(1).map(s=>`<option${F.s===s?' selected':''}>${s}</option>`).join('')}</select></div></div>
<div class="ch"><button id="ho1" class="${F.o==='size'?'on':''}">বড় বাড়ি আগে</button><button id="ho2" class="${F.o==='name'?'on':''}">নাম অনুযায়ী</button></div><div id="hsm"></div><div id="hl"></div>
<div class="hb" style="margin-top:12px"><button id="hpr">🖨 এই তালিকা প্রিন্ট</button><button id="hup">☁ শিটে ব্যাকআপ</button><button id="hdn">⬇ শিট থেকে আনুন</button></div><p class="err" id="hm" style="color:var(--mut)"></p>`;
 $('hw').onchange=()=>{F.w=$('hw').value;F.a='';F.n=40;shell()};$('ha').onchange=()=>{F.a=$('ha').value;F.n=40;draw()};
 let t;$('hq').oninput=()=>{clearTimeout(t);t=setTimeout(()=>{F.q=$('hq').value;F.n=40;draw()},200)};$('hf').onchange=()=>{F.s=$('hf').value;F.n=40;draw()};
 $('ho1').onclick=()=>{F.o='size';shell()};$('ho2').onclick=()=>{F.o='name';shell()};
 $('hpr').onclick=printList;$('hup').onclick=syncUp;$('hdn').onclick=syncDown;draw()}
function draw(){const L=apply(),vt=L.reduce((a,h)=>a+h.m.length,0),dn=L.filter(h=>st(h)).length,sp=L.filter(h=>st(h)==='সমর্থন জানিয়েছেন').length,pc=L.length?Math.round(dn*100/L.length):0;
 $('hsm').innerHTML=`<div class="hsum"><div><b>${a2b(L.length)}</b>বাড়ি</div><div><b>${a2b(vt)}</b>ভোটার</div><div><b>${a2b(dn)}</b>যাওয়া হয়েছে</div></div><div class="hp"><i style="width:${pc}%"></i></div><div class="m" style="font-size:13px">${a2b(pc)}% বাড়িতে যাওয়া হয়েছে · সমর্থন জানিয়েছেন ${a2b(sp)}টি বাড়ি</div>`;
 const sh=L.slice(0,F.n);
 $('hl').innerHTML=sh.map((h,i)=>card(h,i)).join('')+(L.length>sh.length?`<button class="pri" id="hmore" style="background:var(--soft);color:var(--br2)">আরও ${a2b(Math.min(40,L.length-sh.length))}টি দেখান (মোট ${a2b(L.length)})</button>`:'')||'<div class="em">কোনো বাড়ি পাওয়া যায়নি। ফিল্টার বদলে দেখুন।</div>';
 const mo=$('hmore');if(mo)mo.onclick=()=>{F.n+=40;draw()};
 $('hl').onchange=e=>{const c=e.target.closest('.hc');if(c&&e.target.dataset.k)save(c)};$('hl').onclick=e=>{const p=e.target.closest('[data-pr]');if(p)printList([HL[+p.dataset.pr]])}}
function card(h,i){const s=SM[h.key]||['',''],m=h.m.length-h.f;
 return`<article class="hc" data-i="${i}" data-key="${esc(h.key)}"><div class="hh"><div><b>${esc(h.name)}</b><div class="sub">${esc(db.areas[h.a][0])} · ওয়ার্ড ${a2b(h.w)}</div></div><span class="hn">${a2b(h.m.length)}</span></div>
<div class="hs">পুরুষ ${a2b(m)} · মহিলা ${a2b(h.f)} ${s[0]?`<span class="hst on">${esc(s[0])}</span>`:''}</div>
<details${h.m.length<=10?' open':''}><summary>সদস্য ও ক্রমিক নং (${a2b(h.m.length)} জন)</summary><table><tr><th>ক্রমিক</th><th>নাম</th><th>পিতা</th><th>বয়স</th></tr>${h.m.map(r=>`<tr><td><b style="font-size:15px">${a2b(r.s)}</b><br><small>${r.g?'মহিলা':'পুরুষ'}</small></td><td>${esc(r.nm)}</td><td>${esc(r.fa)}</td><td>${a2b(yr(r.dob))}</td></tr>`).join('')}</table></details>
<div class="hr2"><select data-k="s">${STS.map(x=>`<option value="${x}"${x===s[0]?' selected':''}>${x||'যাওয়া হয়নি'}</option>`).join('')}</select><input data-k="n" value="${esc(s[1]||'')}" placeholder="মন্তব্য (যেমন: সন্ধ্যায় বাড়িতে থাকেন)" maxlength="200"><div class="hb"><button data-pr="${i}">🖨 এই বাড়ি প্রিন্ট</button></div></div></article>`}
function save(c){const h=HL[+c.dataset.i];if(!h)return;const s=c.querySelector('[data-k=s]').value,n=c.querySelector('[data-k=n]').value.trim();
 if(!s&&!n)delete SM[h.key];else SM[h.key]=[s,n];DR.add(h.key);LS.s('hs',SM);LS.s('hsd',[...DR]);
 const t=c.querySelector('.hs');t.querySelectorAll('.hst').forEach(x=>x.remove());if(s)t.insertAdjacentHTML('beforeend','<span class="hst on">'+esc(s)+'</span>');
 const L=HL,dn=L.filter(x=>st(x)).length;if(!draw.lock){draw.lock=1;setTimeout(()=>{draw.lock=0;const sm=$('hsm');if(sm){const pc=L.length?Math.round(dn*100/L.length):0;sm.querySelector('.hp i').style.width=pc+'%';sm.querySelectorAll('.hsum b')[2].textContent=a2b(dn)}},0)}
 $('hm').textContent='সংরক্ষিত ✓ (এই ফোনে)। শিটে রাখতে "শিটে ব্যাকআপ" চাপুন।'}
function printList(one){const L=Array.isArray(one)?one:HL;if(!L.length)return;const cap=L.slice(0,300);
 const w=open('','_blank');if(!w)return;
 w.document.write('<meta charset="utf-8"><title>বাড়ি ভিত্তিক তালিকা</title><style>body{font:14px/1.5 "Noto Sans Bengali","Kalpurush","Siyam Rupali",system-ui,sans-serif;margin:14px}h3{margin:16px 0 4px;font-size:16px;break-after:avoid}table{width:100%;border-collapse:collapse}td,th{border:1px solid #bbb;padding:4px 6px;text-align:left;font-size:13px}.n{color:#555;font-size:12px}section{break-inside:avoid}</style><h2>৮ নং ওয়ার্ড, কে.ডি.কে ইউনিয়ন — বাড়ি ভিত্তিক ভোটার তালিকা</h2>'+(L.length>cap.length?'<p class="n">প্রথম ৩০০টি বাড়ি ছাপা হয়েছে। এলাকা বা ওয়ার্ড বেছে ছোট করে ছাপুন।</p>':'')+
 cap.map(h=>`<section><h3>${esc(h.name)} <span class="n">· ${esc(db.areas[h.a][0])} · ওয়ার্ড ${a2b(h.w)} · ${a2b(h.m.length)} জন</span></h3><table><tr><th>ক্রমিক</th><th>নাম</th><th>পিতা</th><th>বয়স</th><th>ভোটার নম্বর</th><th>মন্তব্য</th></tr>${h.m.map(r=>`<tr><td><b>${a2b(r.s)}</b> <span class="n">${r.g?'(মহিলা)':'(পুরুষ)'}</span></td><td>${esc(r.nm)}</td><td>${esc(r.fa)}</td><td>${a2b(yr(r.dob))}</td><td>${a2b(r.v)}</td><td style="width:90px"></td></tr>`).join('')}</table></section>`).join(''));
 w.document.close();setTimeout(()=>w.print(),400)}
async function syncUp(){if(typeof admTok==='undefined'||!admTok){$('hm').textContent='শিটে রাখতে আগে "🔐 অ্যাডমিন" ট্যাবে লগইন করুন।';return}
 const items=[...DR].map(k=>({k,s:(SM[k]||[])[0]||'',n:(SM[k]||[])[1]||''}));if(!items.length){$('hm').textContent='নতুন কোনো পরিবর্তন নেই।';return}
 $('hm').textContent='শিটে পাঠানো হচ্ছে…';try{for(let i=0;i<items.length;i+=300){const r=await admApi({action:'hs_set',items:items.slice(i,i+300)});if(!r.ok)throw new Error(r.err||'হয়নি')}
  DR.clear();LS.s('hsd',[]);$('hm').textContent='শিটে ব্যাকআপ হয়েছে ✓ ('+a2b(items.length)+'টি বাড়ি)'}catch(x){$('hm').textContent=x.message}}
async function syncDown(){if(typeof admTok==='undefined'||!admTok){$('hm').textContent='আগে "🔐 অ্যাডমিন" ট্যাবে লগইন করুন।';return}
 $('hm').textContent='আনা হচ্ছে…';try{const r=await admApi({action:'hs_get'});let n=0;(r.rows||[]).forEach(x=>{if(DR.has(x[0]))return;if(x[1]||x[2]){SM[x[0]]=[x[1],x[2]];n++}});LS.s('hs',SM);$('hm').textContent='শিট থেকে '+a2b(n)+'টি বাড়ির তথ্য এসেছে ✓';draw()}catch(x){$('hm').textContent=x.message}}
mount();
})();
