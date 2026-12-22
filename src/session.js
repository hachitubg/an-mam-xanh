const kinds={breath:'Hơi thở',focus:'Tập trung',free:'Tự do',cloud:'Quan sát',body:'Cơ thể',walk:'Bước chân',heart:'Tâm từ',steps:'Từng bước',write:'Trang viết',pair:'Hai người'}
let session=null, soundContext, lease, speaking=0
function silence(){
  speaking++
  window.speechSynthesis?.cancel()
}
function narrate(text){
  silence()
  if(!window.speechSynthesis){notify('Trình duyệt chưa có giọng đọc. Bạn có thể đọc trên màn hình.');return}
  const seq=speaking
  const sentences=text.match(/[^.!?\n]+[.!?]?/g)||[]
  function next(){
    if(seq!==speaking||!sentences.length)return
    const voice=new SpeechSynthesisUtterance(sentences.shift())
    voice.lang='vi-VN';voice.rate=.88
    voice.voice=speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith('vi'))||null
    voice.onend=next
    voice.onerror=()=>{if(seq===speaking)notify('Không đọc được. Kiểm tra giọng tiếng Việt trên máy.')}
    speechSynthesis.speak(voice)
  }
  next()
}
function bell(){
  if(!d.bell)return
  try{
    soundContext ||= new AudioContext()
    soundContext.resume()
    for(const frequency of [523,785]){
      let osc=soundContext.createOscillator(),gain=soundContext.createGain(),t=soundContext.currentTime
      osc.frequency.value=frequency;osc.connect(gain).connect(soundContext.destination)
      gain.gain.setValueAtTime(.0001,t);gain.gain.linearRampToValueAtTime(.085,t+.025);gain.gain.exponentialRampToValueAtTime(.0001,t+2)
      osc.start(t);osc.stop(t+2)
    }
  }catch{notify('Không phát được chuông trên thiết bị này.')}
}
function illustration(kind,i,n){
  let pic=''
  const face='<path d="M102 75q4 5 8 0m20 0q4 5 8 0m-22 5q4 4 8 0" fill="none" stroke="#674635" stroke-width="2.8" stroke-linecap="round"/>'
  if(kind==='body'){
    pic='<g stroke="#527c62" stroke-width="19" stroke-linecap="round" fill="none"><path d="M113 88l-8 45M127 88l8 45M107 45L88 82M133 45L152 82"/><path stroke-width="37" d="M120 52v30"/></g><circle cx="120" cy="20" r="14" fill="#527c62"/>'
    let y=[20,55,79,119,74][i]
    pic+='<ellipse class="pulse" cx="120" cy="'+y+'" rx="'+[20,48,27,34,50][i]+'" ry="'+[19,14,19,23,70][i]+'" fill="#ffdf78aa" stroke="#eda849" stroke-width="2"/>'
  }else if(kind==='walk'){
    for(let j=0;j<6;j++)pic+='<g class="step" style="animation-delay:'+j*.6+'s" transform="translate('+(30+j*36)+' '+(j%2?97:53)+') rotate(75)"><ellipse cy="-6" rx="9" ry="13"/><circle cy="12" r="7"/></g>'
  }else if(kind==='pair'){
    pic=[0,1].map(j=>'<g transform="translate('+(j*108-54)+' 0)" opacity="'+((j+i)%2?'.57':'1')+'"><path d="M80 43q0 -15 16 -15h48q16 0 16 15v44q0 15 -16 15h-32l-24 16 5 -16q-13 0 -13 -15Z" fill="'+(j?'#ffb990':'#b3dbad')+'" stroke="#644837" stroke-width="3"/>'+face+'</g>').join('')
  }else if(kind==='heart'){
    pic='<g class="pulse"><path d="M120 127C-10 54 82 -11 120 39C158 -11 250 54 120 127Z" fill="#ff9395" stroke="#653f36" stroke-width="3"/>'+face+'</g>'
  }else if(kind==='cloud'){
    pic='<g class="float"><path d="M74 103C29 103 31 57 69 58C79 4 146 5 155 49C200 38 213 103 170 103Z" fill="white" stroke="#43725b" stroke-width="3"/>'+face+'</g>'
  }else if(kind==='write'){
    pic='<rect x="66" y="10" rx="10" width="108" height="130" fill="#fffdf1" stroke="#81543f" stroke-width="3"/><path stroke="#7eaf86" stroke-width="4" stroke-linecap="round" d="M85 39h65M85 59h56M85 79h43M85 99h27"/><path class="pencil" d="M120 111l4 -21 49 -60 16 13 -50 59Z" fill="#ffbf65" stroke="#784f36" stroke-width="3"/>'
  }else if(kind==='steps'){
    for(let j=0;j<n;j++)pic+='<circle cx="'+(120+92*Math.cos(Math.PI+j*Math.PI/(n-1)))+'" cy="'+(114-88*Math.sin(j*Math.PI/(n-1)))+'" r="14" fill="'+(j<=i?'#5a9c69':'#faf6e4')+'"/>'
    pic+='<text x="120" y="102" text-anchor="middle" font-size="32" fill="#295942">'+(i+1)+' / '+n+'</text>'
  }else pic='<circle class="pulse" cx="120" cy="75" r="63" fill="#8fcda8" opacity=".56"/><circle cx="120" cy="75" r="37" fill="#ffd481"/>'+face
  return '<svg aria-hidden="true" class="scene" viewBox="0 0 240 150">'+pic+'</svg>'
}
function showLayer(){
  const layer=el('layer')
  if(!layer.open)layer.showModal()
  layer.scrollTop=0
  return layer
}
function play(j,from){
  silence()
  if(j<2)return breathe(j,from)
  const p=practices[j]
  const manual=['pair','write','steps'].includes(p.kind)
  session={p,from,i:0,minutes:p.min,manual,answers:[],running:false,ms:0,finished:false}
  showLayer().innerHTML=`<button class=back onclick="exitSession()">${ic(8)} Trở về</button>
  <div class=center><small class=eyebrow>${kinds[p.kind]} · Chương ${p.chapter}</small>
  <h2>${p.title}</h2>${illustration(p.kind,0,p.steps.length)}</div>
  <aside class=hint><b>Trước khi bắt đầu</b>
  <p>${p.kind==='pair'?'Hai bạn có thể chọn một chủ đề nhẹ và hẹn nhau dừng khi cần. Nếu tập một mình, bạn có thể viết lần lượt từ hai góc nhìn.':p.kind==='walk'?'Chọn lối đi an toàn, mở mắt và nhìn đường. Bạn có thể bật lời dẫn trước khi đi và chỉ chạm màn hình khi đã đứng yên.':'Tìm một chỗ thoải mái. Bạn cứ mở mắt nếu thích, bỏ qua bước nào thấy khó hoặc dừng khi cần.'}</p></aside>
  <details><summary>Xem trước ${p.steps.length} bước</summary><ol>${p.steps.map(x=>'<li>'+x+'</li>').join('')}</ol></details>
  ${manual?`<p class=muted>Gợi ý khoảng ${p.min} phút. Bạn tự chuyển từng bước khi đã sẵn sàng.</p>`:
    `<h3>Thời lượng</h3><div class=flex>${[...new Set([2,5,p.min,10,15,30,60])].sort((a,b)=>a-b).map(n=>`<button class="chip duration ${p.min===n?'sel':''}" aria-pressed="${p.min===n}" onclick="chooseTime(this,${n})">${n}′</button>`).join('')}</div>`}
  <div class=settings>
    <label><input type=checkbox ${d.voice?'checked':''} onchange="d.voice=this.checked;save()"> Lời dẫn tiếng Việt</label>
    <label><input type=checkbox ${d.bell?'checked':''} onchange="d.bell=this.checked;save()"> Chuông đầu và cuối buổi</label>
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
  const s=session
  s.total=s.minutes*60000;s.running=true;s.start=performance.now()
  bell();awake();stepView();tick();s.interval=setInterval(tick,250)
}
function stepView(){
  const {p,i,manual,answers}=session
  const last=i===p.steps.length-1
  el('layer').innerHTML=`<div class=row><button class=back onclick="exitSession()">${ic(8)} Rời bài</button>
  <button class=chip onclick="toggleVoice()">${d.voice?'Tắt lời dẫn':'Bật lời dẫn'}</button></div>
  <div class=center><h2>${p.title}</h2>${illustration(p.kind,i,p.steps.length)}</div>
  <div class=instruction>
    <div class=row><small class=eyebrow>Bước ${i+1} / ${p.steps.length}</small><small id=clock></small></div>
    <progress id=bar max="1"></progress>
    <p class=guide aria-live=polite>${p.steps[i]}</p>
  </div>
  ${manual?'<label for=answer>Ghi lại suy nghĩ của bạn</label><textarea id=answer maxlength=50000 placeholder="Bạn có thể bỏ qua phần này…" oninput="session.answers[session.i]=this.value"></textarea>':''}
  <p class=muted>${manual?'Khi kết thúc, bạn có thể chọn lưu phần viết vào sổ tay.':'Bài tập sẽ tự chuyển bước. Bạn có thể dừng lại bất cứ lúc nào.'}</p>
  <footer class="actions controls"><button class=outline onclick="jump(-1)" ${i?'':'disabled'}>Trước</button>
  <button class=outline id=hold onclick="pauseSession()">Dừng</button>
  <button class=pill onclick="jump(1)">${last?'Hoàn tất':'Tiếp'}</button></footer>`
  if(el('answer'))el('answer').value=answers[i]||''
  el('layer').scrollTop=0
  if(d.voice&&session.running)narrate(p.steps[i])
}
function toggleVoice(){
  d.voice=!d.voice;save();silence()
  el('layer').querySelector('.chip').textContent=d.voice?'Tắt lời dẫn':'Bật lời dẫn'
  if(d.voice&&session.running)narrate(session.p.steps[session.i])
}
function tick(){
  const s=session
  if(!s||s.finished)return
  const ms=s.ms+(s.running?performance.now()-s.start:0)
  if(!s.manual&&ms>=s.total)return finishPractice()
  const f=ms/s.total
  if(!s.manual&&Math.floor(f*s.p.steps.length)!==s.i){s.i=Math.floor(f*s.p.steps.length);stepView()}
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
  if(!s.manual){s.ms=Math.ceil(s.total*s.i/s.p.steps.length);s.start=performance.now()}
  stepView();tick()
}
function pauseSession(){
  const s=session
  if(s.running){s.ms+=performance.now()-s.start;s.running=false;silence();lease?.release()}
  else{s.running=true;s.start=performance.now();awake();if(d.voice)narrate(s.p.steps[s.i])}
  tick()
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&session?.running)pauseSession()})
function finishPractice(){
  const s=session
  if(!s||s.finished)return
  s.finished=true;s.running=false;clearInterval(s.interval);silence();bell();lease?.release()
  record(s.p.id)
  const days=d.days.length
  el('layer').innerHTML='<div class=center><small class=eyebrow>Hoàn tất</small><h2>Đã tưới cây hôm nay</h2>'+illustration('heart',0,1)+'<p>'+days+' ngày thực hành · '+growth(days).label+'</p></div><label for=reflection>Điều gì bạn muốn nhớ?</label><textarea id=reflection placeholder="Một điều bạn vừa nhận ra…"></textarea><button class="pill wide" onclick="savePractice()">Lưu vào sổ tay</button><button class=wide onclick="exitSession()">Trở về</button>'
  el('layer').scrollTop=0
}
function savePractice(){
  let s=session,lines=s.p.steps.flatMap((v,i)=>s.answers[i]?.trim()?[v+'\n'+s.answers[i].trim()]:[])
  addNote([s.p.title,...lines,el('reflection').value].join('\n\n'))
  s.answers=[];el('reflection').value='';exitSession();notify('Đã thêm vào sổ tay.')
}
function exitSession(){
  if(!session)return
  if((session.answers.some(x=>x?.trim())||el('reflection')?.value.trim())&&!confirm('Rời bài và bỏ phần viết chưa lưu?'))return
  const from=session.from
  session.running=false;clearInterval(session.interval);lease?.release();silence();session=null
  el('layer').close();el('layer').innerHTML=''
  if(from===3)go(3)
}
