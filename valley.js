(()=>{
const cv=document.querySelector('#valley'), hero=cv.parentElement, g=cv.getContext('2d'), bg=document.createElement('canvas'), b=bg.getContext('2d'),play=document.querySelector('#play'),hud=document.querySelector('#hud'),pause=document.querySelector('#pause')
let W,H=340,floor=286,seed,clock=0,last=0,visible=true,still=matchMedia('(prefers-reduced-motion:reduce)').matches
let mode=0,y=0,v=0,score=0,distance=0,things=[],dust=[],runner=0
const rnd=()=>((seed=seed*16807%2147483647)/2147483647),sin=Math.sin,cos=Math.cos
function rect(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.ceil(w),Math.ceil(h))}
function glow(c,x,y,r,col){let f=c.createRadialGradient(x,y,0,x,y,r);f.addColorStop(0,col);f.addColorStop(1,'#ff983000');rect(c,x-r,y-r,2*r,2*r,f)}
function pine(c,x,y,h,col){
 rect(c,x-1,y-h,2,h,col)
 for(let j=2;j<h*.91;j+=1){
 let k=(.32+.68*((j/h*6)%1))*j*.32
 rect(c,x-k*(.75+rnd()*.4),y-h+j,k*(1.5+rnd()*.7)+1,1,col)
 }}
function scene(){
 W=Math.max(150,Math.round(H*cv.clientWidth/cv.clientHeight))
 bg.width=cv.width=W;bg.height=cv.height=H;seed=714;const X=W*(W<380?.63:.72),Y=W<380?194:132,R=W<380?35:50
 let sky=b.createLinearGradient(0,0,0,242)
 ;['#0b182a','#254458','#728890','#ef9971','#ffcd84','#fa9155'].forEach((col,i)=>sky.addColorStop(i/5,col))
 rect(b,0,0,W,H,sky)
 for(let i=0;i<180;i++)rect(b,rnd()*W,rnd()*120,1,1,'#fffdd076')
 glow(b,X,Y,156,'#ff8033ca')
 for(let j=-R;j<=R;j++){let w=Math.sqrt(R*R-j*j);rect(b,X-w,Y+j,w*2,1,j>20?'#ffe499':'#fff4bd')}
 for(let i=0;i<65;i++){
 let x=rnd()*W,y=35+rnd()*151,l=rnd()*67
 for(let k=0;k<8;k++)rect(b,x+rnd()*l,y+rnd()*6,l*rnd()+2,1+rnd()*2,y<95?'#d1afb520':'#ffbf8055')
 rect(b,x,y+7,l*1.2,1,'#ffdb9c55')
 }
 const water=227
 for(let j=0;j<4;j++){
 let a=0,d=0
 for(let i=0;i<W;i++){
 let t=(i-X)/W
 a=a*.88+rnd()*3-1.5;d=d*.96+rnd()*1.8-.9
 let y=Y+42+j*17-120*Math.min(.8,Math.abs(t))*1.9+sin(i*.041+j*6.8)*13+cos(i*.093+j)*4+a+d
 y=Math.min(227,y)
 rect(b,i,y,1,water-y,['#c67860','#905361','#5f475b','#35354b'][j])
 if(j>1&&rnd()<.46)pine(b,i,y+3,3+rnd()*7,['','','#5f475b','#35354b'][j])
 }}
 const lake=b.createLinearGradient(0,227,0,275);lake.addColorStop(0,'#faa365');lake.addColorStop(1,'#263148')
 rect(b,0,227,W,53,lake)
 for(let i=0;i<600;i++)rect(b,X+(rnd()-.5)*W,227+rnd()*48,2+rnd()*16,1,'#2d2d462e')
 for(let i=0;i<90;i++)rect(b,X+(rnd()-.5)*68,227+rnd()*32,2+rnd()*11,1,'#ffda817e')
 const tx=Math.round(X+W*.123),ty=W<380?215:169,ink='#232438'
 for(let i=tx-31;i<W;i++){
 let j=ty+Math.max(0,tx-i-9)*3+sin(i/6)*3+rnd()*5
 rect(b,i,j,1,268-j,ink)
 if(i>tx+12&&rnd()<.43)pine(b,i,j+4,rnd()*37+6,ink)
 }
 // Lookout with a lit cabin, railings and crossed timber braces
 for(let i=0;i<43;i++){
 rect(b,tx-8-i*.09,ty-36+i,2,1,ink);rect(b,tx+7+i*.09,ty-36+i,2,1,ink)
 rect(b,tx+Math.abs((i%32)-16)-8,ty-36+i,2,1,ink);rect(b,tx-Math.abs((i%32)-16)+8,ty-36+i,2,1,ink)
 }
 for(let j of [0,16,32])rect(b,tx-10,ty-36+j,21,2,ink)
 rect(b,tx-15,ty-37,31,3,ink);rect(b,tx-11,ty-50,23,14,ink)
 for(let i=-9;i<10;i+=5)rect(b,tx+i,ty-48,4,7,'#ffbc58')
 for(let j=0;j<7;j++)rect(b,tx-2*j-2,ty-57+j,5+j*4,1,ink)
 rect(b,tx+6,ty-69,1,17,ink);rect(b,tx+5,ty-69,3,2,'#ff6438')
 glow(b,tx,ty-46,21,'#ff993268')
 for(let i=0;i<3;i++){
 let col=['#27304a','#182238','#0c1624'][i]
 for(let x=0;x<W;x++){
 let k=Math.abs(x-X)/W,top=266+12*i-165*k+sin(x*.038+i)*9
 rect(b,x,top,1,340-top,col)
 if(rnd()<.25)pine(b,x,top+4,6+rnd()*(9+48*k),col)
 }}
 for(let i=0;i<14;i++)pine(b,W-rnd()*W*.09,289,35+rnd()*110,'#0a1220')
 for(let i=0;i<24;i++)pine(b,rnd()*W*.35,290,50+rnd()*165,'#091321')
 const shade=W<380?b.createLinearGradient(0,0,0,211):b.createLinearGradient(0,0,W*.7,0)
 shade.addColorStop(0,'#070d18fa');shade.addColorStop(.47,'#080f1bec');shade.addColorStop(1,'#0b0f1800');rect(b,0,0,W,H,shade)
 rect(b,0,floor,W,H-floor,'#080e18')
 for(let i=0;i<W;i++){
 let h=rnd()*4;rect(b,i,floor-h,1,h+4,'#101823')
 if(rnd()>.44)rect(b,i,floor-h,1,1,'#ba6245')
 if(rnd()>.8)rect(b,i,floor+Math.floor(rnd()*10),rnd()*4,1,'#533338')
 }
 draw()
}
function draw(){
 g.drawImage(bg,0,0);const t=clock
 for(let i=0;i<10;i++){
 let x=W*(.55+i*.023)+sin(t*.14+i)*14,Y=(W<380?165:91)+sin(i*23)*11+sin(t+i)*2
 for(let k=-3;k<=3;k++)rect(g,x+k,Y-Math.abs(k)*sin(t*4+i)*.65,1,1,'#24233c')
 }
 for(let i=0;i<44;i++){
 let x=(i*61+t*6)%W,Y=276-((i*13+t*5)%87)+sin(t+i)*3
 if(x>W*.39){glow(g,x,Y,5,'#ff953c77');rect(g,x,Y,1,1,'#ffd483')}
 }
 let x=mode?runner:W*.67,z=floor-y-2
 for(let i=0;i<6;i++)rect(g,x-8-i*3,z-13+sin(i+t*6)*1.8,4,3,'#ff5829')
 for(let i of [-1,1])rect(g,x+i*4-2,z-5,5,6+(mode&&y===0?i*sin(t*24)*2:0),'#9ba5af')
 rect(g,x-6,z-15,12,11,'#ccd7d5');rect(g,x-6,z-10,4,6,'#607088')
 z+=y?0:sin(t*3)
 rect(g,x-8,z-26,17,12,'#fff3d0');rect(g,x-8,z-24,3,9,'#aab0bc')
 rect(g,x-3,z-24,13,8,'#09192a');rect(g,x+1,z-22,2,4,'#67ffff');rect(g,x+6,z-22,2,4,'#67ffff')
 rect(g,x-8,z-15,15,3,'#ff682c');rect(g,x-4,z-30,1,4,'#cabcc1');rect(g,x-5,z-31,3,3,'#ff7843')
 glow(g,x+4,z-20,10,'#39fefe55')
 for(const obj of things){
 let yy=floor-obj.h;glow(g,obj.x,yy,16,'#ff9b2bbc')
 for(let j=-6;j<=6;j++){let a=6-Math.abs(j);rect(g,obj.x-a,yy+j,a*2+1,1,j<0?'#fff09e':'#ff7d27')}
 }
 for(const p of dust)rect(g,p.x,p.y,2,2,'#ffe27d')
}
function label(){
 let tr=document.documentElement.lang==='tr'
 play.textContent=mode?(tr?'Çık ×':'Exit ×'):(tr?'▶  Sahneyi oyna':'▶  Play scene')
 pause.textContent=still?'▶':'Ⅱ'
 pause.setAttribute('aria-label',tr?(still?'Oynat':'Duraklat'):(still?'Resume':'Pause'))
 hud.textContent=mode?'◆  '+score+' / 5   ·   '+(tr?'Zıpla — dokun veya boşluk':'Jump — tap or space'):score===5?(tr?'◆ 5/5   Başardın!':'◆ 5/5   Run complete!'):''
}
function stop(){mode=0;hero.classList.remove('playing');things=[];y=0;label();draw()}
function jump(){if(mode&&!still&&y<=0)v=237}
play.onclick=()=>{
 if(mode)return stop()
 still=false;score=0;mode=1;runner=W*.2;distance=0;v=0
 hero.classList.add('playing');label();cv.focus({preventScroll:true});hero.scrollIntoView({block:'center'})
}
cv.onpointerdown=jump
cv.onkeydown=e=>{if(e.code==='Space'||e.key==='ArrowUp'){e.preventDefault();jump()}if(e.key==='Escape')stop()}
pause.onclick=()=>{still=!still;label();if(mode)cv.focus({preventScroll:true})}
function tick(now){
 const dt=Math.min(.04,(now-last)/1000);last=now
 if(visible&&!still&&!document.hidden){
 clock+=dt
 if(mode){
 runner=W*.2;v-=520*dt;y=Math.max(0,y+v*dt)
 distance-=dt
 if(distance<=0){things.push({x:W+5,h:56});distance=1.54}
 for(const o of things){
 o.x-=dt*Math.min(W*.48,174)
 if(Math.abs(o.x-runner)<15&&y>26){
 o.x=-50;score++;label()
 for(let i=0;i<15;i++)dust.push({x:runner,y:floor-56,a:rnd()*130-65,b:-rnd()*130})
 if(score===5){stop();break}
 }}
 things=things.filter(o=>o.x>-10)
 }
 dust=dust.filter(p=>{p.x+=p.a*dt;p.y+=p.b*dt;p.b+=260*dt;return p.y<floor})
 draw()
 }
 requestAnimationFrame(tick)
}
document.addEventListener('language',label)
new ResizeObserver(scene).observe(cv)
new IntersectionObserver(([e])=>{visible=e.isIntersecting}).observe(hero)
label();scene();requestAnimationFrame(tick)
})()