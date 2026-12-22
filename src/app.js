const breatheFile='__BREATH__'
let panel,source,which,breathMood
function breathe(j,from,mood){if(d.ambience||d.bell)try{audioEngine()}catch{};breathMood=mood;source=from;which=j;panel=document.createElement('iframe');panel.title='Thở cùng Mầm Xanh';panel.allowFullscreen=true;panel.srcdoc=new TextDecoder().decode(Uint8Array.from(atob(breatheFile),v=>v.charCodeAt(0)));document.body.style.overflow='hidden';panel.onload=()=>{let q=panel.contentDocument;panel.contentWindow.postMessage({cues:practices[j].steps},'*');if(d.still)panel.contentWindow.postMessage("reduce-motion","*");if(j===1)q.querySelector('#dur button:nth-child(2)').click();panel.contentWindow.configureSound?.(d.voice);if(j===0){q.getElementById('modes').children[1].click();q.getElementById('startBtn').click()}};document.body.append(panel)}
window.addEventListener('message',e=>{
  if(!panel||e.source!==panel.contentWindow||!['complete','back'].includes(e.data))return
  const seconds=panel.contentWindow?.breathDuration?.()||practices[which].min*60
  if(el('sheet').open)closeSheet()
  silence();stopNature();panel.remove();panel=null;document.body.style.overflow=''
  if(source===3&&e.data==='back')go(3)
  if(e.data==='complete'){
    session={seconds,p:practices[which],from:source,mood:breathMood,answers:[],running:false,finished:false}
    showLayer();finishPractice()
  }
  breathMood=null;refreshDeferred()
})
const paths=['M3 10L12 3L21 10V21H15V14H9V21H3Z','M12 6Q8 3 2 5V20Q8 18 12 21Q16 18 22 20V5Q16 3 12 6V21','M12 20Q3 21 2 10Q7 10 9 13M12 20Q21 21 22 10Q17 10 15 13M12 20Q4 13 12 3Q20 13 12 20Z','M5 18C5 8 18 18 18 6M5 21a3 3 0 1 1 .1 0M18 6a2.5 2.5 0 1 1 .1 0','M5 3H20V21H5ZM3 8H7M3 16H7M11 8H16M11 12H15','M21 14A9 9 0 0 1 10 3A9 9 0 1 0 21 14Z','M6 3H18V21L12 17L6 21Z','M9 6L15 12L9 18','M15 6L9 12L15 18','M6 3L20 12L6 21Z','M2 9H14C21 9 17 2 14 5M3 13H19C23 13 22 8 20 9M5 17H14C18 17 17 22 14 21','M3 14Q7 11 11 14T21 14M3 18Q7 15 11 18T21 18M7 10A5 5 0 0 1 17 10M12 1V3M3 5L5 7M21 5L19 7','M12 6C5 -1 -3 9 12 21C27 9 19 -1 12 6Z','M12 7A5 5 0 1 0 12.1 7M12 1V3M12 21V23M1 12H3M21 12H23M4 4L6 6M18 18L20 20M4 20L6 18M18 6L20 4']
function ic(i,f=false){return '<svg viewBox="0 0 24 24" fill="'+(f?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[i]+'"/></svg>'}
let storage={},memoryOnly=true
try{
  if(window.localStorage){storage=window.localStorage;memoryOnly=false}
}catch{}
const sizes=[17,18,20,22,24]
let d=guestState(),tab=0,timer
const save=persist
const titles=['Trí tuệ cảm xúc','Hơi thở và sự chú ý','Chánh niệm mỗi ngày','Hiểu mình sâu hơn','Làm chủ cảm xúc','Động lực từ bên trong','Lắng nghe để đồng cảm','Lãnh đạo bằng lòng từ bi','Từ mình đến thế giới']
function list(t,s,fn,i=7){
  return `<button class="row list" onclick="${fn}"><span class=fill><small>${s}</small><b>${t}</b></span>${ic(i)}</button>`
}
const tabs=['Trang chủ','Đọc sách','Thực hành','Khu vườn','Sổ tay']
function show(html,t=tab,reading=false){
  silence();clearInterval(timer);tab=t
  document.body.classList.toggle('still',d.still)
  document.body.classList.toggle('dark',!!d.dark)
  document.body.classList.toggle('reading',reading)
  const theme=`<button class=round aria-label="Đổi nền" onclick="toggleTheme(this)">${ic(d.dark?13:5)}</button>`
  const book=reading?`<button class=back onclick="go(1)">${ic(8)}Đọc sách</button>`:
    `<button class=brand onclick="go(0)"><span>${ic(2)}</span>An</button>`
  const bookmark=reading?`<button class=round id=bookmark aria-label="Đánh dấu chương" aria-pressed="${d.mark.includes(d.c)}" onclick="mark()">${ic(6,d.mark.includes(d.c))}</button>`:
    `<button class=round aria-label="Đã đánh dấu" onclick="go(4)">${ic(6,d.mark.length)}</button>`
  app.innerHTML=`<header>${book}<div>${reading?'':soundButton()}${theme}${bookmark}</div></header>`+html
  nav.innerHTML=reading?`<button onclick="scrollTo(0,0)">${ic(1)}Đầu chương</button>
    <button onclick="resize()" aria-label="Đổi cỡ chữ"><strong>Aa</strong>Cỡ chữ</button>
    <button onclick="jumpTo('quiz')">${ic(4)}Tự kiểm tra</button>
    <button onclick="jumpTo('related')">${ic(2)}Bài tập</button>`:
    tabs.map((v,i)=>`<button ${t===i?'aria-current="page" class=on':''} onclick="go(${i})">${ic(i)}${v}</button>`).join('')
  scrollTo(0,0);animateMascot()
}
function animateMascot(){
  const cv=document.getElementById('mini')
  if(!cv)return
  const c=cv.getContext('2d')
  function frame(t){
    if(!cv.isConnected)return
    c.setTransform(2,0,0,2,0,0)
    landscape(c,420,255,t/1000,conditions(),true)
    c.save();c.translate(316,141)
    const bounce=!lowMotion()&&t<delightedUntil?Math.sin(t/110)*.04:0
    c.scale(.74+bounce,.74-bounce);render(c,360,795,t/1000,false);c.restore()
    if(!lowMotion())setTimeout(()=>requestAnimationFrame(frame),55)
  }
  frame(0)
}
function homePage(){
  const c=d.c
  return `${quotePanel()}<section class=hero data-phase="${conditions().phase}">
    <div><small data-greeting>${conditions().tones[0]}</small><h1>Thở cùng<br>Mầm Xanh</h1>
    <p>2 phút bên bướm nhỏ</p>
    <button class=pill aria-label="Thở cùng Mầm Xanh, 2 phút" onclick="play(0,0)">${ic(9,true)} Bắt đầu</button></div>
    <canvas id=mini width=840 height=510 aria-hidden=true></canvas><button class=pet aria-label="Chào Mầm Xanh" onclick="greetPlant()"></button>
  </section>
  <button class="moodEntry wide" onclick="askMood()">${ic(12)} Hôm nay bạn thấy thế nào? ${ic(7)}</button>
  ${dayCard()}${account?recapButton():''}
  <div class=heading><h2>Đọc tiếp</h2><button onclick="go(1)">Mục lục ${ic(7)}</button></div>
  <button class="cover row" onclick="read(d.c,true)">
    <span class=bookIcon>${ic(1)}<i></i></span>
    <span class=fill><small>Chương ${c+1} / 9</small><b>${titles[c]}</b>
    <span class=track><span style="width:${(c+1)*100/9}%"></span></span></span>${ic(7)}</button>
  <div class=heading><h2>Thực hành nhanh</h2><button onclick="go(2)">Tất cả ${ic(7)}</button></div>
  <div class=tiles>${['Hơi thở','Thư giãn','Tâm từ'].map((name,i)=>`<button onclick="play(${i+1},0)">${ic([10,5,12][i])}<b>${name}</b><small>${practices[i+1].min} phút</small></button>`).join('')}</div>
  <button class="wide outline" onclick="plan()">Hành trình 12 tuần ${ic(7)}</button>`
}
function go(i){
  if(account&&tab===4&&el('note')?.value?.trim()&&document.activeElement&& !confirm('Rời trang và bỏ dòng đang viết?'))return
  if(i>=3&&!account)return requireAccount(i===3?'Khu vườn của bạn':'Sổ tay của bạn',()=>go(i))
  const c=d.c
  if(!i)show(homePage(),0)
  if(i===1)show(`<small class=eyebrow>Sổ học của An</small><h1>Search Inside Yourself</h1>
    <p class=muted>${d.read.length}/9 chương đã đọc · ${lessons.flat().length} mục</p>
    <button class="pill wide" onclick="read(${c},true)">${ic(1)} Đọc tiếp chương ${c+1}</button>
    <details><summary>Cách dùng sổ học</summary>
    <p>An cùng bạn khám phá chín chủ đề trong cuốn sách của Chade-Meng Tan. Bạn có thể đọc song song với bản sách mình đang có. Các ví dụ, lời dẫn và lộ trình do An biên soạn.</p>
    <p>Chạm vào dấu ba chấm bên tên mục để tô sáng hoặc ghi chú. Thanh dưới cùng đưa bạn đến câu hỏi và bài tập khi bạn đã sẵn sàng.</p></details>
    <div class=heading><h2>Mục lục</h2></div>
    <input class=search type=search placeholder="Tìm chương hoặc nội dung…" aria-label="Tìm trong sách" oninput="findText(this.value)">
    <div id=results>${chapters()}</div>

<details><summary>Thuật ngữ & tài liệu</summary>
<p><b>EQ</b> · Khả năng nhận ra và sử dụng thông tin cảm xúc trong ứng xử.</p>
<p><b>Chánh niệm</b> · Chú ý có chủ đích tới trải nghiệm hiện tại với thái độ cởi mở.</p>
<p><b>Điểm tựa</b> · Cảm giác hoặc âm thanh đã chọn để quay về khi xao nhãng.</p>
<p><b>Đồng cảm</b> · Thử hiểu trải nghiệm của người khác. <b>Từ bi</b> · Mong giảm khó khăn và sẵn lòng giúp phù hợp.</p>
<p><b>SCARF</b> · Năm khía cạnh của tương tác xã hội, xem chương 8.</p>
<p>Chade-Meng Tan, <i>Search Inside Yourself</i> (2012), chương 1–9. Bản Việt do Kiều Anh Tú dịch. Các nhãn chương cho biết chủ đề tham chiếu, không phải nguyên văn.</p>
<p><a href="https://www.siyglobal.com/emotional-intelligence-programs/search-inside-yourself-program" target="_blank" rel="noopener noreferrer">Chương trình SIY Global</a></p>
<p><a href="https://www.siyglobal.com/hubfs/SIY%20Program%20Practices%20Handout%20%28EN%29.pdf" target="_blank" rel="noopener noreferrer">Bài tập bổ trợ của SIY Global (PDF)</a></p></details>`,1)
if(i===2)library()
if(i===3){show(statusBar()+gardenCard(),3);drawGarden(el('field'))}
if(i===4)notebook()
}
function el(id){return document.getElementById(id)}
function esc(value){return String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')}
function loadState(raw){
  let obj
  try{obj=JSON.parse(raw)}catch{obj={}}
  const ints=(a,n)=>Array.isArray(a)?a.filter(i=>Number.isInteger(i)&&i>=0&&i<n):[]
  const strings=a=>Array.isArray(a)?a.filter(v=>typeof v==='string'):[]
  const days=a=>[...new Set(strings(a).filter(v=>/^\d{4}-\d{1,2}-\d{1,2}$/.test(v)))]
  const planted={}
  for(let j=1;j<6;j++)if(Array.isArray(obj?.planted?.[j]))planted[j]=days(obj.planted[j])
  return {...extraState(obj),c:ints([obj?.c],9)[0]??0,mark:ints(obj?.mark,9),notes:strings(obj?.notes),done:ints(obj?.done,45),size:sizes.includes(obj?.size)?obj.size:20,read:[...new Set(ints(obj?.read,9))],days:days(obj?.days),planted,
  highlights:strings(obj?.highlights),y:Number.isFinite(obj?.y)?obj.y:0,dark:!!obj?.dark,still:!!obj?.still,voice:!!obj?.voice,bell:obj?.bell!==false,planDay:Math.min(days(obj?.days).length,84)}
}
let noticeTimer
function notify(text){
  const tip=el('sheet').open?el('sheet'):el('layer').open?el('layer'):document.body
  const msg=document.createElement('div')
  msg.className='toast';msg.setAttribute('role','status');msg.textContent=text;tip.append(msg)
  setTimeout(()=>msg.remove(),3300)
}
function chapters(){
  return titles.map((v,j)=>list(v,'Chương '+(j+1)+(d.read.includes(j)?' · Đã đọc':j===d.c?' · Đang đọc':''),'read('+j+')')).join('')
}
function norm(v){return v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d').trim()}
function findText(q){
  let v=norm(q)
  el('results').innerHTML=v?lessons.flatMap((l,j)=>l.map(([name,...ps],k)=>norm([titles[j],name,...ps,...(k===0?[openings[j]]:[])].join(' ')).includes(v)?list(name,'Chương '+(j+1)+' · '+titles[j],'read('+j+',false,'+k+')'):'')).join('')||'<p>Chưa có kết quả.</p>':chapters()
}
document.addEventListener('click',event=>{
  for(const tools of document.querySelectorAll('.tools[open]'))if(!tools.contains(event.target))tools.open=false
})
function jumpTo(id){el(id)?.scrollIntoView({block:'start'})}
function sectionHtml(j,k,[name,...ps]){
  const lit=d.highlights.includes(j+'-'+k+'-0')
  return `<section id="part${k}">
    <div class=sectionHeading>
      <h2>${name}</h2>
      <details class=tools>
        <summary aria-label="Công cụ cho mục ${name}">•••</summary>
        <div><button id="lit${k}" onclick="highlight(${k});this.closest('details').open=false">${lit?'Bỏ tô sáng':'Tô sáng mục'}</button>
        <button onclick="this.closest('details').open=false;annotate(${k})">Ghi chú</button></div>
      </details>
    </div>
    ${ps.map((v,r)=>`<p id="line${k}-${r}" class="${d.highlights.includes([j,k,r].join('-'))?'highlight':''}">${v}</p>`).join('')}
  </section>`
}
function read(j,res=false,anchor=-1){
  const y=res?d.y:0
  d.c=j;d.y=y;save()
  const parts=lessons[j]
  const related=practices.filter(p=>p.chapter===j+1)
  show(`<div id=chapterHead>
    <small class=eyebrow>Chương ${j+1} / 9</small><h1>${titles[j]}</h1>
    <div class=audioTools><button id=listen class=outline onclick="readAloud()">${ic(9)} Nghe chương</button>
    <button class=outline onclick="silence()">Dừng đọc</button></div>
    <details><summary>Trong chương này · ${parts.length} mục</summary>
    ${parts.map(([name],k)=>list(name,'Mục '+(k+1),"jumpTo('part"+k+"')")).join('')}</details>
  </div>
  <article id=bodytext style="font-size:${d.size}px">
    <p class=lead>${openings[j]}</p>
    ${parts.map((p,k)=>sectionHtml(j,k,p)).join('')}
  </article>
  <div class=chapterEnd><small>Hết chương ${j+1}</small>
    <button class="pill wide" id=readDone onclick="doneReading()">${d.read.includes(j)?'Đã đọc xong · Về vườn':'Đọc xong · Nhận hạt giống'}</button></div>
  ${quiz(j)}
  <section id=related><small class=eyebrow>Thực hành · Chương ${j+1}</small>
    <h2>Thử một bài cùng Mầm</h2>
    <p class=muted>Chọn một bài phù hợp với thời gian bạn có hôm nay.</p>
    ${related.map(p=>practiceRow(p,1)).join('')}</section>
  <div class=next>${j<8?list(titles[j+1],'Chương kế tiếp','read('+(j+1)+')'):list('Khu vườn nội tâm','Về vườn','go(3)')}</div>`,1,true)
  if(anchor>=0)jumpTo('part'+anchor)
  else scrollTo(0,y)
}
function readAloud(){narrate([titles[d.c],openings[d.c],...lessons[d.c].flat()].join('\n'))}
function resize(){
  d.size=sizes[(sizes.indexOf(d.size)+1)%sizes.length]
  const article=el('bodytext'),lines=article.querySelectorAll?.('p,h2')
  const current=lines&&Array.from(lines).find(p=>p.getBoundingClientRect().bottom>0)
  const top=current?.getBoundingClientRect().top
  article.style.fontSize=d.size+'px'
  if(current)scrollBy(0,current.getBoundingClientRect().top-top)
  save()
}
function mark(){
  if(!account)return requireAccount('Đánh dấu chương',()=>{read(d.c,true);if(!d.mark.includes(d.c))mark()})
  const j=d.c,on=!d.mark.includes(j)
  d.mark=on?d.mark.concat(j):d.mark.filter(v=>v!==j)
  el('bookmark').innerHTML=ic(6,on)
  el('bookmark').setAttribute('aria-pressed',on)
  save()
}

function doneReading(){
  if(!account)return requireAccount('Nhận hạt giống',()=>{read(d.c,true);doneReading()})
  if(d.read.includes(d.c)){go(3);return}
  d.read.push(d.c);save();el('readDone').textContent='Đã nhận hạt · Về vườn';notify('Bạn đã nhận một hạt giống.')
}

function highlight(k){
  if(!account)return requireAccount('Tô sáng mục',()=>{read(d.c,true);if(!d.highlights.includes(d.c+'-'+k+'-0'))highlight(k)})
  const key=d.c+'-'+k+'-',on=!d.highlights.includes(key+0)
  d.highlights=d.highlights.filter(v=>!v.startsWith(key))
  el('lit'+k).textContent=on?'Bỏ tô sáng':'Tô sáng mục'
  lessons[d.c][k].slice(1).forEach((v,r)=>{el('line'+k+'-'+r).classList.toggle('highlight',on);if(on)d.highlights.push(key+r)})
  save()
}
function annotate(k){
  if(!account)return requireAccount('Ghi chú khi đọc',()=>annotate(k))
  const text=prompt('Ghi chú riêng cho “'+lessons[d.c][k][0]+'”')
  if(text?.trim()){addNote('Chương '+(d.c+1)+' · '+lessons[d.c][k][0]+'\n'+text.trim());notify(syncText(account))}
}
window.addEventListener('scroll',()=>{if(el('bodytext')&&!panel){d.y=scrollY;clearTimeout(noticeTimer);noticeTimer=setTimeout(save,180)}})
window.addEventListener('pagehide',save)
function practiceRow(p,from=2){
  return `<button class="practice row" onclick="play(${p.id},${from})">
    <span class=play>${ic(9,true)}</span>
    <span class=fill><b>${p.title}</b><small>${kinds[p.kind]} · Ch. ${p.chapter}${p.extra?' · Mở rộng':''}${d.done.includes(p.id)?' · Đã tập':''}</small></span>
    <span class=time>${p.min} phút</span></button>`
}
function library(){
  show(`<small class=eyebrow>Cùng Mầm Xanh</small><h1>Thực hành</h1>
    <p class=muted>Bạn có thể tập theo lịch hoặc chọn một bài riêng cho hôm nay.</p>
    <button class="outline wide" onclick="plan()">Lịch tập 12 tuần ${ic(7)}</button>
    <details><summary>Chọn nhanh theo cảm xúc</summary>
    <div class=flex>${[['Bình tâm',0],['Tập trung',13],['Đang giận',39],['Khó mở lời',35],['Sau thất bại',26],['Thấu hiểu',28],['Tự do',9]].map(([v,i])=>`<button class=chip onclick="play(${i},2)">${v}</button>`).join('')}</div></details>
    <div class=heading><h2>Thư viện bài tập</h2></div>
    <input type=search class=search id=q aria-label="Tìm bài tập" placeholder="Tìm bài tập…" oninput="filter()">
    <div class=filters><select aria-label="Chủ đề" id=kind onchange="filter()"><option value="">Mọi chủ đề</option>${Object.entries(kinds).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select>
    <select id=lengthFilter aria-label="Thời lượng" onchange="filter()"><option value="60">Mọi thời lượng</option><option value="3">Tối đa 3 phút</option><option value="5">Tối đa 5 phút</option><option value="10">Tối đa 10 phút</option></select></div>
    <div id=results></div>
    <p class=muted>Các bài có nhãn “Mở rộng” là những gợi ý tập thêm của An.</p>`,2)
  filter()
}
function filter(){
  const rows=practices.filter(p=>p.min<=Number(el('lengthFilter').value)&&(!el('kind').value||p.kind===el('kind').value)&&norm([p.title,p.goal,...p.steps,p.id===6?'phát hiện sự xao nhãng mất tập trung':''].join(' ')).includes(norm(el('q').value))).sort((a,b)=>a.chapter-b.chapter)
  el('results').innerHTML=`<p class=count role=status>${rows.length?rows.length+' bài tập':'Chưa tìm thấy bài phù hợp. Bạn thử đổi bộ lọc nhé.'}</p>`+rows.map(p=>practiceRow(p)).join('')
}

function plan(){
  const day=Math.min(83,d.days.length-Number(d.days.includes(dayKey())))
  show('<h1>12 tuần cùng Mầm</h1><p>Mỗi ngày thực hành đưa bạn đi thêm một ngày. Các gợi ý có thể đổi hoặc lặp tùy ý.</p>'+
    (d.days.length>=84?'<p>Đã đi qua 84 ngày. Bạn có thể tập lại bất kỳ tuần nào.</p>':'')+
    weeks.map(([title,...ids],k)=>`<details ${Math.floor(day/7)===k?'open':''}><summary>Tuần ${k+1} · ${title}</summary>${Array.from({length:7},(_,i)=>{
      let p=practices[ids[i%ids.length]],n=k*7+i
      return list(p.title,'Ngày '+(n+1)+' · '+p.min+' phút'+(n===day&&n<d.days.length?' · Đã tập':n<d.days.length?' · Đã qua':n===day?' · Hôm nay':''),'play('+p.id+',2)')
    }).join('')}</details>`).join(''),2)
}
function addNote(text,before,after){if(!account)return;d.feelings.unshift(moodEntry(before,after));d.notes.unshift(new Date().toLocaleString('vi-VN')+'\n'+text);save()}
function notebook(){
  if(!account)return go(4)
  show(`${statusBar()}<small class=eyebrow>Góc riêng của bạn</small><h1>Sổ tay</h1><p class=muted>Viết vài dòng cho chính mình.</p>
  ${legacyPanel()}<textarea id=note maxlength=50000 aria-label="Ghi chú mới" placeholder="Bạn vừa nhận ra điều gì?"></textarea>
  <button class="pill wide" onclick="writeNote()">Lưu ghi chú</button>
  ${recapButton()}
  <aside class=hint><b>Đồng bộ theo tài khoản</b><p>Đăng nhập cùng tài khoản Google trên thiết bị khác để xem dữ liệu đã đồng bộ. Tệp sao lưu chứa nhật ký riêng tư.</p></aside>
  <div class=flex><button class=chip onclick="backup()">Lưu bản sao</button><button class=chip onclick="el('file').click()">Khôi phục</button></div>
  <input hidden type=file id=file accept=".json" onchange="restoreBackup(this.files[0]);this.value='' ">
  <p><label><input type=checkbox ${d.still?'checked':''} onchange="d.still=this.checked;save();document.body.classList.toggle('still',d.still)"> Giảm chuyển động</label></p>
  <details><summary>Đã đánh dấu · ${d.mark.length}</summary>${d.mark.map(j=>list(titles[j],'Chương '+(j+1),'read('+j+')')).join('')}</details>
  <details><summary>Đoạn tô sáng</summary>${d.highlights.map(v=>{let [j,k,r]=v.split('-').map(Number);return lessons[j]?.[k]?.[r+1]?list(lessons[j][k][r+1],'Chương '+(j+1)+' · '+lessons[j][k][0],'read('+j+',false,'+k+')'):''}).join('')}</details>
  <details><summary>Lịch sử · ${d.done.length} buổi</summary><p>${d.days.length} ngày tập</p>${d.done.slice().reverse().map(j=>list(practices[j].title,'Tập lại','play('+j+',4)')).join('')}</details>
  <h2>Nhật ký</h2>${d.notes.map((n,i)=>'<div class="card note">'+esc(n)+'<br><button class=chip onclick="deleteNote('+i+')">Xóa</button></div>').join('')||'<p>Chưa có ghi chú.</p>'}`,4)
}
function writeNote(){if(!account)return go(4);if(el('note').value.trim()){addNote(el('note').value.trim());notebook()}}
function deleteNote(i){if(!account)return;if(confirm('Xóa ghi chú này?')){d.notes.splice(i,1);d.feelings.splice(i,1);save();refreshView()}}
function backupText(){if(!account)return '';return JSON.stringify({version:1,an:d})}
function backup(){
  if(!account)return
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([backupText()],{type:'application/json'}))
  a.download='An-so-tay.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
async function restoreBackup(file){
  if(!file||!account)return
  if(el('note')?.value.trim()){notify('Hãy lưu dòng bạn đang viết trước khi khôi phục.');return}
  const owner=account
  try{
    const x=JSON.parse(await file.text())
    if(x.version!==1||!Array.isArray(x.an?.notes)||!Array.isArray(x.an?.done)
      ||x.an.notes.some(v=>typeof v!=='string')
      ||x.an.done.some(v=>!Number.isInteger(v)||!practices[v]))throw Error()
    const next=loadState(JSON.stringify(x.an))
    if(account===owner&&confirm('Thay dữ liệu của '+owner.email+' trên Firebase bằng bản sao chứa '+next.notes.length+' ghi chú?')){d=next;selected=0;save();notebook()}
  }catch{notify('Không đọc được bản sao An.')}
}
el('layer').oncancel=e=>{e.preventDefault();exitSession()}
go(0)
firstVisit()
bootstrapAccount()

function toggleTheme(btn){
  d.dark=!d.dark;save()
  document.body.classList.toggle('dark',d.dark)
  btn.innerHTML=ic(d.dark?13:5)
  if(tab===3||tab===0)go(tab)
}
