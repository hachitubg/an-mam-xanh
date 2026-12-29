let restoreAfterPractice=false,restoring=null,lockAction=null,lockSince=0,pinFailures=0,pinWait=0
function rememberLogin(remember){
  try{
    if(remember)storage.anStay='1'
    else delete storage.anStay
    window.sessionStorage.anActive='1'
  }catch{}
}
function clearLoginMarker(){
  forgetDraft()
  try{delete storage.anStay;delete window.sessionStorage.anActive}catch{}
}
function bootstrapAccount(){
  if(!firebaseConfig||location.protocol==='file:'||restoring||account)return
  try{if(!storage.anStay&&!window.sessionStorage?.anActive)return}catch{return}
  restoring=(async()=>{
    try{
      const client=await getClient()
      const a=await client.restore()
      if(!a){clearLoginMarker();return}
      if(account||loginBusy)return
      if((session||panel)&&!loginIntent){restoreAfterPractice=true;return}
      useAccount(a)
      const intent=loginIntent
      if(intent)dismissLogin()
      afterUnlock(intent||refreshView)
    }catch{notify('Chưa tải được tài khoản. Bạn vẫn có thể đọc và tập.')}
    finally{restoring=null}
  })()
}
function watchAccount(a){
  if(!a.watch)return
  a.stop?.()
  a.stop=a.watch(revision=>{
    if(a!==account)return
    a.offline=false
    a.pendingRevision=Math.max(a.pendingRevision,revision)
    updateSync()
    applyRemote(a)
  },()=>{
    if(account===a){a.offline=true;updateSync()}
  })
}
function refreshView(){
  if(session||panel||el('privacy').open)return
  const pos=window.scrollY||0
  if(tab===4){
    if(el('entry')?.open){updateJournal();return}
    const draft=el('note')?.value||'',focus=document.activeElement===el('note')
    const start=el('note')?.selectionStart,end=el('note')?.selectionEnd
    notebook()
    el('note').value=draft
    if(focus){el('note').focus();el('note').setSelectionRange(start,end)}
  }else if(tab===0)go(tab)
  else return
  scrollTo(0,pos)
}
async function applyRemote(a){
  if(a!==account||!a.refresh||a.refreshing||a.sending||a.error||a.pendingRevision<=a.revision())return
  a.refreshing=true
  try{
    const newer=await a.refresh()
    if(a!==account||a.sending||a.saved!==privateData(d)||newer.revision()<=a.revision())return
    const next=loadState(newer.raw)
    for(const key of accountFields)d[key]=next[key]
    Object.assign(a,newer,{saved:privateData(d),offline:false})
    if(session||panel||el('privacy').open)a.redraw=true
    else refreshView()
  }catch{if(a===account)a.offline=true}
  finally{
    a.refreshing=false
    if(account===a){
      updateSync()
      if(!a.offline&&a.saved===privateData(d)&&a.pendingRevision>a.revision())setTimeout(()=>applyRemote(a),500)
    }
  }
}
function refreshDeferred(){
  if(restoreAfterPractice&&!session&&!panel){restoreAfterPractice=false;bootstrapAccount()}
  if(account?.redraw&&!session&&!panel&&!el('privacy').open){account.redraw=false;refreshView()}
}
window.addEventListener('online',()=>{if(!account)bootstrapAccount();else watchAccount(account)})
window.addEventListener('offline',()=>{if(account){account.offline=true;updateSync()}})
function sheet(title,html){
  stopListening()
  const modal=el('sheet')
  modal.classList.remove?.('reader')
  modal.innerHTML=`<div class="row sheetTop"><h2 id=sheetTitle>${title}</h2><button class=round aria-label="Đóng" onclick="closeSheet()">×</button></div>${html}`
  if(!modal.open)modal.showModal()
  modal.scrollTop=0
}
function closeSheet(){if(account)account.binView=null;el('sheet').close();el('sheet').innerHTML=''}
function showAccount(){
  if(!account)return requireAccount('Tài khoản của bạn',showAccount)
  const locked=pinSetup()
  sheet('Tài khoản',`<p>${esc(account.email)}</p><p class=hint data-sync role=status>${syncText(account)}</p>
    <button class="outline wide" onclick="refreshCloud()">Kiểm tra đồng bộ</button>
    <h3>Khóa riêng tư</h3><p>PIN khóa giao diện trên trình duyệt này khi bạn rời An. PIN không mã hóa nhật ký và không thay cho khóa màn hình điện thoại.</p>
    ${locked?'<button class="pill wide" onclick="closeSheet();lockNow()">Khóa ngay</button><button class=wide onclick="pinDialog(2)">Tắt khóa PIN</button>':'<button class="outline wide" onclick="pinDialog(1)">Đặt PIN 6 số</button>'}
    <p class=muted>Trên máy dùng chung, nhớ đăng xuất khi bạn dùng xong.</p>
    <button class="wide outline" onclick="logout()">Đăng xuất</button>`)
}
async function refreshCloud(){
  const a=account
  if(!a?.refresh)return
  if(a.sending||a.saved!==privateData(d)){retrySync();return}
  try{
    const cloud=await a.refresh()
    if(a!==account)return
    a.pendingRevision=Math.max(a.pendingRevision,cloud.revision())
    a.offline=false
    await applyRemote(a)
    if(a===account){watchAccount(a);updateSync()}
  }catch{if(a===account){a.offline=true;updateSync()}}
}
// Local screen lock only. The PIN and verifier never go into backups or Firestore.
function pinKey(){return 'anScreen.'+account.uid}
function pinSetup(){return account&&storage[pinKey()]}
async function pinDigest(pin,salt){
  const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pin),'PBKDF2',false,['deriveBits'])
  const bytes=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:new Uint8Array(salt),iterations:600000},k,256)
  return Array.from(new Uint8Array(bytes))
}
function afterUnlock(action){
  if(!pinSetup())return action()
  lockAction=action
  lockNow()
}
function lockNow(){
  if(!pinSetup()||el('privacy').open)return
  if(session?.running)pauseSession()
  silence()
  pinDialog(0)
}
function pinDialog(mode){
  const modal=el('privacy')
  const field=(id,title)=>`<label for="${id}">${title}</label><input id="${id}" type=password inputmode=numeric maxlength=6 pattern="[0-9]{6}" autocomplete=off required>`
  modal.innerHTML=`<form onsubmit="event.preventDefault();submitPin(${mode})">
    <small class=eyebrow>An · Mầm Xanh</small><h2 id=pinTitle>${['Góc riêng của bạn','Đặt mã PIN','Tắt khóa PIN'][mode]}</h2>
    ${field('pinInput',mode===1?'Mã mới gồm 6 số':'Nhập 6 số để tiếp tục')}
    ${mode===1?field('pinRepeat','Nhập lại mã mới'):''}
    <p id=pinError role=status></p><button class="pill wide" id=pinSubmit>${['Mở khóa','Lưu mã','Xác nhận'][mode]}</button>
    <button type=button class=wide onclick="${mode?'endPin()':'logout()'}">${mode?'Để sau':'Đăng xuất'}</button>
    ${mode?'':'<button type=button class=wide id=resetPin onclick="recoverPin()">Quên PIN? Xác minh lại bằng Google</button><small>Sau khi bạn xác minh đúng tài khoản, An sẽ tắt khóa trên trình duyệt này.</small>'}
    </form>`
  modal.oncancel=e=>{e.preventDefault();if(mode)endPin()}
  modal.showModal()
}
function endPin(){el('privacy').close();el('privacy').innerHTML=''}
function unlockView(){
  const next=lockAction
  lockAction=null
  next?.()
  refreshDeferred()
}
async function recoverPin(){
  const a=account,btn=el('resetPin'),error=el('pinError')
  if(!a||!btn||btn.disabled)return
  btn.disabled=true
  try{
    await firebaseClient.verify(a.uid)
    if(account!==a||el('resetPin')!==btn)return
    delete storage[pinKey()]
    pinFailures=pinWait=0
    endPin()
    unlockView()
    notify('Đã tắt PIN trên trình duyệt này. Bạn có thể đặt lại mã trong Tài khoản.')
  }catch{error.textContent='Chưa xác minh được. Mở cửa sổ Google và chọn đúng tài khoản của bạn.'}
  finally{btn.disabled=false}
}
async function submitPin(mode){
  const a=account,field=el('pinInput'),pin=field.value,error=el('pinError'),btn=el('pinSubmit')
  if(!a||btn.disabled)return
  if(!/^\d{6}$/.test(pin)){error.textContent='Cần đủ sáu chữ số.';return}
  if(mode===1&&el('pinRepeat').value!==pin){error.textContent='Hai mã chưa trùng nhau.';return}
  if(pinWait>Date.now()){error.textContent='Hãy đợi một lát rồi thử lại.';return}
  btn.disabled=true
  try{
    if(mode===1&&memoryOnly)throw Error()
    const saved=mode===1?{salt:Array.from(crypto.getRandomValues(new Uint8Array(16)))}:JSON.parse(pinSetup())
    const proof=await pinDigest(pin,saved.salt)
    if(a!==account||field!==el('pinInput'))return
    if(mode===1)storage[pinKey()]=JSON.stringify({...saved,proof})
    else if(!saved.proof.every((n,i)=>proof[i]===n)){
      if(++pinFailures%5===0)pinWait=Date.now()+30000
      error.textContent=pinWait>Date.now()?'Thử lại sau 30 giây.':'Mã chưa đúng. Hãy thử lại.'
      field.value='';return
    }else if(mode===2)delete storage[pinKey()]
    pinFailures=0
    endPin()
    if(mode)showAccount()
    else unlockView()
  }catch{error.textContent='Trình duyệt chưa thể dùng PIN. Kiểm tra quyền lưu trên máy.'}
  finally{btn.disabled=false}
}
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){
    lockSince=Date.now()
    if(pinSetup()){
      if(el('privacy').open&&!el('privacy').querySelector('button[onclick="logout()"]'))endPin()
      lockNow()
    }
  }else if(account&&lockSince){lockSince=0;applyRemote(account)}
})
