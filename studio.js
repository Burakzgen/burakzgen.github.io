(()=>{
const archive=[
 [
  "Cebirsel Hazineler",
  "Mobile",
  "",
  "I built this maths adventure for a lecturer at Uludağ University in about ten working days. I handled the environments, puzzles, CloudOnce sign-in work, leaderboards and store submission.",
  "Uludağ Üniversitesi’nden bir öğretim görevlisi için yaklaşık on iş gününde geliştirdim. Çevreleri ve bulmacaları tasarladım, CloudOnce ve giriş sistemi üzerinde çalıştım, liderlik tablosunu ekleyip oyunu mağazaya yükledim."
 ],
 [
  "Real Piano",
  "Mobile",
  "",
  "I integrated SoundFont instruments into an 88-key piano, refreshed the interface and optimized scenes. I also updated the advertising code.",
  "88 tuşlu piyanoya SoundFont enstrümanlarını entegre ettim. Arayüzü yeniledim, sahneleri optimize ettim ve reklam kodlarını güncelledim."
 ],
 [
  "Grab, Throw, Play! VR Piano",
  "XR",
  "",
  "On Meta Quest 2, I worked on how players handle objects in a music lesson. I also helped build the environment and optimize performance with XR Interaction Toolkit, OpenXR and the Meta SDK.",
  "Meta Quest 2 için hazırladığımız müzik eğitiminde nesnelerle etkileşim, çevre tasarımı ve performans üzerinde çalıştım. XR Interaction Toolkit, OpenXR ve Meta SDK kullandım."
 ],
 [
  "Cartoon Game · Build",
  "PC",
  "3,4",
  "I helped turn vehicle assembly and loading into a sequence of playable tasks for children. Each scene called for a different interaction.",
  "Çocuklar için araç montajını ve yüklemeyi farklı sahnelerde oynanabilen görevlere dönüştüren mekanikler üzerinde çalıştım."
 ],
 [
  "Cartoon Game · Race",
  "PC",
  "5,6",
  "The second prototype lets children race the vehicles they build. I worked on tracks, race mechanics and choices of car, lap count and time.",
  "İkinci prototipte çocuklar yaptıkları araçla yarışıyor. Pist düzeni, yarış mekanikleri, araç, tur ve süre seçimleri üzerinde çalıştım."
 ],
 [
  "Escape the house",
  "PC",
  "12,13",
  "In this solo horror project I designed a sequence of locked rooms, puzzles and obstacles, and used DOTween to animate interactions.",
  "Tek başıma geliştirdiğim bu korku oyununda kilitli odalar, bulmacalar ve engeller tasarladım. Etkileşimlerde DOTween kullandım."
 ],
 [
  "Card System",
  "PC",
  "14",
  "I prototyped character control through cards. A head-to-head multiplayer mode remained a design idea.",
  "Karakteri kartlarla kontrol etme fikrini prototipledim. Karşılıklı çok oyunculu mod tasarım aşamasında kaldı."
 ],
 [
  "Party game study",
  "PC",
  "1613",
  "I used a Pummel Party study to experiment with multiplayer sessions in Mirror. This was a learning prototype.",
  "Pummel Party’den yola çıktığım bu öğrenme prototipinde Mirror ile çok oyunculu oturumlar üzerinde çalıştım."
 ],
 [
  "Meow Cat Runner",
  "Mobile",
  "1808,1809",
  "I designed levels and runner mechanics, worked on the interface and helped integrate ads.",
  "Koşu mekanikleri ve bölüm tasarımı üzerinde çalıştım. Arayüz ve reklam entegrasyonuna katkıda bulundum."
 ],
 [
  "Meow Music · Sound Cat Piano",
  "Mobile",
  "1701,1702",
  "I added recording and sharing to a piano that plays cat sounds and worked with DOTween and Google Play services.",
  "Kedi sesleriyle çalınan piyanoya kayıt ve paylaşım özelliklerini ekledim. DOTween ve Google Play servislerini kullandım."
 ],
 [
  "My Little Labubu",
  "Mobile",
  "1721,1722,1723,1724",
  "I worked on the virtual companion’s interface, visual design and game code.",
  "Sanal arkadaş oyununun arayüzünü, görsel tasarımını ve oyun kodunu geliştiren ekipte çalıştım."
 ],
 [
  "Labubu Unboxing Piano Games",
  "Mobile",
  "",
  "I worked on arcade mechanics and level design, then contributed to the interface, character design and ad integration.",
  "Arcade mekanikleri ve bölümler üzerinde çalıştım. Arayüze, karakter tasarımına ve reklam entegrasyonuna katkı sağladım."
 ],
 [
  "Monster Dice Puzzle",
  "Mobile",
  "1572,1575,1576,1577",
  "I connected the leaderboard to our studio API and worked on animation and effects. I helped submit builds to Google Play, iOS and Amazon.",
  "Liderlik tablosunu stüdyonun API’sine bağladım. Animasyon, efektler ve Google Play, iOS ve Amazon sürümlerinin yayımlanmasında görev aldım."
 ],
 [
  "War of Powers · Defence Games",
  "Mobile",
  "1578,1579,1580,1581",
  "I built character mechanics, effects and animations. I added achievements, daily rewards and rankings, and contributed to localization.",
  "Karakter mekanikleri, efektler ve animasyonlar hazırladım. Başarımlar, günlük ödüller ve sıralama ekledim, yerelleştirmeye katkıda bulundum."
 ],
 [
  "4096 Cube Picking",
  "Mobile",
  "1552,1553,1554,1555",
  "I handled art, gameplay and store delivery and used the publisher’s API for sign-in and rankings.",
  "Görselleri, oyun mekaniklerini ve mağaza sürecini üstlendim. Yayıncının API’siyle giriş ve sıralama sistemlerini kurdum."
 ],
 [
  "Brick Ball Blast",
  "Mobile",
  "1556,1557,1558",
  "I made my own visual treatment for a brick-breaking study and implemented leaderboards and AdMob.",
  "Tuğla kırma mekaniği için kendi görsel tasarımımı hazırladım. Sıralama ve AdMob entegrasyonlarını yaptım."
 ],
 [
  "GPT-Games",
  "Mobile",
  "1524,1528,1531,1532",
  "This prototype brought roughly 30 mini-games together, from racing to target practice. I worked with Timeline, DOTween, Addressables and language packs.",
  "Yarıştan hedef vurmaya kadar yaklaşık 30 mini oyunu bir araya getiren bu prototipte Timeline, DOTween, Addressables ve dil paketleriyle çalıştım."
 ],
 [
  "Tiny Learners’ World",
  "Mobile",
  "1533,1534",
  "From my early learning portfolio. These scenes show the visual language of the activities.",
  "Çocuklara yönelik eğitim çalışmalarımdan. Görseller etkinlik ekranlarının tasarımını gösteriyor."
 ],
 [
  "JinyTalk Jr Phone",
  "Mobile",
  "1535,1525,1526,1527",
  "A children’s phone interface. The gallery shows several screens from the project.",
  "Çocuklar için telefon arayüzü. Galeride projenin farklı ekranları yer alıyor."
 ],
 [
  "Mats Game",
  "Mobile",
  "1515,1516,1517",
  "Three classroom environments from my education game portfolio.",
  "Eğitim oyunu portföyümden üç sınıf ortamı."
 ],
 [
  "Melody Elephant",
  "Mobile",
  "1519,1520,1521",
  "A musical keypad built around an elephant character. See the variations in the instrument layout.",
  "Fil karakteri etrafında tasarlanan müzikli tuş takımı ve farklı enstrüman düzenleri."
 ],
 [
  "Ada Bulmaca",
  "Mobile",
  "1518,1522",
  "A puzzle layout built around islands and the routes between them.",
  "Adalar ve aralarındaki bağlantılardan oluşan bir bulmaca düzeni."
 ]
]
const labs=[
['Unity tools','Unity araçları','Audio-Management-Tool','Editor-Level-Designer-Education','ObjectPooling','UI-NotchDevices'],
['Game systems','Oyun sistemleri','Hex-Grid-System','Portal-System','Laser-System','LineRenderer'],
['Interaction','Etkileşim','Slice-Mechanic','Merge-Mechanic','Swerving-Mechanics','DynamicAnimations'],
['Augmented reality','Artırılmış gerçeklik','AR-Furnish','AR-Face-Tracking','AR-Jet-Turbine-Simulation']]
const skills=[
['Gameplay','Oyun mekanikleri','I build 2D and 3D levels, tune camera movement and manage how assets load.','2D ve 3D bölümler tasarlıyor, kamera hareketlerini ve içeriklerin yüklenmesini yönetiyorum.','Unity 6 · C# · Cinemachine · Tilemap · DOTween · Addressables · Timeline'],
['Art & audio','Görsel tasarım ve ses','I work on menus, character art, animation, video editing and instrument sounds.','Menü, karakter çizimi, animasyon, video kurgu ve enstrüman sesleri üzerinde çalışıyorum.','Photoshop · Illustrator · After Effects · Premiere Pro · Blender · Polyphone · SoundFont'],
['Multiplayer & XR','Çok oyunculu oyunlar ve XR','I test host and server setups and prototype interactions on phones and Meta Quest 2.','Farklı sunucu yapılarını test ediyor, telefon ve Meta Quest 2 için etkileşim prototipleri hazırlıyorum.','Mirror · Unity Netcode · Steam · AR Foundation · OpenXR · XR Interaction Toolkit'],
['Performance & release','Performans ve yayın','I profile scenes on devices and integrate sign-in, rankings, ads and localization.','Sahneleri cihaz üzerinde ölçüyor, oturum açma, sıralama, reklam ve dil desteği ekliyorum.','Unity Profiler · Android Logcat · CloudOnce · UGS · Unity Ads · AdMob · WebGL · HTML5 · JavaScript'],
['Teamwork','Ekip çalışması','I have worked as a developer and Scrum Master on the same team, coordinating tasks alongside implementation.','Aynı ekipte hem geliştirici hem Scrum Master olarak çalıştım, geliştirmeyle birlikte işlerin koordinasyonunu üstlendim.','Git · GitHub · Agile · Scrum · Trello']]
const training=[
['Academy & game jams','Akademi ve oyun etkinlikleri',['Girişimcilik Dersleri','Oyun ve Uygulama Akademisi Mezuniyet Sertifikası','Yapay Zeka Destekli Unity Eğitimi','Unity ile Oyun Geliştirme','Bootcamp Katılım Sertifikası','Oyun ve Uygulama AI Game Jam']],
['Project management','Proje yönetimi',['Google Proje Yönetim Sertifikası','Proje Yönetimi Temelleri']],
['Unity & C#','Unity ve C#',['Unity C# | Profesyonel Düzeyde Mobil Oyun Geliştirme','Unity 2D Temel C# ve Doğru Kodlama Eğitimi','10 Adet Hyper-Casual Oyun Yapımı','Unity C# | Unity Sıfırdan Profesyonel Seviyeye Gelin','Beginner’s Guide to Multiplayer Game Development in Unity','C# Başlangıç ve İleri Düzey','The Ultimate Guide to Making a 2D Strategy Game in Unity','Unity ile Sıfırdan Çeşitli Oyun Sistemlerini Öğrenin','Unity ile Eğitici Oyunlar','Unity ile Dijital Oyun Geliştirmeye Giriş']]]
let cat=0,skillIndex=0
const allCourses=training.flatMap(entry=>entry[2])
const courseFile=index=>'certificates/course-'+String(index+1).padStart(2,'0')+'.png?v=cert2'
const viewer=document.createElement('dialog')
viewer.id='cert-viewer'
viewer.setAttribute('aria-labelledby','course-name')
viewer.innerHTML='<div class="cert-top"><small id="course-count"></small><button type="button" class="dismiss">×</button></div><div class="paper"><img alt=""></div><div class="cert-foot"><button type="button" class="before">←</button><div aria-live="polite"><strong id="course-name"></strong><span id="notice"></span></div><button type="button" class="after">→</button></div>'
document.body.appendChild(viewer)
let current=0
function showCourse(n){
 current=(n+allCourses.length)%allCourses.length
 const tr=document.documentElement.lang==='tr'
 const field=s=>viewer.querySelector(s)
 field('#course-count').textContent=(tr?'SERTİFİKA':'CERTIFICATE')+'   '+String(current+1).padStart(2,'0')+' / '+allCourses.length
 field('img').src=courseFile(current)
 field('img').alt=allCourses[current]
 field('#course-name').textContent=allCourses[current]
 field('#notice').textContent=tr?'Burak Özgen · Diğer kişisel bilgiler gizlendi.':'Burak Özgen · Other personal details hidden.'
 field('.dismiss').ariaLabel=tr?'Kapat':'Close'
 field('.before').ariaLabel=tr?'Önceki sertifika':'Previous certificate'
 field('.after').ariaLabel=tr?'Sonraki sertifika':'Next certificate'
 if(!viewer.open)viewer.showModal()
}
viewer.querySelector('.before').onclick=()=>showCourse(current-1)
viewer.querySelector('.after').onclick=()=>showCourse(current+1)
viewer.onclick=e=>{if(e.target===viewer||e.target.closest('.dismiss'))viewer.close()}
viewer.onkeydown=e=>{
 if(e.key==='ArrowRight')showCourse(current+1)
 if(e.key==='ArrowLeft')showCourse(current-1)
}
let origin
viewer.ontouchstart=e=>origin=e.touches.length===1?e.touches[0]:null
viewer.ontouchend=e=>{
 if(!origin)return
 const dx=e.changedTouches[0].clientX-origin.clientX,dy=e.changedTouches[0].clientY-origin.clientY
 if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*2)showCourse(current+(dx<0?1:-1))
 origin=null
}
document.querySelector('#training').onclick=e=>{
 const trigger=e.target.closest('[data-course]')
 if(trigger)showCourse(+trigger.dataset.course)
}

function studio(){
 const l=+ (document.documentElement.lang==='tr'),t=(a,b)=>l?b:a
 const heading=(tag,title)=>'<div class="label"><i></i>'+tag+'</div><h2>'+title+'</h2>'
 const el=id=>document.getElementById(id)
 el('lab').innerHTML=heading('GITHUB   /   15',t('Inside my Unity projects','Unity projelerimin kodları'))+'<div class="demo"><div><small>'+t('WEB DEMO · BREADTH-FIRST SEARCH','WEB DEMOSU · GENİŞLİK ÖNCELİ ARAMA')+'</small><h3>'+t('Find a path','Yolunu bul')+'</h3><p>'+t('Pick a blue hexagon. The route takes the fewest steps around the obstacles. I built this browser demo for my portfolio.','Mavi bir altıgen seç. Rota, engellerin etrafından en az adımla geçer. Bu tarayıcı demosunu portföyüm için hazırladım.')+'</p><button id="randomPath">'+t('New target ↗','Yeni hedef ↗')+'</button><output id="steps"></output></div><svg id="board" viewBox="0 0 424 235"></svg></div>'+labs.map(g=>'<div class="bio"><h3>'+g[l]+'</h3><div>'+g.slice(2).map(n=>'<a href="https://github.com/Burakzgen/'+n+'">'+n.replaceAll('-',' ')+' ↗</a>').join('')+'</div></div>').join('')
function mapDemo(){
 const board=document.querySelector('#board'),NS='http://www.w3.org/2000/svg'
 const cells=new Map(),start='1,3',walls=new Set(['3,1','3,2','3,3','3,4','6,2','6,3','6,4','6,5','8,2','8,1','1,5','9,5'])
 function make(tag,attrs){
 const n=document.createElementNS(NS,tag)
 for(const a in attrs)n.setAttribute(a,attrs[a])
 board.appendChild(n);return n
 }
 for(let r=0;r<7;r++)for(let c=0;c<11;c++){
 let x=23+36*c+18*(r%2),y=23+r*31.18,id=c+','+r
 let pts=Array.from({length:6},(_,j)=>[x+19*Math.sin(j*Math.PI/3),y+19*Math.cos(j*Math.PI/3)].join(',')).join(' ')
 const cell=make('polygon',{points:pts,class:walls.has(id)?'wall':'tile'})
 cells.set(id,{x,y,cell})
 if(!walls.has(id))cell.onclick=()=>route(id)
 }
 const path=make('polyline',{fill:'none',stroke:'#ffc689','stroke-width':3,'stroke-linejoin':'round','pointer-events':'none'})
 const dot=make('circle',{r:7,fill:'#ffe6bb','pointer-events':'none'})
 let seq=0,target='10,3'
 function route(end){
 target=end
 let queue=[start],parent=new Map([[start,null]])
 for(let a of queue){
 if(a===end)break
 const u=cells.get(a)
 for(let [k,n] of cells){
 if(!walls.has(k)&&!parent.has(k)&&Math.hypot(n.x-u.x,n.y-u.y)<37){parent.set(k,a);queue.push(k)}
 }}
 if(!parent.has(end))return
 const nodes=[]
 for(let k=end;k!==null;k=parent.get(k))nodes.unshift(cells.get(k))
 cells.forEach(({cell},k)=>{cell.classList.toggle('route',nodes.some(n=>n.cell===cell));cell.classList.toggle('end',k===end)})
 path.setAttribute('points',nodes.map(n=>n.x+','+n.y).join(' '))
 document.querySelector('#steps').textContent=(nodes.length-1)+(l?' adım':' steps')
 const s=++seq,beg=performance.now()
 function run(now){
 if(seq!==s)return
 const t=matchMedia('(prefers-reduced-motion:reduce)').matches?nodes.length-1:Math.min(nodes.length-1,Math.max(0,now-beg)/95)
 const a=nodes[Math.floor(t)],b=nodes[Math.ceil(t)]
 for(const key of ['x','y'])dot.setAttribute('c'+key,a[key]+(b[key]-a[key])*(t%1))
 if(t<nodes.length-1)requestAnimationFrame(run)
 }
 requestAnimationFrame(run)
 }
 route(target)
 document.querySelector('#randomPath').onclick=()=>{let possible=[...cells.keys()].filter(k=>!walls.has(k)&&k!==start&&k!==target);route(possible[Math.floor(Math.random()*possible.length)])}
}
mapDemo()
 const types=['All','Mobile','PC','XR']
 const names=l?['Tümü','Mobil','PC','XR']:types
 let expanded=[...el('archive').querySelectorAll('details[open]')].map(e=>e.id)
 el('archive').innerHTML=heading(t('22 PROJECTS & PROTOTYPES','22 PROJE VE PROTOTİP'),t('Project archive','Proje arşivi'))+'<div class="row">'+names.map((n,i)=>'<button data-cat="'+i+'" aria-pressed="'+(cat===i)+'">'+n+'</button>').join('')+'</div>'+archive.map((a,i)=>{
 if(cat&&types[cat]!==a[1])return ''
 const pics=a[2]?'<div class="shots">'+a[2].split(',').map((n,j)=>'<img loading="lazy" alt="'+a[0]+' '+(j+1)+'" src="'+n+'.jpeg">').join('')+'</div>':''
 return '<details class="record" id="item-'+i+'" '+(expanded.includes('item-'+i)?'open':'')+'><summary><small>'+names[types.indexOf(a[1])]+'</small>'+(a[2]?'<img class="thumb" loading="lazy" src="'+a[2].split(',')[0]+'.jpeg" alt="">':'<span class="glyph">'+['','◈','✦','◎','‹/›','∿'][types.indexOf(a[1])]+'</span>')+a[0]+'</summary><p>'+a[3+l]+'</p>'+pics+'</details>'
 }).join('')
 el('archive').onclick=e=>{if(e.target.dataset.cat!==undefined){cat=+e.target.dataset.cat;studio();el('archive').querySelector('[aria-pressed=true]').focus({preventScroll:true})}}
 el('experience').innerHTML=heading(t('EXPERIENCE','DENEYİM'),t('Where I’ve worked','Çalışma geçmişim'))+
 '<div class="bio"><div><small>2025 —</small><h3>'+t('Independent & freelance','Bağımsız projeler')+'</h3></div><p>'+t('I took THEO from environment design to store submission and built Cebirsel Hazineler for a university lecturer.','THEO’yu çevre tasarımından mağazaya gönderime kadar üstlendim. Bir öğretim görevlisi için Cebirsel Hazineler’i geliştirdim.')+'</p></div>'+
 '<div class="bio"><div><small>12 / 2020 — 10 / 2025</small><h3>EYPONR Games</h3></div><p>'+t('I worked on mobile and PC games for children, especially music and learning experiences. My work ranged from designing levels to optimizing scenes, testing multiplayer and preparing WebGL builds.','Özellikle müzik ve eğitim odaklı mobil ve PC oyunlarında çalıştım. Bölüm tasarımı ve sahne optimizasyonundan çok oyunculu testlere ve WebGL sürümlerine kadar farklı görevler aldım.')+'</p></div>'
 const samples=[0,5,4,3,1]
 const examples=[
 ['I turned real step counts into gameplay and built four activities around walking, running, agility and swimming.','Gerçek adım sayılarını oyuna aktardım. Yürüyüş, koşu, çeviklik ve yüzme için dört etkinlik tasarladım.'],
 ['I worked on a scrolling keyboard so players can reach all 88 notes without shrinking each key to fit the screen.','Oyuncuların 88 notaya ulaşabilmesi için tuşları küçültmeden kaydırılabilen bir piyano arayüzü üzerinde çalıştım.'],
 ['I compared player-hosted matches with a separate server, then explored Mirror and Steam networking.','Oyuncunun ev sahipliği yaptığı maçları ayrı bir sunucuda çalışan sürümle karşılaştırdım. Mirror ve Steam ağ çözümlerini denedim.'],
 ['I integrated Google Play services and AdMob alongside audio recording and sharing.','Ses kaydı ve paylaşımının yanı sıra Google Play servislerini ve AdMob’u entegre ettim.'],
 ['As developer and Scrum Master I coordinated team tasks while building menus and character interactions.','Geliştirici ve Scrum Master olarak menüler ve karakter etkileşimleri üzerinde çalışırken ekibin görevlerini de koordine ettim.']]
 const symbols=['M9 5 2 12l7 7m6-14 7 7-7 7M14 3l-4 18','M3 10v4m4-9v14m5-17v20m5-16v12m4-9v6','M5 7v9m14-9v9M7 5h10M7 18h10M3 3h4v4H3zM17 3h4v4h-4zM3 16h4v4H3zM17 16h4v4h-4z','M4 13h4l3-9 3 16 3-9h4','M3 20v-2a6 6 0 0112 0v2M6 7a3 3 0 106 0 3 3 0 10-6 0M16 5a3 3 0 010 6m1 3q5 0 5 6']
 el('skills').innerHTML=heading(t('TOOLS IN ACTION','ARAÇLAR VE UYGULAMALAR'),t('Skills','Beceriler'))+
 '<div class="skillset"><div class="skillnav">'+skills.map((a,i)=>`<button data-skill="${i}"><svg viewBox="0 0 24 24" width="25" height="25" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${symbols[i]}"/></svg>${a[l]}</button>`).join('')+'</div><div id="skillproof" aria-live="polite"></div></div>'
 const iconFiles={
 'Unity 6':'unity','C#':'csharp',DOTween:'dotween.png',Photoshop:'photoshop',
 Illustrator:'illustrator','After Effects':'aftereffects','Premiere Pro':'premierepro',
 Blender:'blender',Polyphone:'polyphone.ico',Mirror:'mirror.png','Unity Netcode':'unity',
 Steam:'steam',OpenXR:'openxr','Unity Profiler':'unity','Android Logcat':'android',
 AdMob:'googleadmob',WebGL:'webgl',HTML5:'html5',JavaScript:'javascript',
 Git:'git',GitHub:'github',Trello:'trello'
 }
 function toolkit(text){
 const items=text.split(' · ')
 const brands=items.filter(x=>iconFiles[x]).map(x=>{
 const name=iconFiles[x],file=name.includes('.')?name:name+'.svg'
 return `<span class="brand"><img class="mark-${name.split('.')[0]}" src="logos/${file}" alt="" width="27" height="27">${x}</span>`
 }).join('')
 const other=items.filter(x=>!iconFiles[x])
 return brands+(other.length?'<div class="secondary">'+other.join('  ·  ')+'</div>':'')
 }
 function showSkill(i){
 skillIndex=i
 const a=skills[i],j=samples[i],p=projects[j]
 el('skills').querySelectorAll('button').forEach((b,n)=>b.setAttribute('aria-pressed',n===i))
 el('skillproof').innerHTML=`<small>${t('PROJECT','PROJE')} / 0${j+1}</small><h3>${p[0]}</h3><p>${examples[i][l]}</p><small>${t("My toolkit","Kullandığım araçlar")}</small><div class="toolset">${toolkit(a[4])}</div><a href="#${ids[j]}">${t('See project','Projeyi gör')} ↗</a>`
 }
 el('skills').onclick=e=>{const btn=e.target.closest('button');if(btn)showSkill(+btn.dataset.skill)}
 showSkill(skillIndex)
 const opened=[...el('training').querySelectorAll('details[open]')].map(d=>d.id)
 el('training').innerHTML=heading(t('EDUCATION','EĞİTİM'),t('Education & certificates','Eğitim ve sertifikalar'))+
 '<div class="bio"><h3>Anadolu Üniversitesi</h3><p>2021 – 2023 · '+t('Web Design and Coding','Web Tasarımı ve Kodlama')+'</p></div><div class="bio"><h3>Fırat Üniversitesi</h3><p>2014 – 2019 · '+t('Energy Systems Engineering studies','Enerji Sistemleri Mühendisliği eğitimi')+'</p></div>'+
 training.map((a,i)=>`<details class="record" id="cert${i}" ${opened.includes('cert'+i)?'open':''}><summary>${a[l]} (${a[2].length})</summary><div class="courses">${a[2].map(x=>{
 const n=allCourses.indexOf(x)
 return `<button type="button" class="course" data-course="${n}" aria-haspopup="dialog"><span><img loading="lazy" alt="" src="${courseFile(n)}"><b aria-hidden="true">⤢</b></span>${x}</button>`
 }).join('')}</div></details>`).join('')
}
const nav=document.querySelector('nav'),menu=document.querySelector('#menu')
function toggle(on){nav.classList.toggle('open',on);menu.setAttribute('aria-expanded',on);menu.textContent=on?'×':'☰'}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
nav.onclick=()=>toggle(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
document.addEventListener('language',studio)
studio()
})()