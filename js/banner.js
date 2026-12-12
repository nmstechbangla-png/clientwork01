// সমর্থক ব্যানার — ৩টি পোস্টার ডিজাইন (দলীয় প্রতীক বা নেতার ছবি ছাড়া)
(()=>{
const S={i:null,o:null,x:0,y:0,z:1,r:0,tr:0,t:0},E=$('ed'),P=new Map();let d0=0,made=0;
const F='"Anek Bangla",BnEmbed,system-ui,sans-serif',G='Galada,"Anek Bangla",BnEmbed,cursive';
const img=s=>new Promise(r=>{if(!s)return r(null);const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=s});
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};

// ঘোরানো + (স্বচ্ছ ছবি হলে) চারপাশের ফাঁকা অংশ ছাঁটা
function prep(){
 if(!S.i){S.p=null;return}
 const i=S.i,m=Math.min(1,1400/Math.max(i.width,i.height)),iw=i.width*m,ih=i.height*m,c=cv(S.r%2?ih:iw,S.r%2?iw:ih),x=c.getContext('2d');
 x.translate(c.width/2,c.height/2);x.rotate(S.r*Math.PI/2);x.drawImage(i,-iw/2,-ih/2,iw,ih);
 const d=x.getImageData(0,0,c.width,c.height).data;let a=c.width,b=c.height,r=0,t=0,clear=0;
 for(let y=0;y<c.height;y+=2)for(let q=0;q<c.width;q+=2){if(d[(y*c.width+q)*4+3]>20){if(q<a)a=q;if(q>r)r=q;if(y<b)b=y;if(y>t)t=y}else clear++}
 S.tr=clear>c.width*c.height/4*.04&&r>a&&t>b?1:0;
 if(S.tr){const o=cv(r-a+2,t-b+2);o.getContext('2d').drawImage(c,a,b,o.width,o.height,0,0,o.width,o.height);S.p=o}else S.p=c;
}
// সমর্থকের ছবি w×h ফ্রেমে। ব্যাকগ্রাউন্ড মোছা থাকলে কাটআউট, না থাকলে নরম কিনারার তোরণ
function person(w,h){
 const c=cv(w,h),x=c.getContext('2d'),p=S.p;
 if(!p){ // ছবি না দিলে ফাঁকা ছায়া
  x.fillStyle='rgba(120,135,150,.28)';x.beginPath();x.arc(w/2,h*.3,w*.2,0,7);x.fill();
  x.beginPath();x.ellipse(w/2,h*1.02,w*.44,h*.5,0,Math.PI,0);x.fill();return c}
 const s=(S.tr?Math.min(w/p.width,h/p.height):Math.max(w/p.width,h/p.height))*S.z,pw=p.width*s,ph=p.height*s;
 x.drawImage(p,(w-pw)/2+S.x*w/2,(S.tr?h-ph:(h-ph)/2)+S.y*h/2,pw,ph);
 x.globalCompositeOperation='destination-in';
 if(!S.tr){x.filter=`blur(${w*.025}px)`;x.beginPath();const m=w*.05,R=w/2-m;x.moveTo(m,h+40);x.lineTo(m,R+m);x.arc(w/2,R+m,R,Math.PI,0);x.lineTo(w-m,h+40);x.fill();x.filter='none'}
 return fade(c,.14,0,0);
}
// নিচ/পাশ মিলিয়ে দেওয়া
function fade(c,bot,left,right){
 const x=c.getContext('2d'),w=c.width,h=c.height;x.globalCompositeOperation='destination-out';
 const f=(x0,y0,x1,y1,rx,ry,rw,rh)=>{const g=x.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,'#000');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(rx,ry,rw,rh)};
 if(bot)f(0,h,0,h*(1-bot),0,h*(1-bot),w,h*bot);
 if(left)f(0,0,w*left,0,0,0,w*left,h);
 if(right)f(w,0,w*(1-right),0,w*(1-right),0,w*right,h);
 x.globalCompositeOperation='source-over';return c;
}
const ped=()=>{const x=E.getContext('2d');x.clearRect(0,0,E.width,E.height);x.drawImage(person(E.width,E.height),0,0)};

function kit(x){
 const k={
  g:(x0,y0,x1,y1,...c)=>{const g=x.createLinearGradient(x0,y0,x1,y1);c.forEach((v,i)=>g.addColorStop(i/(c.length-1),v));return g},
  // লেখা: s, মাঝখান cx, বেসলাইন y, সাইজ px, সর্বোচ্চ চওড়া w
  t(s,cx,y,px,w,fill,o={}){const f=()=>x.font=`${o.wt||800} ${px}px ${o.f||F}`;for(f();x.measureText(s).width>w&&px>14;f())px--;
   x.lineJoin='round';if(o.glow){x.save();x.shadowColor=o.glow;x.shadowBlur=18}if(o.stroke){x.strokeStyle=o.stroke;x.lineWidth=o.lw||10;x.strokeText(s,cx,y)}x.fillStyle=fill;x.fillText(s,cx,y);if(o.glow)x.restore()},
  path(pts,fill){x.beginPath();x.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;){if(pts[i]==='c'){x.bezierCurveTo(...pts.slice(i+1,i+7));i+=7}else{x.lineTo(pts[i],pts[i+1]);i+=2}}x.closePath();x.fillStyle=fill;x.fill()},
  shadow(f,b=26){x.save();x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=b;x.shadowOffsetY=7;f();x.restore()},
  pill(cx,y,w,h,fill,line){k.shadow(()=>{x.beginPath();x.roundRect?x.roundRect(cx-w/2,y,w,h,h/2):x.rect(cx-w/2,y,w,h);x.fillStyle=fill;x.fill()},14);if(line){x.strokeStyle=line;x.lineWidth=4;x.stroke()}},
  dot(cx,cy,r,fill){x.beginPath();x.arc(cx,cy,r,0,7);x.fillStyle=fill;x.fill()},
  // প্রার্থীর কাটআউট
  cand(cp,left,top,w,bot=.2,l=.06,r=.06){if(!cp)return;const h=w*cp.height/cp.width,c=cv(w,h);c.getContext('2d').drawImage(cp,0,0,w,h);fade(c,bot,l,r);x.save();x.shadowColor='rgba(0,0,0,.28)';x.shadowBlur=30;x.drawImage(c,left,top);x.restore()},
  sup(left,top,w,h){const c=person(w,h);x.save();x.shadowColor='rgba(0,0,0,.3)';x.shadowBlur=26;x.drawImage(c,left,top);x.restore()},
  sym(sy,cx,cy){if(!sy&&!CFG.symbol)return;k.shadow(()=>k.dot(cx,cy,88,'#fff'),16);if(sy){const s=Math.min(100/sy.height,120/sy.width);x.drawImage(sy,cx-sy.width*s/2,cy-(CFG.symbol?64:sy.height*s/2),sy.width*s,sy.height*s)}if(CFG.symbol)k.t('মার্কা: '+CFG.symbol,cx,cy+(sy?62:10),27,150,'#14304f')},
  // জাতীয় পতাকার মতো ঢেউ
  wave(x0,y0,w,h,c1='#0c7a4d',c2='#04492f',dot='#d6252c'){x.save();x.translate(x0,y0);x.scale(w/500,h/300);
   k.shadow(()=>k.path([0,0,500,0,500,250,'c',410,330,330,170,240,190,'c',130,215,90,90,0,0],k.g(0,0,500,300,c1,c2)));
   k.dot(350,110,72,dot);
   x.globalAlpha=.18;k.path([120,0,'c',190,120,260,70,330,150,'c',400,225,450,190,500,150,500,200,'c',420,260,370,200,300,160,'c',220,100,160,120,70,0],'#fff');x.restore()}
 };return k;
}
const where=()=>`${CFG.union}, ${CFG.area}`;
const BIS='বিসমিল্লাহির রাহমানির রাহীম';

const D=[
 ['১ · সবুজ ঢেউ',(x,k,cp,sy,nm,dg)=>{
  x.fillStyle=k.g(0,0,0,1350,'#ffffff','#f1f7ee','#ffffff');x.fillRect(0,0,1080,1350);
  x.save();x.translate(1080,0);x.scale(-1,1);k.wave(0,0,660,420);x.restore();
  k.path([0,0,430,0,'c',330,30,230,150,0,130],k.g(0,0,430,150,'#0c7a4d','#0a5c3c'));
  k.path([0,130,'c',230,150,330,30,430,0,470,0,'c',360,55,260,190,0,160],'#d6252c');
  k.cand(cp,460,85,640,.24,.1,0);
  k.t(BIS,190,48,26,330,'#fff',{wt:600});
  k.t('আসন্ন',270,235,58,440,'#06492f');
  k.t('ইউনিয়ন পরিষদ',270,300,56,470,'#17202b');
  k.t('নির্বাচনে',270,425,118,480,'#d6252c',{stroke:'#fff',lw:16,glow:'rgba(0,0,0,.25)'});
  k.pill(270,455,440,78,k.g(0,455,0,533,'#0c7a4d','#06492f'));k.t(CFG.ward,270,510,52,400,'#fff');
  k.pill(270,550,380,70,k.g(0,550,0,620,'#e5343b','#a50f18'),'#fff');k.t(CFG.post,270,598,42,340,'#ffe66b');
  k.sup(10,620,470,585);
  k.t(CFG.union+'ের গণমানুষের প্রিয় মুখ',750,742,36,590,'#17202b');
  k.t('আক্তারুজ্জামান',750,842,88,600,'#06492f',{stroke:'#fff',lw:16,glow:'rgba(0,0,0,.2)'});
  k.t('সজল ভাইকে',750,940,90,560,'#d6252c',{stroke:'#fff',lw:16,glow:'rgba(0,0,0,.2)'});
  k.t('মেম্বার হিসেবে',750,1028,76,580,'#17202b',{stroke:'#fff',lw:12});
  k.t('দেখতে চাই',750,1112,82,540,'#06492f',{stroke:'#fff',lw:12});
  k.sym(sy,975,640);
  k.path([0,1190,'c',300,1100,700,1230,1080,1135,1080,1350,0,1350],'#d6252c');
  k.path([0,1212,'c',300,1125,700,1250,1080,1160,1080,1350,0,1350],k.g(0,1150,0,1350,'#0c7a4d','#04392a'));
  if(nm)k.t(nm,600,1278,70,840,'#fff',{glow:'rgba(0,0,0,.5)'});
  if(dg)k.t(dg,600,1328,34,840,'#ffe66b',{wt:600});
  k.shadow(()=>k.dot(105,1262,76,'#d6252c'));k.dot(105,1262,64,'#fff');k.t('দোয়া',105,1258,40,110,'#06492f');k.t('প্রার্থী',105,1298,34,110,'#d6252c');
 }],
 ['২ · নীল-সোনালি',(x,k,cp,sy,nm,dg)=>{
  x.fillStyle=k.g(0,0,0,1350,'#ffffff','#eaf3ff','#ffffff');x.fillRect(0,0,1080,1350);
  k.wave(250,0,830,640,'#1d6fd1','#072a63','#f2b01e');
  x.save();x.globalAlpha=.09;for(let i=0;i<7;i++)k.path([0,620+i*55,'c',250,500+i*55,420,800+i*40,700,640+i*50,'c',420,850+i*40,250,560+i*55,0,640+i*55],'#1d6fd1');x.restore();
  k.path([0,0,1080,0,1080,62,0,62],'#072a63');k.t(BIS,540,44,32,900,'#fff',{wt:600});
  k.cand(cp,520,90,570,.22,.12,0);
  k.shadow(()=>k.dot(245,310,185,'#fff'));k.dot(245,310,168,k.g(0,140,0,480,'#1d6fd1','#072a63'));
  x.lineWidth=8;x.strokeStyle='#f2b01e';x.beginPath();x.arc(245,310,198,0,7);x.stroke();
  k.t(bn(parseInt(d2a(CFG.ward))||8),245,348,210,280,'#fff');k.t('নং ওয়ার্ড',245,432,50,270,'#ffe66b');
  k.pill(245,540,400,82,k.g(0,540,0,622,'#ffc93c','#e59a00'),'#fff');k.t(CFG.post,245,596,46,360,'#072a63');
  k.sup(0,640,500,610);
  k.t(CFG.union+'ের',760,728,40,560,'#17202b');
  k.t('আক্তারুজ্জামান সজল',760,818,70,600,'#072a63');
  k.t('ভাইকে',760,902,70,500,'#c98700');
  k.t('মেম্বার',760,1058,168,560,k.g(0,930,0,1060,'#1d6fd1','#072a63'),{stroke:'#fff',lw:18,glow:'rgba(0,0,0,.3)'});
  k.t('হিসেবে দেখতে চাই...',760,1140,60,580,'#17202b');
  k.sym(sy,975,640);
  k.path([0,1165,1080,1165,1080,1275,0,1275],k.g(0,1165,0,1275,'#1663c7','#0a3a86'));
  if(nm)k.t(nm,540,1244,72,1000,'#fff',{glow:'rgba(0,0,0,.45)'});
  k.path([0,1275,1080,1275,1080,1350,0,1350],'#eef5ff');k.path([0,1275,1080,1275,1080,1282,0,1282],'#072a63');
  k.t(dg||where(),540,1328,36,1000,'#072a63',{wt:600});
 }],
 ['৩ · আধুনিক',(x,k,cp,sy,nm,dg)=>{
  x.fillStyle=k.g(0,0,1080,1100,'#e4f6e6','#ffffff','#fff5dc');x.fillRect(0,0,1080,1350);
  for(const[a,b,r,c]of[[930,120,240,'rgba(242,169,34,.16)'],[120,560,330,'rgba(12,122,77,.10)'],[880,820,200,'rgba(214,37,44,.07)']])k.dot(a,b,r,c);
  for(let i=0;i<34;i++)k.dot(i%2?30+(i*37)%200:850+(i*41)%200,(i*97)%310+20,3+i%4,['#f2a922','#d6252c','#0c7a4d'][i%3]);
  k.t(BIS,540,52,28,700,'#06492f',{wt:600});
  k.t('আসন্ন ইউপি',540,170,84,900,'#06492f',{f:G,wt:400,stroke:'#fff',lw:14});
  k.t('নির্বাচনে',540,300,140,900,k.g(0,190,0,310,'#e5343b','#a50f18'),{f:G,wt:400,stroke:'#fff',lw:18,glow:'rgba(120,0,0,.35)'});
  k.dot(285,625,262,k.g(0,360,0,890,'#ffd97a','#f2a922'));
  x.lineWidth=12;x.strokeStyle='#fff';x.beginPath();x.arc(285,625,262,0,7);x.stroke();
  k.cand(cp,20,335,530,.24,.08,.08);
  k.t(CFG.ward+'ের',815,432,48,470,'#17202b');
  k.t('আক্তারুজ্জামান',815,520,72,480,'#06492f');
  k.t('সজল ভাইকে',815,602,74,470,'#06492f');
  k.t('মেম্বার',815,750,150,470,'#d6252c',{f:G,wt:400,stroke:'#fff',lw:16,glow:'rgba(0,0,0,.25)'});
  k.pill(815,790,440,76,'#06492f');k.t('পদে দেখতে চাই',815,842,46,400,'#fff');
  k.sym(sy,975,300);
  k.path([0,1070,'c',260,930,520,1190,1080,1040,1080,1350,0,1350],'#d6252c');
  k.path([0,1096,'c',260,960,520,1220,1080,1070,1080,1350,0,1350],k.g(0,1000,1080,1350,'#0c7a4d','#04392a'));
  k.sup(600,850,480,500);
  if(nm)k.t(nm,320,1240,66,560,'#fff',{glow:'rgba(0,0,0,.5)'});
  if(dg)k.t(dg,320,1292,32,560,'#ffe66b',{wt:600});
  k.t(where(),320,1334,24,560,'#d8efe2',{wt:600});
 }]
];

const fonts=async()=>{try{await Promise.all(['600 40px "Anek Bangla"','800 40px "Anek Bangla"','40px Galada','40px BnEmbed'].map(f=>document.fonts.load(f,'মেম্বার ৮.')))}catch(e){}};
async function draw(i,c,nm,dg){
 await fonts();
 const[cp,sy]=await Promise.all([img(CFG.photo),img(CFG.symbolImg)]);
 c.width=1080;c.height=1350;const x=c.getContext('2d');x.textAlign='center';x.textBaseline='alphabetic';
 D[i][1](x,kit(x),cp,sy,nm,dg);
}
$('tp').innerHTML=D.map((d,i)=>`<button data-i="${i}" class="${i?'':'on'}"><canvas width="216" height="270"></canvas>${d[0]}</button>`).join('');
async function thumbs(){const o=document.createElement('canvas');for(let i=0;i<D.length;i++){await draw(i,o,'','');$('tp').children[i].querySelector('canvas').getContext('2d').drawImage(o,0,0,216,270)}}
async function make(scroll){await draw(S.t,$('cv'),$('un').value.trim(),$('dg').value.trim());$('cv').hidden=$('ac').hidden=false;made=1;if(scroll)$('cv').scrollIntoView({behavior:'smooth',block:'center'})}
$('tp').onclick=e=>{const b=e.target.closest('button');if(!b)return;S.t=+b.dataset.i;[...$('tp').children].forEach(c=>c.classList.toggle('on',c===b));if(made)make()};
$('mk').onclick=async()=>{await make(1);hit('make');hit('ban'+(S.t+1));toast('তৈরি হয়েছে ✓')};

const rs=()=>{S.x=S.y=0;S.z=1;$('zm').value=1;prep();ped();if(made)make()};
let tm;const redo=()=>{ped();clearTimeout(tm);if(made)tm=setTimeout(make,250)};
E.onpointerdown=e=>{E.setPointerCapture(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY]);d0=0};
E.onpointermove=e=>{if(!P.has(e.pointerId))return;const o=P.get(e.pointerId),k=2/E.getBoundingClientRect().width;P.set(e.pointerId,[e.clientX,e.clientY]);
 if(P.size===1){S.x+=(e.clientX-o[0])*k;S.y+=(e.clientY-o[1])*k}else{const[a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(d0)S.z=Math.min(3,Math.max(.6,S.z*d/d0));d0=d;$('zm').value=S.z}redo()};
E.onpointerup=E.onpointercancel=e=>{P.delete(e.pointerId);d0=0};
$('zm').oninput=e=>{S.z=+e.target.value;redo()};$('rt').onclick=()=>{S.r=(S.r+1)%4;rs()};
$('pf').onchange=e=>{const f=e.target.files[0];if(!f)return;const im=new Image();im.onload=()=>{S.i=S.o=im;S.r=0;$('bg').textContent='✨ ব্যাকগ্রাউন্ড মুছুন';rs();if(!S.tr)toast('সুন্দর পোস্টারের জন্য ব্যাকগ্রাউন্ড মুছুন')};im.onerror=()=>toast('ছবিটি খোলা যায়নি');im.src=URL.createObjectURL(f)};
$('bg').onclick=async()=>{const b=$('bg');
 if(!S.o)return toast('আগে ছবি দিন');
 if(S.i!==S.o){S.i=S.o;b.textContent='✨ ব্যাকগ্রাউন্ড মুছুন';return rs()}
 if(!confirm('প্রথমবার বড় ফাইল নামবে, ভালো নেট থাকলে ভালো। চালিয়ে যাবেন?'))return;
 b.textContent='⏳ অপেক্ষা করুন…';b.disabled=true;
 try{const m=await import('https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.6.0/+esm'),bl=await m.removeBackground(S.o.src),im=new Image();
  im.onload=()=>{S.i=im;b.textContent='↩ আগের ছবি';rs()};im.src=URL.createObjectURL(bl)}
 catch(e){b.textContent='✨ ব্যাকগ্রাউন্ড মুছুন';toast('মোছা যায়নি, নিচের ফ্রি সাইট ব্যবহার করুন')}
 b.disabled=false};
const cap=()=>`${CFG.name} ভাইকে মেম্বার হিসেবে দেখতে চাই।\n${CFG.site}`;
async function out(k){
 const b=await new Promise(r=>$('cv').toBlob(r,'image/png')),f=new File([b],'sojol-banner.png',{type:'image/png'});
 const save=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=f.name;document.body.appendChild(a);a.click();a.remove()};
 if(k==='d'){save();return toast('ডাউনলোড হচ্ছে')}
 try{await navigator.clipboard.writeText(cap())}catch(e){}
 if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],text:cap()})}catch(e){}return}
 save();toast('ছবি সেভ হয়েছে, ক্যাপশন কপি হয়েছে');
 open(k==='f'?'https://www.facebook.com/':'https://wa.me/?text='+encodeURIComponent(cap()),'_blank','noopener');
}
$('d1').onclick=()=>out('d');$('d2').onclick=()=>out('f');$('d3').onclick=()=>out('w');
let th=0;document.addEventListener('tab',e=>{if(e.detail==='make'&&!th){th=1;thumbs()}});
document.addEventListener('cfg',()=>{if(th)thumbs();if(made)make()});
ped();
})();
