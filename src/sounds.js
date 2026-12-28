// Sound beds are synthesized locally. Never speak personal text.
const habitats=['Yên lặng','Mưa trên lá','Suối đá','Vườn đêm']
let nature=null
function audioEngine(){
  soundContext ||= new (window.AudioContext||window.webkitAudioContext)()
  if(soundContext.state!=='running')soundContext.resume().catch(()=>{})
  return soundContext
}
function stopNature(){
  const old=nature
  if(!old)return
  nature=null
  clearInterval(old.interval)
  const t=old.ctx.currentTime
  old.bus.gain.cancelScheduledValues(t)
  old.bus.gain.setTargetAtTime(0,t,.06)
  old.source.stop(t+.4)
  old.lfo.stop(t+.4)
  setTimeout(()=>old.bus.disconnect(),600)
}
function natureVolume(){
  if(nature)nature.bus.gain.setTargetAtTime(.24*Math.pow(d.volume/100,1.45),nature.ctx.currentTime,.1)
}
function startNature(kind=d.ambience){
  if(nature?.kind===kind)return
  stopNature()

  if(!kind)return
  try{
    const ctx=audioEngine(),bus=ctx.createGain(),source=ctx.createBufferSource()
    const bed=ctx.createBuffer(2,ctx.sampleRate*5,ctx.sampleRate)
    for(let ch=0;ch<2;ch++){
      let soft=0,slow=0
      const channel=bed.getChannelData(ch)
      for(let i=0;i<channel.length;i++){
        const white=Math.random()*2-1
        soft+=.15*(white-soft);slow+=.02*(white-slow)
        channel[i]=(kind===1?soft*.85+white*.08:kind===2?slow*2+soft*.36:slow*.62)*Math.min(1,i/400,(channel.length-1-i)/400)
      }
    }
    source.buffer=bed;source.loop=true
    const level=ctx.createGain(),lfo=ctx.createOscillator(),depth=ctx.createGain()
    level.gain.value=.82;depth.gain.value=.16;lfo.frequency.value=kind===2?.19:.097
    lfo.connect(depth).connect(level.gain);lfo.start()
    source.connect(level).connect(bus).connect(ctx.destination)
    bus.gain.value=0;source.start()
    function details(){
      const now=ctx.currentTime
      const count=kind===1?7:kind===2?10:3
      for(let i=0;i<count;i++){
        const osc=ctx.createOscillator(),env=ctx.createGain()
        const t=now+(kind===3?i*.105:Math.random()*.98)
        const f=kind===3?3160:kind===1?1350+Math.random()*1400:390+Math.random()*620
        osc.frequency.setValueAtTime(f,t)
        osc.frequency.exponentialRampToValueAtTime(f*(kind===2?1.5:kind===1?.72:1.06),t+.065)
        env.gain.setValueAtTime(.00001,t)
        env.gain.linearRampToValueAtTime(kind===3?.026:.035,t+.012)
        env.gain.exponentialRampToValueAtTime(.00001,t+(kind===2?.16:.07))
        osc.connect(env).connect(bus);osc.start(t);osc.stop(t+.2)
      }
    }
    nature={bus,ctx,source,kind,lfo,interval:setInterval(details,kind===3?3200:1000)}
    natureVolume();details()
  }catch{notify('Trình duyệt chưa phát được âm thanh. Bạn vẫn có thể đọc lời dẫn.')}
}
function soundIcon(){
  return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 11v2m4-6v10m5-14v18m5-14v10m4-6v2"/></svg>'
}
function soundButton(){
  return `<button class=round onclick="soundSheet()" aria-label="Âm thanh thiền">${soundIcon()}</button>`
}
function soundSheet(){
  if(session?.running)pauseSession()
  panel?.contentWindow?.pauseForSettings?.()
  silence()
  sheet('Âm thanh thiền',`<p class=muted>Chọn một âm thanh để nghe thử. An sẽ nhớ lựa chọn trên máy này.</p>
    <div class=choices>${habitats.map((name,i)=>`<button class=outline data-tone="${i}" onclick="setTone(${i})" aria-pressed="${i===d.ambience}">${name}</button>`).join('')}</div>
    <label for=level>Âm lượng nền · <output id=percent>${d.volume}%</output></label>
    <input type=range min=0 max=100 value="${d.volume}" id=level oninput="d.volume=+this.value;el('percent').textContent=this.value+'%';natureVolume();save()">
    <label><input type=checkbox ${d.bell?'checked':''} onchange="d.bell=this.checked;save();if(d.bell)bell()"> Chuông đầu và cuối buổi</label>
    <label><input type=checkbox ${d.voice?'checked':''} onchange="setVoice(this.checked)"> Lời dẫn tiếng Việt</label>
    <div class=flex>${[.72,.85,1].map((r,i)=>`<button class=chip data-rate="${r}" aria-pressed="${d.rate===r}" onclick="rateVoice(${r})">${['Chậm','Êm dịu','Vừa'][i]}</button>`).join('')}</div>
    <button class="outline wide" onclick="narrate(voiceSample)">Nghe thử lời dẫn</button>
    <small id=soundInfo role=status>An có sẵn lời dẫn tiếng Việt cho các bài thiền. Lần nghe đầu cần kết nối mạng.</small>
    <button class="pill wide" onclick="closeSheet()">Xong</button>`)
  el('sheet').onclose=()=>{
    el('sheet').onclose=null
    silence()
    if(!session?.running&&!panel?.contentWindow?.isBreathing?.())stopNature()
    if(panel)panel.contentWindow.configureSound?.(d.voice)
    document.querySelectorAll?.('[data-sound-title]').forEach(b=>b.textContent=habitats[d.ambience])
    const voice=el('voiceSetting'),ring=el('ringSetting')
    if(voice)voice.checked=d.voice
    if(ring)ring.checked=d.bell
  }
}
function rateVoice(rate){
  d.rate=rate;save()
  document.querySelectorAll('[data-rate]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.rate===d.rate))
  narrate(rateSample)
}
function setVoice(on){
  d.voice=on;save()
  if(on)prepareGuide()
  else silence()
  if(el('spokenBtn'))el('spokenBtn').textContent=on?'Tắt lời dẫn':'Bật lời dẫn'
}
function setTone(index){
  d.ambience=index;save()
  document.querySelectorAll('[data-tone]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.tone===index))
  startNature()
}
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopNature();silence()}})

function breathPrompts(){return quickPrompts.slice()}
function previewBreath(){narrate(breathSample)}
