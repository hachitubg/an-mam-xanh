// List state and unfinished writing belong only to the signed-in session.
function journalView(){
  return account.journal??={section:'notes',query:'',tag:'',month:'',mood:'',kind:'',oldest:false,limit:24}
}
function bookGlyph(key){
  const shape={
    check:'M4 12l5 5L20 6',
    pen:'M15 5l4 4M4 20l4-1L21 6a2.8 2.8 0 00-4-4L4 15zM13 21h8',
    pin:'M9 3h9l-1 3v5l3 3v1H5v-1l3-3V6L7 3zM12.5 15v6',
    filter:'M3 7h5m4 0h9M3 17h9m4 0h5M8 7a2 2 0 1 0 4 0 2 2 0 1 0-4 0M12 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
    arrow:'M9 6l6 6-6 6',
    search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0M15 15l6 6',
    bin:'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7'
  }
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${shape[key]}"/></svg>`
}
function addNote(text,before,after){
  if(!account)return
  if(account.draft?.target&&sameEntry(account.draft.target)){account.draft.target.i++;cacheDraft()}
  d.pinned=d.pinned.map(i=>i+1)
  d.feelings.unshift(moodEntry(before,after))
  d.notes.unshift(new Date().toLocaleString('vi-VN')+'\n'+text)
  if(tab===4)updateJournal()
  save()
}
// Keep the original timestamp byte-for-byte. Imported notes may have no timestamp.
function splitEntry(raw){
  const nl=raw.indexOf('\n'),line=nl<0?'':raw.slice(0,nl)
  const match=line.match(/^(?:(\d{1,2}:\d\d)(?::\d\d)?,?\s+)?(\d{1,2})\/(\d{1,2})\/(\d{4})(?:,?\s+(\d{1,2}:\d\d)(?::\d\d)?)?$/)
  if(match){
    const [,a,day,month,year,b]=match,date=new Date(+year,month-1,+day)
    if(date.getDate()===+day&&date.getMonth()+1===+month){
      const stamp=+day+'/'+(+month)+'/'+year
      return {prefix:line+'\n',text:raw.slice(nl+1),date,stamp,time:a||b||'',month:year+'-'+month.padStart(2,'0')}
    }
  }
  return {prefix:'',text:raw,stamp:'Chưa rõ ngày',time:'',month:''}
}
function entryDate(e,today=new Date()){
  if(!e.date)return e.stamp
  if(dayKey(e.date)===dayKey(today))return 'Hôm nay'
  const last=new Date(today);last.setDate(today.getDate()-1)
  return dayKey(e.date)===dayKey(last)?'Hôm qua':e.stamp
}
function journalRows(){
  const view=journalView(),q=norm(view.query)
  if(view.section!=='notes'){
    return d[view.section].map(id=>{
      const c=feedCards.get(id)
      const title=c?.title||'Bài chưa có trên máy'
      const label=c?.label||(isDailyKey(id)?'Chạm để tải lại bài':'Kiểm tra Kho mở')
      const meta=[label,title,c?.author,c?.body,c?.source,c?.story,c?.book,c?.work,wisdomIndex.get(id)?.author,c?.parts?.join(' ')].filter(Boolean).join(' ')
      return {id,title,label,meta,kind:c?.kind||'missing',missing:!c}
    }).filter(r=>(!view.kind||view.kind===r.kind)&&(!q||norm(r.meta).includes(q)))
  }
  const pinned=new Set(d.pinned)
  const rows=d.notes.map((raw,i)=>{
    const e=splitEntry(raw),feel=d.feelings[i]
    const mood=moods[feel?.before]?.[0]||'',after=afterChoices[feel?.after]||''
    return {...e,i,pin:pinned.has(i),mood,after}
  }).filter(e=>(!view.tag||hashtags(e.text).includes(view.tag))&&(!view.month||e.month===view.month)&&(!view.mood||e.mood===view.mood)&&
    (!q||norm([e.text,e.stamp,e.mood,e.after].join(' ')).includes(q)))
  return rows.sort((a,b)=>Number(b.pin)-Number(a.pin)||(view.oldest?-1:1)*
    (((b.date?.getTime()??0)-(a.date?.getTime()??0))||a.i-b.i))
}
// A short heading followed by a blank line is ordinary text in a backup.
function entryParts(text){
  const match=/^([^\n]{1,90})\n\n(?=\S)/u.exec(text)
  if(!match)return {title:'',body:text}
  return {title:match[1],body:text.slice(match[0].length)}
}
function entryContent(title,body){
  return [title?.trim(),body.trim()].filter(Boolean).join('\n\n')
}
function dateWords(date=new Date()){
  return date.toLocaleDateString('vi-VN',{weekday:'long',day:'numeric',month:'long'})
}
function tagLinks(text,max=4){
  const tags=hashtags(text)
  if(!tags.length)return ''
  return `<div class=paperTags>${tags.slice(0,max).map(t=>`<button type=button onclick="filterTag(this.textContent)">${esc(t)}</button>`).join('')}</div>`
}
function filterTag(tag){
  if(!account)return
  if(el('entry')?.open)closeEntry()
  const v=journalView()
  const toggle=v.tag===tag
  Object.assign(v,{tag:toggle?'':tag,month:'',query:'',mood:'',kind:'',limit:24,section:'notes'})
  el('bookQuery').value=''
  updateJournal()
  el('bookQuery').scrollIntoView?.({block:'center'})
}
function notePreview(e){
  const lines=e.text.trim().split(/\n+/).map(s=>s.trim()).filter(Boolean)
  if(e.mood&&lines[0]===e.mood&&lines.length>1)lines.shift()
  const title=lines.shift()||'Ghi chú'
  const summary=lines.join(' ').replace(/(?:^|\s)#[\p{L}\p{M}\p{N}_]{1,50}(?=\s|$)/gu,' ').trim()
  const tag=e.mood?`<span class=feelTag>${moodIcon(d.feelings[e.i].before)}${e.mood}</span>`:''
  return `<article class="paperCard${e.pin?' pinned':''}">
    <button class="note bookRow" onclick="readEntry(${e.i})">
    <span class=entryMeta>${e.pin?bookGlyph('pin'):''}${entryDate(e)}${e.time?' · '+e.time:''}${tag}</span>
    <strong>${esc(title.slice(0,220))}${title.length>220?'…':''}</strong>
    ${summary?`<span class=snippet>${esc(summary.slice(0,250))}</span>`:''}
    ${bookGlyph('arrow')}</button>${tagLinks(e.text,3)}</article>`
}
function savedPreview(e){
  const key=journalView().section
  return `<div class=bookMark><button class="bookRow savedCard"  onclick="${e.missing?(isDailyKey(e.id)?'refreshEdition(true)':'openMenu()'):`readBookmark('${e.id}')`}">
    <span class=entryMeta>${esc(e.label)}</span><strong>${esc(e.title)}</strong></button>
    <button class=removeMark aria-label="${key==='kept'?'Bỏ lưu':'Bỏ yêu thích'} · ${esc(e.title)}" onclick="if(confirm('Bỏ bài này khỏi danh sách?'))keepMoment('${e.id}','${key}')">${ic(key==='kept'?6:12,true)}</button></div>`
}
function readBookmark(id){
  if(!account||!feedCards.has(id))return
  const c=feedCards.get(id)
  if(['practice','rest','sound','quick'].includes(c.kind)&&!/^t\d+$/.test(id))return openSaved(id)
  enterMoment(id)
}
function journalResults(){
  const v=journalView(),isJournal=v.section==='notes',rows=journalRows()
  const filters=[v.tag,v.month&&v.month.split('-').reverse().join('/'),v.mood,v.kind&&bookmarkLabel(v.kind),v.oldest&&'Cũ nhất trước'].filter(Boolean)
  const reset='<button class="resetBook" onclick="resetBookFilters()">Đặt lại</button>'
  const summary=filters.length||v.query?`<div class=bookSummary><span>${rows.length} kết quả${filters.length?' · '+esc(filters.join(' · ')):''}</span>${reset}</div>`:''
  if(!rows.length){
    const empty=isJournal?'Trang đầu tiên của bạn':'Chưa có bài đã lưu'
    return summary+`<div class=bookEmpty>${isJournal?bookGlyph('pen'):ic(6)}
      <h2>${summary?'Chưa tìm thấy kết quả':empty}</h2>
      <p>${summary?'Thử một từ ngắn hơn hoặc bỏ bớt bộ lọc.':isJournal?'Hôm nay có điều gì bạn muốn nhớ lại?':'Chạm dấu trang khi đọc để giữ lại bài bạn thích.'}</p>
      ${summary||isJournal?'':'<button onclick="go(0)">Khám phá bài đọc</button>'}</div>`
  }
  let last=''
  return summary+rows.slice(0,v.limit).map(r=>{
    if(!isJournal)return savedPreview(r)
    const group=r.pin?'Đã ghim':r.date?'Tháng '+(r.date.getMonth()+1)+' · '+r.date.getFullYear():'Ghi chú cũ'
    const label=last===group?'':`<h2 class=bookGroup>${group}</h2>`
    last=group
    return label+notePreview(r)
  }).join('')+(rows.length>v.limit?`<button class="wide outline" onclick="journalView().limit+=24;updateJournal()">Xem thêm (${rows.length-v.limit})</button>`:'')
}
function updateJournal(){
  if(!account||tab!==4||!el('bookRows'))return
  el('bookRows').innerHTML=journalResults()
  if(el('rememberBar'))el('rememberBar').innerHTML=memoryNav()
  const v=journalView()
  el('bookFilter').setAttribute('aria-pressed',!!(v.tag||v.month||v.mood||v.kind||v.oldest))
  for(const k of ['notes','kept','hearts'])if(el('bookCount'+k))el('bookCount'+k).textContent=d[k].length
}
function resetBookFilters(section=journalView().section){
  account.journal=null
  journalView().section=section
  notebook()
}
function bookmarkLabel(kind){
  return modes[kind]||openNames[kind]||({practice:'Thực hành',read:'Bài đọc',quick:'Đọc nhanh',missing:'Chưa tải'})[kind]||'Khác'
}
function bookFilters(){
  const v=journalView()
  const select=(id,label,values,current)=>`<label class=bookChoice>${label}<select id="${id}"><option value="">Tất cả</option>${values.map(([key,name])=>`<option value="${esc(key)}" ${key===current?'selected':''}>${esc(name)}</option>`).join('')}</select></label>`
  const tags=v.section==='notes'?[...new Set(d.notes.flatMap(hashtags))].sort():[]
  const months=[...new Set(d.notes.map(raw=>splitEntry(raw).month).filter(Boolean))].sort().reverse()
  const kinds=[...new Set(v.section==='notes'?[]:d[v.section].map(id=>feedCards.get(id)?.kind||'missing'))]
  sheet('Bộ lọc',`<div class=bookChoices>${v.section==='notes'?
    select('bookMonth','Tháng',months.map(m=>[m,m.split('-').reverse().join('/')]),v.month)+
    (tags.length?select('bookTag','Thẻ',tags.map(t=>[t,t]),v.tag):'')+
    select('bookMood','Cảm xúc',moods.map(m=>[m[0],m[0]]),v.mood)+
    `<label><input type=checkbox id=bookOrder ${v.oldest?'checked':''}> Cũ nhất trước</label>`:
    select('bookGenre','Thể loại',kinds.map(k=>[k,bookmarkLabel(k)]),v.kind)}
    <button class="wide pill" onclick="applyBookFilters()">Áp dụng</button><button class=wide onclick="closeSheet();resetBookFilters()">Đặt lại</button></div>`)
}
function applyBookFilters(){
  const v=journalView()
  v.month=el('bookMonth')?.value||''
  v.tag=el('bookTag')?.value||''
  v.mood=el('bookMood')?.value||''
  v.kind=el('bookGenre')?.value||''
  v.oldest=!!el('bookOrder')?.checked
  v.limit=24
  closeSheet()
  updateJournal()
}
function bookHome(){
  const v=journalView(),journal=v.section==='notes'
  const tabs=[['notes','Nhật ký'],['kept','Đã lưu']]
  if(d.hearts.length||v.section==='hearts')tabs.push(['hearts','Yêu thích'])
  return `<section class=bookHome>
    <div class=bookCover>
      <span class=paperDay>${dateWords()}</span><h1>Sổ tay</h1>
      <button class=pill onclick="composeEntry()">${bookGlyph('pen')} ${account.draft?'Viết tiếp':'Viết ghi chú'}</button>
    </div>
    <div class=bookStatus><small data-sync role=status>${esc(syncText(account))}</small><button data-retry ${account.error?'':'hidden'} onclick="retrySync()">Thử lại</button></div>
    ${recapButton()}
    <div id=rememberBar>${memoryNav()}</div>
    <div class=bookTabs>${tabs.map(([k,name])=>`<button aria-pressed="${v.section===k}" onclick="resetBookFilters('${k}')">${name}<span id=bookCount${k}>${d[k].length}</span></button>`).join('')}</div>
    <div class=bookTools><label>${bookGlyph('search')}<input type=search id=bookQuery autocomplete=off spellcheck=false aria-label="Tìm trong ${journal?'nhật ký':'bài đã lưu'}" placeholder="${journal?'Tìm trong nhật ký':'Tìm bài, tác giả…'}" value="${esc(v.query)}" oninput="journalView().query=this.value;journalView().limit=24;updateJournal()"></label>
    <button id=bookFilter aria-label="Bộ lọc" aria-pressed="${!!(v.tag||v.month||v.mood||v.kind||v.oldest)}" onclick="bookFilters()">${bookGlyph('filter')}</button></div>
    <div id=bookRows>${journalResults()}</div>
    ${journalEditor()}
  </section>`
}
// Some mobile keyboards resize only the visual viewport, leaving a dialog's
// fixed actions behind the keyboard. Do not reposition on pinch zoom.
function fitEditor(){
  const viewport=window.visualViewport,modal=el('entry')
  if(!viewport||!modal?.open)return
  const inset=viewport.scale===1?Math.max(0,window.innerHeight-viewport.height-viewport.offsetTop):0
  const keyboard=inset>90
  modal.classList.toggle('keyboard',keyboard)
  if(keyboard){
    modal.style.setProperty('--entry-height',Math.max(140,viewport.height-6)+'px')
    modal.style.setProperty('--entry-inset',inset+'px')
  }else{
    modal.style.removeProperty('--entry-height')
    modal.style.removeProperty('--entry-inset')
  }
}
window.visualViewport?.addEventListener('resize',fitEditor)
window.visualViewport?.addEventListener('scroll',fitEditor)
function journalEditor(){
  return `<dialog id=entry aria-labelledby=entryTitle oncancel="event.preventDefault();closeEntry()">
    <div id=entryHead></div><div id=entryBody></div>
    <div id=entryEdit hidden>
      <div class=entryWhen><span id=paperDate></span>
        <label class=paperFeel><span id=moodFace></span><select id=entryMood aria-label="Cảm xúc" onchange="entryInput();if(!el('paperPrompt').hidden)nextPrompt()"><option value="">Cảm xúc</option>${moods.map(([name],i)=>`<option value="${i}">${name}</option>`).join('')}</select></label>
      </div>
      <input id=entryName placeholder="Tiêu đề (nếu muốn)" aria-label="Tiêu đề ghi chú" maxlength=90 autocomplete=off oninput="entryInput()" onkeydown="if(event.key==='Enter'&&!event.isComposing){event.preventDefault();el('note').focus()}">
      <div id=paperPrompt hidden><span></span><button aria-label="Gợi ý khác" onclick="nextPrompt()">${ic(7)}</button><button aria-label="Đóng gợi ý" onclick="el('paperPrompt').hidden=true">×</button></div>
      <textarea autocomplete=off id=note maxlength=50000 aria-label="Nội dung ghi chú" placeholder="Hôm nay, mình muốn nhớ…" oninput="entryInput()"></textarea>
      <div class=paperTools><button onclick="insertTag()" aria-label="Thêm thẻ"><b>#</b> Thẻ</button>
        <button onclick="nextPrompt()">${ic(15)} Gợi ý</button>
        <small id=paperCount></small><button id=dropDraft onclick="closeEntry(true)" aria-label="Bỏ nháp">${bookGlyph('bin')}</button>
      </div>
      <small class=entryInfo id=draftTip>Nháp được giữ riêng trong thẻ này.</small>
    </div>
    <div id=entryActions></div>
  </dialog>`
}
function nextPrompt(){
  const prompts=['Một khoảnh khắc rất nhỏ nào trong ngày khiến bạn mỉm cười?','Nếu hôm nay được làm lại một điều, bạn sẽ chọn điều gì?','Ai đã làm ngày của bạn dễ chịu hơn một chút?','Có điều gì bạn có thể để lại cho ngày mai?']
  const mood=el('entryMood').value
  if(mood)prompts.unshift(moods[Number(mood)][4])
  const hint=el('paperPrompt'),line=hint.querySelector('span')
  line.textContent=prompts[(prompts.indexOf(line.textContent)+1)%prompts.length]
  hint.hidden=false
}
function insertTag(){
  const input=el('note'),end=input.selectionEnd
  const prefix=end&&!/\s/.test(input.value[end-1])?' #':'#'
  if(input.value.length+prefix.length>input.maxLength)return
  input.focus()
  input.setRangeText(prefix,end,end,'end')
  entryInput()
}
function entryHead(title){
  el('entryHead').innerHTML=`<button class=round aria-label="Đóng" onclick="closeEntry()">×</button><h2 id=entryTitle>${esc(title)}</h2>`
  const modal=el('entry')
  if(!modal.open)modal.showModal()
  fitEditor()
  modal.scrollTop=0
}
function turnEntry(step){
  if(!validReading())return
  const entries=journalRows(),idx=entries.findIndex(e=>e.i===account.reading.i)
  const next=entries[idx+step]
  if(idx>=0&&next)readEntry(next.i)
}
function pageNavigation(i){
  if(journalView().section!=='notes')return ''
  const rows=journalRows(),idx=rows.findIndex(e=>e.i===i)
  if(idx===-1||rows.length<2)return ''
  return `<div class=turnPage><button aria-label="Ghi chú trước" onclick="turnEntry(-1)" ${idx===0?'disabled':''}>${bookGlyph('arrow')}</button>
    <span>${idx+1} / ${rows.length}</span>
    <button aria-label="Ghi chú sau" onclick="turnEntry(1)" ${idx===rows.length-1?'disabled':''}>${bookGlyph('arrow')}</button></div>`
}
function entrySnapshot(i){
  return {i,raw:d.notes[i],feel:JSON.stringify(d.feelings[i])}
}
function sameEntry(s){
  return !!s&&s.raw===d.notes[s.i]&&s.feel===JSON.stringify(d.feelings[s.i])
}
function readEntry(i){
  if(!account||typeof d.notes[i]!=='string')return
  const e=splitEntry(d.notes[i]),pin=d.pinned.includes(i)
  const f=d.feelings[i],m=moods[f?.before]?.[0],after=afterChoices[f?.after]
  account.reading=entrySnapshot(i)
  el('entryEdit').hidden=true
  const {title,body}=entryParts(e.text)
  el('entryBody').innerHTML=`<div class=entryTags>${m?`<span>${moodIcon(f.before)}${esc(m)}</span>`:''}${after?`<span>${esc(after)}</span>`:''}</div>
    ${title?`<h3 class=entryHeading>${esc(title)}</h3>`:''}
    <div class=entryText style="font-size:${d.size}px">${esc(body)}</div>
    ${pageNavigation(i)}`
  el('entryActions').innerHTML=`<button onclick="toggleEntryPin()">${bookGlyph('pin')}${pin?'Bỏ ghim':'Ghim'}</button>
    <button class=entryDelete onclick="removeEntry()">${bookGlyph('bin')}Xóa</button>
    <button class=pill onclick="editEntry()">${bookGlyph('pen')}Sửa</button>`
  entryHead(e.stamp+(e.time?' · '+e.time:''))
  el('entryHead').insertAdjacentHTML('beforeend','<button class=round aria-label="Đổi cỡ chữ" onclick="resizeEntry()">Aa</button>')
  el('entryBody').scrollTop=0
}
function resizeEntry(){
  d.size=sizes[(sizes.indexOf(d.size)+1)%sizes.length]
  el('entryBody').querySelector('.entryText').style.fontSize=d.size+'px'
  save()
}
function validReading(){
  if(!account)return false
  if(sameEntry(account.reading))return true
  closeEntry()
  notify('Ghi chú đã thay đổi trên thiết bị khác. Hãy mở lại.')
  return false
}
function toggleEntryPin(){
  if(!validReading())return
  const i=account.reading.i
  d.pinned=d.pinned.includes(i)?d.pinned.filter(n=>n!==i):[i,...d.pinned]
  save()
  closeEntry()
}
function removeEntry(){
  if(validReading()&&deleteNote(account.reading.i))closeEntry()
}
function deleteNote(i){
  if(!account||typeof d.notes[i]!=='string'||!confirm('Chuyển ghi chú vào thùng rác trên mọi thiết bị? Bạn có 30 ngày để khôi phục.'))return false
  if(account.draft?.target&&account.draft.target.i>i&&sameEntry(account.draft.target)){
    account.draft.target.i--
    cacheDraft()
  }
  d.trash=activeBin(d.trash)
  d.trash.unshift({raw:d.notes[i],deleted:Date.now(),pin:d.pinned.includes(i),feel:d.feelings[i]||null})
  d.notes.splice(i,1)
  d.feelings.splice(i,1)
  d.pinned=d.pinned.filter(n=>n!==i).map(n=>n>i?n-1:n)
  save()
  if(tab===4&&!el('entry')?.open)refreshView()
  return true
}
function editEntry(){
  if(!validReading())return
  if(account.draft&&!sameDraftTarget(account.reading)){
    if(!confirm('Bạn còn bản nháp khác. Mở bản nháp đó trước?'))return
    return composeEntry()
  }
  composeEntry(account.reading)
}
function sameDraftTarget(snapshot){
  return account.draft?.target?.i===snapshot.i&&sameEntry(account.draft.target)
}
function composeEntry(target){
  if(!account)return go(4)
  const draft=account.draft
  target=draft?.target||target
  const original=target?splitEntry(target.raw):null
  const {title,body}=entryParts(original?.text||'')
  const feel=target?JSON.parse(target.feel||'null'):null
  const mood=String(feel?.before??'')
  account.reading=null
  account.editing={target,initial:body,initialTitle:title,initialMood:mood}
  el('entryBody').innerHTML=''
  el('entryEdit').hidden=false
  el('entryMood').value=draft?.mood??mood
  el('entryName').value=draft?.title??title
  el('note').value=draft?.text??body
  el('paperDate').textContent=original?original.stamp:dateWords()
  el('paperPrompt').hidden=true
  el('paperPrompt').querySelector('span').textContent=''
  el('entryActions').innerHTML=`<button onclick="closeEntry()">Để sau</button><button class=pill id=saveEntry onclick="writeNote()">${target?'Lưu thay đổi':'Lưu ghi chú'} ${bookGlyph('check')}</button>`
  entryHead(target?'Sửa ghi chú':'Ghi chú mới')
  entryInput()
  el('note').focus()
  el('entryEdit').scrollTop=0
}
function entryInput(){
  if(!account?.editing)return
  const {target,initial,initialTitle='',initialMood=''}=account.editing,text=el('note').value
  const title=el('entryName').value,mood=el('entryMood').value
  const dirty=text!==initial||title!==initialTitle||mood!==initialMood
  account.draft=dirty&&(text.trim()||title.trim()||target||mood)?{target,text,title,mood}:null
  cacheDraft()
  el('saveEntry').disabled=!account.draft||!text.trim()
  el('dropDraft').hidden=!account.draft
  el('moodFace').innerHTML=mood?moodIcon(Number(mood)):ic(16)
  el('paperCount').textContent=(text.match(/\S+/gu)?.length||0)+' từ'
}
function closeEntry(discard=false){
  if(!account)return
  if(discard&&account.draft&&!confirm('Bỏ phần đang viết? Ghi chú đã lưu vẫn được giữ nguyên.'))return
  if(discard){account.draft=null;forgetDraft()}
  account.reading=account.editing=null
  el('entry').close()
  el('note').value=''
  el('entryName').value=''
  refreshView()
}
function writeNote(){
  if(!account)return go(4)
  const body=el('note').value
  if(!body.trim())return el('note').focus()
  const value=entryContent(el('entryName')?.value,body)
  const target=account.editing?.target
  const sameTabEdit=target&&sameEntry(target)
  if(sameTabEdit){
    const original=splitEntry(target.raw)
    d.notes[target.i]=original.prefix+value
    const mood=el('entryMood').value
    if(mood!==account.editing.initialMood){
      const prior=d.feelings[target.i]
      d.feelings[target.i]=moodEntry(mood?Number(mood):null,prior?.after,prior?.date||(original.date?dayKey(original.date):dayKey()))
    }
    save()
  }else{
    if(target&&!confirm('Ghi chú đã thay đổi trên thiết bị khác. Lưu phần bạn vừa viết thành một ghi chú mới?'))return
    const mood=el('entryMood')?.value
    addNote(value,mood?Number(mood):undefined)
  }
  account.draft=account.reading=account.editing=null
  forgetDraft()
  if(el('entry')?.open)el('entry').close()
  el('note').value=''
  el('entryName').value=''
  if(sameTabEdit&&journalView().section==='notes')refreshView()
  else resetBookFilters('notes')
  notify(sameTabEdit?'Đã sửa ghi chú':'Đã thêm vào Sổ tay')
}
