const tip='Khi tâm trí đi xa, hãy nhẹ nhàng trở về với hơi thở.';const breatheFile='__BREATH__'
let panel,source,which
function breathe(j,from){source=from;which=j;panel=document.createElement('iframe');panel.title='Thở cùng Mầm Xanh';panel.allowFullscreen=true;panel.srcdoc=new TextDecoder().decode(Uint8Array.from(atob(breatheFile),v=>v.charCodeAt(0)));document.body.style.overflow='hidden';panel.onload=()=>{let q=panel.contentDocument;if(d.still)panel.contentWindow.postMessage("reduce-motion","*");if(j===1)q.querySelector('#dur button:nth-child(2)').click();if(j===0){if(d.voice)q.getElementById('voice').click();q.getElementById('modes').children[1].click();q.getElementById('startBtn').click()}};document.body.append(panel)}
window.addEventListener('message',e=>{if(!panel||e.source!==panel.contentWindow)return;if(e.data==='complete'){record(which)}if(e.data==='back'){silence();panel.remove();panel=null;document.body.style.overflow='';if(source===3)go(3)}})
function animateMascot(){let cv=document.getElementById('garden')||document.getElementById('mini');if(!cv)return;let c=cv.getContext('2d'),big=cv.id==='garden';function frame(t){if(!cv.isConnected)return;c.setTransform(3,0,0,3,0,0);c.clearRect(0,0,360,580);if(big)front(c,t/1000,d.c,titles[d.c],d.dark);else{c.translate(41,54);c.scale(.36,.36);render(c,360,795,t/1000,false,tab===3?growth((d.days||[]).length).level:3)}if(!d.still)setTimeout(()=>requestAnimationFrame(frame),48)}document.fonts.load('18px Nuni').then(()=>frame(performance.now()))}

const paths=['M3 10L12 3L21 10V21H15V14H9V21H3Z','M12 6Q8 3 2 5V20Q8 18 12 21Q16 18 22 20V5Q16 3 12 6V21','M12 20Q3 21 2 10Q7 10 9 13M12 20Q21 21 22 10Q17 10 15 13M12 20Q4 13 12 3Q20 13 12 20Z','M5 18C5 8 18 18 18 6M5 21a3 3 0 1 1 .1 0M18 6a2.5 2.5 0 1 1 .1 0','M5 3H20V21H5ZM3 8H7M3 16H7M11 8H16M11 12H15','M21 14A9 9 0 0 1 10 3A9 9 0 1 0 21 14Z','M6 3H18V21L12 17L6 21Z','M9 6L15 12L9 18','M15 6L9 12L15 18','M6 3L20 12L6 21Z','M2 9H14C21 9 17 2 14 5M3 13H19C23 13 22 8 20 9M5 17H14C18 17 17 22 14 21','M3 14Q7 11 11 14T21 14M3 18Q7 15 11 18T21 18M7 10A5 5 0 0 1 17 10M12 1V3M3 5L5 7M21 5L19 7','M12 6C5 -1 -3 9 12 21C27 9 19 -1 12 6Z','M12 7A5 5 0 1 0 12.1 7M12 1V3M12 21V23M1 12H3M21 12H23M4 4L6 6M18 18L20 20M4 20L6 18M18 6L20 4']
function ic(i,f=false){return '<svg viewBox="0 0 24 24" fill="'+(f?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[i]+'"/></svg>'}
let storage={},memoryOnly=true
try{
  if(window.localStorage){storage=window.localStorage;memoryOnly=false}
}catch{}
const sizes=[17,18,20,22,24]
let d=loadState(storage.anBook),tab=0,timer,restore=0
const save=()=>{try{storage.anBook=JSON.stringify(d)}catch{memoryOnly=true}}
const titles=['Trí tuệ cảm xúc','Hơi thở và sự chú ý','Chánh niệm mỗi ngày','Hiểu mình sâu hơn','Làm chủ cảm xúc','Động lực từ bên trong','Lắng nghe để đồng cảm','Lãnh đạo bằng lòng từ bi','Từ mình đến thế giới']
function list(t,s,fn,i=7){return '<button class="row list" onclick="'+fn+'"><span class=fill><small>'+s+'</small><b>'+t+'</b></span>'+ic(i)+'</button>'}
function show(html,t=tab){silence();clearInterval(timer);tab=t;document.body.classList.toggle('still',d.still);document.body.classList.toggle('dark',!!d.dark);app.innerHTML='<header><button class="brand" onclick="go(0)">'+ic(2)+' An</button><div><button aria-label="Đổi nền" onclick="toggleTheme(this)">'+ic(d.dark?13:5)+'</button><button aria-label="Đã đánh dấu" onclick="go(4)">'+ic(6,d.mark.length)+'</button></div></header>'+html;nav.innerHTML=['Trang chủ','Đọc sách','Thực hành','Khu vườn','Sổ tay'].map((v,i)=>'<button class="'+(t==i?'on':'')+'" onclick="go('+i+')"><span>'+ic(i)+'</span>'+v+'</button>').join('');if(t&&app.querySelector('h1')){let h=app.querySelector('h1');h.outerHTML='<div class=intro>'+h.outerHTML+'<canvas id=mini width=246 height=312></canvas></div>'}scrollTo(0,0);animateMascot()}

function go(i){let c=d.c;
if(!i)show('<div class=home><canvas id=garden width=1050 height=1710></canvas>'+[['Thở cùng Mầm Xanh, 2 phút',0,0,350,210,'play(0,0)'],['Mục lục',240,211,110,53,'go(1)'],['Đọc tiếp '+titles[c],0,266,350,114,'read(d.c,true)'],['Tất cả bài tập',240,384,110,54,'go(2)'],...['Hơi thở','Thư giãn','Tâm từ'].map((v,k)=>[v,k*120,440,110,129,'play('+(k+1)+',0)'])].map(([v,x,y,w,h,f])=>'<button aria-label="'+v+'" onclick="'+f+'" style="top:'+y/5.7+'%;left:'+x/3.5+'%;width:'+w/3.5+'%;height:'+h/5.7+'%"></button>').join('')+'</div><div class=tip><b>Mầm nhắn bạn</b><br>'+tip+'</div><button class="chip wide" onclick="plan()">Hành trình 12 tuần ›</button>',0)
if(i===1)show(`<small>Chade-Meng Tan · Sổ học của An</small><h1>Search Inside Yourself</h1>
<p>${d.read.length}/9 chương đã đọc · ${lessons.flat().length} mục</p>
<button class="pill wide" onclick="read(${c},true)">Đọc tiếp · Chương ${c+1}</button>
<details><summary>Mở đầu · Cách dùng sách</summary>
<p>Đây là sổ học độc lập, diễn giải các chủ đề theo thứ tự chín chương. Hãy dùng song song với bản sách của bạn. Các ví dụ, thời lượng và lộ trình do An thiết kế.</p>
<p>Bắt đầu bằng sự chú ý, dùng nó để hiểu và điều chỉnh bản thân, rồi nuôi dưỡng lòng tốt trong những cuộc gặp thực tế. Bạn có thể đọc từng mục, tập bài đi kèm rồi trở về ghi một quan sát.</p>
</details>
<input class=search type=search placeholder="Tìm trong sách…" aria-label="Tìm trong sách" oninput="findText(this.value)">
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
if(i===3){show(gardenCard(),3);drawGarden(el('field'))}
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
  return {c:ints([obj?.c],9)[0]??0,mark:ints(obj?.mark,9),notes:strings(obj?.notes),done:ints(obj?.done,45),size:sizes.includes(obj?.size)?obj.size:20,read:[...new Set(ints(obj?.read,9))],days:days(obj?.days),planted,
  highlights:strings(obj?.highlights),y:Number.isFinite(obj?.y)?obj.y:0,dark:!!obj?.dark,still:!!obj?.still,voice:!!obj?.voice,bell:obj?.bell!==false,planDay:Math.min(days(obj?.days).length,84)}
}
let noticeTimer
function notify(text){
  const tip=el('layer').open?el('layer'):document.body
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
  el('results').innerHTML=v?lessons.flatMap((l,j)=>l.map(([name,...ps],k)=>norm([titles[j],name,...ps].join(' ')).includes(v)?list(name,'Chương '+(j+1),'read('+j+',false,'+k+')'):'')).join('')||'<p>Chưa có kết quả.</p>':chapters()
}
function read(j,res=false,anchor=-1){
  const y=res?d.y:0
  d.c=j;d.y=y;save()
  const parts=lessons[j]
  show(`<div class=row><button onclick="go(1)">‹ Mục lục</button>
  <button class=chip onclick="resize()">Aa</button>
  <button id=bookmark onclick="mark()">${d.mark.includes(j)?'Bỏ đánh dấu':'Đánh dấu'}</button></div>
  <small>Chương ${j+1} · ${parts.length} mục</small><h1>${titles[j]}</h1>
  <div class=flex><button class=chip onclick="narrate(lessons[d.c].flat().join('. '))">Nghe chương</button><button class=chip onclick="silence()">Dừng đọc</button></div>
  <details><summary>Trong chương này</summary>${parts.map(([name],k)=>list(name,'Mục '+(k+1),"el('part"+k+"').scrollIntoView()")).join('')}
  ${list("Thử áp dụng và luyện tập","Cuối chương","el('quiz').scrollIntoView()")}</details>
  <article id=bodytext style="font-size:${d.size}px">${parts.map(([name,...ps],k)=>`<section id="part${k}"><h2>${name}</h2>${ps.map((v,r)=>`<p id="line${k}-${r}" class="${d.highlights.includes([j,k,r].join('-'))?'highlight':''}">${v}</p>`).join('')}
  <div class=flex><button class=chip onclick="highlight(${k})">Tô sáng mục</button><button class=chip onclick="annotate(${k})">Ghi chú</button></div></section>`).join('')}</article>
  ${quiz(j)}<h2>Luyện tập cùng chương</h2>${practices.filter(p=>p.chapter===j+1).map(practiceRow).join('')}
  <button class="pill wide" id=readDone onclick="doneReading()">${d.read.includes(j)?'Đã đọc xong ✓':'Đọc xong · Nhận hạt giống'}</button>
  ${j<8?list(titles[j+1],'Chương kế tiếp','read('+(j+1)+')'):list('Khu vườn nội tâm','Về vườn','go(3)')}`,1)
  if(anchor>=0)el('part'+anchor)?.scrollIntoView()
  else scrollTo(0,y)
}
function doneReading(){
  if(d.read.includes(d.c)){go(3);return}
  d.read.push(d.c);save();el('readDone').textContent='Đã nhận hạt · Về vườn';notify('Bạn đã nhận một hạt giống.')
}
function resize(){d.size=sizes[(sizes.indexOf(d.size)+1)%sizes.length];el('bodytext').style.fontSize=d.size+'px';save()}
function mark(){
  d.mark=d.mark.includes(d.c)?d.mark.filter(v=>v!==d.c):d.mark.concat(d.c)
  el('bookmark').textContent=d.mark.includes(d.c)?'Bỏ đánh dấu':'Đánh dấu';save()
}
function highlight(k){
  const key=d.c+'-'+k+'-',on=!d.highlights.includes(key+0)
  d.highlights=d.highlights.filter(v=>!v.startsWith(key))
  lessons[d.c][k].slice(1).forEach((v,r)=>{el('line'+k+'-'+r).classList.toggle('highlight',on);if(on)d.highlights.push(key+r)})
  save()
}
function annotate(k){
  const text=prompt('Ghi chú riêng cho “'+lessons[d.c][k][0]+'”')
  if(text?.trim()){addNote('Chương '+(d.c+1)+' · '+lessons[d.c][k][0]+'\n'+text.trim());notify('Đã thêm vào sổ tay.')}
}
window.addEventListener('scroll',()=>{if(el('bodytext')&&!panel){d.y=scrollY;clearTimeout(noticeTimer);noticeTimer=setTimeout(save,180)}})
window.addEventListener('pagehide',save)
function practiceRow(p){
  return list(p.title,'Ch. '+p.chapter+' · '+p.min+' phút · '+kinds[p.kind]+(p.extra?' · An mở rộng':'')+(d.done.includes(p.id)?' ✓':''),'play('+p.id+','+tab+')',9)
}
function library(){
  show(`<h1>Thực hành</h1>
    <button class="pill wide" onclick="plan()">Lịch tập 12 tuần</button>
    <p>Hôm nay bạn cần gì?</p>
    <div class=flex>${[['Bình tâm',0],['Tập trung',13],['Đang giận',39],['Khó mở lời',35],['Sau thất bại',26],['Thấu hiểu',28],['Tự do',9]].map(([v,i])=>'<button class=chip onclick="play('+i+',2)">'+v+'</button>').join('')}</div>
    <input type=search class=search id=q aria-label="Tìm bài tập" placeholder="Tìm bài tập…" oninput="filter()">
    <div class=row><select aria-label="Chủ đề" id=kind onchange="filter()"><option value="">Mọi chủ đề</option>${Object.entries(kinds).map(([k,v])=>'<option value="'+k+'">'+v+'</option>').join('')}</select>
    <select id=lengthFilter aria-label="Thời lượng" onchange="filter()"><option value="60">Mọi thời lượng</option><option value="3">Tối đa 3 phút</option><option value="5">Tối đa 5 phút</option><option value="10">Tối đa 10 phút</option></select></div><p class=muted>Hướng dẫn do An biên soạn. Các mục “An mở rộng” là bài bổ sung. Mọi bài đều có thể bỏ qua.</p><div id=results></div>`,2)
  filter()
}
function filter(){
  const rows=practices.filter(p=>p.min<=Number(el('lengthFilter').value)&&(!el('kind').value||p.kind===el('kind').value)&&norm(p.title+' '+p.steps.join(' ')).includes(norm(el('q').value))).sort((a,b)=>a.chapter-b.chapter)
  el('results').innerHTML='<b>'+rows.length+' bài</b>'+rows.map(practiceRow).join('')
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
function addNote(text){d.notes.unshift(new Date().toLocaleString('vi-VN')+'\n'+text);save()}
function notebook(){
  show(`<h1>Sổ tay</h1>
  ${memoryOnly?'<p class=card>Máy đang chặn lưu dữ liệu. Xuất bản sao trước khi đóng trang.</p>':''}<textarea id=note maxlength=50000 placeholder="Bạn vừa nhận ra điều gì?"></textarea>
  <button class="pill wide" onclick="writeNote()">Lưu ghi chú</button>
  <p class=muted>Dữ liệu chỉ lưu ở trình duyệt này nếu được phép. Tải bản sao trước khi chuyển máy hoặc thay tệp. Bản sao chứa nhật ký dạng văn bản riêng tư.</p>
  <div class=flex><button class=chip onclick="backup()">Lưu bản sao</button><button class=chip onclick="el('file').click()">Khôi phục</button></div>
  <input hidden type=file id=file accept=".json" onchange="restoreBackup(this.files[0]);this.value='' ">
  <p><label><input type=checkbox ${d.still?'checked':''} onchange="d.still=this.checked;save();document.body.classList.toggle('still',d.still);if(!d.still)animateMascot()"> Giảm chuyển động</label></p>
  <details><summary>Đã đánh dấu · ${d.mark.length}</summary>${d.mark.map(j=>list(titles[j],'Chương '+(j+1),'read('+j+')')).join('')}</details>
  <details><summary>Đoạn tô sáng</summary>${d.highlights.map(v=>{let [j,k,r]=v.split('-').map(Number);return lessons[j]?.[k]?.[r+1]?list(lessons[j][k][r+1],'Chương '+(j+1)+' · '+lessons[j][k][0],'read('+j+',false,'+k+')'):''}).join('')}</details>
  <details><summary>Lịch sử · ${d.done.length} buổi</summary><p>${d.days.length} ngày tập</p>${d.done.slice().reverse().map(j=>list(practices[j].title,'Tập lại','play('+j+',4)')).join('')}</details>
  <h2>Nhật ký</h2>${d.notes.map((n,i)=>'<div class="card note">'+esc(n)+'<br><button class=chip onclick="deleteNote('+i+')">Xóa</button></div>').join('')||'<p>Chưa có ghi chú.</p>'}`,4)
}
function writeNote(){if(el('note').value.trim()){addNote(el('note').value.trim());notebook()}}
function deleteNote(i){if(confirm('Xóa ghi chú này?')){d.notes.splice(i,1);save();notebook()}}
function backupText(){return JSON.stringify({version:1,an:d})}
function backup(){
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([backupText()],{type:'application/json'}))
  a.download='An-so-tay.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
async function restoreBackup(file){
  if(!file)return
  try{
    const x=JSON.parse(await file.text())
    if(x.version!==1||!Array.isArray(x.an?.notes)||!Array.isArray(x.an?.done)
      ||x.an.notes.some(v=>typeof v!=='string')
      ||x.an.done.some(v=>!Number.isInteger(v)||!practices[v]))throw Error()
    const next=loadState(JSON.stringify(x.an))
    if(confirm('Thay dữ liệu hiện tại bằng bản sao chứa '+next.notes.length+' ghi chú?')){d=next;selected=0;save();notebook()}
  }catch{notify('Không đọc được bản sao An.')}
}
el('layer').oncancel=e=>{e.preventDefault();exitSession()}
go(0)

function toggleTheme(btn){
  d.dark=!d.dark;save()
  document.body.classList.toggle('dark',d.dark)
  btn.innerHTML=ic(d.dark?13:5)
  if(tab===3||tab===0)go(tab)
}
