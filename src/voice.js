// Only fixed prompts can request a recording. These file names never contain
// account data, notes, answers or the contents of a user-entered text field.
const guidanceFiles=guidanceClips()
let currentNarration=null,voiceWait=null
function vietnameseVoice(){
  if(!window.SpeechSynthesisUtterance)return null
  let voices
  try{voices=window.speechSynthesis?.getVoices?.()||[]}catch{return null}
  const vi=voices.filter(v=>/^vi(?:[-_]|$)/i.test(v.lang?.trim()))
  return vi.find(v=>v.localService)||vi[0]||null
}
function cancelVoiceWait(){
  voiceWait?.()
  voiceWait=null
}
// Some browsers populate getVoices asynchronously and don't always emit
// voiceschanged. Keep the synchronous path when a voice is already ready.
function withVietnameseVoice(done){
  cancelVoiceWait()
  const engine=window.speechSynthesis,ready=vietnameseVoice()
  if(ready||!engine||!window.SpeechSynthesisUtterance)return done(ready)
  let disposed=false
  function poll(expired){
    if(disposed)return
    const voice=vietnameseVoice()
    if(voice||expired===true){cancelVoiceWait();done(voice)}
  }
  const retry=setInterval(poll,180),limit=setTimeout(()=>poll(true),2200)
  voiceWait=()=>{
    disposed=true;clearInterval(retry);clearTimeout(limit)
    engine.removeEventListener?.('voiceschanged',poll)
  }
  engine.addEventListener?.('voiceschanged',poll)
}
function silence(){
  cancelVoiceWait()
  const previous=currentNarration
  currentNarration=null
  if(previous){
    clearTimeout(previous.timeout)
    previous.request?.abort()
    previous.source?.stop()
    previous.source?.disconnect()
  }
  try{window.speechSynthesis?.cancel()}catch{}
}
function voiceNotice(msg){
  if(el('sheet').open&&el('soundInfo'))el('soundInfo').textContent=msg
  else if(panel?.contentWindow?.message)panel.contentWindow.message(msg)
  else notify(msg)
}
function voiceStatus(msg){
  if(el('sheet').open&&el('soundInfo'))el('soundInfo').textContent=msg
}
function prepareGuide(){
  try{audioEngine()}catch{}
  vietnameseVoice()
}
function narrationFailed(job){
  if(job!==currentNarration)return
  silence()
  voiceNotice('Chưa phát được lời dẫn tiếng Việt. Kiểm tra mạng, rồi chọn Nghe thử lời dẫn trong Âm thanh thiền.')
}
function deviceGuide(job,voice){
  if(job!==currentNarration)return
  if(!voice)return narrationFailed(job)
  const chunks=speechParts(job.text)
  function next(){
    if(job!==currentNarration)return
    if(!chunks.length){currentNarration=null;voiceStatus('Đã phát xong lời dẫn mẫu.');return}
    try{
      const u=new window.SpeechSynthesisUtterance(chunks.shift())
      job.utterance=u
      u.lang='vi-VN';u.rate=d.rate;u.voice=voice
      u.onend=()=>{if(job.utterance===u)next()}
      u.onerror=()=>{if(job.utterance===u)narrationFailed(job)}
      voiceStatus('Đang đọc bằng giọng tiếng Việt trên máy.')
      window.speechSynthesis.speak(u)
    }catch{narrationFailed(job)}
  }
  next()
}
async function recordedGuide(job,file){
  try{
    const ctx=audioEngine()
    job.request=new AbortController()
    job.timeout=setTimeout(()=>job.request.abort(),5500)
    const response=await fetch('./guidance/'+file,{signal:job.request.signal})
    if(!response.ok)throw Error('clip unavailable')
    const bytes=await response.arrayBuffer()
    if(job!==currentNarration)return
    const buffer=await ctx.decodeAudioData(bytes)
    if(job!==currentNarration)return
    if(ctx.state!=='running')throw Error('audio blocked')
    const source=job.source=ctx.createBufferSource()
    source.buffer=buffer
    source.playbackRate.value=d.rate===.72 ? .91 : d.rate===1 ? 1.08 : 1
    source.connect(ctx.destination)
    source.onended=()=>{
      source.disconnect()
      if(job===currentNarration){currentNarration=null;voiceStatus('Đã phát xong lời dẫn mẫu.')}
    }
    source.start()
    voiceStatus('Đang phát lời dẫn tiếng Việt của An.')
  }catch{
    if(job===currentNarration)withVietnameseVoice(voice=>deviceGuide(job,voice))
  }finally{clearTimeout(job.timeout)}
}
function narrate(text){
  silence()
  const file=guidanceFiles.get(text)
  if(!file||document.hidden)return
  const job=currentNarration={text}
  voiceStatus('Đang chuẩn bị lời dẫn…')
  if(location.protocol==='file:')return withVietnameseVoice(voice=>deviceGuide(job,voice))
  return recordedGuide(job,file)
}
