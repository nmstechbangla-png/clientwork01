// ভোটার সহায়তা
(()=>{
let started=0;
const say=(h,me)=>{const d=document.createElement('div');d.className='msg'+(me?' me':'');d.innerHTML=h;$('cm').appendChild(d);$('cm').scrollTop=1e9;return d};
const Q={
 'আমার ভোটার নম্বর':()=>'আপনার পুরো নাম অথবা ১২ সংখ্যার ভোটার নম্বর লিখুন।',
 'ভোটকেন্দ্র':()=>CFG.center?'📍 '+esc(CFG.center):'ভোটকেন্দ্র ঘোষণা হলে এখানে জানানো হবে।',
 'ভোটের তারিখ':()=>CFG.voteDate?'🗓️ '+esc(dateBn(CFG.voteDate)):'ভোটের তারিখ এখনো জানানো হয়নি।',
 'মার্কা':()=>CFG.symbol?'🗳️ মার্কা: <b>'+esc(CFG.symbol)+'</b>':'মার্কা এখনো বরাদ্দ হয়নি।',
 'ইশতেহার':()=>CFG.pledges.map((p,i)=>bn(i+1)+'. '+esc(p.t)).join('<br>'),
 'ব্যানার':()=>{go('make');$('cp').hidden=true;return''},
 'যোগাযোগ':()=>CFG.phone?'📞 '+esc(CFG.phone):'"মতামত" ট্যাব থেকে বার্তা পাঠাতে পারেন।'
};
async function ask(t){
 say(esc(t),1);
 if(Q[t]){const a=Q[t]();if(a)say(a);return}
 const key=Object.keys(Q).slice(1).find(k=>t.includes(k));if(key){const a=Q[key]();if(a)say(a);return}
 if(t.replace(/[\s\d০-৯]/g,'').length<3&&d2a(t).replace(/\D/g,'').length<12)return say('পুরো নাম অথবা ১২ সংখ্যার ভোটার নম্বর লিখুন।');
 const w=say('খুঁজছি…'),r=await api({action:'find',q:t});
 if(!r.ok)return w.innerHTML=esc(r.err);
 if(r.many)return w.innerHTML='এই নামে অনেকে আছেন। নামের সাথে <b>কমা দিয়ে পিতার নাম</b> লিখুন।<br><small>যেমন: আব্দুল করিম, রহমান</small>';
 if(!r.list.length)return w.innerHTML='পাওয়া যায়নি। বানান মিলিয়ে আবার লিখুন বা ভোটার নম্বর দিন।';
 w.innerHTML=r.list.map(v=>`<b>${esc(v.n)}</b><br>পিতা: ${esc(v.f)}<br>ক্রমিক নং: <b>${bn(v.s)}</b>`).join('<hr>')+(CFG.center?'<br>📍 '+esc(CFG.center):'');
}
$('cq').innerHTML=Object.keys(Q).map(k=>`<button type="button" class="chip">${k}</button>`).join('');
$('cq').onclick=e=>{const b=e.target.closest('button');if(b)ask(b.textContent)};
$('cb').onclick=()=>{$('cp').hidden=false;hit('chat');if(!started){started=1;say('আসসালামু আলাইকুম / আদাব। আমি <b>এনএমএস নাঈম</b>-এর তৈরি ভোটার সহায়তা বট। আপনাকে কীভাবে সাহায্য করতে পারি?')}};
$('cx').onclick=()=>$('cp').hidden=true;
$('cf').onsubmit=e=>{e.preventDefault();const t=$('ci').value.trim();if(t){$('ci').value='';ask(t)}};
})();
