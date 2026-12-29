// Only explicit pins and layout preferences stay on the device. No mood or written response.
const pauses=[
  [0,30,'Thở','Một hơi thở tự nhiên'],
  [47,60,'Tập trung','Một ngọn nến'],
  [45,180,'Buông nhẹ','Lá trôi trên suối'],
  [2,300,'Thả lỏng','Quét cơ thể']
]
const spaceKey='anPracticeSpace1'
let practiceSpace
function readSpace(){
  let stored
  try{stored=JSON.parse(storage[spaceKey])}catch{}
  const pins=Array.isArray(stored?.pins)?[...new Set(stored.pins.filter(id=>Number.isInteger(id)&&allSessions[id]))].slice(0,6):[]
  const lengths={}
  for(const p of practices){
    const n=stored?.lengths?.[p.id]
    if(p.id>1&&[2,3,5,10,15,30,60,p.min].includes(n))lengths[p.id]=n
  }
  return {pins,lengths,wide:stored?.wide===true}
}
function space(){return practiceSpace??=readSpace()}
function saveSpace(){
  try{storage[spaceKey]=JSON.stringify(space());if(memoryOnly)throw Error()}
  catch{notify('Lựa chọn chỉ giữ đến khi bạn tải lại trang.')}
}
function practiceHome(){
  return `<div class="row practiceTop"><h1>Thiền</h1>
    <button class=managePins onclick="pinPicker()">${bookGlyph('pin')} Ghim bài</button></div>
    <section class=retreat style="--retreat:url('${villageImages[3]}')">
      <div class=retreatSky><h2>Bạn có bao lâu?</h2><p>Chọn một khoảng nghỉ<br>để bắt đầu ngay.</p></div>
      <div class=minuteRow>${pauses.map(([id,sec,label,title],i)=>`<button aria-label="${label} ${timeLabel(sec)} · ${title}" onclick="takePause(${i})">
        <b>${timeLabel(sec)}</b><span>${label}</span></button>`).join('')}</div>
    </section><div id=pinSpace>${pinnedButtons()}</div>`
}
function takePause(i){
  if(session||panel||!pauses[i])return
  const [id,sec]=pauses[i]
  if(!id)return breathe(0,tab,-1,sec)
  if(id>=45)startScene(id,-1,sec)
  else{
    play(id,tab,-1)
    session.minutes=sec/60
    session.express=true
    begin()
  }
}
function durationOf(p){
  if(p.art)return timeLabel(p.seconds)
  if(p.id===1)return 'Chọn nhịp thở'
  return timeLabel((space().lengths[p.id]||p.min)*60)
}
function pinnedButtons(){
  const {pins}=space()
  if(!pins.length)return ''
  return `<div class=pinStrip aria-label="Bài đã ghim">${pins.map(id=>`<button onclick="openPin(${id})">${ic(9,true)}<span>${allSessions[id].title}<small>${durationOf(allSessions[id])}</small></span></button>`).join('')}</div>`
}
function openPin(id){
  if(!space().pins.includes(id)||session||panel)return
  play(id,tab,-1)
  if(id>=2&&id<45&&!session.manual)begin()
}
function pinPicker(){
  sheet('Ghim bài trên máy này',`<small>Chọn tối đa 6 bài để mở nhanh. Người dùng chung trình duyệt có thể thấy các bài đã ghim.</small>
    <div class=pinSearch><input class=search type=search id=pinQuery aria-label="Tìm bài để ghim" placeholder="Tên bài hoặc cảm xúc…" oninput="showPinList()">
    <div class=row><small id=pinTotal role=status></small><button class=chip onclick="closeSheet()">Xong</button></div></div>
    <div id=pinList></div>`)
  showPinList()
}
function showPinList(){
  const rows=findPractices(el('pinQuery').value)
  const pinned=space().pins
  el('pinTotal').textContent=`Đã ghim ${pinned.length} / 6`
  el('pinList').innerHTML=rows.map(p=>`<button class="row pinRow" aria-pressed="${pinned.includes(p.id)}" onclick="flipPin(${p.id},this)">
    <span class=fill><b>${p.title}</b><small>${durationOf(p)}</small></span>${bookGlyph('pin')}</button>`).join('')||'<p>Thử tìm theo một từ khác nhé.</p>'
}
function flipPin(id,btn){
  if(!Number.isInteger(id)||!allSessions[id])return
  const pins=space().pins,i=pins.indexOf(id)
  if(i>=0)pins.splice(i,1)
  else if(pins.length<6)pins.push(id)
  else {notify('Bạn có thể bỏ ghim một bài để thêm bài mới.');return}
  saveSpace()
  btn.setAttribute('aria-pressed',i<0)
  el('pinTotal').textContent=`Đã ghim ${pins.length} / 6`
  el('pinSpace').innerHTML=pinnedButtons()
}
function findPractices(query,candidates=allSessions){
  const phrase=norm(query||'').replace(/\s+/g,' ')
  if(!phrase)return candidates
  const terms=phrase.split(' ')
  return candidates.map(p=>({p,rank:practiceRank(p,phrase,terms)}))
    .filter(r=>r.rank>0).sort((a,b)=>b.rank-a.rank).map(r=>r.p)
}
function practiceRank(p,phrase,terms){
  const title=norm(p.title)
  if(title===phrase)return 6
  if(title.includes(phrase))return 5
  if(terms.every(t=>title.includes(t)))return 4
  const labels=rapidChoices.filter(row=>row[2]===p.id).map(row=>row[0])
  moods.forEach(([name,a,b])=>{if(p.id===a||p.id===b)labels.push(name)})
  if(labels.some(label=>norm(label)===phrase))return 3
  const words=norm([p.title,p.goal,p.art?'tương tác':kinds[p.kind],...labels,...p.steps,
    p.id===6?'phát hiện sự xao nhãng mất tập trung':'',p.id===47?'tập trung':''].join(' '))
  if(words.includes(phrase))return 2
  return terms.every(x=>words.includes(x))?1:0
}

// Within the dialog, keep the exercise and its interaction visible as controls fade.
let spaceTimer
function spaceButton(){
  const wide=space().wide
  return `<button id=expandSpace class=round onclick="toggleSpace()" aria-pressed="${wide}" aria-label="${wide?'Thu nhỏ':'Toàn màn hình'}">
    <svg viewBox="0 0 24 24" aria-hidden=true fill=none stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="${wide?'M9 3v6H3m12-6v6h6M9 21v-6H3m12 6v-6h6':'M3 9V3h6M15 3h6v6M3 15v6h6m6 0h6v-6'}"/></svg></button>`
}
function sessionTop(){
  return `<div class="row practiceBar"><button class=back onclick="exitSession()">${ic(8)} Rời bài</button>
    <div>${soundButton()}<button id=spokenBtn class=chip onclick="toggleVoice()">${d.voice?'Tắt lời dẫn':'Bật lời dẫn'}</button>${spaceButton()}</div></div>`
}
function toggleSpace(){
  if(!session||session.finished)return
  space().wide=!space().wide
  saveSpace()
  el('expandSpace').outerHTML=spaceButton()
  el('expandSpace').focus({preventScroll:true})
  applySpace()
  if(space().wide&&!session.manual)notify('Chạm vào khoảng trống để hiện các nút.')
}
function applySpace(){
  const layer=el('layer')
  layer.classList.toggle('spacious',space().wide)
  layer.onclick=layer.onkeydown=layer.onpointermove=revealSpace
  revealSpace()
}
function revealSpace(){
  clearTimeout(spaceTimer)
  el('layer').classList.toggle('resting',false)
  const s=session
  if(!space().wide||!s?.running||s.manual||s.help||s.finished)return
  spaceTimer=setTimeout(()=>{
    const layer=el('layer')
    if(s===session&&s.running&&!s.help&&!s.finished&&!layer.querySelector('input:focus,textarea:focus,button:focus-visible'))layer.classList.toggle('resting',true)
  },4900)
}
function leaveSpace(){
  clearTimeout(spaceTimer)
  const layer=el('layer')
  layer.onclick=layer.onkeydown=layer.onpointermove=null
  layer.classList.toggle('spacious',false)
  layer.classList.toggle('resting',false)
}
function settle(){
  if(!session?.finished)return
  exitSession()
  if(session)return
  sheet('Một khoảng lặng',`<div class=leavePainting style="--retreat:url('${villageImages[0]}')"></div>
    <section class=settled><h3>Mình dừng ở đây nhé.</h3>
    <p>Bạn có thể đặt máy xuống và trở lại với điều mình muốn làm.</p>
    <button class="outline wide" onclick="closeSheet()">Quay lại An</button></section>`)
}
function readyButton(s){
  if(!s.express)return ''
  return '<button class="pill wide readyButton" onclick="settle()">Mình sẵn sàng rồi</button>'
}
