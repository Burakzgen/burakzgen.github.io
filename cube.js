(()=>{
const canvas=document.querySelector('canvas'),g=canvas.getContext('2d'),split=document.querySelector('#explode'),motion=document.querySelector('#motion')
let w,h,s,turn=.72,opening=0,clock=0,down=null,play=!matchMedia('(prefers-reduced-motion: reduce)').matches,last=0,visible=true
const tau=Math.PI*2
function resize(){const d=Math.min(2,devicePixelRatio);w=canvas.clientWidth;h=canvas.clientHeight;canvas.width=w*d;canvas.height=h*d;s=Math.min(w/620,h/510);g.setTransform(d*s,0,0,d*s,w*d*.53,h*d*.46);draw()}
function glow(x,y,r,c){let l=g.createRadialGradient(x,y,0,x,y,r);l.addColorStop(0,c);l.addColorStop(1,'#ff500000');g.fillStyle=l;g.fillRect(x-r,y-r,r*2,r*2)}
function line(points,stroke,width=1,fill=''){g.beginPath();for(let p of points)g.lineTo(...p);if(fill){g.closePath();g.fillStyle=fill;g.fill()}g.lineWidth=width;g.strokeStyle=stroke;g.stroke()}
function project(x,y,z){let a=Math.cos(turn),b=Math.sin(turn),u=x*a-z*b,v=z*a+x*b;return [u,y*.896+v*.444,v*.896-y*.444]}
function shape(x,y,z,r,t=0){
 const pos=project(x,y,z)
 const P=(i,j,k)=>project(x+i*r,y+j*r,z+k*r)
 const pts=[P(-1,-1,-1),P(1,-1,-1),P(1,-1,1),P(-1,-1,1),P(-1,1,-1),P(1,1,-1),P(1,1,1),P(-1,1,1)]
 const faces=[[0,1,2,3],[1,5,6,2],[2,6,7,3],[3,7,4,0],[0,4,5,1]]
 const normals=[.44,Math.sin(turn),Math.cos(turn),-Math.sin(turn),-Math.cos(turn)]
 return [pos[2],()=>{
 for(let f=0;f<5;f++){
 if(normals[f]<0)continue
 let p=faces[f].map(i=>pts[i]),m=p.reduce((a,b)=>[a[0]+b[0]/4,a[1]+b[1]/4],[0,0])
 let inset=k=>p.map(a=>[m[0]+(a[0]-m[0])*k,m[1]+(a[1]-m[1])*k])
 let bright=t===1,top=f===0
 const grad=g.createLinearGradient(p[0][0],p[0][1],p[2][0],p[2][1])
 const colors=bright?(top?['#fff5a3','#ffb01f','#ff6414']:['#ffb02f','#ff5305','#e13000']):top?(t===2?['#ffad4f','#ff5315','#923211']:['#9ba6b8','#505b6c','#242b36']):f%2?['#505866','#232c37','#0c1016']:['#232933','#0d1219','#06080e']
 colors.forEach((c,i)=>grad.addColorStop(i/2,c))
 line(p,bright?'#ffb548':'#090b0f',1,bright?'#ff7d15':'#080b0f')
 line(inset(.966),bright?'#fff1a3':top?'#94a1b177':'#68748566',1.1,grad)
 if(!bright&&r>20){
 line(inset(.85),'#08091155',.8,top?'#0e17200a':'#11151a19')
 if(!top&&t===3)line([p[1],p[2]],'#ff812e',2)
 if(!top&&t===2)line([p[0],p[3]],'#ff8c35',2)
 if(top&&t===3&&x===0&&z===0){
 for(let k=-1;k<=1;k++)line([P(-.35,-1,k*.23-.05),P(.35,-1,k*.23+.12)],'#ff843a',3)
 }
 }
 }
 }]
}
function draw(){
 g.clearRect(-800,-600,1600,1200)
 const wave=Math.sin(clock*1.5)
 glow(0,6,260,'#ff5f163a')
 g.save();g.scale(1,.43)
 for(let r of [226,255,309]){
 g.beginPath();g.arc(0,12,r,0,tau);g.strokeStyle='#ff88414a';g.lineWidth=1;g.stroke()
 g.beginPath();g.arc(0,12,r,clock*.38+r,clock*.38+r+.64);g.strokeStyle='#ff822ec9';g.lineWidth=2;g.stroke()
 }g.restore()
 for(let i=0;i<58;i++){let a=(i*27.37+clock*16)%360,y=165-a,x=Math.sin(i*198)*250;g.fillStyle='rgba(255,145,69,'+Math.sin(a/360*Math.PI)*.8+')';g.fillRect(x,y,1+i%3,1+i%3)}
 const parts=[],gap=10+opening*26
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){
 let middle=j===0
 parts.push(shape(i*(66+gap*.5),j*(88+gap+wave*8),k*(66+gap*.5),middle?30:32,middle?1:j>0?2:3))
 }
 parts.sort((a,b)=>a[0]-b[0]).forEach(p=>p[1]())
 glow(0,0,134,'#ff76144d')
 for(const [x,y,r,c] of [[-217,-91,12,0],[192,-127,9,1],[196,98,15,0],[-172,136,7,1],[246,-14,6,0],[-250,34,5,1]]){
 g.save();g.translate(x,y+Math.sin(clock*1.6+x)*12);if(c)glow(0,0,r*4,'#ff761485');shape(0,0,0,r,c)[1]();g.restore()
 }
}
let target=0
function frame(now){let dt=Math.min(.05,(now-last)/1000);last=now
 if(visible&&!document.hidden&&(play||Math.abs(opening-target)>.001)){
 if(play){clock+=dt;if(down===null)turn+=dt*.21}
 opening+=(target-opening)*Math.min(1,9*dt);draw()
 }requestAnimationFrame(frame)}
canvas.onpointerdown=e=>{down=e.clientX;canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{if(down!==null){turn+=(e.clientX-down)*.011;down=e.clientX;draw()}}
canvas.onlostpointercapture=()=>down=null
function labels(){const tr=document.documentElement.lang==='tr';split.textContent='⊞  '+(target?(tr?'Birleştir':'Assemble'):(tr?'Küpü ayır':'Split cube'));motion.textContent=play?'Ⅱ':'▶';motion.setAttribute('aria-label',play?(tr?'Duraklat':'Pause'):(tr?'Oynat':'Play'))}
motion.onclick=()=>{play=!play;labels()}
split.onclick=()=>{target=1-target;split.setAttribute('aria-pressed',!!target);labels()}
document.addEventListener('language',labels)
new IntersectionObserver(([e])=>visible=e.isIntersecting).observe(canvas)
new ResizeObserver(resize).observe(canvas);labels();resize();requestAnimationFrame(frame)
})()