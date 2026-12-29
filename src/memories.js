function localISO(now=new Date()){
  return [now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-')
}
function isCalendarDate(v){
  return typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&localISO(new Date(v+'T12:00:00'))===v
}
function dateLabel(iso){return iso.split('-').reverse().join('/')}
function tomorrow(now=new Date()){
  return localISO(new Date(now.getFullYear(),now.getMonth(),now.getDate()+1,12))
}
function cleanLetters(raw){
  if(!Array.isArray(raw))return []
  return raw.filter(x=>x&&isCalendarDate(x.sent)&&isCalendarDate(x.open)&&x.open>x.sent&&
    typeof x.body==='string'&&x.body.trim()&&x.body.length<=50000)
    .map(({sent,open,body})=>({sent,open,body}))
}
function hashtags(text){
  return [...new Set(Array.from(text.normalize('NFC').matchAll(/(?:^|[^\p{L}\p{N}_])#([\p{L}\p{M}\p{N}_]{1,50})(?![\p{L}\p{M}\p{N}_])/gu),m=>'#'+m[1].toLocaleLowerCase('vi')))]
}
function memoryNav(){
  const due=d.letters.filter(l=>l.open<=localISO()).length
  return `<div class=memoryNav>
   <button onclick="monthReview()"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10H21M8 2v6m8-6v6M8 15h3m2 0h3"/></svg>Theo tháng</button>
   <button onclick="showMemories()">${ic(12)} Kỷ niệm</button>
   <button onclick="mailbox()"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="M3 6l9 8 9-8"/></svg>Hộp thư${due?`<span>${due}</span>`:account.mailDraft?' •':''}</button>
  </div>`
}
function monthFacts(offset=0,now=new Date()){
  const first=new Date(now.getFullYear(),now.getMonth()+offset,1,12)
  const last=new Date(first.getFullYear(),first.getMonth()+1,0,12)
  const dates=Array.from({length:last.getDate()},(_,i)=>new Date(first.getFullYear(),first.getMonth(),i+1,12))
  const month=localISO(first).slice(0,7)
  const rows=d.notes.map((n,i)=>({...splitEntry(n),i})).filter(e=>e.month===month)
  return {...summaryFor(d,dates),month,rows}
}
function monthReview(offset=0){
  if(!account||offset>0)return
  const f=monthFacts(offset)
  const chart=moodGraph('Cảm xúc khi viết',moods.map(m=>m[0]),f.before)+moodGraph('Sau khi tập',afterChoices,f.after)
  sheet('Nhìn lại tháng',`<div class="row weekNav">
    <button aria-label="Tháng trước" onclick="monthReview(${offset-1})">${ic(8)}</button>
    <b>Tháng ${dateLabel(f.month)}</b><button aria-label="Tháng sau" ${offset===0?'disabled':''} onclick="monthReview(${offset+1})">${ic(7)}</button></div>
    <div class=monthTotals><div><b>${f.rows.length}</b>ghi chú</div><div><b>${f.days}</b>ngày tập</div><div><b>${timeLabel(f.seconds)}</b>đã ghi nhận</div></div>
    ${chart||'<p>Tháng này bạn chưa lưu cảm xúc nào.</p>'}
    <small>An chỉ đếm cảm xúc bạn đã chọn khi lưu. Bạn có thể ghi nhiều lần trong ngày.</small>
    ${f.rows.length?`<button class="wide pill" onclick="openMonth('${f.month}')">Đọc nhật ký tháng này</button>`:''}`)
}
function openMonth(month){
  closeSheet()
  account.journal=null
  journalView().month=month
  notebook()
}
function anniversary(now=new Date()){
  return d.notes.map((raw,i)=>({...splitEntry(raw),i})).filter(e=>e.date&&
    e.date.getFullYear()===now.getFullYear()-1&&e.date.getMonth()===now.getMonth()&&e.date.getDate()===now.getDate())
}
function showMemories(){
  if(!account)return
  const items=anniversary(),ids=[...new Set([...d.kept,...d.hearts])].filter(id=>feedCards.has(id))
  let picks=ids.filter(id=>id!==account.lastMemory)
  if(!picks.length)picks=ids
  const id=picks[Math.floor(Math.random()*picks.length)],card=feedCards.get(id)
  account.lastMemory=id
  account.recalled=items.map(e=>entrySnapshot(e.i))
  sheet('Kỷ niệm',`<h3>Ngày này năm trước</h3>
    ${items.map((e,i)=>`<button class=bookRow onclick="recallEntry(${i})"><span class=entryMeta>${e.stamp} ${e.time}</span><strong>${esc(e.text.slice(0,160))}</strong>${bookGlyph('arrow')}</button>`).join('')||'<p class=muted>Không có ghi chú nào vào đúng ngày này năm trước.</p>'}
    <h3>Gặp lại một bài đã lưu</h3>
    ${card?`<button class=bookRow onclick="closeSheet();readBookmark('${id}')"><span class=entryMeta>${esc(card.label)}</span><strong>${esc(card.title)}</strong>${bookGlyph('arrow')}</button>`:'<p>Khi bạn đánh dấu một bài trong Khám phá, An có thể gợi lại bài đó ở đây.</p>'}
    ${ids.length>1?'<button class="wide outline" onclick="showMemories()">Gợi lại bài khác</button>':''}`)
}
function recallEntry(i){
  const snapshot=account?.recalled?.[i]
  if(!sameEntry(snapshot))return showMemories()
  closeSheet();readEntry(snapshot.i)
}
function mailbox(){
  if(!account)return
  const today=localISO()
  account.mailRows=d.letters.slice().sort((a,b)=>a.open.localeCompare(b.open))
  sheet('Hộp thư',`<p>Viết cho mình một lá thư và chọn ngày đọc lại ngay tại đây.</p>
    <button class="wide pill" onclick="composeMail()">${bookGlyph('pen')}${account.mailDraft?'Viết tiếp thư':'Viết thư gửi tương lai'}</button>
    ${account.mailRows.map((l,i)=>`<div class=mailItem>
      <button onclick="readMail(${i})" ${l.open>today?'disabled':''}><span>${l.open>today?'Mở ngày '+dateLabel(l.open):'Đọc thư · '+dateLabel(l.open)}<small>Viết ngày ${dateLabel(l.sent)}</small></span></button>
      <button class=round aria-label="Xóa thư ${i+1}" onclick="deleteMail(${i})">${bookGlyph('bin')}</button></div>`).join('')}
    <small>Thư mở theo ngày trên máy khi bạn vào An. Không gửi email. Nội dung vẫn có trong dữ liệu tài khoản và tệp sao lưu.</small>`)
}
function composeMail(){
  if(!account)return
  sheet('Thư gửi tương lai',`<label class=datePick>Ngày mở thư<input id=mailDate type=date min="${tomorrow()}" value="${account.mailDraft?.open||tomorrow()}" onchange="draftMail()"></label>
    <textarea id=mailBody aria-label="Nội dung thư" rows=7 maxlength=50000 autocomplete=off placeholder="Gửi mình, khi bạn đọc những dòng này…" oninput="draftMail()"></textarea>
    <small>Bản nháp chỉ giữ trong thẻ này đến khi tải lại hoặc đăng xuất. Ngày hẹn không mã hóa nội dung thư.</small>
    <button class="wide pill" onclick="saveMail()">Hẹn ngày mở thư</button>
    <div class=row><button onclick="mailbox()">Để sau</button><button onclick="discardMail()">Bỏ nháp</button></div>`)
  el('mailBody').value=account.mailDraft?.body||''
}
function draftMail(){
  if(!account)return
  const body=el('mailBody').value,open=el('mailDate').value
  account.mailDraft=body.trim()?{open,body}:null
}
function discardMail(){
  if(account.mailDraft&&!confirm('Bỏ bản nháp thư này?'))return
  account.mailDraft=null
  mailbox()
}
function saveMail(){
  if(!account)return
  draftMail()
  const sent=localISO(),letter=account.mailDraft
  if(!letter)return el('mailBody').focus()
  if(!isCalendarDate(letter.open)||letter.open<=sent)return notify('Chọn một ngày từ ngày mai trở đi.')
  d.letters.unshift({...letter,sent})
  account.mailDraft=null
  save();mailbox();updateJournal()
}
function selectedMail(i){
  const l=account?.mailRows?.[i]
  return l&&d.letters.includes(l)?l:null
}
function readMail(i){
  const l=selectedMail(i)
  if(!l||l.open>localISO())return mailbox()
  sheet('Thư gửi mình',`<small>Viết ngày ${dateLabel(l.sent)}</small><p class=entryText style="font-size:${d.size}px">${esc(l.body)}</p><button class="wide outline" onclick="mailbox()">Về hộp thư</button>`)
}
function deleteMail(i){
  const l=selectedMail(i)
  if(!l)return mailbox()
  if(!confirm('Xóa lá thư này trên mọi thiết bị?'))return
  d.letters.splice(d.letters.indexOf(l),1)
  save();mailbox();updateJournal()
}
