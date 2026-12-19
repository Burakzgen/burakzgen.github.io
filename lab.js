(()=>{
const lab=document.getElementById('lab'), reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const names=['laser','portals','physics','merge','pool','path']
let tab=Math.max(0,names.indexOf(location.hash.slice(1))),tr=false
const T=(en,tu)=>tr?tu:en
const data=()=>[
 ['Laser','Lazer','Laser-System',T('Bend the beam','Işığa yön ver'),T('Turn the mirrors to light the receiver. Each hit uses a raycast and the angle of reflection.','Alıcıyı yakmak için aynaları döndür. Işının her çarpma noktasını ve yansıma açısını hesaplıyorum.'),T('Tap a mirror or use the numbered buttons.','Aynaya veya numarasına dokun.')],
 ['Portals','Portallar','Portal-System',T('Through the rift','Geçidin ötesi'),T('Send a ball through the blue portal. Its speed carries over, but the orange exit changes its direction.','Topu mavi portala gönder. Topun hızı korunur, turuncu çıkışın açısı hareket yönünü değiştirir.'),T('Adjust the exit angle and launch.','Çıkış açısını ayarla ve fırlat.')],
 ['Physics','Fizik','',T('Gravity garden','Yerçekimi bahçesi'),T('Throw and catch the glowing orbs. A spring pulls the one you grab, while the others collide and bounce.','Işıklı topları tutup fırlat. Bir yay tuttuğun topu çekerken diğerleri çarpışıp seker.'),T('Drag an orb or tap to add one.','Bir topu sürükle veya dokunarak ekle.')],
 ['Merge','Birleştir','Merge-Mechanic',T('Make thirty-two','32’ye ulaş'),T('Combine two matching neighbors to double their value. Each merge adds a new tile. Can you make 32?','Yan yana veya alt alta iki eşit taşı birleştir. Her hamlede yeni bir taş gelir. 32’ye ulaşabilir misin?'),T('Choose two adjacent matching tiles.','Komşu iki eşit taşı seç.')],
 ['Pooling','Havuzlama','ObjectPooling',T('Reuse or rebuild?','Yeniden kullanmak mı, üretmek mi?'),T('Both runs update the same particles. One creates new objects each round. The other reuses a pool. Compare the median time on this device.','İki test de aynı parçacıkları günceller. İlki her turda nesne oluşturur, diğeri havuzdan kullanır. Bu cihazdaki ortanca süreleri karşılaştır.'),T('Browser benchmark · not Unity timings','Tarayıcı ölçümü · Unity süreleri değildir')],
 ['Pathfinding','Rota','Hex-Grid-System',T('Find a path','Yolunu bul'),T('Choose a blue hexagon. A breadth-first search finds the shortest route around the obstacles.','Mavi bir altıgen seç. Genişlik öncelikli arama, engellerin etrafındaki en kısa rotayı bulur.'),T('Tap a cell or try a new target.','Bir hücreye dokun veya yeni hedef seç.')]]
let canvas,g,box,info,action,extra,board,original,visible=true,paused=reduced,last=0,time=0,changed=true,epoch=0
const W=720,H=420,amber='#ffa560',ice='#53ebf4',purple='#af8bff',white='#fff6de',pi=Math.PI
function line(x,y,X,Y,c,w=2,blur=0){
 g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.lineWidth=w;g.strokeStyle=c;g.shadowColor=c;g.shadowBlur=blur;g.stroke();g.shadowBlur=0
}
function ring(x,y,r,c,w=2,fill=null){
 g.beginPath();g.arc(x,y,r,0,pi*2)
 if(fill){g.fillStyle=fill;g.fill()}
 if(w){g.lineWidth=w;g.strokeStyle=c;g.stroke()}
}
function aura(x,y,r,c){
 let a=g.createRadialGradient(x,y,1,x,y,r);a.addColorStop(0,c);a.addColorStop(1,c.slice(0,7)+'00')
 g.fillStyle=a;g.fillRect(x-r,y-r,2*r,2*r)
}
function txt(s,x,y,c=white,size=18){
 g.fillStyle=c;g.font='bold '+size+'px Consolas,monospace';g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y)
}
function ground(){
 g.clearRect(0,0,W,H);g.fillStyle='#091523';g.fillRect(0,0,W,H)
 aura(120,310,380,'#125c773b');aura(600,80,350,'#42327642')
 for(let x=0;x<W;x+=30)for(let y=0;y<H;y+=30){g.fillStyle='#94bad533';g.fillRect(x,y,2,2)}
 for(let i=0;i<40;i++){let x=(i*71+time*5)%720,y=210+180*Math.sin(i*57+time*.07);ring(x,y,1,ice,0,'#add6fc66')}
}
function ball(x,y,r,c){
 aura(x,y,r*2.1,c+'4a')
 const f=g.createRadialGradient(x-r*.32,y-r*.5,0,x,y,r)
 f.addColorStop(0,'#ffffff');f.addColorStop(.32,c);f.addColorStop(1,'#102139')
 ring(x,y,r,c,1.7,f)
}
let mirrors,focus,angle,flight,particles,drag,gravity,grid,pick,won,pulse,hit,tries
function reset(){
 epoch++;changed=true;focus=0;won=false;hit=false;tries=0;pick=-1;pulse=0;drag=null;angle=34;flight=null;gravity=410
 mirrors=[[210,315,-1],[210,98,1],[480,98,1],[480,244,-1]]
 particles=Array.from({length:12},(_,i)=>({x:140+(i%6)*82,y:65+Math.floor(i/6)*112,r:16+i%4*4,vx:Math.sin(i)*140,vy:(i%3-1)*76,c:[ice,amber,purple,'#73ecbb'][i%4]}))
 grid=[2,2,4,2,4,8,8,2,2,4,8,4,4,2,2,4]
}
function laser(){
 const [X,Y]=[654,244]
 let x=70,y=315,dx=1,dy=0,count=0,lit=false
 for(let i=0;i<12;i++){
 let dist=dx>0?W-x:dx<0?x:dy>0?H-y:y,idx=-1
 for(let [k,[a,b]] of [...mirrors,[X,Y]].entries()){
 const d=(a-x)*dx+(b-y)*dy
 if(d>1&&d<dist&&Math.abs((b-y)*dx-(a-x)*dy)<.1){dist=d;idx=k}
 }
 const u=x+dx*dist,v=y+dy*dist
 line(x,y,u,v,'#ff6439',9,24);line(x,y,u,v,'#ffeac7',3)
 const t=(time*180)%dist
 aura(x+dx*t,y+dy*t,20,'#fffbaaee')
 x=u;y=v
 if(idx<0)break
 if(idx===4){lit=true;break}
 const sign=mirrors[idx][2];[dx,dy]=[dy*sign,dx*sign];count++
 }
 for(const [i,[a,b,s]] of mirrors.entries()){
 const c=i===focus?white:ice
 aura(a,b,55,'#40e5ff49');ring(a,b,36,c,1,'#0b2131bc')
 line(a-23,b-s*23,a+23,b+s*23,c,8,12);line(a-21,b-s*21,a+21,b+s*21,'#fff',2)
 txt(i+1,a+43,b-27,c,17)
 }
 ring(61,315,24,amber,3,'#35251f');txt('▶',62,315,amber,20)
 const c=lit?'#70ffc3':purple
 aura(X,Y,70,lit?'#51ffb9aa':'#774cff69');ring(X,Y,25,c,4,'#10213d');ring(X,Y,16,c,2,lit?c:null)
 if(lit)for(let j=0;j<14;j++){
 const a=j*pi/7,r=34+((time*34+j*13)%28)
 line(X+r*Math.cos(a),Y+r*Math.sin(a),X+(r+4)*Math.cos(a),Y+(r+4)*Math.sin(a),c,2)
 }
 txt(lit?'✓':'◎',X,Y,lit?'#103223':c,22)
 txt(T('RECEIVER','ALICI'),X,293,c,16)
 info.textContent=lit?T('Receiver online ✓','Alıcı aktif ✓'):count+T(' reflections',' yansıma')
}
function portal(dt){
 const end=angle*pi/180
 line(30,353,330,353,'#456888',6)
 for(const [x,y,c,tilt] of [[275,340,ice,0],[435,192,amber,pi/2-end]]){
 aura(x,y,91,c+'68');g.save();g.translate(x,y);g.rotate(tilt)
 for(let i=0;i<3;i++){
 g.beginPath();g.ellipse(0,0,60-i*7,13-i*3,0,0,2*pi);g.strokeStyle=c;g.lineWidth=3-i*.75;g.stroke()
 }
 for(let i=0;i<11;i++)ring(56*Math.cos(time*4+i),12*Math.sin(time*4+i),2,c,0,white)
 g.restore()
 }
 let x=63,y=336
 if(flight!==null){
 flight+=dt;let t=flight
 if(t<1){x+=212*t;y=336-230*t*(1-t)}
 else {t--;x=435+Math.hypot(212,230)*Math.cos(end)*t;y=192-Math.hypot(212,230)*Math.sin(end)*t+700*t*t/2}
 if(y>450||x>745)flight=null
 }else{
 for(let i=0;i<18;i++){let t=i*.05;ring(435+Math.hypot(212,230)*Math.cos(end)*t,192-Math.hypot(212,230)*Math.sin(end)*t+350*t*t,2,0,0,amber)}
 }
 ball(x,y,16,white);info.textContent=T('Exit ','Çıkış ')+angle+'°'
}
function physics(dt){
 for(let step=0;step<4;step++){
 const d=dt/4
 for(let a of particles){
 if(drag?.a===a){a.vx+=((drag.x-a.x)*170-a.vx*13)*d;a.vy+=((drag.y-a.y)*170-a.vy*13)*d}
 a.vy+=gravity*d;a.x+=a.vx*d;a.y+=a.vy*d
 for(let [k,v,limit] of [['x','vx',W],['y','vy',H]]){
 if(a[k]<a.r||a[k]>limit-a.r){a[k]=Math.max(a.r,Math.min(limit-a.r,a[k]));a[v]*=-.81}
 }}
 for(let i=0;i<particles.length;i++)for(let j=0;j<i;j++){
 let a=particles[i],b=particles[j],x=a.x-b.x,y=a.y-b.y,r=Math.hypot(x,y)||.01,m=a.r+b.r-r
 if(m<=0)continue
 x/=r;y/=r
 let impulse=Math.min(0,(a.vx-b.vx)*x+(a.vy-b.vy)*y)*.9
 a.x+=x*m/2;a.y+=y*m/2;b.x-=x*m/2;b.y-=y*m/2
 a.vx-=impulse*x;a.vy-=impulse*y;b.vx+=impulse*x;b.vy+=impulse*y
 }}
 if(drag)line(drag.x,drag.y,drag.a.x,drag.a.y,ice)
 for(let a of particles)ball(a.x,a.y,a.r,a.c)
 info.textContent=particles.length+T(' orbs',' top')
}
function merge(i){
 if(i===pick){pick=-1;return}
 if(pick>=0&&grid[i]===grid[pick]&&Math.abs(i%4-pick%4)+Math.abs((i>>2)-(pick>>2))===1){
 grid[i]*=2;grid[pick]=2;pick=-1;tries++;pulse=i;won=Math.max(...grid)>=32
 }else pick=i
}
function tiles(){
 let possible=false
 grid.forEach((n,i)=>{
 if((i%4!==3&&n===grid[i+1])||n===grid[i+4])possible=true
 let x=219+i%4*94,y=69+(i>>2)*94,c=({2:ice,4:purple,8:amber,16:'#ff667d'})[n]||'#6cfa86'
 g.beginPath();g.roundRect(x-42,y-42,84,84,14)
 g.fillStyle=i===pick?c:c+'24';g.fill()
 g.strokeStyle=i===focus&&canvas.matches(':focus-visible')?white:c;g.lineWidth=i===pick?5:2;g.stroke()
 txt(n,x,y,i===pick?'#071525':white,33)
 })
 info.textContent=won?T('32 reached ✓','32’ye ulaştın ✓'):possible?tries+T(tries===1?' move':' moves',' hamle'):T('No moves · reset','Hamle yok · sıfırla')
}
let result=null,busy=false,checksum=0
function benchmark(){
 if(busy)return
 const token=epoch,N=4000,rounds=40
 busy=true;action.disabled=true;info.textContent=T('Measuring…','Ölçülüyor…')
 const pool=Array.from({length:N},()=>({x:0,y:0,v:0})),items=new Array(N)
 function run(reuse){
 const a=performance.now()
 for(let k=0;k<rounds;k++){
 for(let i=0;i<N;i++){
 const p=reuse?pool[i]:{x:0,y:0,v:0}
 p.x=i+k;p.y=i%4;p.v=k+1;items[i]=p
 }
 for(let p of items){p.y+=p.v;checksum+=p.x+p.y}
 }
 return performance.now()-a
 }
 const sample=[[],[]]
 let i=0
 function batch(){
 if(token!==epoch)return
 let n=i%2
 const a=run(!!n),b=run(!n)
 if(i>=2){sample[n].push(a);sample[1-n].push(b)}
 if(++i<9)setTimeout(batch,14)
 else{
 result=sample.map(list=>list.sort((a,b)=>a-b)[3]);busy=false;action.disabled=false;changed=true
 }}
 setTimeout(batch,50)
}
function chart(){
 txt('4 000 × 40   /   '+T('7 SAMPLES','7 ÖRNEK'),360,58,'#c3d7ec',21)
 for(let i=0;i<2;i++){
 const y=145+i*145,c=i?ice:amber
 txt(i?T('Reuse','Havuz'):T('Allocate','Yeni nesne'),150,y-30,c,22)
 txt(result?result[i].toFixed(2)+' ms':'— ms',590,y-30,white,23)
 line(65,y+18,655,y+18,'#233347',24)
 if(result)line(65,y+18,65+590*result[i]/Math.max(.001,...result),y+18,c,20,12)
 txt(i?T('4,000 preallocated objects','4.000 hazır nesne'):T('160,000 new objects','160.000 yeni nesne'),360,y+58,'#adc0d4',18)
 }
 if(!busy)info.textContent=result?T('Median · 7 runs','Ortanca · 7 test'):T('Ready','Hazır')
}
function frame(now){
 let dt=Math.min(.032,(now-last)/1000);last=now
 if(visible&&tab!==5&&(changed||(!paused&&tab<3))&&!document.hidden){
 changed=false;if(paused)dt=0
 time+=dt
 ground();[laser,portal,physics,tiles,chart][tab](dt)
 }
 requestAnimationFrame(frame)
}
function controls(){
 const item=data()[tab]
 reset();result=null;busy=false;paused=reduced
 box.querySelectorAll('[data-game]').forEach((b,i)=>b.setAttribute('aria-pressed',i===tab))
 box.querySelector('.lab-copy').innerHTML=`<small>0${tab+1} / 06</small><h3>${item[3]}</h3><p>${item[4]}</p><p class="tips">${item[5]}</p><div class="lab-actions"></div><div class="sources">${item[2]?'<a href="https://github.com/Burakzgen/'+item[2]+'">Unity · '+item[2]+' ↗</a>':T('Original browser experiment','Özgün tarayıcı deneyi')}</div>`
 const actions=box.querySelector('.lab-actions');actions.classList.toggle('mirror-tools',tab===0)
 canvas.hidden=tab===5;canvas.toggleAttribute("data-physics",tab===2);original.hidden=tab!==5
 canvas.setAttribute('aria-label',item[3]+'. '+item[5])
 canvas.tabIndex=tab<4?0:-1
 const status=box.querySelector('.lab-status')
 status.hidden=tab===5
 info.textContent=''
 const button=(text,fn)=>{let b=document.createElement('button');b.textContent=text;b.onclick=fn;actions.append(b);return b}
 function range(min,max,value,fn,label){
 const input=document.createElement('input');input.type='range';input.min=min;input.max=max;input.value=value;input.setAttribute('aria-label',label)
 input.oninput=()=>{fn(+input.value);changed=true};actions.append(input)
 }
 const play=()=>{paused=false;update()}
 if(tab===0)mirrors.forEach((m,i)=>{
 const b=button('↻ '+(i+1),()=>{mirrors[i][2]*=-1;focus=i;changed=true})
 b.setAttribute('aria-label',T('Rotate mirror ','Aynayı döndür ')+(i+1));b.className='rotate'
 })
  if(tab===1){range(-35,70,angle,v=>{angle=v;flight=null},T('Exit angle','Çıkış açısı'));button(T('Launch ↗','Fırlat ↗'),()=>{flight=0;play()})}
 if(tab===2){range(-500,950,gravity,v=>{gravity=v;play()},T('Gravity','Yerçekimi'));button(T('Scatter','Dağıt'),()=>{particles.forEach(a=>{a.vy=-350-Math.random()*180;a.vx=Math.random()*660-330});play()})}
 if(tab===4)action=button(T('Run test','Testi çalıştır'),benchmark)
 if(tab===5){actions.append(...board)}
 if(tab<4)button(T('Reset','Sıfırla'),controls)
 let pp
 function update(){if(pp)pp.textContent=paused?T('Play','Oynat'):T('Pause','Duraklat')}
 if(tab<3){pp=button('',()=>{paused=!paused;update()});update()}
 canvas.onpointerdown=e=>{
 const {x,y}=pos(e)
 if(tab===0){
 let n=mirrors.findIndex(([a,b])=>Math.hypot(a-x,b-y)<54)
 if(n>=0){focus=n;mirrors[n][2]*=-1}
 }else if(tab===1){flight=0;play()}
 else if(tab===2){
 let a=particles.find(o=>Math.hypot(o.x-x,o.y-y)<o.r+10)
 if(!a&&particles.length<40){a={x,y,vx:0,vy:0,r:21,c:ice};particles.push(a)}
 if(a){drag={a,x,y};canvas.setPointerCapture(e.pointerId);play()}
 }else if(tab===3){
 const c=Math.round((x-219)/94),r=Math.round((y-69)/94)
 if(c>=0&&c<4&&r>=0&&r<4)merge(focus=c+4*r)
 }
 changed=true
 }
 canvas.onpointermove=e=>{if(drag)Object.assign(drag,pos(e))}
 canvas.onlostpointercapture=()=>drag=null
 canvas.onkeydown=e=>{
 const k=e.key
 if(!['ArrowUp','ArrowDown','ArrowRight','ArrowLeft','Enter',' '].includes(k))return
 e.preventDefault()
 if(k.startsWith('Arrow')){
 const step=tab===3&&['ArrowUp','ArrowDown'].includes(k)?4:1
 const size=tab===3?16:4
 focus=(focus+size+(['ArrowUp','ArrowLeft'].includes(k)?-step:step))%size
 }else if(tab===3)merge(focus)
 else if(tab===0)mirrors[focus][2]*=-1
 else actions.querySelector('button').click()
 changed=true
 }
}
function pos(e){const r=canvas.getBoundingClientRect();return{x:(e.clientX-r.left)*W/r.width,y:(e.clientY-r.top)*H/r.height}}
function mount(){
 tr=document.documentElement.lang==='tr'
 const old=lab.querySelector('.demo')
 if(!old)return
 board=[old.querySelector("#randomPath"),old.querySelector("#steps")];original=document.createElement('div');original.className='hexWrap';original.append(old.querySelector('#board'))
 const tabs=data().map((a,i)=>`<button data-game="${i}"><b>0${i+1}</b>${a[tr?1:0]}</button>`).join('')
 box=document.createElement('div');box.id='experiments'
 box.innerHTML=`<div class="label"><i></i>${T('PLAYABLE EXPERIMENTS','OYNANABİLİR DENEYLER')}</div><h2>Interactive Game Lab<span>.</span></h2>
 <div class="game-tabs">${tabs}</div><div class="lab-layout"><div class="stage"><canvas width="1440" height="840"></canvas><div class="lab-status"><span>● &nbsp; ${T('WEB DEMO','WEB DEMOSU')}</span><output></output></div></div><div class="lab-copy"></div></div>
 <p class="lab-note">${T('I built these six demos for the browser. The links open related Unity projects.','Bu altı demoyu tarayıcı için geliştirdim. Bağlantılar ilgili Unity projelerini açar.')}</p>`
 lab.prepend(box);old.remove()
 box.querySelector('.stage').append(original)
 canvas=box.querySelector('canvas');g=canvas.getContext('2d');g.scale(2,2);g.lineCap='round'
 info=box.querySelector('output')
 box.querySelector('.game-tabs').onclick=e=>{
 const b=e.target.closest('[data-game]');if(!b)return
 tab=+b.dataset.game;history.replaceState(null,'','#'+names[tab]);controls()
 }
 controls();observer.disconnect();observer.observe(box)
}
const observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;changed=true})
function sync(){
 const n=names.indexOf(location.hash.slice(1))
 if(n!==-1){tab=n;controls();lab.scrollIntoView({behavior:'instant'})}
}
document.addEventListener('language',mount)
document.addEventListener('archiveRefresh',mount)
window.addEventListener('hashchange',sync)
mount();sync();requestAnimationFrame(frame)
const head=document.querySelector('header')
function scroll(){head.classList.toggle('compact',scrollY>32)}
window.addEventListener('scroll',scroll,{passive:true});scroll()
document.querySelector('.contact').addEventListener('click',()=>{if(document.querySelector('nav.open'))document.querySelector('#menu').click()})
})()