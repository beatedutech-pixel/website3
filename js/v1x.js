/* Beat Educations, version 3: creative pieces carried over from version-1-final */
(() => {
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.documentElement.classList.add('js');
const store={get(k){try{return sessionStorage.getItem(k)}catch(e){return null}},set(k,v){try{sessionStorage.setItem(k,v)}catch(e){}}};
let off=[];
const on=(t,e,f,o)=>{if(t){t.addEventListener(e,f,o);off.push(()=>t.removeEventListener(e,f,o))}};
const seen=(el,f,o={threshold:.25})=>{const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);f(e.target)}}),o);(Array.isArray(el)?el:[el]).forEach(x=>io.observe(x))};
const raf=f=>{let q=0;return()=>{if(!q)q=requestAnimationFrame(()=>{q=0;f()})}};
const fonts=Promise.race([document.fonts?document.fonts.load('700 20px Archivo').catch(()=>{}):0,new Promise(r=>setTimeout(r,900))]);

/* ---------- journey ribbon: drawn by the scroll, thickening as it goes ---------- */
function journey(){
  const j=$('.jr');if(!j)return; const trk=$('.trk',j),li=$$('li',j);let draw=()=>{},mode='',w=0;
  const stops='<stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="#60C0D9"/><stop offset=".5" stop-color="#9966CC"/><stop offset=".72" stop-color="#E1D700"/><stop offset="1" stop-color="#E20941"/>';
  const svg=(W,H,d,v)=>{$('svg',trk)?.remove();trk.insertAdjacentHTML('afterbegin',`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true"><defs><linearGradient id="jg"${v?' x1="0" y1="0" x2="0" y2="1"':''}>${stops}</linearGradient><clipPath id="jc"><rect width="${W}" height="${H}"/></clipPath></defs><path d="${d}" fill="#ffffff1f"/><path d="${d}" fill="url(#jg)" clip-path="url(#jc)"/><circle r="10" fill="#fff"/></svg>`)};
  // a ribbon along f(t), thickening from start to end
  const ribbon=(L,f,t,v)=>{let a='',b='';for(let x=0;x<=L;x+=8){const d=(f(x+1)-f(x-1))/2,l=Math.hypot(1,d),h=t(x)/2,n=h*d/l,m=h/l,P=(p,q)=>v?q.toFixed(1)+' '+p.toFixed(1):p.toFixed(1)+' '+q.toFixed(1);a+=(a?'L':'M')+P(x+n,f(x)-m);b='L'+P(x-n,f(x)+m)+b}return a+b+'Z'};
  const wide=()=>{const W=230+(li.length-1)*440+470,H=560,X=i=>230+i*440,y=x=>H/2+118*Math.cos(Math.PI*(x-230)/440),t=x=>2+Math.pow(x/W,1.5)*66;
    trk.style.width=W+'px';svg(W,H,ribbon(W,y,t));li.forEach((l,i)=>{l.style.cssText='left:'+(X(i)-40)+'px;'+(i%2?'bottom':'top')+':10px'});const rect=$('#jc rect',j),dot=$('circle',j);
    if(calm){j.classList.add('flat');dot.remove();return()=>{}}
    return()=>{const r=j.getBoundingClientRect(),p=Math.max(0,Math.min(1,-r.top/(r.height-innerHeight))),x=120+p*(W-160),z=parseFloat(getComputedStyle(trk).zoom)||1,vw=innerWidth/z;
      rect.setAttribute('width',x);dot.setAttribute('cx',x);dot.setAttribute('cy',y(x));dot.setAttribute('r',12+p*34);trk.style.transform=`translateX(${-Math.max(0,Math.min(W-vw,x-vw*.5))}px)`;li.forEach((l,i)=>l.classList.toggle('hit',x>X(i)-50))}};
  const tall=()=>{li.forEach(l=>l.style.cssText='');trk.style.transform='';trk.style.width='';const H=trk.offsetHeight,W=84,x=y=>38+15*Math.sin(y/92),t=y=>2+Math.pow(y/H,1.3)*42;
    svg(W,H,ribbon(H,x,t,true),true);const rect=$('#jc rect',j),dot=$('circle',j);if(calm){dot.remove();return()=>{}}
    return()=>{const r=trk.getBoundingClientRect(),y=Math.max(6,Math.min(H-24,innerHeight*.62-r.top)),p=y/H;rect.setAttribute('height',y);dot.setAttribute('cy',y);dot.setAttribute('cx',x(y));dot.setAttribute('r',8+p*20);li.forEach(l=>l.classList.toggle('hit',y>l.offsetTop+4))}};
  const build=()=>{const m=innerWidth<=760||innerHeight<=560?'v':'h';if(m===mode&&(m==='h'||innerWidth===w))return;mode=m;w=innerWidth;j.classList.remove('flat');j.classList.toggle('vert',m==='v');li.forEach(l=>l.classList.toggle('hit',calm));j.classList.toggle('live',!calm);draw=raf(m==='v'?tall():wide());draw()};
  build();fonts.then(()=>{if(mode==='v'){mode='';build()}});
  on(window,'scroll',()=>draw(),{passive:true});on(window,'resize',()=>{build();draw()});
}

/* ---------- why Beat: ten shapes that rebuild themselves for each reason ---------- */
function why(){const w=$('.why2');if(!w)return;const st=$('.stage',w),sh=$$('i',st),li=$$('li',w),T='#60C0D9',G='#008080',Y='#E1D700',R='#E20941',M='#9966CC',P='#461BA6',W='#fff';
  // left, top, width, height (percent), corner radius (percent; 50 and over means round), colour, rotation
  const F=[
   [[6,22,56,56,50,T],[38,22,56,56,50,M],[47,47,6,6,50,W],[49,49,2,2,50,W],[49,49,2,2,50,W],[49,49,2,2,50,W],[49,49,2,2,50,W],[49,49,2,2,50,W],[49,49,2,2,50,W],[49,49,2,2,50,W]],
   [[10,10,80,80,50,P],[22,22,56,56,50,W],[33,33,34,34,50,R],[43,43,14,14,50,W],[46,32,48,4,50,Y,-38],[85,7,13,5,50,Y,-82],[87,16,13,5,50,Y,6],[48,48,4,4,50,R],[48,48,4,4,50,R],[48,48,4,4,50,R]],
   [[8,72,26,20,12,T],[37,72,26,20,12,G],[66,72,26,20,12,Y],[8,49,26,20,12,R],[37,49,26,20,12,M],[66,49,26,20,12,P],[22,26,26,20,12,Y],[52,26,26,20,12,T],[37,3,26,20,12,G],[46,9,8,8,50,W]],
   [[33,33,34,34,50,P],[40,2,20,20,50,T],[76,28,20,20,50,G],[63,72,20,20,50,Y],[17,72,20,20,50,R],[4,28,20,20,50,M],[41,48,4,4,50,W],[48,48,4,4,50,W],[55,48,4,4,50,W],[48,48,4,4,50,W]],
   [[6,6,42,42,14,T],[52,6,42,42,14,G],[6,52,42,42,14,Y],[52,52,42,42,14,M],[15,27,24,12,10,W],[62,16,22,16,16,W],[61,35,24,4,50,W],[17,63,20,20,50,W],[69,62,8,22,50,W],[62,69,22,8,50,W]],
   [[4,82,17,14,10,T],[23,68,17,28,8,G],[42,54,17,42,8,Y],[61,40,17,56,8,R],[80,26,17,70,8,M],[83,8,11,11,50,P],[81.5,20,14,6,40,P],[8,76,9,3,50,W],[46,48,9,3,50,W],[65,34,9,3,50,W]]];
  let k=-1;const go=n=>{if(n===k)return;k=n;st.dataset.k=n;li.forEach((l,i)=>l.classList.toggle('on',i===n));F[n].forEach((f,i)=>{const e=sh[i].style;e.left=f[0]+'%';e.top=f[1]+'%';e.width=f[2]+'%';e.height=f[3]+'%';e.borderRadius=f[4]>=50?'999px':f[4]+'%';e.background=f[5];e.transform=`rotate(${f[6]||0}deg)`;e.transitionDelay=i*35+'ms'})};
  const f=raf(()=>{const m=innerHeight*(innerWidth<=900?.68:.5);let n=0;li.forEach((l,i)=>{if(l.getBoundingClientRect().top<m)n=i});go(n)});on(window,'scroll',f,{passive:true});on(window,'resize',f);f();
  li.forEach((l,i)=>on(l,'pointerenter',e=>{if(e.pointerType==='mouse')go(i)}))}

/* ---------- School of Media: scenes driven by the scroll ---------- */
function scenes(){if(!$('.fly'))return;const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ez=t=>t*t*(3-2*t),all=$$('.pinx');if(calm)all.forEach(x=>x.classList.add('still'));
  const jobs=[],near=(el,f)=>jobs.push(()=>{const r=el.getBoundingClientRect();if(r.bottom>-200&&r.top<innerHeight+200)f(r)}),pin=(s,f)=>{const el=$(s);if(el)near(el,r=>f(cl(-r.top/(r.height-innerHeight)),r))};
  // moving words, two rows in opposite directions
  const k=$$('.kin div');near($('.kin'),r=>{const t=innerHeight-r.top;k[0].style.transform=`translateX(${-t*.75}px)`;k[1].style.transform=`translateX(${-k[1].scrollWidth*.5+t*.75}px)`});
  // page position as a video playhead
  const pb=$('.play-bar'),pt=$('b',pb);jobs.push(()=>{const m=document.documentElement.scrollHeight-innerHeight,p=cl(scrollY/m),s=Math.round(p*60);pb.classList.toggle('on',scrollY>innerHeight*.9);pb.style.setProperty('--p',p);pt.textContent=`00:${String(s).padStart(2,'0')}`;pt.style.transform=`translateX(${p*(innerWidth-60)}px)`});
  // into the camera screen: the picture inside the screen grows until it is the whole page
  const fl=$('.fly'),bg=$('.bg',fl),lc=$('.lcd',fl),t1=$('h2',fl),t2=$('.on2',fl),st=$('.st',fl);const fly=p=>{const W=st.clientWidth,H=st.clientHeight,w=Math.max(W,H*1.778),h=w/1.778,B=[.14*w,.344*h,.253*w,.293*h],cx=B[0]+B[2]/2,cy=B[1]+B[3]/2,ox=cl(W/2-cx,W-w,0),oy=(H-h)/2,t=ez(cl((p-.1)/.68)),K=1.04*Math.max(W/B[2],H/B[3]),z=Math.pow(K,t),px=(cx+ox)*(1-t)+W/2*t,py=(cy+oy)*(1-t)+H/2*t,m=t*t*t*t;
    bg.style.cssText=`width:${w}px;height:${h}px;transform:translate(${px-cx*z}px,${py-cy*z}px) scale(${z})`;const a=[px-B[2]*z/2,py-B[3]*z/2,B[2]*z,B[3]*z],F=[0,0,W,H],q=a.map((v,i)=>v+(F[i]-v)*m);lc.style.cssText=`left:${q[0]}px;top:${q[1]}px;width:${q[2]}px;height:${q[3]}px;rotate:${1-t}deg;--e:${t}`;t1.style.opacity=1-cl(p*4-.3);t1.style.transform=`translateX(${p*260}px)`;t2.style.opacity=cl((p-.8)*8)};if(calm)fly(0);else pin('.fly',fly);
  // the grade wipes across by itself until someone takes hold of it
  const cu=$('#cut'),pc=$('.gw .pic');let held=false;on(cu,'input',()=>held=true);if(!calm)near(pc,r=>{if(held)return;const v=88-66*ez(cl((innerHeight-r.top)/(innerHeight*1.15)));cu.value=v;pc.style.setProperty('--cut',v+'%')});
  // script to screen
  const s2=$('.s2s'),fr=$('.fr5',s2),pr=$('pre',fr),ly=$$('.fr5>div',s2),li=$$('li',s2),TX='INT. STUDIO - DAY\n\nTwo friends. Two microphones.\n\n          HOST\n     How did you start?\n\n          GUEST\n     With a phone and a\n     bad idea.\n\n          HOST\n     (laughing)\n     Start there.';
  const s2s=p=>{const v=p*5;pr.textContent=TX.slice(0,Math.round(cl(v/.72+.12)*TX.length));let bar=0,bo=0;ly.forEach((l,i)=>{const x=ez(cl((v-(i+.8))/.5));l.style.setProperty('--x',x);if(x>0&&x<1){bar=x;bo=1}});fr.style.setProperty('--bar',bar);fr.style.setProperty('--bo',bo);$('.fin img',fr).style.transform=`scale(${1.1+cl((v-4)/1)*.35})`;const n=cl(Math.floor(v+.0-.05),0,4);li.forEach((l,i)=>l.classList.toggle('on',i===n))};if(calm)s2s(1);else pin('.s2s',s2s);
  // the film roll
  const ro=$('.strip'),fs=$$('li',ro),wv=$$('.x3 div i',ro),bl=$$('.x5 b',ro),co=$$('.x6 div i',ro);const draw=(q,i)=>{fs[i].style.setProperty('--q',q);if(i===2)wv.forEach((b,j)=>b.style.transform=`scaleY(${(.08+Math.abs(Math.sin(j*.55+q*15)*Math.sin(j*.21+q*9))*.92).toFixed(3)})`);if(i===4)bl.forEach((b,j)=>{const t=cl(q*1.25-j*.045),u=t*2.5,y=Math.abs(Math.cos(u*Math.PI))*Math.exp(-u*.5);b.style.left=10+t*80+'%';b.style.top=72-y*44+'%';b.style.opacity=1-j*.12});if(i===5)co.forEach((b,j)=>{const w=.35+.65*Math.abs(Math.sin(j*.32+q*5));b.style.background=`hsl(${j*30+q*140} ${Math.round(cl(q*1.6)*88)}% 54%)`;b.style.transform=`scaleY(${w})`})};
  if(calm)fs.forEach((_,i)=>draw(.55,i));else pin('.roll',p=>{ro.style.transform=`translateX(${-p*(ro.offsetWidth-innerWidth)}px)`;fs.forEach((f,i)=>{const r=f.getBoundingClientRect();draw(cl((innerWidth-r.left)/(innerWidth+r.width)),i)})});
  // the phone turns to face you, the posters stand up
  const ph=$('.phn'),po=$$('.pst2');if(!calm&&ph){const pw=ph.parentNode;near(pw,r=>ph.style.setProperty('--s',ez(cl((innerHeight-r.top)/(innerHeight*.72)))));const ul=$('.now2 ul');near(ul,r=>po.forEach((x,i)=>{const s=ez(cl((innerHeight*(1-(innerWidth>900?i*.1:0))-r.top)/(innerHeight*.6)));x.style.setProperty('--s',s);x.classList.toggle('mv',s<1)}))}
  // credits, then the iris opens on the enquiry form
  const ps=$$('.crds p'),ir=$('.iris');if(!calm)pin('.crds',(p,r)=>{const a=cl((innerHeight-r.top)/r.height*1.0);ps.forEach((x,i)=>{const t=1-cl((p-.02-i*.09)/.24);x.style.transform=`translateX(${(i%2?1:-1)*t*t*60}vw)`;$('b',x).style.setProperty('--w',Math.round(100+800*(1-t)))});ir.style.clipPath=`circle(${ez(cl((p-.68)/.3))*75}% at 50% 50%)`});
  const run=()=>jobs.forEach(f=>f()),f=raf(run);on(window,'scroll',f,{passive:true});on(window,'resize',f);run();fonts.then(run)}

/* ---------- journey tabs: students or working professionals ---------- */
function jtabs(){const j=$('.jr');if(!j)return;const data=JSON.parse(j.dataset.steps),li=$$('.trk li',j),bs=$$('.jtabs button',j),sub=$('.jsub2',j);
  const pick=k=>{bs.forEach(b=>b.setAttribute('aria-selected',b.dataset.j===k));li.forEach((l,i)=>{$('h3',l).textContent=data[k].s[i][0];$('p',l).textContent=data[k].s[i][1]});sub.textContent=data[k].sub};
  bs.forEach(b=>b.addEventListener('click',()=>pick(b.dataset.j)));
  $$('[data-jump]').forEach(a=>a.addEventListener('click',()=>pick(a.dataset.jump)))}

/* ---------- moving between pages: a pulse line crosses, swells to fill the screen, then parts ---------- */
const wipe=(()=>{const el=$('.wipe'),pa=$('path',el),lg=$('img',el)||el.appendChild(Object.assign(document.createElement('img'),{alt:''})),K=['tech','finance','business','people','media'];['beat',...K].forEach(k=>{const i=new Image();i.src='img/logo-'+k+'-white.svg'});
  const g=(x,c,w,h)=>h*Math.exp(-(((x-c)/w)**2)),e=x=>50-g(x,470,24,5)+g(x,520,16,4)-g(x,565,26,17)+g(x,618,24,12)-g(x,690,32,5),X=[];for(let x=0;x<=1200;x+=10)X.push(x);
  const line=(d,to=1200,m=1)=>X.filter(x=>x<=to).map(x=>x+' '+(50+(e(x)-50)*m+d).toFixed(2)),band=(h,to)=>{const m=Math.max(.12,1-h/34),a=line(-h,to,1),b=line(h,to,m).reverse();return 'M'+a.join('L')+'L'+b.join('L')+'Z'},gap=h=>'M0 -2L1200 -2L'+line(-h).reverse().join('L')+'ZM0 102L1200 102L'+line(h).reverse().join('L')+'Z';
  const run=(ms,f)=>new Promise(r=>{let on=true;const t0=performance.now(),tick=()=>{if(!on)return;f(Math.min(1,(performance.now()-t0)/ms));requestAnimationFrame(tick)};tick();setTimeout(()=>{on=false;f(1);r()},ms)});
  const hold=ms=>new Promise(r=>setTimeout(r,ms)),reset=()=>{el.className='wipe';pa.setAttribute('d','')};
  const key=u=>{const k=u.pathname.split('/').pop().replace('.html','').replace('school-of-','');return K.includes(k)?k:''},paint=s=>{s?el.dataset.s=s:delete el.dataset.s;lg.src='img/logo-'+(s||'beat')+'-white.svg'};
  return{reset,key,cover(s){paint(s);el.className='wipe on name'+(calm?' calm':'');if(!calm)pa.setAttribute('d','M0 -2H1200V102H0Z')},async close(u){paint(key(u));if(calm){el.className='wipe on calm';await hold(30);el.classList.add('name');await hold(520);return}el.className='wipe on';
      await run(300,p=>pa.setAttribute('d',band(.35+p*.9,p*1210)));setTimeout(()=>el.classList.add('name'),240);await run(400,p=>pa.setAttribute('d',band(1.25+Math.pow(p,2.6)*72,1200)));await hold(620)},
    async open(){if(calm){el.classList.add('open');await hold(260);reset();return}el.classList.add('open');await run(520,p=>pa.setAttribute('d',gap((1-Math.pow(1-p,2.4))*72)));reset()}}})();
if(!calm||true){
  document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||a.target)return;const h=a.getAttribute('href');
    if(!h||h[0]==='#'||/^[a-z]+:/i.test(h)||h.startsWith('//'))return;const u=new URL(h,location.href);if(u.origin!==location.origin)return;
    if(u.pathname===location.pathname){return}
    e.preventDefault();store.set('beat-wipe',wipe.key(u)||'beat');wipe.close(u).catch(()=>{}).then(()=>{location.href=u.href})});
  addEventListener('pageshow',ev=>{if(ev.persisted)wipe.reset()});
}

/* ---------- start ---------- */
function init(){why();journey();jtabs();scenes()}
const intro=$('.intro');
if(intro&&!calm&&!store.get('beat-in')){store.set('beat-in','1');intro.classList.add('on');document.documentElement.style.overflow='hidden';let d=false;const end=()=>{if(d)return;d=true;intro.classList.add('go');document.documentElement.style.overflow='';init();setTimeout(()=>intro.remove(),750)};intro.addEventListener('click',end);setTimeout(end,2100)}
else{intro?.remove();const wk=store.get('beat-wipe');if(wk){store.set('beat-wipe','');wipe.cover(wk==='beat'?'':wk)}init();if(wk)setTimeout(()=>wipe.open(),350)}
})();
