let listening=null
function readerIcon(type){
  const p={listen:'M3 15v-3a9 9 0 0 1 18 0v3M3 13h4v8H5a2 2 0 0 1-2-2zm18 0h-4v8h2a2 2 0 0 0 2-2z',share:'M12 16V3m-5 5 5-5 5 5M5 11H3v10h18V11h-2',pause:'M8 5v14M16 5v14',stop:'M5 5h14v14H5Z',play:'M6 4v16l14-8Z',next:'M5 4v16l11-8ZM19 4v16'}
  return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><path d="${p[type]}"/></svg>`
}
function publicText(c){
  const extra=wisdomIndex.get(c.id)
  const content=[c.title,c.body,c.story,c.parts?.join(' '),extra?.passage,c.meaning,c.comment||extra?.comment,c.question||extra?.question,c.action]
  return [...new Set(content.filter(x=>typeof x==='string'&&x.trim()))].join('\n')
}
function listenPanel(){
  if(listening)return
  vietnameseVoice()
  sheet('Nghe cùng An',`<p>An đọc bài đang xem rồi tự chuyển bài. Khi bạn rời An hoặc khóa màn hình, giọng đọc sẽ tạm dừng.</p>
    <label class=listenSelect>Hẹn giờ tắt<select id=listenTime>${[5,10,15].map(n=>`<option value="${n}">${n} phút</option>`).join('')}</select></label>
    <label class=listenSelect>Tốc độ<select id=listenSpeed>${[.72,.85,1].map((n,i)=>`<option value="${n}" ${n===d.rate?'selected':''}>${['Chậm','Êm dịu','Vừa'][i]}</option>`).join('')}</select></label>
    <label class=listenSelect>Âm nền<select id=listenSound>${habitats.map((name,i)=>`<option value="${i}" ${d.ambience===i?'selected':''}>${name}</option>`).join('')}</select></label>
    <small id=listenError role=status>Giọng đọc tiếng Việt phụ thuộc vào trình duyệt và thiết bị. An chỉ đọc nội dung công khai.</small>
    <button class="wide pill" onclick="startListening()">${readerIcon('listen')} Bắt đầu nghe</button>`)
}
function speechParts(text){
  const chunks=[]
  for(const sentence of text.split(/(?<=[.!?…])\s+|\n/u)){
    let bit=''
    for(const word of sentence.trim().split(/\s+/)){
      if(bit.length+word.length>155&&bit){chunks.push(bit);bit=''}
      bit=(bit+' '+word).trim()
    }
    if(bit)chunks.push(bit)
  }
  return chunks
}
function startListening(){
  const engine=window.speechSynthesis
  if(!engine||!window.SpeechSynthesisUtterance){
    el('listenError').textContent='Máy này chưa hỗ trợ giọng đọc. Thử mở An trong Chrome hoặc Safari.'
    return
  }
  const minutes=Number(el('listenTime').value),tone=Number(el('listenSound').value),speed=Number(el('listenSpeed').value)
  if(![5,10,15].includes(minutes))return
  const status=el('listenError')
  status.textContent='Đang tìm giọng tiếng Việt…'
  withVietnameseVoice(voice=>{
    if(!el('sheet').open||el('listenError')!==status||document.hidden)return
    if(!voice){
      status.textContent='Chưa có giọng Việt để đọc bài. Hãy thêm giọng tiếng Việt trên máy rồi thử lại. Các bài thiền có sẵn lời dẫn riêng.'
      return
    }
    beginListening(minutes,tone,speed,voice)
  })
}
function beginListening(minutes,tone,speed,voice){
  closeSheet()
  stopNature();silence()
  const l=listening={until:Date.now()+minutes*60000,tone,speed,voice,index:0}
  startNature(tone)
  l.timer=setInterval(()=>{
    if(Date.now()>=l.until)stopListening('Đã hết giờ nghe')
    else drawPlayer()
  },1000)
  listenToCard()
}
function drawPlayer(){
  const l=listening,bar=el('audioDock')
  if(!l||!bar)return
  const secs=Math.max(0,Math.ceil((l.until-Date.now())/1000))
  const clock=Math.floor(secs/60)+':'+String(secs%60).padStart(2,'0')
  bar.hidden=false
  const stamp=String(!!l.paused)
  if(bar.dataset.paused!==stamp){
    bar.dataset.paused=stamp
    bar.innerHTML=`<button aria-label="${l.paused?'Nghe tiếp':'Tạm dừng đọc'}" onclick="toggleListening()">${readerIcon(l.paused?'play':'pause')}</button>
    <span></span><button aria-label="Nghe bài kế" onclick="nextListening()">${readerIcon('next')}</button>
    <button aria-label="Dừng nghe" onclick="stopListening()">${readerIcon('stop')}</button>`
  }
  bar.querySelector('span').textContent=clock
}
function stopListening(message){
  const l=listening
  if(!l)return
  listening=null
  clearInterval(l.timer);clearTimeout(l.delay)
  l.token=null
  silence();stopNature()
  if(el('audioDock'))el('audioDock').hidden=true
  if(message)notify(message)
}
function toggleListening(){
  const l=listening
  if(!l)return
  if(l.paused){
    if(Date.now()>=l.until)return stopListening('Đã hết giờ nghe')
    l.paused=false;startNature(l.tone);speakPart()
  }else{
    l.paused=true;l.token=null;clearTimeout(l.delay);silence();stopNature()
  }
  drawPlayer()
}
function listenToCard(){
  const l=listening
  if(!l)return
  clearTimeout(l.delay);l.token=null;silence()
  l.id=trail[place];l.chunks=speechParts(publicText(feedCards.get(l.id)));l.index=0
  drawPlayer()
  if(!l.paused)speakPart()
}
function speakPart(){
  const l=listening
  if(!l||l.paused)return
  if(Date.now()>=l.until)return stopListening('Đã hết giờ nghe')
  if(l.index>=l.chunks.length){l.delay=setTimeout(nextListening,2300);return}
  const u=new window.SpeechSynthesisUtterance(l.chunks[l.index])
  l.token=u;u.lang='vi-VN';u.rate=l.speed
  u.voice=l.voice
  u.onend=()=>{
    if(l!==listening||l.token!==u||l.paused)return
    l.index++
    l.delay=setTimeout(speakPart,350)
  }
  u.onerror=()=>{if(l===listening&&l.token===u)stopListening('Không phát được giọng Việt. Hãy kiểm tra cài đặt giọng đọc của máy.')}
  try{window.speechSynthesis.speak(u)}catch{u.onerror()}
}
function nextListening(){
  if(!listening)return
  if(document.hidden||document.querySelector('dialog[open]'))return stopListening()
  if(place===trail.length-1)return stopListening('Đã nghe hết mục này.')
  const root=el('stream')
  root.scrollTop=root.children[place+1].offsetTop
  root.onscroll()
}
document.addEventListener('visibilitychange',()=>{
  if(document.hidden&&listening&&!listening.paused)toggleListening()
  else if(listening&&Date.now()>=listening.until)stopListening()
})
