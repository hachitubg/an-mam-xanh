// Unsaved journal drafts are scoped to this tab and account. Never sync or export them.
const draftSlot='anJournalTab1'
function forgetDraft(){
  try{window.sessionStorage?.removeItem(draftSlot)}catch{}
}
function resumeDraft(a){
  try{
    const raw=window.sessionStorage?.getItem(draftSlot)
    if(!raw)return
    const {owner,draft}=JSON.parse(raw)
    if(!a.uid||owner!==a.uid||!draft)return forgetDraft()
    const {title,text,mood,target}=draft
    if(typeof text!=='string'||typeof title!=='string'||!['','0','1','2','3','4','5'].includes(mood))return forgetDraft()
    if(target){
      if(!Number.isInteger(target.i)||target.i<0||typeof target.raw!=='string'||typeof target.feel!=='string')return forgetDraft()
      JSON.parse(target.feel)
    }
    a.draft={text,title,mood,target}
  }catch{forgetDraft()}
}
function cacheDraft(){
  if(!account)return
  let tip='Nháp tự lưu trong thẻ này đến khi đóng thẻ hoặc đăng xuất.'
  if(!account.draft)forgetDraft()
  else try{
    if(!account.uid)throw Error()
    window.sessionStorage.setItem(draftSlot,JSON.stringify({owner:account.uid,draft:account.draft}))
    tip='Đã giữ nháp trong thẻ này. Đóng thẻ hoặc đăng xuất sẽ bỏ nháp.'
  }catch{
    tip='Chưa giữ được nháp. Hãy lưu trước khi tải lại hoặc đóng thẻ.'
  }
  const label=el('draftTip')
  if(label&&label.textContent!==tip)label.textContent=tip
}

// Deleted entries remain private. Expiration is evaluated on load, display and sync.
const binLifetime=30*86400000
function activeBin(rows,now=Date.now()){
  if(!Array.isArray(rows))return []
  return rows.filter(r=>r&&typeof r.raw==='string'&&Number.isSafeInteger(r.deleted)&&r.deleted>now-binLifetime&&r.deleted<=now+binLifetime)
    .map(({raw,deleted,pin,feel})=>({raw,deleted,pin:pin===true,feel:feel?moodEntry(feel.before,feel.after,feel.date):null}))
}
function pruneBin(){
  if(!account)return
  const kept=activeBin(d.trash)
  if(kept.length!==d.trash.length){d.trash=kept;save()}
}
function binButton(){
  const n=activeBin(d.trash).length
  return `<button class="binLink wide" onclick="showBin()">${bookGlyph('bin')} Đã xóa gần đây ${n?'· '+n:''} ${ic(7)}</button>`
}
function showBin(){
  if(!account)return
  pruneBin()
  const a=account
  a.binView=d.trash.slice()
  sheet('Đã xóa gần đây',`<p class=muted>Bạn có thể khôi phục ghi chú trong 30 ngày kể từ lúc xóa.</p>
    <div class=binItems>${a.binView.map((r,i)=>{
      const e=splitEntry(r.raw)
      const remaining=Math.ceil((r.deleted+binLifetime-Date.now())/86400000)
      return `<article><small>${esc(e.stamp)} · Còn ${remaining} ngày</small>
        <p>${esc(e.text.slice(0,170))}${e.text.length>170?'…':''}</p>
        <div class="row binActions"><button class=chip onclick="restoreEntry(${i})">Khôi phục</button>
          <button onclick="purgeEntry(${i})">Xóa hẳn</button></div></article>`
    }).join('')||'<p>Thùng rác đang trống.</p>'}</div>`)
}
function purgeEntry(i){
  if(!account)return
  const target=account.binView?.[i]
  const index=d.trash.indexOf(target)
  if(index<0||!activeBin([target]).length){showBin();return}
  if(!confirm('Xóa hẳn ghi chú này trên mọi thiết bị? Bạn sẽ không thể khôi phục từ thùng rác.'))return
  d.trash.splice(index,1)
  save()
  refreshView()
  showBin()
}
function restoreEntry(i){
  if(!account)return
  const target=account.binView?.[i]
  const index=d.trash.indexOf(target)
  // A remote revision can reorder the bin. Never restore by stale list position.
  if(index<0||!activeBin([target]).length){showBin();notify('Danh sách đã thay đổi. Bạn kiểm tra lại nhé.');return}
  if(account.draft?.target&&sameEntry(account.draft.target)){
    account.draft.target.i++
    cacheDraft()
  }
  d.trash.splice(index,1)
  d.notes.unshift(target.raw)
  d.feelings.unshift(target.feel)
  d.pinned=d.pinned.map(j=>j+1)
  if(target.pin)d.pinned.unshift(0)
  account.binView=null
  save()
  closeSheet()
  account.journal=null
  notebook()
  readEntry(0)
}
