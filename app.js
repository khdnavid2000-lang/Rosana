
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)]
const main=$('main'),header=$('header'),footer=$('footer'),dialog=$('dialog'),pad=n=>faDigits(String(n).padStart(2,'0'))
if(filePreview) for(const a of $$('header a')) a.href = new URL('index.html',a.href).href
const path=location.pathname.slice(siteRoot.pathname.length).split('/').filter(x=>x&&x!=='index.html'),route=path[0]||'home',reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
const cap=(v,min=0,max=1)=>Math.max(min,Math.min(v,max)),smooth=v=>cap(v)**2*(3-2*cap(v)),mix=(a,b,t)=>a+(b-a)*t
const src=k=>new URL(`img/${k}.webp`,siteRoot).href,pic=(k,fast=false,decorative=false)=>`<img src="${src(k)}" alt="${decorative?'':get(k).alt}" loading="${fast?'eager':'lazy'}" decoding="async">`
const slug=t=>t.toLowerCase().replaceAll(' ','-')
const search=()=>`<form action="${galleryUrl}" class="search"><div class="field"><input type="search" placeholder="چه فضایی در نظر دارید؟" name="q" autocomplete="off" aria-label="چه فضایی در نظر دارید؟"><button>جست‌وجو</button></div><div class="suggest">${["آشپزخانهٔ باز","زیرشیروانی با نورگیر","درهای کریتال"].map(s=>link(galleryUrl+'?q='+encodeURIComponent(s),s)).join('')}</div></form>`
const link=(url,s)=>`<a class="under" href="${url}">${s}</a>`
const shot=(key,caption='')=>`<button class="shot" data-key="${key}" aria-label="${get(key).alt} · ${get(key).p.area}"><span class="crop">${pic(key)}</span>${caption}</button>`
const stages=[
["خانه پیش از بازسازی · نمای سه‌بعدی از پشت","چه کارهایی انجام می‌دهیم؟","از بازسازی یک حمام تا نوسازی تمام خانه. هر بخش را انتخاب کنید تا عکس‌های همان کار را ببینید."],
["طرح ۰۱ · گسترش خانه به سمت حیاط","افزایش زیربنا","با ساخت اتاقی رو به باغ یا افزودن فضای پشت و کنار خانه، نور بیشتری به داخل می‌رسد و خانه به حیاط راه پیدا می‌کند.","ایلینگ، هکنی، کلپم و هایگیت · ۱۴ تا ۲۰ هفته","highgate-6","Extension",29],
["طرح ۰۲ · پنجرهٔ پیش‌آمدهٔ بام","زیرشیروانی","زیر شیب سقف، اتاق‌خواب، اتاق کار یا نشیمن می‌سازیم. هرجا تیرهای چوبی به اتاق جلوه می‌دهند، آن‌ها را نمایان می‌گذاریم.","استوک نیوینگتون · ۱۲ هفته","stoke-3","Loft",8],
["طرح ۰۳ · نمای جانبی زیرزمین","زیرزمین","یک طبقه به زیر خانه اضافه می‌کنیم تا برای دورهمی‌های خانوادگی، پذیرایی از مهمان یا کار در خانه جای بیشتری داشته باشید.","ایزلینگتون · ۳۰ هفته","islington-5","Basement",7],
["طرح ۰۴ · برش همکف و طبقهٔ اول","بازسازی کامل","خانه را تا سازهٔ اصلی باز می‌کنیم و فضای داخلی را از نو می‌سازیم، از اجرای سازهٔ فولادی و تأسیسات تازه تا آخرین جزئیات نازک‌کاری.","واندزورث · ۳۸ هفته","wandsworth-3","Full refurb",9],
["طرح ۰۵ · آشپزخانه با سقف برداشته‌شده","آشپزخانه","آشپزخانه را متناسب با شیوهٔ آشپزی شما طراحی می‌کنیم. جای کابینت‌ها، سطح کار و نورپردازی را هم‌زمان در نظر می‌گیریم.","هکنی و کلپم · ۱۴ تا ۱۸ هفته","hackney-5","Kitchen",15],
["طرح ۰۶ · حمام طبقهٔ اول","حمام","در طراحی حمام به همهٔ جزئیات توجه می‌کنیم، از چیدمان کاشی‌ها و انتخاب شیرآلات تا جایی که برای استراحت در وان نیاز دارید.","چیزیک · ۹ هفته","chiswick-3","Bathroom",8],
["خانه پس از بازسازی","از طرح تا عکسِ خانهٔ بازسازی‌شده","عکس‌های همهٔ پروژه‌ها را در گالری ببینید. کافی است بنویسید چه فضایی در نظر دارید."]
]
const rooms=['wandsworth-6','ealing-6','hackney-5','stoke-5','islington-2','wandsworth-2']
const recent=['hackney-1','highgate-3','hackney-2','stoke-2','chiswick-1','clapham-3','islington-3','wandsworth-4','chiswick-7','clapham-2']
const bars=titles=>`<div class="bars">${titles.map(x=>`<button title="${x}" aria-label="${x}"><i></i></button>`).join('')}</div>`
let onScroll=()=>{}
function home(){
 main.innerHTML=`<section class="hero">
 <aside class="demoNotice">این نمونه فقط برای آموزش ساخته شده و وابسته به <bdi dir="ltr">Made Good</bdi> نیست.</aside>
 <div class="backs"><img src="${src('wandsworth-2')}" alt="${get('wandsworth-2').alt}" fetchpriority="high"><img alt="" class="hidden"></div><div class="wire initial">${fireplace()}</div>
 <div class="bottom"><div><a class="meta" href="${projects[1].url}">${projects[1].area} · ${projects[1].meta}</a><h1><span>افزایش زیربنا، بازسازی کامل</span> <span>و تبدیل زیرشیروانی به اتاق</span> <span>در سراسر لندن</span></h1></div>${search()}</div></section>
 <section id="services" class="track"><div class="sticky"><div class="figure label"></div><div class="model" aria-hidden="true"></div><div class="svc"></div><div class="detail"></div>${bars(stages.map(s=>s[1]))}</div></section>
 <section class="statement"><div class="label">نمونه‌کارها</div><h2>هشت پروژه در هشت محلهٔ لندن. ${pic('hackney-1',false,true)} افزایش زیربنا، آشپزخانه، زیرشیروانی، ${pic('stoke-1',false,true)} زیرزمین، حمام و بازسازی کامل خانه‌ها، ${pic('chiswick-1',false,true)} در پنجاه‌وسه عکس.</h2>${link(galleryUrl,'مشاهدهٔ همهٔ نمونه‌کارها در گالری')}</section>
 <section class="track" id="featured"><div class="sticky">
 <div class="room"></div><div class="wire tour"></div>
 <div class="intro"><div class="label">پروژه‌های منتخب</div><h2>از روز تخریب تا روز تحویل خانه</h2><span class="prompt label">برای دیدن فضاها به پایین بروید</span></div>
 <div class="feature"></div><div class="distance"><b>۰۱ از ۰۶</b>${bars(rooms.map(k=>get(k).p.title))}</div></div></section>
 <section class="places"><div class="placeTop row label"><span>محله‌هایی که در آن‌ها کار کرده‌ایم</span><span id="placeNum">۰۱ از ۰۸</span></div>
 <div class="placeLayout"><div class="placeImg"></div><div class="placeList">${areas.map(p=>`<a href="${galleryUrl}?area=${encodeURIComponent(p.areaKey)}">${p.area}<sup>${faDigits(p.images.length+1)}</sup></a>`).join('')}</div></div></section>
 <section class="recent"><div class="row"><h3>تازه‌ترین کارها<sup>۱۰</sup></h3>${link(galleryUrl,'مشاهدهٔ گالری')}</div>
 <div class="rail">${recent.map(k=>shot(k,`<small>${get(k).p.area} · ${get(k).p.type}</small>`)).join('')}<a href="${galleryUrl}">مشاهدهٔ گالری</a></div><div class="row railNav"><span id="recentCount">۰۱ از ۱۰</span><div><button class="under" data-move="-1">قبلی</button><button class="under" data-move="1">بعدی</button></div></div></section>`
 let index=0,top=0
 const hero=$('.hero'),imgs=$$('.backs img'),meta=$('.meta'),initial=$('.initial')
 if(!reduced)setInterval(async()=>{
  if(document.hidden||scrollY>hero.offsetHeight*.8||$('.hero :focus'))return
  const n=[5,3,2,4,1][++index%5],key=rooms[n],p=get(key).p
  const next=imgs[1-top];next.src=src(key);next.alt=get(key).alt
  try{await next.decode()}catch{return}
  initial.innerHTML=n===5?fireplace():wire(n,true);initial.getAnimations().forEach(a=>{a.cancel();a.play()})
  imgs[top].classList.add('hidden');next.classList.remove('hidden');top=1-top
  meta.href=p.url;meta.textContent=`${p.area} · ${p.meta}`
 },12000)
 const service=$('#services'),featured=$('#featured'),sBars=$$('.bars button',service),wBars=$$('.bars button',featured)
 const height=s=>s.offsetHeight-s.firstElementChild.offsetHeight
 for(const [els,section,total,offset] of [[sBars,service,8,.53],[wBars,featured,7.55,1.64]])els.forEach((el,i)=>el.onclick=()=>scrollTo({top:section.offsetTop+height(section)*(i+offset)/total,behavior:reduced?'instant':'smooth'}))
 const model=$('.model'),detail=$('.detail'),svc=$('.svc'),fig=$('.figure')
 let last=-1,frame=-1,lastRoom=-1

 const mobileDrawing=matchMedia('(max-width:760px) and (orientation:portrait), (max-width:760px) and (min-height:511px)')
 // Fit the projected points without changing the camera or the geometry.
 function fitHouse(svg){
  const points=Array.from(svg.matchAll(/points="([^"]+)"/g),m=>m[1].split(' ').map(p=>p.split(',').map(Number))).flat()
  const x=points.map(p=>p[0]),y=points.map(p=>p[1])
  const left=Math.min(...x)-5,top=Math.min(...y)-5
  const w=Math.max(...x)-left+5,h=Math.max(...y)-top+5
  return svg.replace('0 0 640 640',`${left} ${top} ${w} ${h}`)
 }
 mobileDrawing.addEventListener('change',()=>{frame=-1;queue()})

 function updateHouse(t){
  const i=Math.min(7,Math.floor(t)),u=t-i
  if(last!==i){
   const [label,title,desc,info,key,type,count]=stages[i],href=key?`${galleryUrl}?type=${slug(type)}`:galleryUrl
   fig.textContent=label
   svc.innerHTML=`<div class="enter">${i===0?'<span class="label">خدمات ما</span>':key?`<div class="number">${pad(i)}</div>`:''}<h2>${title}</h2><p>${desc}</p>${info?`<div class="label">${info}</div>`:''}${i===0?'<span class="label prompt">برای دیدن مراحل بازسازی به پایین بروید</span>':link(href,key?`مشاهدهٔ نمونه‌کارها<sup>${faDigits(count)}</sup>`:'مشاهدهٔ گالری')}</div>`
   detail.innerHTML=key?`<a class="enter" href="${href}">${pic(key,true)}</a>`:''
   sBars.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));last=i
  }
  sBars.forEach((el,j)=>el.firstChild.style.transform=`scaleX(${cap(t-j)})`)

  if(frame!==Math.floor(t*90)){
   const vector=house(i,reduced?1:u)
   const svg=mobileDrawing.matches?fitHouse(vector):vector
   model.innerHTML=svg
   frame=Math.floor(t*90)
  }

 }
 const room=$('.room'),drawing=$('.tour'),intro=$('.intro'),fl=$('.feature'),distance=$('.distance'),walk=$('.sticky',featured)
 function updateRoom(t){
  const i=cap(Math.floor(t-1),0,5),u=cap(t-i-1),p=get(rooms[i]).p
  const dark=smooth((t-.67)*3.3)*smooth((7.45-t)*2.6),light=smooth((u-.16)*2.38)*(1-smooth((u-.81)*5.4))
  if(i!==lastRoom){
   room.innerHTML=pic(rooms[i],true);drawing.innerHTML=wire(i)
   fl.innerHTML=`<a href="${p.url}"><div class="label">پروژهٔ ${pad(i+1)} · ${p.area}</div><h3>${p.title}</h3><small>${p.meta}</small><span class="under">مشاهدهٔ پروژه</span></a>`
   fl.style.setProperty('--tx',[52,61,59,57,57,56][i]+'%');fl.style.setProperty('--ty',[12,32,52,45,26,20][i]+'%')
   $('.distance b').textContent=pad(i+1)+' از ۰۶';lastRoom=i
   wBars.forEach((el,j)=>el.setAttribute('aria-pressed',i===j))
  }
  wBars.forEach((el,j)=>el.firstChild.style.transform=`scaleX(${cap(t-1-j)})`)
  walk.style.backgroundColor=`rgb(${mix(245,35,dark)},${mix(242,42,dark)},${mix(234,47,dark)})`
  drawing.style.color=dark>.5?'#fff':'#252c31'
  let drawn=t<1?smooth(t*1.72):t>6.95?smooth((7.55-t)*1.9):cap(.32+u*3)*cap(.32+(1-u)*3.5)
  drawing.style.setProperty('--offset',1-drawn);drawing.style.opacity=.86-light*.81
  drawing.style.transform=`scale(${t<1?mix(.48,1,smooth(t)):t>7?mix(1,.65,smooth((t-7)*2)):1+.08*u})`
  const text=smooth((t-.03)*4)*(1-smooth((t-.58)*6))
  intro.style.opacity=text;intro.style.filter=`blur(${(1-text)*7}px)`
  room.style.opacity=light;room.style.clipPath=`inset(${(1-light)*13}% ${(1-light)*26}%)`;room.style.transform=`scale(${1+(reduced?0:u*.055)})`
  fl.style.opacity=smooth((light-.45)*2);fl.style.visibility=light>.5?'visible':'hidden';distance.style.opacity=dark
 }
 const rail=$('.rail')
 rail.onscroll=()=>$('#recentCount').textContent=pad(Math.min(10,1+Math.round(Math.abs(rail.scrollLeft)/(rail.firstChild.offsetWidth+20))))+' از ۱۰'
 $$('[data-move]').forEach(b=>b.onclick=()=>rail.scrollBy({left:-Number(b.dataset.move)*(rail.firstChild.offsetWidth+20),behavior:reduced?'instant':'smooth'}))
 const places=$$('.placeList a'),where=$('.places')
 let active=-1
 function activate(i){
  if(i===active)return
  places.forEach((el,j)=>el.classList.toggle('active',i===j))
  const p=areas[i];$('#placeNum').textContent=`${pad(i+1)} از ۰۸`
  $('.placeImg').innerHTML=`<a href="${p.url}">${pic(p.images[0].key,true)}<small>${p.title} · ${p.meta}</small></a>`
  active=i
 }
 places.forEach((el,i)=>el.onmouseenter=el.onfocus=()=>activate(i))
 const statement=$('.statement h2')
 onScroll=()=>{
  const vh=innerHeight
  const progress=(s,total)=>cap((scrollY-s.offsetTop)/height(s))*total
  const visible=s=>s.getBoundingClientRect().bottom>0&&s.getBoundingClientRect().top<vh*1.25
  if(visible(service))updateHouse(progress(service,8))
  if(visible(featured))updateRoom(progress(featured,7.55))
  if(!reduced&&visible(statement))statement.style.setProperty('--inkAt',`${cap((vh*.98-statement.getBoundingClientRect().top)/(vh*.62))*116}%`)
  if(visible(where)){
   const d=places.map(el=>Math.abs(el.getBoundingClientRect().top+el.offsetHeight/2-vh*.5))
   activate(d.indexOf(Math.min(...d)))
  }
 }
 activate(0);updateHouse(0);updateRoom(0)
}


let viewer=photos
function swipe(el,fn){
 let x,y
 el.ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY}
 el.ontouchend=e=>{const dx=x-e.changedTouches[0].clientX;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(y-e.changedTouches[0].clientY)*1.3)fn(-Math.sign(dx))}
}
const arrows=`<div class="switch"><button class="under" data-dir="-1">قبلی</button><button class="under" data-dir="1">بعدی</button></div>`
function control(el,fn){$$('[data-dir]',el).forEach(b=>b.onclick=()=>fn(+b.dataset.dir));swipe(el,fn)}
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-key]');if(!btn)return
 const list=btn.closest('.rail')?recent.map(get):viewer
 let i=list.findIndex(x=>x.key===btn.dataset.key)
 function show(n){
  i=(i+n+list.length)%list.length
  const x=list[i]
  dialog.innerHTML=`<div class="viewer"><div class="row"><span>${pad(i+1)} از ${pad(list.length)}</span><button class="under" autofocus>بستن</button></div><div class="light">${pic(x.key,true)}</div><div class="row"><a href="${x.p.url}">${x.p.title}<small>${x.alt} · عکاس <bdi dir="ltr">${x.author}</bdi></small></a>${arrows}</div></div>`
  $('button',dialog).onclick=()=>dialog.close();$('button',dialog).focus({preventScroll:true})
  $('.light').onclick=e=>show(e.clientX>innerWidth/2?-1:1);control(dialog,show)
 }
 show(0);dialog.showModal()
 dialog.onkeydown=e=>{if(e.key==='ArrowRight')show(-1);if(e.key==='ArrowLeft')show(1)}
})
function library(){
 main.innerHTML=`<section class="container library"><h1 class="label">گالری</h1><div class="field"><input type="search" placeholder="چه فضایی در نظر دارید؟" aria-label="جست‌وجو در گالری" autocomplete="off"></div><div id="types" class="filters"></div><div id="areas" class="filters"></div>
 <div class="row results"><span aria-live="polite"></span><button class="under">پاک کردن فیلترها</button></div><div class="grid"></div></section>`
 const input=$('.library input'),clear=$('.results button'),params=new URLSearchParams(location.search)
 const suggestionAliases=new Map([['open-plan kitchen','آشپزخانهٔ باز'],['loft with skylights','زیرشیروانی با نورگیر'],['crittall doors','درهای کریتال']])
 const queryArea=params.get('area')?.toLowerCase()
 let type=types.find(t=>slug(t)===params.get('type')||serviceNames[t]===params.get('type'))||''
 let area=areas.find(p=>p.areaKey.toLowerCase()===queryArea||p.area===queryArea)?.areaKey||''
 input.value=params.get('q')||''
 const matches=({p},t,a)=>(!t||p.typeKeys.includes(t))&&(!a||p.areaKey===a)
 const normalize=s=>s.toLowerCase().normalize('NFKC').replace(/[يى]/g,'ی').replace(/ك/g,'ک').replace(/آ/g,'ا')
  .replace(/[\u064b-\u065f\u0670\u0640]/g,'').replace(/[\u200c\u200d]/g,' ')
  .replace(/زیر\s*شیروانی/g,'زیرشیروانی').replace(/اشپز\s*خانه/g,'اشپزخانه').replace(/اتاق\s*خواب/g,'اتاقخواب')
  .replace(/نور\s*گیر/g,'نورگیر').replace(/زیر\s*زمین/g,'زیرزمین').replace(/کریتال|کریتِل/g,'crittall')
  .replace(/اپن|پلان باز/g,'باز').replace(/نوسازی/g,'بازسازی')
  .replace(/skylights?|rooflights?|roof windows?/g,'skylight').replace(/timber|oak|wooden/g,'wood')
  .replace(/refurbishments?|renovations?/g,'refurb').replace(/doors|lofts|basements|extensions|kitchens|bathrooms|windows|stairs/g,t=>t.slice(0,-1))
  .replace(/open.plan|london|whole.house/g,'')
 const omit=new Set(['and','for','from','the','with','like','want','looking','that','into','our','new','به','با','و','ی','از','در','یک','برای','های','ها','لندن','رو','می','خواهم','عکس','پروژه','را'])
 const words=s=>normalize(s).split(/[^\p{L}\p{N}]+/u).map(w=>w.replace(/های?$/,'')).filter(w=>w&&!omit.has(w))
 const index=new Map(items.map(item=>{
  const p=item.p
  const label=item.project?p.labels.join(' ')+' '+p.intro:item.alt
  const en=item.project?p.english.join(' '):p.english[p.images.indexOf(item)+1]
  const tags=p.id==='clapham'&&(item.project||!/مرمری/.test(label))?'crittall door درب فولادی':''
  return [item,words([p.area,p.areaKey,p.title,p.type,p.english[0],p.typeKeys.join(' '),label,en,tags].join(' '))]
 }))
 const areaLabels=Object.fromEntries(areas.map(p=>[p.areaKey,p.area]))
 function group(el,labels,current,label,fn,byType){
  const values=['',...Object.keys(labels)]
  $(el).innerHTML=values.map(v=>`<button aria-pressed="${current===v}">${labels[v]||label}<sup>${faDigits(items.filter(x=>matches(x,byType?v:type,byType?area:v)).length)}</sup></button>`).join('')
  $$('button',$(el)).forEach((b,i)=>b.onclick=()=>{fn(values[i]);refresh();$$('button',$(el))[i].focus({preventScroll:true})})
 }
 function refresh(){
  const q=input.value.trim(),tokens=words(suggestionAliases.get(q.toLowerCase())||q)
  const results=items.filter(item=>{
   if(!matches(item,type,area))return false
   if((/open.plan kitchen/i.test(q)||/اشپزخانه باز/.test(normalize(q)))&&!item.project&&!/آشپزخانه|صفحهٔ کار|غذاخوری|صبحانه/.test(item.alt))return false
   return tokens.every(w=>index.get(item).some(d=>w.length<=3?d===w:d.includes(w)))
  })
  viewer=results.filter(x=>!x.project)
  const qp=new URLSearchParams()
  if(q)qp.set('q',q)
  if(type)qp.set('type',slug(type))
  if(area)qp.set('area',area)
  if(!filePreview)history.replaceState(null,'',location.pathname+(qp.size?'?'+qp:''))
  group('#types',serviceNames,type,'همه',v=>type=v,true)
  group('#areas',areaLabels,area,'همهٔ محله‌ها',v=>area=v,false)
  $('.results span').textContent=q?`${faDigits(results.length)} نتیجه برای «${q}»`:`${faDigits(results.length)} عکس و پروژه، از تازه‌ترین به قدیمی‌ترین`
  clear.hidden=!qp.size
  $('.grid').innerHTML=results.map(({p,key,alt,project})=>project?`<a href="${p.url}" class="projectCard"><span class="crop">${pic(key)}</span><div class="label">پروژه · ${p.type}</div><h3>${p.title}</h3><small>${p.area} · ${faDigits(p.weeks)} هفته</small></a>`:shot(key,`<small>${alt}</small><small class="dim">${p.title}</small>`)).join('')||`<div class="empty"><h2>نتیجه‌ای پیدا نشد.</h2><p>نام یک فضا، نوع مصالح یا محله‌ای در لندن را جست‌وجو کنید.</p>${link(galleryUrl,'مشاهدهٔ همه')}</div>`
 }
 clear.onclick=()=>{area=type=input.value='';refresh();input.focus()}
 input.oninput=refresh;refresh()
}
function project(p){
 viewer=p.images
 const other=projects[(projects.indexOf(p)+1)%projects.length]
 main.innerHTML=`<article class="container"><a class="label under" href="${galleryUrl}">گالری</a>
 <section class="heading"><h1>${p.title}</h1><p>${p.intro}</p></section>
 <div class="carousel"><button class="cover"></button><div class="row"><span id="coverNo"></span>${arrows}</div></div>
 <dl>${[['محله',p.area],['نوع کار',p.type],['مدت اجرا',`${faDigits(p.weeks)} هفته`],[p.id==='ealing'?'وضعیت':'زمان تحویل',p.date]].map(([k,v])=>`<div><dt class="label">${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
 <section class="essay"><div class="label">دربارهٔ پروژه</div><p>${p.body}</p></section>
 <div class="pairs">${p.images.slice(1).map(x=>shot(x.key,`<small>${x.alt}</small>`)).join('')}</div>
 <div class="next"><div class="label">پروژهٔ بعدی</div><a href="${other.url}"><h2>${other.title}</h2>${pic(other.images[0].key)}</a></div></article>`
 let i=0
 function slide(d){
  i=(i+d+p.images.length)%p.images.length
  const x=p.images[i];$('.cover').dataset.key=x.key;$('.cover').innerHTML=pic(x.key,true)
  $('#coverNo').textContent=`${pad(i+1)} از ${pad(p.images.length)}`
 }
 control($('.carousel'),slide)
 document.addEventListener('keydown',e=>{if(!dialog.open&&['ArrowLeft','ArrowRight'].includes(e.key))slide(e.key==='ArrowLeft'?1:-1)})
 slide(0)
}
function about(){
 const phases=[
 ['بازدید','خانه را همراه شما می‌بینیم. کدام اتاق‌ها نور کافی ندارند؟ اعضای خانواده بیشتر کجا دور هم جمع می‌شوند؟ بعد از بررسی سازه، دربارهٔ بودجه به توافق می‌رسیم.'],
 ['طراحی','نقشه‌ها، مجوزها و جزئیات اجرا را با معمار و مهندس سازه بررسی می‌کنیم. پیش از شروع کار، برآورد هزینه و برنامهٔ زمانی را در اختیارتان می‌گذاریم.'],
 ['اجرا','ابتدا از قسمت‌هایی که قرار است حفظ شوند محافظت می‌کنیم. سپس بخش‌های لازم را برمی‌داریم و ساخت‌وساز را شروع می‌کنیم. هر هفته پیشرفت کار را با شما مرور می‌کنیم.'],
 ['نازک‌کاری','کارهای چوبی، رنگ‌آمیزی، کف‌سازی و نصب تجهیزات را به پایان می‌رسانیم. تأسیسات را آزمایش می‌کنیم و همراه شما اتاق‌ها را یک‌به‌یک می‌بینیم تا اگر ایرادی مانده، برطرف شود.'],
 ['تحویل','کلیدها، گواهی‌ها و راهنمای استفاده از تجهیزات را تحویل می‌دهیم. بعد از مدتی که در خانه زندگی کردید، دوباره سر می‌زنیم تا مطمئن شویم همه‌چیز درست کار می‌کند.']
 ]
 main.innerHTML=`<article class="container about"><h1 class="label">دربارهٔ ما</h1><h2>برای بازسازی‌هایی که شاید فقط یک‌بار در عمر یک خانه انجام شوند.</h2>
 <section class="essay"><span></span><div><p>ما در گروه روسانا خانه‌های لندن را بازسازی می‌کنیم، زیربنای آن‌ها را افزایش می‌دهیم و زیرشیروانی‌ها را به فضای زندگی تبدیل می‌کنیم. کارمان با شناختن زندگی روزمرهٔ شما در خانه شروع می‌شود، از دور میز آشپزخانه تا فضای زیر پله‌ها.</p><p>از اولین بازدید تا آخرین دست رنگ، یک تیم کنار شماست. همیشه می‌دانید چه کسی در خانه کار می‌کند، قدم بعدی چیست و چقدر از بودجه باقی مانده است.</p></div></section>
 ${shot('ealing-5')}<section class="process"><h3>مراحل کار ما</h3>${phases.map(([title,body],i)=>`<div><span class="label">${pad(i+1)}</span><h3>${title}</h3><p>${body}</p></div>`).join('')}</section>
 <div class="pairs">${shot('wandsworth-6','<small>واندزورث · پیش از بازسازی</small>')}${shot('wandsworth-2','<small>واندزورث · پس از بازسازی</small>')}</div>
 <section class="essay"><div class="label">پروژه‌ها به روایت اعداد</div><div><p>هشت پروژه در هشت محلهٔ لندن. بازسازی دو حمام در چیزیک ۹ هفته طول کشید و بازسازی کامل یک خانه در واندزورث ۳۸ هفته.</p>${link(galleryUrl,'دیدن نمونه‌کارها')} &nbsp; ${link(sitePage('contact/'),'شروع پروژه')}</div></section></article>`
}
function photoCredits(){
 main.innerHTML=`<section class="container credits"><h1>عکاسان پروژه‌ها</h1><p>۵۳ عکس از ${faDigits(new Set(photos.map(x=>x.author)).size)} عکاس در <a class="under" href="https://unsplash.com/">آن‌اسپلش</a></p>
 ${projects.map(p=>`<h3><a href="${p.url}">${p.title}</a></h3>${p.images.map(x=>`<a class="credit" href="https://unsplash.com/photos/${x.source}" target="_blank" rel="noopener">${pic(x.key)}<bdi dir="ltr">${x.author}</bdi><span class="under">دیدن عکس</span></a>`).join('')}`).join('')}</section>`
}
function contact(){
 const steps=[
 ['چه کاری برای خانه‌تان در نظر دارید؟','می‌توانید چند گزینه را انتخاب کنید.',['افزایش زیربنا','تبدیل زیرشیروانی به اتاق','ساخت زیرزمین','بازسازی کامل','آشپزخانه','حمام','هنوز تصمیم نگرفته‌ام']],
 ['خانه در کدام محله است؟','برای این تمرین، محلهٔ نمونه از قبل انتخاب شده است.'],
 ['دوست دارید چه زمانی شروع کنیم؟','یک گزینه را انتخاب کنید.',['در اولین فرصت','تا ۳ ماه دیگر','۳ تا ۶ ماه دیگر','۶ تا ۱۲ ماه دیگر','فعلاً در حال بررسی هستم']],
 ['چطور با شما تماس بگیریم؟','این مشخصات نمونه‌اند. هیچ درخواستی ارسال نمی‌شود.']
 ]
 let i=0
 const choices=(opts,multi)=>`<div class="choices">${opts.map(x=>`<label><input type="${multi?'checkbox':'radio'}" name="${multi?'work':'time'}" value="${x}"><span>${x}</span></label>`).join('')}</div>`
 main.innerHTML=`<form class="enquiry" novalidate autocomplete="off"><div class="row label"><h1 class="label">تماس با ما · نمایش آزمایشی</h1><span id="stepNo"></span></div><div class="line"><i></i></div>
 ${steps.map(([question,note,opts],j)=>`<fieldset hidden><legend>${question}</legend><p>${note}</p>
 ${opts?choices(opts,j===0):j===1?'<input dir="auto" aria-label="محله یا کد پستی" value="هکنی" readonly>':`<div class="contactFields"><input value="کاربر نمونه" readonly aria-label="نام و نام خانوادگی" required><input type="email" dir="ltr" value="demo@example.com" readonly aria-label="نشانی ایمیل" required><input type="tel" dir="ltr" placeholder="شمارهٔ تماس (نمایشی)" readonly aria-label="شمارهٔ تماس (اختیاری)"><textarea aria-label="توضیحات پروژه (اختیاری)" placeholder="توضیحات پروژه (اختیاری)" rows="2" readonly></textarea></div>`}</fieldset>`).join('')}
 <p id="message" role="alert"></p><div class="formNav"><button class="under" type="button">بازگشت</button><button class="under" type="submit">بعدی</button></div></form>`
 const form=$('.enquiry'),back=$('.formNav button'),next=$('.formNav button:last-child'),message=$('#message'),fields=$$('fieldset')
 function display(){
  fields.forEach((el,j)=>el.hidden=j!==i)
  $('#stepNo').textContent=pad(i+1)+' از ۰۴';$('.line i').style.transform=`scaleX(${(i+1)/4})`
  back.style.visibility=i?'visible':'hidden';next.textContent=i===3?'پایان نمایش':'بعدی'
  message.textContent='';scrollTo(0,0)
 }
 back.onclick=()=>{i--;display()};form.oninput=()=>message.textContent=''
 form.onsubmit=e=>{
  e.preventDefault()
  if((i===0||i===2)&&!$('input:checked',fields[i])){message.textContent='برای ادامه یک گزینه را انتخاب کنید.';return}
  const invalid=$$('input[required]',fields[i]).find(el=>!el.value.trim()||!el.checkValidity())
  if(invalid){message.textContent=invalid.type==='email'?'لطفاً نشانی ایمیل معتبر وارد کنید.':'لطفاً این قسمت را تکمیل کنید.';invalid.focus();return}
  if(i===3){
   form.reset()
   form.innerHTML=`<h1 class="label">تماس با ما</h1><div class="line"><i></i></div><h2>سپاسگزاریم.</h2><p>این فرم آزمایشی بود. هیچ اطلاعاتی ارسال یا ذخیره نشد.</p><div class="formNav">${link(sitePage(''),'بازگشت به صفحهٔ اصلی')}${link(galleryUrl,'مشاهدهٔ گالری')}</div>`;return
  }
  i++;display()
 }
 display()
}
function bottom(){
 footer.innerHTML=`<div><div class="row label"><span>از یک اتاق شروع کنید</span><span id="time"></span></div>${search()}</div>
 <div><div class="row bottomNav"><nav>${link(galleryUrl,'گالری')}${link(sitePage('about/'),'دربارهٔ ما')}${link(sitePage('contact/'),'تماس')}${link(sitePage('credits/'),'عکاسان پروژه‌ها')}</nav><button class="under">بازگشت به بالای صفحه</button></div>
 <a class="word" href="${sitePage()}">گروه روسانا</a></div><div class="row tiny"><span>این نمونه فقط برای آموزش ساخته شده و وابسته به <bdi dir="ltr">Made Good</bdi> نیست.</span><span>© ${faDigits(new Date().getFullYear())} گروه روسانا</span><a href="https://itsoffbrand.com/">طراحی سایت اصلی از <bdi dir="ltr">OFF+BRAND.</bdi></a></div>`
 const time=()=>$('#time').textContent='لندن · '+new Intl.DateTimeFormat('fa-IR',{hour:'2-digit',minute:'2-digit',timeZone:'Europe/London'}).format(new Date())
 time();setInterval(time,15000)
 $('.bottomNav button').onclick=()=>scrollTo({top:0,behavior:reduced?'instant':'smooth'})
 const word=$('.word')
 function fit(){word.style.fontSize=`${innerWidth/5}px`;word.style.fontSize=`${innerWidth/5*word.parentElement.clientWidth/word.getBoundingClientRect().width*.985}px`}
 document.fonts.ready.then(fit);addEventListener('resize',fit)
}
document.body.className=route
const current=projects.find(p=>p.slug===path[1])
if(route!=='home')document.title=`${current?.title||({about:'دربارهٔ ما',contact:'تماس',library:'گالری',credits:'عکاسان پروژه‌ها'})[route]||'لندن'} · گروه روسانا`
if(current)project(current)
else ( {library,about,contact,credits:photoCredits,home}[route]||home)()
if(route!=='contact')bottom()
else footer.remove()
for(const a of $$('header a'))if(a.pathname.replace(/index[.]html$/,'')===location.pathname.replace(/index[.]html$/,''))a.setAttribute('aria-current','page')
let lastY=-1,busy=false
function tick(){
 const y=scrollY
 if(y!==lastY)header.classList.toggle('up',y>lastY&&y>80&&route!=='contact')
 header.classList.toggle('glass',route==='home'&&y<$('.hero').offsetHeight-64)
 lastY=y;onScroll();busy=false
}
function queue(){if(!busy){busy=true;requestAnimationFrame(tick)}}
addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);tick()
