// Public Firebase Web app identifiers are injected at build time. No server keys.
const firebaseConfig=__FIREBASE_WEB__
let account=null, firebaseClient=null, loginIntent=null, loginBusy=false
const accountFields=['reviews','letters','notes','trash','pinned','done','days','read','planted','mark','highlights','goal','budget','events','feelings','hearts','kept']
function privateData(state){
  return JSON.stringify(Object.fromEntries(accountFields.map(k=>[k,k==='trash'?activeBin(state.trash):state[k]])))
}
function settings(state){
  const {size,c,y,still,voice,bell,dark}=state
  return {interests:state.interests,lightMode:state.lightMode,noBreak:state.noBreak,size,c,y,still,voice,bell,dark,ambience:state.ambience,volume:state.volume,rate:state.rate,sky:state.sky}
}
function guestState(){
  return Object.assign(loadState(null),settings(loadState(storage.anPreferences)))
}
function persist(){
  try{storage.anPreferences=JSON.stringify(settings(d))}catch{memoryOnly=true}
  if(account)queueSync(account)
}
function syncText(a){
  if(a.error)return a.error
  if(a.offline)return 'Đang chờ kết nối'
  return a.sending||privateData(d)!==a.saved?'Đang đồng bộ…':'Đã đồng bộ'
}
function updateSync(){
  if(!account)return
  document.querySelectorAll?.('[data-sync]').forEach(node=>node.textContent=syncText(account))
  document.querySelectorAll?.('[data-retry]').forEach(node=>node.hidden=!account.error)
}
function statusBar(){
  return `<div class=accountBar><span><b>${esc(account.email)}</b><small data-sync role=status>${syncText(account)}</small></span>
    <button class=chip onclick="showAccount()">Tài khoản</button></div>
    <button class="wide outline" data-retry ${account.error?'':'hidden'} onclick="retrySync()">Thử đồng bộ lại</button>`
}
function retrySync(){
  if(!account)return
  account.error=''
  queueSync(account)
}
async function queueSync(a){
  if(a.sending||a.error||a!==account||privateData(d)===a.saved)return
  a.sending=true
  updateSync()
  try{
    while(account===a&&privateData(d)!==a.saved){
      const payload=privateData(d)
      await a.write(payload)
      a.saved=payload
    }
    finishLegacy(a)
  }catch(err){
    if(account!==a)return
    a.error=err.message==='conflict'?'Có thay đổi trên thiết bị khác. Hãy lưu bản sao trước khi đăng nhập lại.':
      err.message==='limit'?'Dữ liệu quá lớn. Hãy lưu bản sao rồi giảm bớt ghi chú.':
      'Chưa đồng bộ. Kiểm tra mạng và thử lại trước khi rời trang.'
    notify(a.error)
  }finally{
    a.sending=false
    if(account===a){
      updateSync()
      if(!a.error)applyRemote(a)
    }
  }
}
window.addEventListener('online',retrySync)
function hasDraft(){
  return !!account?.mailDraft||!!account?.draft||['note','thought','reflection','answer'].some(id=>el(id)?.value?.trim())||session?.answers?.some(x=>x?.trim())
}
window.addEventListener('beforeunload',e=>{
  if(account&&(hasDraft()||account.sending||privateData(d)!==account.saved)){
    e.preventDefault()
    e.returnValue=true
  }
})
// Persist only the Firebase session. Firestore retains no on-disk journal cache.
let clientPending
function getClient(){
  return firebaseClient||(clientPending??=connectFirebase().then(client=>firebaseClient=client).finally(()=>clientPending=null))
}
async function connectFirebase(){
  const base='https://www.gstatic.com/firebasejs/12.6.0/firebase-'
  const [core,auth,db]=await Promise.all(['app','auth','firestore'].map(name=>import(base+name+'.js')))
  const app=core.getApps()[0]||core.initializeApp(firebaseConfig)
  const instance=auth.initializeAuth(app,{persistence:storage.anStay?[auth.browserLocalPersistence,auth.browserSessionPersistence,auth.inMemoryPersistence]:[auth.browserSessionPersistence,auth.inMemoryPersistence],popupRedirectResolver:auth.browserPopupRedirectResolver})
  const provider=new auth.GoogleAuthProvider()
  provider.setCustomParameters({prompt:'select_account'})
  const store=db.getFirestore(app)
  await instance.authStateReady()
  auth.onAuthStateChanged(instance,user=>{
    if(account&&!loginBusy&&account.uid!==user?.uid)logout(true)
  })
  async function load(user){
    if(!user?.emailVerified||!user.providerData.some(p=>p.providerId==='google.com'))throw Error('provider')
    const vault=await openVault(db,store,user.uid)
    if(instance.currentUser?.uid!==user.uid)throw Error('switched')
    return {...vault,email:user.email,uid:user.uid,
      refresh:()=>openVault(db,store,user.uid),
      watch:(onHead,onError)=>db.onSnapshot(db.doc(store,'members',user.uid),{includeMetadataChanges:true},snap=>{
        if(!snap.metadata.hasPendingWrites&&!snap.metadata.fromCache)onHead(snap.data()?.revision||0)
      },onError)}
  }
  return {
    async signIn(remember){
      const {user}=await auth.signInWithPopup(instance,provider)
      await auth.setPersistence(instance,remember?auth.browserLocalPersistence:auth.browserSessionPersistence)
      return load(user)
    },
    async verify(uid){
      const user=instance.currentUser
      if(!user||user.uid!==uid)throw Error('switched')
      const verified=await auth.reauthenticateWithPopup(user,provider)
      if(verified.user.uid!==uid||instance.currentUser?.uid!==uid)throw Error('switched')
    },
    restore:()=>instance.currentUser?load(instance.currentUser):null,
    signOut:()=>auth.signOut(instance)
  }
}
// One revision per account. Split large journals into bounded Firestore documents.
// A stale tab cannot overwrite a more recent save, even if a transaction retries.
async function openVault(api,store,uid){
  const root=api.doc(store,'members',uid)
  const part=i=>api.doc(root,'parts',String(i))
  const loaded=await api.runTransaction(store,async tx=>{
    const head=await tx.get(root)
    if(!head.exists())return {revision:0,count:0,raw:null}
    const {revision,count}=head.data()
    if(!Number.isSafeInteger(count)||count<1||count>12||!Number.isSafeInteger(revision))throw Error('invalid')
    const decoder=new TextDecoder('utf-8',{fatal:true})
    let raw=''
    for(let i=0;i<count;i++)raw+=decoder.decode((await tx.get(part(i))).data().content.toUint8Array(),{stream:true})
    raw+=decoder.decode()
    const parsed=JSON.parse(raw)
    if(!Array.isArray(parsed?.notes)||!Array.isArray(parsed?.done))throw Error('invalid')
    return {revision,count,raw}
  })
  let {revision,count}=loaded
  return {raw:loaded.raw,revision:()=>revision,async write(raw){
    const bytes=new TextEncoder().encode(raw),chunk=600000,total=Math.ceil(bytes.length/chunk)
    if(total>12)throw Error('limit')
    await api.runTransaction(store,async tx=>{
      const current=await tx.get(root)
      if((current.exists()?current.data().revision:0)!==revision)throw Error('conflict')
      for(let i=0;i<total;i++)tx.set(part(i),{content:api.Bytes.fromUint8Array(bytes.slice(i*chunk,(i+1)*chunk))})
      for(let i=total;i<count;i++)tx.delete(part(i))
      tx.set(root,{revision:revision+1,count:total})
    })
    revision++;count=total
  }}
}
function requireAccount(label,action){
  if(account)return action()
  loginIntent=action
  const modal=el('login')
  modal.innerHTML=`<div class=paperWelcome aria-hidden=true></div><h2 id=loginTitle>${esc(label)}</h2>
    <p>Đăng nhập Google để viết nhật ký và đọc lại những bài bạn đã lưu trên các thiết bị của mình.</p>
    <small>Ghi chú và tiến độ được lưu theo tài khoản trên Firebase. Bạn vẫn có thể đọc và thiền khi chưa đăng nhập.</small>
    <label class=remember><input id=remember type=checkbox>Ghi nhớ trên thiết bị riêng</label>
    <button class="outline wide" id=googleLogin disabled onclick="loginGoogle()">Đăng nhập bằng Google</button>
    <small role=status id=loginStatus>Đang chuẩn bị…</small>
    <button class=wide onclick="dismissLogin()">Để sau</button>`
  modal.oncancel=e=>{e.preventDefault();dismissLogin()}
  if(!modal.open)modal.showModal()
  prepareLogin()
}
async function prepareLogin(){
  const status=el('loginStatus'),button=el('googleLogin')
  if(!firebaseConfig||location.protocol==='file:'){
    status.textContent='Đăng nhập chưa được cấu hình cho bản này. Dữ liệu cũ vẫn được giữ trên máy.'
    return
  }
  try{
    await getClient()
    if(restoring)await restoring
    if(account||!loginIntent)return
    button.disabled=false
    status.textContent='Bỏ chọn nếu dùng chung máy. Khi đó phiên chỉ giữ trong thẻ này.'
  }catch{status.textContent='Chưa kết nối được với Google. Hãy kiểm tra mạng và mở lại.'}
}
function dismissLogin(){
  loginIntent=null
  el('login').close()
}
function useAccount(a){
  account?.stop?.()
  d=Object.assign(loadState(a.raw),settings(d))
  account={...a,saved:privateData(d),sending:false,error:'',pendingRevision:0}
  resumeDraft(account)
  watchAccount(account)
}
async function loginGoogle(){
  if(!firebaseClient||loginBusy||!loginIntent)return
  const intent=loginIntent
  loginBusy=true
  el('googleLogin').disabled=true
  el('loginStatus').textContent='Đang mở dữ liệu của bạn…'
  try{
    const remember=!!el('remember')?.checked
    const a=await firebaseClient.signIn(remember)
    if(intent!==loginIntent){await firebaseClient.signOut();return}
    rememberLogin(remember)
    useAccount(a)
    dismissLogin()
  }catch{
    await firebaseClient.signOut().catch(()=>{})
    el('loginStatus').textContent='Chưa đăng nhập được. Hãy cho phép cửa sổ Google, kiểm tra mạng rồi thử lại.'
    el('googleLogin').disabled=false
    return
  }finally{loginBusy=false}
  afterUnlock(intent)
}
function logout(external=false){
  if(!account)return
  if(!external&&(hasDraft()||account.sending||account.saved!==privateData(d))&&!confirm('Bạn còn nội dung chưa lưu hoặc chưa đồng bộ. Đăng xuất sẽ bỏ phần này. Bạn vẫn muốn tiếp tục?'))return
  account.stop?.()
  clearLoginMarker()
  account.binView=account.mailDraft=account.mailRows=account.recalled=account.draft=account.editing=account.reading=account.journal=null
  account=null
  lockAction=null
  for(const name of ['sheet','privacy','login']){
    const modal=el(name)
    if(modal?.open)modal.close()
    if(modal)modal.innerHTML=''
  }
  loginIntent=null
  leaveSpace()
  clearInterval(session?.interval)
  lease?.release()
  stopNature()
  if(panel){panel.remove();panel=null;document.body.style.overflow=''}
  resetBreak();resetTrail()
  d=guestState()
  if(el('welcome').open){el('welcome').close();el('welcome').innerHTML=''}
  if(el('layer').open){el('layer').close();el('layer').innerHTML=''}
  session=null
  go(0)
  if(!external)firebaseClient?.signOut().catch(()=>location.reload())
}

// Legacy profiles were device-only. Never attach one silently to the first login.
function legacyAvailable(){
  try{
    if(!account||!storage.anBook||storage.anImported||
       (storage.anClaim&&storage.anClaim!==account.uid))return false
    const old=JSON.parse(storage.anBook)
    return Array.isArray(old?.notes)&&Array.isArray(old?.done)&&
      accountFields.some(key=>Object.keys(old[key]||{}).length)
  }catch{return false}
}
function legacyPanel(){
  if(!legacyAvailable())return ''
  return `<aside id=legacyImport class=hint><b>Dữ liệu cũ trên máy này</b>
    <p>Chỉ chuyển nếu bạn là người đã dùng An trên trình duyệt này. Dữ liệu cũ sẽ được gộp vào tài khoản bạn đang dùng.</p>
    <button class="outline wide" onclick="importLegacy()">Chuyển dữ liệu cũ</button></aside>`
}
function importLegacy(){
  if(!legacyAvailable())return
  const a=account
  if(a.sending||a.error){notify(syncText(a));return}
  if(account.mailDraft||account.draft||el('note')?.value.trim()){notify('Hãy lưu dòng bạn đang viết trước khi chuyển.');return}
  if(!confirm('Bạn xác nhận đây là dữ liệu của mình và muốn gửi lên Firebase, gộp vào '+a.email+'? Không chuyển dữ liệu của người khác trên máy dùng chung.'))return
  try{
    storage.anClaim=a.uid
    if(storage.anClaim!==a.uid)throw Error()
  }catch{notify('Không thể ghi nhận tài khoản trên máy này. Hãy dùng bản sao riêng.');return}
  const old=loadState(storage.anBook)
  const union=(curr,prev)=>[...new Set([...curr,...prev])]
  for(const key of ['days','mark','read','highlights'])d[key]=union(d[key],old[key])
  for(const [k,days] of Object.entries(old.planted))d.planted[k]=union(d.planted[k]||[],days)
  const known=new Set(d.notes)
  const added=old.notes.filter(note=>!known.has(note))
  d.notes.push(...added);d.feelings.push(...added.map(()=>null))
  // Preserve repeat sessions, including when retrying an interrupted transfer.
  const counts=new Map()
  for(const id of d.done)counts.set(id,(counts.get(id)||0)+1)
  for(const id of old.done){
    if(counts.get(id))counts.set(id,counts.get(id)-1)
    else d.done.push(id)
  }
  d.planDay=Math.min(d.days.length,84)
  a.importing=true
  save()
  if(!a.sending&&!a.error)finishLegacy(a)
  notebook()
}
function finishLegacy(a){
  if(!a.importing||a!==account)return
  try{
    storage.anImported='1'
    a.importing=false
    document.querySelector?.('#legacyImport')?.remove()
    notify('Đã gộp dữ liệu cũ vào tài khoản.')
  }catch{notify('Đã đồng bộ. Máy này chưa lưu được trạng thái chuyển dữ liệu.')}
}
