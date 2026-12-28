const kinds={breath:'Hơi thở',focus:'Tập trung',free:'Tự do',cloud:'Quan sát',body:'Cơ thể',walk:'Bước chân',heart:'Tâm từ',steps:'Từng bước',write:'Trang viết',pair:'Hai người'}
let session=null, soundContext, lease, speaking=0
function silence(){
  speaking++
  window.speechSynthesis?.cancel()
}
function voiceNotice(msg){
  if(el('sheet').open&&el('soundInfo'))el('soundInfo').textContent=msg
  else notify(msg)
}
function narrate(text){
  silence()
  if(!window.speechSynthesis){voiceNotice('Trình duyệt chưa có giọng đọc. Bạn có thể đọc trên màn hình.');return}
  const seq=speaking
  const sentences=text.match(/[^.!?\n]+[.!?]?/g)||[]
  function next(){
    if(seq!==speaking||!sentences.length)return
    const voice=new SpeechSynthesisUtterance(sentences.shift())
    voice.lang='vi-VN';voice.rate=d.rate
    voice.voice=speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith('vi'))||null
    voice.onend=next
    voice.onerror=()=>{if(seq===speaking)voiceNotice('Không đọc được. Kiểm tra giọng tiếng Việt trên máy.')}
    speechSynthesis.speak(voice)
  }
  next()
}
function bell(){
  if(!d.bell)return
  try{
    audioEngine()
    for(const frequency of [392,784,1178]){
      let osc=soundContext.createOscillator(),gain=soundContext.createGain(),t=soundContext.currentTime
      osc.frequency.value=frequency;osc.connect(gain).connect(soundContext.destination)
      gain.gain.setValueAtTime(.0001,t);gain.gain.linearRampToValueAtTime(.085*392/frequency,t+.035);gain.gain.exponentialRampToValueAtTime(.0001,t+3)
      osc.start(t);osc.stop(t+3)
    }
  }catch{notify('Không phát được chuông trên thiết bị này.')}
}
function previewStep(i){
  const p=session.p
  const preview=el('previewCue')
  preview.innerHTML=guideArt(p.id,i)+`<b>${cueTitle(p.id,i)}</b><p>${p.steps[i]}</p>`
  el('previewSteps').querySelectorAll('button').forEach((b,n)=>b.setAttribute('aria-pressed',n===i))
}
function showLayer(){
  const layer=el('layer')
  if(!layer.open)layer.showModal()
  layer.scrollTop=0
  return layer
}
function play(j,from,mood,preview=false){
  silence()
  if(j>=45)return startScene(j,mood)
  if(j===1||j===0&&!preview)return breathe(j,from,mood)
  const p=practices[j]
  const manual=['pair','write','steps'].includes(p.kind)
  session={p,from,mood,cuts:stepTimes(p),i:0,minutes:p.min,manual,answers:[],running:false,ms:0,finished:false}
  const layer=showLayer()
  layer.classList.toggle('paused',false)
  layer.innerHTML=`<button class=back onclick="exitSession()">${ic(8)} Trở về</button>
  <div class=center><small class=eyebrow>${kinds[p.kind]}</small>
  <h2>${p.title}</h2>${guideArt(p.id,0)}</div>
  <aside class=hint><b>Bạn sẽ tập điều gì?</b><p>${p.goal}</p></aside>
  <p>${p.kind==='pair'?'Hai bạn có thể chọn một chủ đề nhẹ và hẹn nhau dừng khi cần. Nếu tập một mình, bạn có thể viết lần lượt từ hai góc nhìn.':p.kind==='walk'?'Chọn lối đi an toàn, mở mắt và nhìn đường. Bạn có thể bật lời dẫn trước khi đi và chỉ chạm màn hình khi đã đứng yên.':'Tìm một chỗ thoải mái. Bạn cứ mở mắt nếu thích, bỏ qua bước nào thấy khó hoặc dừng khi cần.'}</p>
  <details class=previewPanel ontoggle="if(this.open&&this.isConnected)this.scrollIntoView({block:'start',behavior:'instant'})"><summary>Xem trước ${p.steps.length} bước</summary>
    <div id=previewSteps>${p.steps.map((_,i)=>`<button class=chip aria-label="Xem bước ${i+1}" aria-pressed="${i===0}" onclick="previewStep(${i})">${i+1}</button>`).join('')}</div>
    <div id=previewCue aria-live=polite>${guideArt(p.id,0)}<b>${cueTitle(p.id,0)}</b><p>${p.steps[0]}</p></div>
  </details>
  ${j===0?'<p class=muted>2 phút · Thở theo nhịp của bạn. Không cần cố theo chuyển động của hình.</p>':manual?`<p class=muted>Gợi ý khoảng ${p.min} phút. Bạn tự chuyển từng bước khi đã sẵn sàng.</p>`:
    `<h3>Thời lượng</h3><div class=flex>${[...new Set([2,5,p.min,10,15,30,60])].sort((a,b)=>a-b).map(n=>`<button class="chip duration ${p.min===n?'sel':''}" aria-pressed="${p.min===n}" onclick="chooseTime(this,${n})">${n}′</button>`).join('')}</div>`}
  <button class="outline wide" onclick="soundSheet()">${soundIcon()} Âm nền · <span data-sound-title>${habitats[d.ambience]}</span></button>
  <div class=settings>
    <label><input id=voiceSetting type=checkbox ${d.voice?'checked':''} onchange="d.voice=this.checked;save()"> Lời dẫn tiếng Việt</label>
    <label><input id=ringSetting type=checkbox ${d.bell?'checked':''} onchange="d.bell=this.checked;save()"> Chuông đầu và cuối buổi</label>
  </div>
  <footer class=actions><button class="pill wide" onclick="begin()">${ic(9,true)} Bắt đầu</button></footer>`
}
function chooseTime(btn,n){
  session.minutes=n
  document.querySelectorAll('.duration').forEach(b=>{b.classList.toggle('sel',b===btn);b.setAttribute('aria-pressed',b===btn)})
}
async function awake(){
  const s=session
  try{
    const l=await navigator.wakeLock.request('screen')
    if(s!==session||!s.running)l.release()
    else lease=l
  }catch{}
}
function begin(){
  resetBreak();stopNature()
  const s=session
  if(s.p.id===0){
    el('layer').close();el('layer').innerHTML='';session=null
    return breathe(0,s.from,s.mood)
  }
  s.total=s.minutes*60000;s.running=true;s.start=performance.now()
  s.started=s.start;s.activeMs=0;startNature();bell();awake();stepView();tick();s.interval=setInterval(tick,250)
}
function stepView(){
  if(session.p.art)return sceneStep()
  const {p,i,manual,answers}=session
  const last=i===p.steps.length-1
  el('layer').innerHTML=`<div class=row><button class=back onclick="exitSession()">${ic(8)} Rời bài</button>
  ${soundButton()}<button id=spokenBtn class=chip onclick="toggleVoice()">${d.voice?'Tắt lời dẫn':'Bật lời dẫn'}</button></div>
  <div class="center liveCue"><small>${p.title}</small><h2>${cueTitle(p.id,i)}</h2>${guideArt(p.id,i)}</div>
  <div class=instruction>
    <div class=row><small class=eyebrow>Bước ${i+1} / ${p.steps.length}</small><small id=clock></small></div>
    <progress id=bar max="1"></progress>
    <p class=guide aria-live=polite>${p.steps[i]}</p>
  </div>
  ${p.id===6?'<button id=drift class="wide outline" onclick="focusHelp()">Mình vừa xao nhãng</button>':''}
  ${manual&&account?'<label for=answer>Ghi lại suy nghĩ của bạn</label><textarea id=answer maxlength=50000 placeholder="Bạn có thể bỏ qua phần này…" oninput="session.answers[session.i]=this.value"></textarea>':''}
  <p class=muted>${p.id===39?'Chạm “Tiếp” khi bạn thấy sẵn sàng.':manual?(account?'Khi kết thúc, bạn có thể chọn lưu phần viết vào sổ tay.':'Bạn có thể trả lời thầm. Đăng nhập ở Sổ tay để viết trong lúc tập.'):'Bài tập sẽ tự chuyển bước. Bạn có thể dừng lại bất cứ lúc nào.'}</p>
  <footer class="actions controls"><button class=outline onclick="jump(-1)" ${i?'':'disabled'}>Trước</button>
  <button class=outline id=hold onclick="pauseSession()">Dừng</button>
  <button class=pill onclick="jump(1)">${last?'Hoàn tất':'Tiếp'}</button></footer>`
  if(el('answer'))el('answer').value=answers[i]||''
  el('layer').scrollTop=0
  if(d.voice&&session.running)narrate(p.steps[i])
}
function toggleVoice(){
  d.voice=!d.voice;save();silence()
  el('spokenBtn').textContent=d.voice?'Tắt lời dẫn':'Bật lời dẫn'
  if(d.voice&&session.running)narrate(session.p.steps[session.i])
}
function tick(){
  const s=session
  if(!s||s.finished||s.help)return
  const ms=s.ms+(s.running?performance.now()-s.start:0)
  if(!s.manual&&ms>=s.total)return finishPractice()
  const f=ms/s.total
  if(!s.manual){
    const next=s.cuts.findIndex(end=>end>f)-1
    if(next>=0&&next!==s.i){s.i=next;stepView()}
  }
  el('bar').value=s.manual?(s.i+1)/s.p.steps.length:f
  const n=s.manual?Math.floor(ms/1000):Math.ceil((s.total-ms)/1000)
  el('clock').textContent=(s.manual?'Đã tập ':'Còn ')+Math.floor(n/60)+':'+String(n%60).padStart(2,'0')
  el('hold').textContent=s.running?'Tạm dừng':'Tiếp tục'
  el('layer').classList.toggle('paused',!s.running)
}
function jump(delta){
  const s=session
  if(s.i+delta>=s.p.steps.length){
    if(!s.manual&& !confirm('Hoàn thành buổi tập trước khi hết giờ?'))return
    return finishPractice()
  }
  s.i=Math.max(0,s.i+delta)
  if(!s.manual){s.ms=Math.ceil(s.total*s.cuts[s.i]);s.start=performance.now()}
  stepView();tick()
}
function pauseSession(){
  const s=session
  if(s.running){s.activeMs+=performance.now()-s.started;stopNature();s.ms+=performance.now()-s.start;s.running=false;silence();lease?.release()}
  else{s.running=true;s.start=performance.now();s.started=s.start;startNature();awake();if(d.voice)narrate(s.p.steps[s.i])}
  tick()
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&session?.running)pauseSession()})
// The time spent choosing a cue is not counted as meditation time.
const focusChoices=[
  ['Một ý nghĩ','Thử nói thầm “đang nghĩ”. Bạn có thể để câu chuyện ấy dang dở.'],
  ['Một âm thanh','Bạn vừa nghe một âm thanh. Đợi tiếng ấy nhỏ đi, hoặc để nó ở phía sau.'],
  ['Cảm giác cơ thể','Nhận ra chỗ đang ngứa, căng hoặc mỏi. Bạn cứ đổi tư thế nếu cần.'],
  ['Chưa rõ','Bạn đã nhận ra mình vừa đi xa. Chừng đó đã đủ cho một lần tập.']
]
function focusHelp(choice=-1){
  const s=session
  if(!s||s.p.id!==6||s.finished)return
  if(!s.help){
    s.help={resume:s.running}
    if(s.running)pauseSession()
    if(s.finished)return
  }
  const guide=focusChoices[choice]?.[1]
  const anchor='Nhấn nhẹ gót chân xuống rồi thả. Trong một hơi thở, tìm lại cảm giác mặt sàn đỡ gót chân.'
  el('layer').innerHTML=`<small class=eyebrow>Đã tạm dừng · Bước ${s.i+1}</small>
    <h2>${guide?'Mình cùng trở về nhé':'Điều gì vừa kéo bạn đi?'}</h2>
    ${guideArt(6,0,guide?'press':'thought')}
    ${guide?`<div class=instruction><p>${guide}</p><p>${anchor}</p></div>`:
      focusChoices.map(([label],i)=>`<button class="wide outline" onclick="focusHelp(${i})">${label}</button>`).join('')}
    <footer class=actions><button class="wide pill" onclick="leaveHelp()">${guide?'Trở lại bài tập':'Bỏ qua và quay lại'}</button></footer>`
  el('layer').scrollTop=0
  if(d.voice)narrate(guide?guide+' '+anchor:'Điều gì vừa kéo bạn đi?')
}
function leaveHelp(){
  const s=session
  if(!s?.help)return
  silence()
  const resume=s.help.resume
  delete s.help
  stepView()
  if(resume)pauseSession()
  else tick()
}
function stepTimes(p){
  // Short opening and closing prompts leave space for the experience itself.
  if(p.id===6)return [0,.10,.22,.36,.56,.88,1]
  if(p.kind==='free')return [0,.12,.90,1]
  return Array.from({length:p.steps.length+1},(_,i)=>i/p.steps.length)
}
const afterChoices=['Nhẹ hơn','Vẫn vậy','Nặng hơn']
function chooseAfter(i){
  session.after=session.after===i?undefined:i
  el('after').querySelectorAll('button').forEach((btn,k)=>btn.setAttribute('aria-pressed',k===session.after))
}
function finishPractice(){
  const s=session
  if(!s||s.finished)return
  stopNature()
  s.seconds??=Math.round(((s.activeMs||0)+(s.running?performance.now()-s.started:0))/1000)
  s.finished=true;s.running=false;clearInterval(s.interval);silence();bell();lease?.release()
  if(!account){
    el('layer').innerHTML=`<div class=closing>
      <small class=eyebrow>Hoàn tất · ${s.p.title}</small>
      <h2>Một phút nhìn lại</h2><p>${s.p.reflection}</p>
      <p class=muted>Bạn có thể dừng ở đây. Đăng nhập nếu bạn muốn lưu lại buổi tập.</p>
      <button class="pill wide" onclick="loginAfterPractice()">Đăng nhập để lưu buổi tập</button>
      <button class=wide onclick="exitSession()">Khép lại không lưu</button></div>`
    el('layer').scrollTop=0
    return
  }
  closeWithJournal(s)
}
function loginAfterPractice(){
  const s=session
  if(!s?.finished||account)return
  requireAccount('Lưu buổi tập',()=>{if(session===s)closeWithJournal(s)})
}
function closeWithJournal(s){
  record(s.p.id,s.seconds)
  el('layer').innerHTML=`<div class=closing>
    <small class=eyebrow>Hoàn tất · ${s.p.title}</small>
    <h2>Một phút nhìn lại</h2>
    <p class=grown>${ic(2)} Đã tập ${d.days.length} ngày</p><small data-sync role=status>${syncText(account)}</small>
    ${moods[s.mood]?`<p>Trước buổi tập, bạn đã chọn <b>${moods[s.mood][0].toLowerCase()}</b>.</p>`:''}
    <h3>Bây giờ bạn thấy thế nào?</h3>
    <div class=flex id=after>${afterChoices.map((v,i)=>`<button class=chip aria-pressed=false onclick="chooseAfter(${i})">${v}</button>`).join('')}</div>
    <label for=reflection>${s.p.reflection}</label>
    <textarea id=reflection maxlength=50000 placeholder="Viết một dòng nếu bạn muốn…"></textarea>
    ${s.answers.some(x=>x?.trim())?`<details><summary>Xem phần đã viết</summary>${s.answers.map((x,i)=>x?.trim()?`<p class=note><b>Bước ${i+1}</b><br>${esc(x)}</p>`:'').join('')}</details>`:''}
    <small>Chỉ khi bạn bấm lưu, phần viết và cảm xúc đã chọn mới được thêm vào sổ tay.</small>
    <button class="pill wide" onclick="savePractice()">Lưu vào sổ tay</button>
    <button class=wide onclick="exitSession()">Khép lại không lưu</button></div>`
  el('layer').scrollTop=0
}
function savePractice(){
  const s=session
  if(!s?.finished||!account)return
  const reflection=el('reflection').value.trim()
  const lines=s.p.steps.flatMap((v,i)=>s.answers[i]?.trim()?[v+'\n'+s.answers[i].trim()]:[])
  if(!lines.length&&!reflection&&s.after===undefined&&!moods[s.mood]){
    notify('Bạn có thể chọn cảm xúc hoặc viết một dòng trước khi lưu.')
    return
  }
  const before=moods[s.mood]?.[0]
  addNote([s.p.title,before&&'Trước buổi tập · '+before,afterChoices[s.after]&&'Sau buổi tập · '+afterChoices[s.after],
    ...lines,reflection&&s.p.reflection+'\n'+reflection].filter(Boolean).join('\n\n'),s.mood,s.after)
  s.answers=[];el('reflection').value='';exitSession();go(4)
  notify(syncText(account))
}
function exitSession(){
  if(!session)return
  if(session.help)return leaveHelp()
  if((session.answers.some(x=>x?.trim())||el('reflection')?.value.trim())&&!confirm('Rời bài và bỏ phần viết chưa lưu?'))return
  const from=session.from
  stopNature();session.running=false;clearInterval(session.interval);lease?.release();silence();session=null
  el('layer').close();el('layer').innerHTML=''
  if(from===0&&tab===0)go(0)
  refreshDeferred()
}
