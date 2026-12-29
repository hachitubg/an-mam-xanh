const breatheFile='__BREATH__'
let panel,source,which,breathMood
function breathe(j,from,mood,quick){stopNature();resetBreak();if(d.ambience||d.bell||d.voice)prepareGuide();breathMood=mood;source=from;which=j;panel=document.createElement('iframe');panel.title='Thở cùng Mầm Xanh';panel.allowFullscreen=true;panel.srcdoc=new TextDecoder().decode(Uint8Array.from(atob(breatheFile),v=>v.charCodeAt(0)));document.body.style.overflow='hidden';panel.onload=()=>{let q=panel.contentDocument;panel.contentWindow.setBreathGuide(j,practices[j].steps);if(d.still)panel.contentWindow.postMessage("reduce-motion","*");if(j===1)q.querySelector('#dur button:nth-child(2)').click();panel.contentWindow.configureSound?.(d.voice);if(j===0){q.getElementById('modes').children[1].click();if(quick)panel.contentWindow.quickBreath(quick);q.getElementById('startBtn').click()}};document.body.append(panel)}
window.addEventListener('message',e=>{
  if(!panel||e.source!==panel.contentWindow||!['complete','back'].includes(e.data))return
  const seconds=panel.contentWindow?.breathDuration?.()||practices[which].min*60
  if(el('sheet').open)closeSheet()
  silence();stopNature();panel.remove();panel=null;document.body.style.overflow=''
  if(e.data==='complete'){
    session={seconds,express:seconds<=60,p:practices[which],from:source,mood:breathMood,answers:[],running:false,finished:false}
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
restoreOpen()
restoreEdition()
restoreDiscovery()
const sizes=[17,18,20,22,24]
let d=guestState(),tab=0,timer
const save=persist
const titles=['Trí tuệ cảm xúc','Hơi thở và sự chú ý','Chánh niệm mỗi ngày','Hiểu mình sâu hơn','Làm chủ cảm xúc','Động lực từ bên trong','Lắng nghe để đồng cảm','Lãnh đạo bằng lòng từ bi','Từ mình đến thế giới']
function list(t,s,fn,i=7){
  return `<button class="row list" onclick="${fn}"><span class=fill><small>${s}</small><b>${t}</b></span>${ic(i)}</button>`
}
paths.push('M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM16 8l-2.4 5.6L8 16l2.4-5.6Z',
'M12 22V11Q1 12 2 4Q11 3 12 11M12 14Q12 4 22 3Q23 13 12 14',
'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM8 14q4 5 8 0M9 9v1m6-1v1')
paths.push('M4 12C4 8 6 5 10 4M4 12h6v7H4ZM14 12C14 8 16 5 20 4M14 12h6v7h-6Z')
const tabs=[[0,14,'Khám phá'],[2,2,'Thiền'],[4,4,'Sổ tay']]
function show(html,t=tab){
  if(tab===0&&t!==0){stopNature();resetBreak()}
  stopListening();document.body.classList.toggle('quietRead',false);silence();clearInterval(timer);tab=t
  document.body.classList.toggle('still',d.still)
  document.body.classList.toggle('dark',!!d.dark)
  document.body.classList.toggle('discover',t===0)
  const theme=t===0?'<button class=round id=lightBtn onclick="lightSettings()" aria-label="Không gian"></button>':`<button class=round aria-label="Đổi nền" onclick="toggleTheme(this)">${ic(d.dark?13:5)}</button>`
  const mood=`<button class=moodEntry aria-label="Hôm nay bạn thấy thế nào?" onclick="quickCare()">${feeling<0?ic(16):moodIcon(feeling)}<span>Hôm nay bạn thế nào?</span></button>`
  app.innerHTML=`<header><button class=brand ${t===0?'onclick="todaySheet()" aria-label="An · Hôm nay" title="Hôm nay"'+(dueReviews().length?' data-due':''):'onclick="go(0)" aria-label="An"'}><span>${ic(15)}</span>An</button><div>${t===0?mood:t===2?soundButton():t===4?'<button class=round aria-label="Tài khoản" onclick="showAccount()"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="8" r="4"/><path d="M4 21v-1a8 6 0 0 1 16 0v1"/></svg></button>':''}${theme}</div></header>`+html
  nav.innerHTML=tabs.map(([i,icon,name])=>`<button ${t===i?'aria-current="page" class=on':''} onclick="go(${i})">${ic(icon)}${name}</button>`).join('')
  scrollTo(0,0)
  updateLight()
  if(!t)mountTrail()
}
function leaveNote(){
  return !account||tab!==4||!el('note')?.value?.trim()||confirm('Rời trang và bỏ dòng đang viết?')
}
function go(i){
  if(i===tab&&i===4&&el('note')?.isConnected){scrollTo(0,0);return}
  if(!leaveNote())return
  if(i===4&&!account)return requireAccount('Sổ tay của bạn',()=>go(4))
  if(i===4)return notebook()
  if(i===2)return library()
  show(homePage(),0)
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
  return {trash:activeBin(obj?.trash),interests:[...new Set(strings(obj?.interests).filter(k=>Object.hasOwn(libraryTopics,k)||Object.hasOwn(modes,k)))],reviews:restoredReviews(obj),letters:cleanLetters(obj?.letters),lightMode:Number.isInteger(obj?.lightMode)&&obj.lightMode>=0&&obj.lightMode<5?obj.lightMode:-1,noBreak:!!obj?.noBreak,...extraState(obj),...Object.fromEntries(storeKeys.map(key=>[key,[...new Set(strings(obj?.[key]).filter(id=>(feedCards.has(id)||openID(id)||isDailyKey(id))&&id!=='pause'))]])),c:ints([obj?.c],9)[0]??0,mark:ints(obj?.mark,9),notes:strings(obj?.notes),pinned:[...new Set(ints(obj?.pinned,strings(obj?.notes).length))],done:ints(obj?.done,allSessions.length),size:sizes.includes(obj?.size)?obj.size:20,read:[...new Set(ints(obj?.read,9))],days:days(obj?.days),planted,
  highlights:strings(obj?.highlights),y:Number.isFinite(obj?.y)?obj.y:0,dark:!!obj?.dark,still:!!obj?.still,voice:!!obj?.voice,bell:obj?.bell!==false,planDay:Math.min(days(obj?.days).length,84)}
}
let noticeTimer
function notify(text){
  const tip=el('sheet').open?el('sheet'):el('layer').open?el('layer'):document.body
  const msg=document.createElement('div')
  msg.className='toast';msg.setAttribute('role','status');msg.textContent=text;tip.append(msg)
  setTimeout(()=>msg.remove(),3300)
}
function norm(v){return v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d').trim()}
function practiceRow(p,from=2){
  return `<button class="practice row" onclick="play(${p.id},${from})">
    <span class=play>${ic(9,true)}</span>
    <span class=fill><b>${p.title}</b><small>${p.art?"Tương tác":kinds[p.kind]}${p.extra?' · Mở rộng':''}${d.done.includes(p.id)?' · Đã tập':''}</small></span>
    <span class=time>${durationOf(p)}</span></button>`
}
function library(){
  show(`${practiceHome()}
    <div class=heading><h2>Thiền tương tác</h2><button onclick="quickCare()">Theo cảm xúc</button></div>
    <div class=visualGrid>${shortScenes.map(sceneCard).join('')}</div>
    <h2>Chọn bài tập</h2>
    <div class=featured>${featured.map((id,n)=>{
      const p=practices[id]
      return `<button class="sessionCard" onclick="play(${id},2,-1,true)"><span class=coverArt style="background-position:${n%3*50}% ${n<3?0:100}%" aria-hidden=true></span>
      <span class=title><b>${intentions[n]}</b><span>${p.title}</span><small>${durationOf(p)}</small></span></button>`
    }).join('')}</div>
    <details class=morePractice><summary>Tìm trong ${allSessions.length} bài tập</summary>
    <input type=search class=search id=q aria-label="Tìm bài tập" placeholder="Tên bài hoặc cảm xúc…" oninput="filter()">
    <div class=filters><select aria-label="Chủ đề" id=kind onchange="filter()"><option value="">Mọi chủ đề</option><option value="scene">Tương tác</option>${Object.entries(kinds).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select>
    <select id=lengthFilter aria-label="Thời lượng" onchange="filter()"><option value="60">Mọi thời lượng</option><option value="1">Tối đa 1 phút</option><option value="3">Tối đa 3 phút</option><option value="5">Tối đa 5 phút</option><option value="10">Tối đa 10 phút</option></select></div>
    <div id=results></div></details>
    <p class=muted>Các bài tập dựa trên chủ đề của <i>Search Inside Yourself</i>. Những bài có nhãn “Mở rộng” do An thiết kế thêm.</p>`,2)
  filter()
}
function filter(){
  const kind=el('kind').value,query=el('q').value,minutes=Number(el('lengthFilter').value)
  const candidates=allSessions.filter(p=>(space().lengths[p.id]||p.min)<=minutes&&
    (!kind||(p.art?'scene':p.kind)===kind))
    .sort((a,b)=>(a.chapter||0)-(b.chapter||0))
  const rows=findPractices(query,candidates)
  el('results').innerHTML=`<p class=count role=status>${rows.length?rows.length+' bài tập':'Chưa tìm thấy bài phù hợp. Bạn thử đổi bộ lọc nhé.'}</p>`+rows.map(p=>practiceRow(p)).join('')
}

function plan(){
  if(!leaveNote())return
  const day=Math.min(83,d.days.length-Number(d.days.includes(dayKey())))
  show('<h1>12 tuần cùng Mầm</h1><p>Mỗi ngày thực hành đưa bạn đi thêm một ngày. Các gợi ý có thể đổi hoặc lặp tùy ý.</p>'+
    (d.days.length>=84?'<p>Đã đi qua 84 ngày. Bạn có thể tập lại bất kỳ tuần nào.</p>':'')+
    weeks.map(([title,...ids],k)=>`<details ${Math.floor(day/7)===k?'open':''}><summary>Tuần ${k+1} · ${title}</summary>${Array.from({length:7},(_,i)=>{
      let p=practices[ids[i%ids.length]],n=k*7+i
      return list(p.title,'Ngày '+(n+1)+' · '+p.min+' phút'+(n===day&&n<d.days.length?' · Đã tập':n<d.days.length?' · Đã qua':n===day?' · Hôm nay':''),'play('+p.id+',2)')
    }).join('')}</details>`).join(''),2)
}
function oldClips(){
  const ids=new Set(d.highlights.map(k=>'l'+k.split('-').slice(0,2).join('-')))
  for(const j of d.mark)lessons[j].forEach((_,k)=>ids.add('l'+j+'-'+k))
  const items=[...ids].filter(id=>feedCards.has(id))
  return items.length?`<details><summary>Đoạn đã đánh dấu trước đây · ${items.length}</summary>${items.map(id=>list(esc(feedCards.get(id).title),'An',`openSaved('${id}')`)).join('')}</details>`:''
}
function notebook(){
  if(!account)return go(4)
  show(`${bookHome()}
  ${legacyPanel()}
  ${oldClips()}
  <div class=binSlot>${binButton()}</div>
  <details><summary>Hoạt động thiền</summary>${dayCard()}
    <button class="outline wide" onclick="plan()">Lịch tập 12 tuần</button>
    <p>${d.done.length} buổi · ${d.days.length} ngày tập</p>${d.done.slice().reverse().map(j=>list(allSessions[j].title,'Tập lại','play('+j+',4)')).join('')}</details>
  <details><summary>Tài khoản và sao lưu</summary>${statusBar()}
  <p>Đăng nhập cùng tài khoản Google để xem dữ liệu đã đồng bộ. Bản sao chứa nhật ký riêng tư.</p>
  <div class=flex><button class=chip onclick="backup()">Lưu bản sao</button><button class=chip onclick="el('file').click()">Khôi phục</button></div>
  <input hidden type=file id=file accept=".json" onchange="restoreBackup(this.files[0]);this.value='' ">
  <p><label><input type=checkbox ${d.still?'checked':''} onchange="d.still=this.checked;save();document.body.classList.toggle('still',d.still)"> Giảm chuyển động</label></p></details>`,4)
}
function backupText(){if(!account)return '';return JSON.stringify({version:1,an:{...d,trash:activeBin(d.trash)}})}
function backup(){
  if(!account)return
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([backupText()],{type:'application/json'}))
  a.download='An-so-tay.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
async function restoreBackup(file){
  if(!file||!account)return
  if(account.mailDraft||account.draft||el('note')?.value.trim()){notify('Hãy lưu dòng bạn đang viết trước khi khôi phục.');return}
  const owner=account
  try{
    const x=JSON.parse(await file.text())
    if(x.version!==1||!Array.isArray(x.an?.notes)||!Array.isArray(x.an?.done)
      ||(x.an.letters!==undefined&&(!Array.isArray(x.an.letters)||cleanLetters(x.an.letters).length!==x.an.letters.length))
      ||x.an.notes.some(v=>typeof v!=='string')
      ||x.an.done.some(v=>!Number.isInteger(v)||!allSessions[v]))throw Error()
    const next=loadState(JSON.stringify(x.an))
    if(account===owner&&confirm('Thay dữ liệu của '+owner.email+' trên Firebase bằng bản sao chứa '+next.notes.length+' ghi chú?')){d=next;save();notebook()}
  }catch{notify('Không đọc được bản sao An.')}
}
el('sheet').oncancel=e=>{if(el('shareView')){e.preventDefault();hideShare()}}
el('layer').oncancel=e=>{e.preventDefault();exitSession()}
go(location.hash==='#thien'?2:0)
window.addEventListener('hashchange',()=>{
  if(location.hash==='#thien'&&tab!==2&&!session&&!panel&&!document.querySelector?.('dialog[open]'))go(2)
})
firstVisit()
bootstrapAccount()
if(location.protocol==='https:'&&location.hostname){
  refreshEdition()
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshEdition()})
  window.addEventListener('online',()=>refreshEdition())
}

function toggleTheme(btn){
  d.dark=!d.dark;save()
  document.body.classList.toggle('dark',d.dark)
  btn.innerHTML=ic(d.dark?13:5)
  if(tab===0)go(0)
}
