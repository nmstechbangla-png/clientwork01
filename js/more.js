// নতুন ফিচার (ভার্সন ১১): ভোট কেন্দ্র খুঁজুন, সমর্থন জানান, জরিপ, টাইমলাইন, আজকের কর্মসূচি,
// QR পোস্টার, নিজের শেয়ার লিংক (রেফারেল), সরাসরি যোগাযোগ, ভোটের চেকলিস্ট ও সিল গাইড, বড় অক্ষরের সহজ মোড
(function(){
const $=id=>document.getElementById(id),q=s=>document.querySelector(s),U=CFG.formUrl||'',SITE=CFG.site||location.origin+'/';
const BN='০১২৩৪৫৬৭৮৯',bn=s=>String(s).replace(/[0-9]/g,c=>BN[c]),d2a=s=>String(s).replace(/[০-৯]/g,c=>BN.indexOf(c));
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LS={g:k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},s:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const F='"Noto Sans Bengali","Kalpurush","Siyam Rupali",BnEmbed,system-ui,sans-serif';
// পরিসংখ্যান: শুধু গণনা (কোনো নাম/নম্বর নয়)
const hit=(k,f)=>{if(!U)return;try{if(!f){if(sessionStorage.getItem('m_'+k))return;sessionStorage.setItem('m_'+k,'1')}}catch(e){}try{fetch(U+'?a=hit&k='+k,{mode:'no-cors',keepalive:true}).catch(()=>{})}catch(e){}};
const post=async b=>{const r=await fetch(U,{method:'POST',body:JSON.stringify(b)}),t=await r.text();try{return JSON.parse(t)}catch(e){return{ok:false,err:'সার্ভার থেকে ভুল উত্তর এসেছে।'}}};
const WO='<option value="">পাড়া বেছে নিন</option>'+["মোল্লাপাড়া", "মুন্সীপাড়া", "মন্ডলপাড়া", "অন্যান্য"].map(n=>`<option>${n}</option>`).join('');
const toast_=m=>window.toast?toast(m):alert(m);
const share=(t,u)=>window.shWA?shWA(t,u||SITE):open('https://wa.me/?text='+encodeURIComponent(t+'\n'+(u||SITE)),'_blank','noopener');
let CNT={sup:0,poll:[]},CON={};

// ---------- ভোট কেন্দ্র ----------
const wn=w=>{const m=d2a(w||'').match(/\d/);return m?m[0]:''};
const nz=s=>d2a(s||'').toLowerCase().replace(/[\s()\-,.]/g,'').replace(/ী/g,'ি').replace(/ূ/g,'ু');
let CEN=[];
window.SBcen={list:()=>CEN,
 // ওয়ার্ড নম্বর ও এলাকার নাম দিয়ে সম্ভাব্য কেন্দ্র
 find(w,area){const a=nz(area);let ex=a?CEN.filter(c=>nz(c.ar).includes(a)):[];if(ex.length)return{exact:true,list:ex};
  return{exact:false,list:CEN.filter(c=>wn(c.w)&&wn(c.w)===String(w))}},
 html(c){return cenCard(c)}};
function mapLink(c){return /^https?:\/\//.test(c.m||'')?c.m:'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent((c.n||'')+' '+(c.a||'')+' জীবননগর চুয়াডাঙ্গা')}
function cenCard(c){const tel=String(c.gp||'').replace(/[^\d+]/g,'');
 return`<article class="cn"><div class="cn1"><b>${esc(c.n)}</b>${c.w?`<span class="cw">${esc(c.w)}</span>`:''}</div>${c.ar?`<p class="m">এলাকা: ${esc(c.ar)}</p>`:''}${c.a?`<p class="m">📍 ${esc(c.a)}</p>`:''}${c.g?`<p class="m">এজেন্ট: <b>${esc(c.g)}</b></p>`:''}<div class="cna"><a class="lk" href="${esc(mapLink(c))}" target="_blank" rel="noopener">🗺 ম্যাপে দেখুন</a>${tel?`<a class="lk" href="tel:${esc(tel)}">📞 ${esc(c.gp)}</a>`:''}</div></article>`}
function cenDraw(){const o=$('cnl');if(!o)return;const w=$('cnw').value,t=nz($('cnq').value);
 let L=CEN.filter(c=>(!w||wn(c.w)===w)&&(!t||nz(c.n+c.ar+c.a).includes(t)));
 o.innerHTML=!CEN.length?'<p class="m">ভোট কেন্দ্রের তালিকা এখনো প্রকাশ হয়নি। ঘোষণা হলেই এখানে দেখতে পাবেন। ততক্ষণ চ্যাটে ভোটার স্লিপ বের করে আপনার ক্রমিক নম্বর জেনে নিন।</p>':L.length?L.map(cenCard).join(''):'<p class="m">এই শর্তে কোনো কেন্দ্র পাওয়া যায়নি। ওয়ার্ড বদলে বা নাম ছোট করে চেষ্টা করুন।</p>'}
function cenMount(){const g=$('guide');if(!g||$('mcn'))return;
 const d=document.createElement('div');d.className='card';d.id='mcn';
 d.innerHTML=`<h2>📍 আপনার ভোট কেন্দ্র খুঁজুন</h2><small>কেন্দ্র বা এলাকার নাম লিখুন</small><div class="g2"><label style="display:none">ওয়ার্ড<select id="cnw"><option value="">সব ওয়ার্ড</option>${[1,2,3,4,5,6,7,8,9].map(n=>`<option value="${n}">ওয়ার্ড ${bn(n)}</option>`).join('')}</select></label><label>নাম/এলাকা<input id="cnq" placeholder="যেমন: স্কুল, মাদ্রাসা"></label></div><div id="cnl"></div><button class="btn" id="cns">🎫 আমার ক্রমিক নম্বর ও স্লিপ বের করুন</button>`;
 g.insertBefore(d,g.firstChild);
 $('cnw').onchange=()=>{cenDraw();hit('center')};$('cnq').oninput=()=>{cenDraw()};
 $('cns').onclick=()=>{$('cb').click();setTimeout(()=>{const b=[...document.querySelectorAll('#cq button')].find(x=>/স্লিপ/.test(x.textContent));b&&b.click()},500)};cenDraw()}

// ---------- ভোটের চেকলিস্ট ও সিল গাইড ----------
const CK=['জাতীয় পরিচয়পত্র (বা নির্বাচন কমিশনের নির্ধারিত বৈধ পরিচয়পত্র) সঙ্গে নেওয়া','ভোটার স্লিপ প্রিন্ট বা ফোনে ছবি করে রাখা','নিজের ক্রমিক নম্বর ও ভোট কেন্দ্রের নাম জেনে নেওয়া','সকাল সকাল রওনা দেওয়া, বয়স্ক ও অসুস্থ সদস্যদের সঙ্গে নেওয়া','পরিবারের সবাই ভোট দিয়েছেন কিনা মিলিয়ে নেওয়া','ভোটকেন্দ্রে শান্ত থাকা, কর্মকর্তাদের নির্দেশ মেনে চলা'];
function guideMount(){const g=$('guide');if(!g||$('mck'))return;const done=LS.g('ck')||[];
 const c=document.createElement('div');c.className='card';c.id='mck';
 c.innerHTML=`<h2>✅ ভোটের দিনের চেকলিস্ট</h2><small>ট্যাপ করে টিক দিন, আপনার ফোনেই থাকবে</small><ul class="ckl">${CK.map((t,i)=>`<li><button data-i="${i}" class="${done.includes(i)?'on':''}" aria-pressed="${done.includes(i)}"><i></i><span>${esc(t)}</span></button></li>`).join('')}</ul>`;
 c.onclick=e=>{const b=e.target.closest('button[data-i]');if(!b)return;b.classList.toggle('on');b.setAttribute('aria-pressed',b.classList.contains('on'));LS.s('ck',[...c.querySelectorAll('button.on')].map(x=>+x.dataset.i))};
 const box=(cls,mark)=>`<rect x="6" y="6" width="68" height="46" rx="5" fill="#fff" stroke="#556" stroke-width="2"/>${mark||''}`;
 const sv=(n,m1,m2,m3)=>`<svg viewBox="0 0 240 100" role="img" aria-label="${n}"><g>${box('',m1)}</g><g transform="translate(80 0)">${box('',m2)}</g><g transform="translate(160 0)">${box('',m3)}</g><text x="40" y="74" text-anchor="middle" font-size="11" fill="#667">প্রতীক ১</text><text x="120" y="74" text-anchor="middle" font-size="11" fill="#667">প্রতীক ২</text><text x="200" y="74" text-anchor="middle" font-size="11" fill="#667">প্রতীক ৩</text></svg>`;
 const seal=(x,y)=>`<circle cx="${x}" cy="${y}" r="13" fill="none" stroke="#b3261e" stroke-width="3.5"/><circle cx="${x}" cy="${y}" r="3" fill="#b3261e"/>`;
 const s=document.createElement('div');s.className='card';s.id='msl';
 s.innerHTML=`<h2>🗳️ সিল দেওয়ার সঠিক নিয়ম</h2><small>নমুনা ব্যালট (কোনো প্রার্থীর নয়)। চূড়ান্ত নিয়ম নির্বাচন কমিশনের নির্দেশনা অনুযায়ী মিলিয়ে নিন।</small><div class="seal"><figure>${sv('সঠিক',seal(40,29),'','')}<figcaption class="ok">✔ সঠিক: একটি প্রতীকের ঘরের ভেতরে স্পষ্ট সিল</figcaption></figure><figure>${sv('ভুল: দুই ঘরে',seal(40,29),seal(120,29),'')}<figcaption class="no">✘ ভুল: একাধিক ঘরে সিল</figcaption></figure><figure>${sv('ভুল: ঘরের বাইরে',seal(78,29),'','')}<figcaption class="no">✘ ভুল: দুই ঘরের মাঝখানে বা ঘরের বাইরে সিল</figcaption></figure></div><p class="m">ভুল হলে বা ব্যালট নষ্ট হলে প্রিজাইডিং অফিসারকে জানান। নিজে ব্যালটে কিছু লিখবেন না।</p>`;
 g.appendChild(c);g.appendChild(s)}

// ---------- হোম কার্ড ----------
function today(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function homeMount(){if($('mh'))return;const a=q('.tl-g');if(!a)return;
 // দুটি নতুন শর্টকাট
 a.insertAdjacentHTML('beforeend','<button class="tl" data-go="guide" id="tlc"><span>📍</span>ভোট কেন্দ্র</button><button class="tl" id="tls"><span>🤝</span>সমর্থন জানান</button>');
 $('tls').onclick=()=>{const e=$('msup');e&&e.scrollIntoView({behavior:'smooth',block:'center'})};
 const h=document.createElement('div');h.id='mh';
 h.innerHTML=`<div id="mtd"></div>
<div class="card" id="msup"><h2>🤝 সজল ভাইকে সমর্থন জানান</h2><p class="m" id="msc"></p><div id="msf"><label>আপনার নাম<input id="msn" maxlength="60" autocomplete="name"></label><label>পাড়া<select id="msw">${WO}</select></label><input id="msh" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px"><button class="btn" id="msb">✔ আমি সমর্থন করি</button></div><p id="msx" class="m"></p></div>
<div class="card" id="mpl" hidden></div>
<div class="card" id="mtl" hidden></div>
<div class="card" id="msh2"><h2>📣 বন্ধুদের কাছে পৌঁছে দিন</h2><p class="m">আপনার নিজের লিংক বানিয়ে শেয়ার করুন। কতজন ঢুকলো তার গণনা রাখা হয়, কোনো ব্যক্তিগত তথ্য নয়।</p><div id="mrf"></div><button class="btn" id="mqr" style="background:var(--acc);color:#1b1400">📱 QR কোড পোস্টার বানান</button></div>
<div class="card" id="mct"><h2>📞 সরাসরি যোগাযোগ</h2><div class="cta3"><a class="lk" id="mwa" target="_blank" rel="noopener">💬 হোয়াটসঅ্যাপ</a><a class="lk" id="mfb" target="_blank" rel="noopener">📘 ফেসবুক পেজ</a><a class="lk" id="mcl">📞 কল করুন</a></div></div>`;
 a.after(h);
 $('mwa').href='https://wa.me/'+(CFG.wa||'')+'?text='+encodeURIComponent('আসসালামু আলাইকুম সজল ভাই, ');$('mfb').href=CFG.fb||'#';$('mcl').href='tel:'+(CFG.tel||'');
 if(!CFG.wa)$('mwa').remove();if(!CFG.fb)$('mfb').remove();if(!CFG.tel)$('mcl').remove();if(!CFG.wa&&!CFG.fb&&!CFG.tel)$('mct').remove();
 if($('mwa'))$('mwa').onclick=()=>hit('wa',1);
 supInit();refInit();$('mqr').onclick=qrOpen}

// আজকের কর্মসূচি
function todayDraw(){const o=$('mtd');if(!o)return;const P=window.SB&&SB.PUB?SB.PUB():null,E=(P&&P.events||[]).filter(e=>e.d===today());
 o.innerHTML=E.length?`<div class="card mtd"><h2>🗓️ আজকের কর্মসূচি</h2>${E.map(e=>`<div class="te"><b>${esc(e.n)}</b><span>${e.t?'🕒 '+esc(e.t)+' ':''}${e.p?'📍 '+esc(e.p):''}</span>${e.x?`<small>${esc(e.x)}</small>`:''}<button class="lk" data-e="${esc(e.id)}">💬 হোয়াটসঅ্যাপে জানান</button></div>`).join('')}</div>`:'';
 o.onclick=ev=>{const b=ev.target.closest('[data-e]');if(!b)return;const e=E.find(x=>x.id===b.dataset.e);e&&share('📅 আজকের কর্মসূচি\n'+(e.t?'🕒 '+e.t+'\n':'')+(e.p?'📍 '+e.p+'\n':'')+e.n+'\n— '+CFG.name)}}

// সমর্থন
function supDraw(){const c=$('msc');if(!c)return;const done=LS.g('sup');c.textContent=CNT.sup>=10?bn(CNT.sup)+' জন এ পর্যন্ত সমর্থন জানিয়েছেন। আপনিও যুক্ত হোন।':'নাম ও ওয়ার্ড দিয়ে সমর্থন জানান। শুধু মোট সংখ্যা সবাইকে দেখানো হয়।';
 if(done){$('msf').innerHTML='<div class="okb">✅ ধন্যবাদ, আপনার সমর্থন জানানো হয়েছে।</div><button class="btn" id="mss" style="background:#25d366;color:#07240f">💬 বন্ধুদের জানান</button>';$('mss').onclick=()=>share('🤝 আমি '+CFG.pet+'কে চেয়ারম্যান হিসেবে দেখতে চাই। আপনিও সমর্থন জানান:')}}
function supInit(){supDraw();
 $('msb')&&($('msb').onclick=async()=>{const n=$('msn').value.trim();if(n.length<2)return $('msx').textContent='আপনার নাম লিখুন।';if($('msh').value)return;
  $('msb').disabled=true;$('msx').textContent='পাঠানো হচ্ছে…';
  try{const r=await post({action:'sup',name:n,ward:$('msw').value,hp:$('msh').value});if(r.ok){LS.s('sup',1);if(r.n)CNT.sup=r.n;hit('support',1);supDraw();if(window.boom)boom()}else{$('msx').textContent=r.err||'পাঠানো যায়নি।';$('msb').disabled=false}}
  catch(e){$('msx').textContent='ইন্টারনেট দেখে আবার চেষ্টা করুন।';$('msb').disabled=false}})}

// জরিপ
function pollDraw(){const o=$('mpl'),p=(CON.poll||[])[0];if(!o)return;if(!p||!p.o||p.o.length<2){o.hidden=true;return}
 o.hidden=false;const voted=LS.g('pv_'+p.q.slice(0,30)),c=(CNT.poll||[]),tot=p.o.reduce((a,_,i)=>a+(c[i]||0),0);
 o.innerHTML=`<h2>🗳️ ${esc(p.q)}</h2>`+(voted==null?`<small>একটি বেছে নিন</small><div class="pl">${p.o.map((t,i)=>`<button data-i="${i}">${esc(t)}</button>`).join('')}</div>`:`<div class="pr">${p.o.map((t,i)=>{const v=c[i]||0,pc=tot?Math.round(v*100/tot):0;return`<div class="pb${voted===i?' me':''}"><span>${esc(t)}${voted===i?' ✓':''}</span><i style="width:${pc}%"></i><b>${bn(pc)}%</b></div>`}).join('')}</div><small>মোট ${bn(tot)} জনের মতামত</small>`);
 o.onclick=async e=>{const b=e.target.closest('button[data-i]');if(!b)return;const i=+b.dataset.i;b.disabled=true;
  LS.s('pv_'+p.q.slice(0,30),i);hit('poll',1);try{const r=await post({action:'vote',opt:i});if(r.ok&&r.poll)CNT.poll=r.poll}catch(e){}pollDraw()}}

// টাইমলাইন
function tlDraw(){const o=$('mtl'),L=CON.timeline||[];if(!o)return;if(!L.length){o.hidden=true;return}o.hidden=false;
 o.innerHTML=`<h2>🕰️ সজল ভাইয়ের পথচলা</h2><div class="tlv">${L.map(x=>`<div class="tli"><i></i><div>${x.y?`<time>${esc(x.y)}</time>`:''}<b>${esc(x.t)}</b>${x.x?`<p>${esc(x.x)}</p>`:''}</div></div>`).join('')}</div>`}

// ---------- নিজের শেয়ার লিংক ----------
function refInit(){const o=$('mrf');if(!o)return;const mine=LS.g('rf');
 if(mine&&mine.c){const link=SITE+'?r='+mine.c;
  o.innerHTML=`<div class="rfl"><b>${esc(mine.n)}</b>-এর লিংক<input readonly value="${esc(link)}" id="rfi"></div><div class="row"><button class="btn" id="rfc">🔗 কপি</button><button class="btn" id="rfw" style="background:#25d366;color:#07240f">💬 শেয়ার</button></div>`;
  $('rfc').onclick=()=>{navigator.clipboard?navigator.clipboard.writeText(link).then(()=>toast_('লিংক কপি হয়েছে ✓')):($('rfi').select(),document.execCommand('copy'))};
  $('rfw').onclick=()=>{hit('share',1);share(CFG.name+' — মেম্বার পদপ্রার্থী, ৮ নং ওয়ার্ড, কে.ডি.কে ইউনিয়ন। ইশতেহার ও ভোটার তথ্য:',link)}}
 else{o.innerHTML='<label>আপনার নাম<input id="rfn" maxlength="40"></label><button class="btn" id="rfb">আমার লিংক বানান</button><p class="m" id="rfx"></p>';
  $('rfb').onclick=async()=>{const n=$('rfn').value.trim();if(n.length<2)return $('rfx').textContent='নাম লিখুন।';$('rfb').disabled=true;
   try{const r=await post({action:'refnew',name:n});if(r.ok){LS.s('rf',{c:r.code,n});hit('ref',1);refInit()}else{$('rfx').textContent=r.err||'হয়নি।';$('rfb').disabled=false}}catch(e){$('rfx').textContent='ইন্টারনেট দেখে আবার চেষ্টা করুন।';$('rfb').disabled=false}}}}
// কেউ রেফারেল লিংকে ঢুকলে গণনা
try{const m=location.search.match(/[?&]r=([0-9a-z]{5,12})/);if(m&&U&&!sessionStorage.getItem('rh')){sessionStorage.setItem('rh','1');fetch(U+'?a=rh&c='+m[1],{mode:'no-cors',keepalive:true}).catch(()=>{})}}catch(e){}

// ---------- QR পোস্টার ----------
function loadQR(){return window.qrcode?Promise.resolve():new Promise((r,j)=>{const s=document.createElement('script');s.src='js/qr.js';s.onload=r;s.onerror=j;document.head.appendChild(s)})}
async function qrCanvas(url){await loadQR();try{await Promise.all([document.fonts.load('700 40px BnEmbed'),document.fonts.load('28px BnEmbed')])}catch(e){}
 const qr=qrcode(0,'M');qr.addData(url);qr.make();const n=qr.getModuleCount(),W=900,H=1320,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
 x.fillStyle='#fff';x.fillRect(0,0,W,H);x.fillStyle=CFG.color||'#0a5c43';x.fillRect(0,0,W,250);x.fillStyle='#c8962e';x.fillRect(0,250,W,10);
 x.fillStyle='#fff';x.textAlign='center';x.font='700 54px '+F;x.fillText(CFG.name,W/2,100);x.font='600 34px '+F;x.fillText(CFG.post+' · '+CFG.union,W/2,160);x.font='700 36px '+F;x.fillStyle='#ffd877';x.fillText(CFG.slogan,W/2,216);
 const S=620,cell=Math.floor(S/(n+8)),sz=cell*(n+8),ox=(W-sz)/2,oy=330;x.fillStyle='#fff';x.fillRect(ox-6,oy-6,sz+12,sz+12);x.strokeStyle='#c8962e';x.lineWidth=6;x.strokeRect(ox-6,oy-6,sz+12,sz+12);
 x.fillStyle='#0b2e22';for(let r=0;r<n;r++)for(let k=0;k<n;k++)if(qr.isDark(r,k))x.fillRect(ox+(k+4)*cell,oy+(r+4)*cell,cell,cell);
 x.fillStyle='#14211b';x.textAlign='center';x.font='700 50px '+F;x.fillText('স্ক্যান করুন, সাইটে আসুন',W/2,oy+sz+90);
 x.font='500 32px '+F;x.fillStyle='#555';x.fillText('ইশতেহার · ভোটার স্লিপ · সমস্যা জানান · ওয়ার্ড তথ্য',W/2,oy+sz+146);
 x.font='700 34px '+F;x.fillStyle=CFG.color||'#0a5c43';x.fillText(url.replace(/^https?:\/\//,'').replace(/\/$/,''),W/2,oy+sz+206);
 x.font='600 30px '+F;x.fillStyle='#555';x.fillText(CFG.phone?'যোগাযোগ: '+CFG.phone:CFG.ward+', '+CFG.union,W/2,H-52);return c}
async function qrOpen(){hit('qr',1);const mine=LS.g('rf'),url=SITE+(mine&&mine.c?'?r='+mine.c:'');
 const w=document.createElement('div');w.className='mx';w.innerHTML='<div class="mb"><p class="m">তৈরি হচ্ছে…</p></div>';document.body.appendChild(w);
 w.onclick=e=>{if(e.target===w||e.target.closest('.mc'))w.remove()};
 try{const c=await qrCanvas(url);const b=await new Promise(r=>c.toBlob(r,'image/png')),u=URL.createObjectURL(b);
  w.firstChild.innerHTML=`<img src="${u}" alt="QR পোস্টার"><div class="row"><a class="btn" href="${u}" download="sojol-qr-poster.png">⬇ ডাউনলোড</a><button class="btn mpr">🖨 প্রিন্ট</button></div><button class="lk mc">বন্ধ করুন</button>`;
  w.querySelector('.mpr').onclick=()=>{const p=open('','_blank');if(!p)return;p.document.write('<title>QR পোস্টার</title><style>body{margin:0;text-align:center}img{max-width:100%;width:560px}@page{margin:8mm}</style><img src="'+c.toDataURL('image/png')+'" onload="print()">');p.document.close()}}
 catch(e){w.firstChild.innerHTML='<p class="m">QR তৈরি করা যায়নি। ইন্টারনেট দেখে আবার চেষ্টা করুন।</p><button class="lk mc">বন্ধ করুন</button>'}}

// ---------- বড় অক্ষর (সহজ মোড) ----------
function easy(){const ts=$('ts');if(!ts||$('ezb'))return;const on=!!LS.g('easy');
 ts.insertAdjacentHTML('beforeend','<div class="tg"><span>বড় অক্ষর (সহজ মোড)</span><button id="ezb" aria-label="বড় অক্ষর"'+(on?' class="on"':'')+'></button></div>');
 document.documentElement.classList.toggle('big',on);
 $('ezb').onclick=e=>{const v=!document.documentElement.classList.contains('big');document.documentElement.classList.toggle('big',v);e.target.classList.toggle('on',v);LS.s('easy',v);if(v)hit('easy',1)}}

// ---------- পরিসংখ্যান হুক: ওয়ার্ড ও ব্যানার ----------
document.addEventListener('click',e=>{
 const w=e.target.closest('#wg > *');if(w){const i=[...w.parentNode.children].indexOf(w);if(i>=0&&i<9)hit('w'+(i+1),1)}
 const b=e.target.closest('#d1,#d2,#d3');if(b){try{if(typeof S!=='undefined'&&S&&S.t!=null&&S.t<5)hit('ban'+(S.t+1),1)}catch(x){}}});

// ---------- পাবলিক ডেটা প্রয়োগ ----------
function apply(P){CON=(P&&P.content)||{};CEN=Array.isArray(CON.centers)?CON.centers:[];cenDraw();pollDraw();tlDraw();todayDraw();window.SBcenReady&&window.SBcenReady()}
const _p=window.SBpub;window.SBpub=function(P){_p&&_p(P);apply(P)};
function boot(){homeMount();guideMount();cenMount();easy();apply(window.SB&&SB.PUB?SB.PUB():null);
 if(U)fetch(U+'?a=cnt').then(r=>r.json()).then(r=>{if(r&&r.ok){CNT=r;supDraw();pollDraw()}}).catch(()=>{});setInterval(todayDraw,60000)}
boot();
})();
