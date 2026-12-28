// All remote text goes through textContent or esc. Break up dense prose only at sentence boundaries.
function paragraphParts(text){
  const parts=[]
  for(const line of text.normalize('NFC').split(/\r?\n/)){
    const clean=line.replace(/\s+/gu,' ').replace(/\s+([.,!?;:])/gu,'$1').trim()
    if(!clean)continue
    let block=''
    for(const sentence of clean.split(/(?<=[.!?…]["”’»]?)\s+(?=[“"«–—\p{Lu}])/u)){
      if(block&&(block.length+sentence.length>335||/^[“"«–—]/u.test(sentence))){
        parts.push(block);block=''
      }
      block+=(block?' ':'')+sentence
    }
    if(block)parts.push(block)
  }
  return parts
}
function paragraphs(text){
  return paragraphParts(text).map(line=>`<p>${esc(line)}</p>`).join('')
}
function sourceInfo(label,url,wiki=false){
  return `<div class=attribution><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>${wiki?' · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a><small>Đã lược định dạng và chú thích.</small>':''}</div>`
}
function reader(id,type,title,credit,body,notes='',action=''){
  const modal=el('sheet')
  modal.classList.add?.('reader')
  modal.innerHTML=`<div class=readBar><span>${esc(type)}</span>
    <button aria-label="Chia sẻ ảnh" onclick="shareCard('${id}')">${readerIcon('share')}</button>
    <button aria-label="Đổi cỡ chữ" onclick="readerSize()">Aa</button>
    <button aria-label="Đóng" onclick="closeSheet()">×</button></div>
    <div class=readScroll tabindex="0"><article class=readPage style="--reader-size:${d.size}px">
    <h2 id=sheetTitle>${esc(title)}</h2>${credit?`<div class=by>${esc(credit)}</div>`:''}
    <div class=prose>${body}</div>${notes}${action}
    </article></div>
    <footer class=readFoot data-moment="${id}">${saveButton(id)}
    <button class=saveClip hidden onpointerdown="event.preventDefault()">Lưu đoạn</button>
    ${tab===4?'<button class="pill continue" onclick="closeSheet()">Về sổ tay</button>':'<button class="pill continue" onclick="continueReading()">Tiếp tục khám phá '+ic(7)+'</button>'}</footer>`
  if(!modal.open)modal.showModal()
  modal.scrollTop=0
  setupClip(modal,title,credit)
  modal.querySelector('.readScroll')?.focus({preventScroll:true})
}
function readerSize(){
  d.size=sizes[(sizes.indexOf(d.size)+1)%sizes.length]
  const page=el('sheet').querySelector('.readPage')
  page?.style.setProperty('--reader-size',d.size+'px')
  save()
}
function continueReading(){
  closeSheet()
  if(tab!==0)return startTrail()
  if(place===trail.length-1)moreMoments()
  else{
    const root=el('stream')
    place++
    root.scrollTo({top:root.children[place].offsetTop,behavior:'instant'})
    root.onscroll()
  }
  el('stream')?.children[place]?.querySelector('.begin')?.focus({preventScroll:true})
}
function readWisdom(id){
  const c=wisdomIndex.get(id),quote=c.kind==='saying',essay=c.kind==='essay'
  const title=c.title
  const credit=essay?'An':c.author+' · '+c.book
  const text=quote?'':essay?paragraphs(c.passage):`<blockquote>${esc(c.passage)}</blockquote>`
  const notes=`${c.url?sourceInfo(c.credit+' · '+c.part,c.url):''}
    ${essay?'':'<h3>Góc nhìn của An</h3>'}
    <div class=prose>${paragraphs(c.comment)}</div><p class=prompt>${esc(c.question)}</p>`
  const action=essay?`<button class=thoughtBtn onclick="closeSheet();moodJournal(feeling,wisdomIndex.get('${id}').question)">${ic(4)} Viết suy nghĩ</button>`:
    id==='saying-attention'?`<button class=thoughtBtn onclick="closeSheet();breathe(0,0,feeling,30)">${ic(10)} Thở 30 giây</button>`:''
  reader(id,quote?'Danh ngôn':essay?'Triết lý':'Trích sách',title,credit,text,notes,action)
}
const taleFlights=new Map()
function loadTale(id){
  if(taleCache.has(id))return Promise.resolve(taleCache.get(id))
  if(taleFlights.has(id))return taleFlights.get(id)
  const c=feedCards.get(id)
  const pending=getOpenJSON('tales',{action:'parse',pageid:c.page,prop:'text'}).then(({parse})=>{
    if(parse.pageid!==c.page||parse.title!==c.title||typeof parse.text!=='string')throw Error('mismatch')
    const text=taleText(parse.text)
    if(taleCache.size>=24)taleCache.delete(taleCache.keys().next().value)
    taleCache.set(id,text)
    return text
  }).finally(()=>taleFlights.delete(id))
  taleFlights.set(id,pending)
  return pending
}
async function previewTale(card,id){
  if(card.dataset.preview)return
  card.dataset.preview='true'
  try{
    const first=paragraphParts(await loadTale(id))[0]
    if(card.isConnected&&first){
      const opening=first.match(/^.{35,98}?[.!?](?= |$)/u)?.[0]
      card.querySelector('p').textContent=first.length<=100?first:opening||first.slice(0,98).replace(/\s+\S*$/u,'').replace(/[.,;:…]+$/u,'')+'…'
    }
  }catch{delete card.dataset.preview}
}
async function readOpen(id){
  const c=feedCards.get(id),word=c.kind==='words'
  const url='https://'+openSources[c.kind]+'/w/index.php?'+(word?'oldid='+c.rev:'curid='+c.page)
  const credit=word?c.body:'Jean de La Fontaine'
  const note=word?'Cộng đồng Wikiquote sưu tầm. Tên chủ đề không xác nhận tác giả.':'Xem người dịch và chú thích tại bản gốc.'
  reader(id,word?'Câu hay':'Ngụ ngôn',c.title,credit,word?'':'<div id=taleBody role=status>Đang mở truyện…</div>',
    `<p class=sourceDesc>${note}</p>${sourceInfo(word?'Wikiquote':'Wikisource',url,true)}`)
  if(word)return
  const body=el('taleBody')
  try{
    const text=await loadTale(id)
    body.innerHTML=paragraphs(text)
  }catch{
    body.innerHTML=`<p>Chưa tải được truyện này. Bạn có thể thử lại hoặc đọc bản gốc.</p><button class="outline wide" onclick="readOpen('${id}')">Thử lại</button>`
  }
}

// The selected text belongs to the open dialog only. Save it only on an explicit click.
let clipEvents
function setupClip(modal,title,credit){
  clipEvents?.abort()
  const button=modal.querySelector('.saveClip')
  if(!button)return
  const page=modal.querySelector('.readPage')
  const toggle=modal.querySelector('.kept')
  const abort=clipEvents=new AbortController()
  let clip=''
  document.addEventListener('selectionchange',()=>{
    if(!page.isConnected||!modal.open){abort.abort();return}
    const selected=window.getSelection()
    if(document.activeElement===button)return
    clip=selected&&!selected.isCollapsed&&page.contains(selected.anchorNode)&&page.contains(selected.focusNode)?selected.toString().trim():''
    button.hidden=!clip
    toggle.hidden=!!clip
  },{signal:abort.signal})
  modal.addEventListener('close',()=>{if(!page.isConnected||!modal.open)abort.abort()},{signal:abort.signal})
  button.onclick=()=>{
    if(!clip)return
    const text=[title,credit,clip].filter(Boolean).join('\n\n')
    if(text.length>50000)return notify('Hãy chọn một đoạn ngắn hơn.')
    const keep=()=>{
      addNote(text)
      window.getSelection()?.removeAllRanges()
      clip=''
      button.hidden=true
      toggle.hidden=false
      notify('Đã thêm đoạn trích vào nhật ký')
    }
    if(account)keep()
    else requireAccount('Lưu đoạn vào sổ tay',keep)
  }
}
