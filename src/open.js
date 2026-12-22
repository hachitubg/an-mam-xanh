// Query only public, fixed topics. Neither query uses user input, the selected mood or an account.
const openTopics=['Hạnh phúc','Cuộc sống','Tình bạn','Thời gian','Sự thật','Hy vọng','Lòng tốt','Tình yêu','Im lặng','Kiên nhẫn','Trí tuệ','Học tập','Lòng biết ơn','Thành công','Thất bại','Niềm tin','Tự do','Lòng dũng cảm','Tâm hồn','Gia đình','Sách','Ước mơ','Nụ cười','Bình yên','Triết học','Tục ngữ Việt Nam','Tục ngữ Nhật Bản','Tục ngữ Trung Quốc','Tục ngữ Anh','Tục ngữ Pháp','Tục ngữ Nga','Tục ngữ Đức','Tục ngữ Ấn Độ','Tục ngữ Ý','Tục ngữ Ả Rập','Luận ngữ','Đạo đức kinh','Khổng Tử','Mạnh Tử','Lão Tử','Trang Tử','Socrates','Platon','Aristotle','Marcus Aurelius','Albert Einstein','Rabindranath Tagore','Victor Hugo','Lev Tolstoy','Benjamin Franklin']
const openNames={words:'Câu hay',tales:'Ngụ ngôn'}
const openSources={words:'vi.wikiquote.org',tales:'vi.wikisource.org'}
const openDay=86400000
function openURL(key,args){
  const params=args||(key==='words'?
    {prop:'revisions',rvslots:'main',rvprop:'ids|content',titles:openTopics.join('|')}:
    {list:'categorymembers',cmtitle:'Thể loại:Truyện ngụ ngôn La Fontaine',cmnamespace:0,cmlimit:500})
  return 'https://'+openSources[key]+'/w/api.php?'+Object.entries({action:'query',format:'json',formatversion:2,origin:'*',...params})
    .map(([k,v])=>k+'='+encodeURIComponent(v)).join('&')
}
async function getOpenJSON(key,args){
  const stop=new AbortController(),timer=setTimeout(()=>stop.abort(),12000)
  try{
    const response=await fetch(openURL(key,args),{signal:stop.signal,credentials:'omit',referrerPolicy:'no-referrer'})
    if(!response.ok)throw Error('source unavailable')
    return await response.json()
  }finally{clearTimeout(timer)}
}
// Compact stable identifiers survive changes to list order. Not used for authentication.
function lineKey(line){
  let value=2166136261
  for(const c of line)value=Math.imul(value^c.codePointAt(0),16777619)
  return (value>>>0).toString(36)
}
function openID(id){return /^(?:wq[1-9]\d{0,9}-[a-z0-9]{1,7}|ws[1-9]\d{0,9})$/.test(id)}
function cleanOpenText(t,max){
  return typeof t==='string'&&t.trim().length>0&&t.length<=max&&
    !/[\x00-\x1f<>[\]{}|@#&=\u200b-\u200f\u202a-\u202e\u2066-\u2069]|https?:|www\.|\S{23}/iu.test(t)
}
function openLine(raw){
  if(raw.length>600||!/^\*\s*[^*:#]/.test(raw))return ''
  const line=raw.slice(1).replace(/<ref\b[^>]*>.*?<\/ref>/gi,'').replace(/<ref\b[^>]*\/>/gi,'')
    .replace(/\[\[(?:[^\]|:]+\|)?([^\]|:]+)\]\]/g,'$1').replace(/'{2,}/g,'').replace(/\s+/g,' ').replace(/\s+([.,!?])/g,'$1').trim()
  if(!cleanOpenText(line,120)||line.length<19||line.split(' ').length<5||!/[\u00c0-\u1ef9]/u.test(line)||/^[*:\-–—]|[:;,–-]$|\.{3}|…|\.com|[/]|tác giả|xem thêm|chú thích|thiếu nguồn|tục ngữ [A-ZÀ-Ỹ]|chết|giết|chửi|đĩ |đàn bà|đánh vợ|đàn ông|máu|thù|ngu dốt|chó |tự tử|chiến tranh|bạo lực|tình dục|khốn|nô lệ/iu.test(line))return ''
  return line
}
function wikiWords(pages){
  const seen=new Set(),rows=[]
  for(const p of pages){
    const rev=p.revisions?.[0],content=rev?.slots?.main?.content
    if(!openTopics.includes(p.title)||typeof content!=='string'||!Number.isSafeInteger(rev.revid))continue
    let skip=false
    for(const raw of content.split('\n')){
      if(raw.startsWith('=='))skip=/xem thêm|liên kết|tham khảo|chú thích|gán sai|tranh cãi/i.test(raw)
      if(skip)continue
      const line=openLine(raw),tag=line.toLowerCase().replace(/[^\p{L}]/gu,'')
      if(!line||seen.has(tag))continue
      if(p.title.startsWith('Tục ngữ')&&!/(?:^| )(học|khôn|đức|lòng|tốt|thương|nghĩa|thầy|bạn|nhớ|khó|gắng|nhịn|nết|kiên|biết|đoàn kết|cần cù|nên|bền|chí|trí|lời|công|ơn|thật|hiền|nhân|đạo|tin|vui|cười|hiểu|nghe|nhẫn|giúp|thành|nghĩ|quen|thời gian|may mắn)(?:$|[ ,.])/iu.test(line))continue
      seen.add(tag)
      rows.push({page:p.pageid,title:p.title,line,rev:rev.revid})
    }
  }
  return rows
}
function openCard(key,row){
  const {page,title,line,rev}=row
  if(!Number.isSafeInteger(page)||page<=0||page>9999999999||!cleanOpenText(title,82))return
  if(key==='words'){
    if(!openTopics.includes(title)||!Number.isSafeInteger(rev)||rev<=0||typeof line!=='string'||!line||openLine('* '+line)!==line)return
    return {id:'wq'+page+'-'+lineKey(line),kind:key,label:'Wikiquote',title:'“'+line+'”',body:'Chủ đề · '+title,cta:'Suy ngẫm',page,rev}
  }
  if(!/[À-ỹ]/u.test(title))return
  return {id:'ws'+page,kind:key,label:'Ngụ ngôn',title,body:'Jean de La Fontaine · Wikisource',cta:'Đọc truyện',page}
}
async function fetchOpenRows(key){
  const {query}=await getOpenJSON(key)
  const rows=key==='words'?wikiWords(query.pages):query.categorymembers.filter(p=>p.ns===0).map(p=>({page:p.pageid,title:p.title}))
  const valid=rows.filter(row=>openCard(key,row)).slice(0,2500)
  if(!valid.length)throw Error('no suitable content')
  return valid
}

// Only public text and catalog entries live here. A failed refresh keeps the last good set.
const openPools={words:[],tales:[]},openTimes={},openAttempts={},openFlights={},openErrors={}
function installOpen(key,rows,stamp){
  if(!Array.isArray(rows)||!Number.isFinite(stamp)||stamp<=0||stamp>Date.now()+60000)return false
  const pool=new Set()
  for(const row of rows.slice(0,2500)){
    const c=row&&openCard(key,row)
    if(!c)continue
    feedCards.set(c.id,c)
    pool.add(c.id)
  }
  if(!pool.size)return false
  // Shuffle within the session. Keep this order until new data arrives.
  const ids=[...pool]
  for(let i=ids.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[ids[i],ids[j]]=[ids[j],ids[i]]
  }
  openPools[key]=ids
  openTimes[key]=stamp
  return true
}
function restoreOpen(){
  for(const key of Object.keys(openNames)){
    try{
      const entry=JSON.parse(storage['anOpenV1'+key])
      installOpen(key,entry.rows,entry.stamp)
    }catch{}
  }
}
function refreshOpen(key,manual=false){
  if(openFlights[key])return openFlights[key]
  const now=Date.now()
  if(!manual&&now-(openTimes[key]||0)<openDay)return
  if(now-(openAttempts[key]||0)<(manual?30000:300000))return
  openAttempts[key]=now
  openErrors[key]=false
  return openFlights[key]=fetchOpenRows(key).then(rows=>{
    const stamp=Date.now()
    if(!installOpen(key,rows,stamp))throw Error('empty result')
    try{storage['anOpenV1'+key]=JSON.stringify({rows,stamp})}catch{}
  }).catch(()=>{openErrors[key]=true}).finally(()=>{
    delete openFlights[key]
    updateOpenSheet()
    mixAhead()
  })
}
function checkOpen(manual=false){
  return Promise.all(Object.keys(openNames).map(key=>refreshOpen(key,manual)))
}
function openMenu(){
  sheet('Kho mở','<div id="openStatus" aria-live="polite"></div><p class=muted>An kiểm tra hai kho tiếng Việt sau mỗi 24 giờ khi bạn khám phá. Bài mới tùy cộng đồng đóng góp. Các câu trên Wikiquote có thể thiếu nguồn gốc.</p><button class="wide outline" onclick="retryOpen()">Kiểm tra lại</button><button class=wide onclick="startTrail()">Dành cho bạn</button>')
  checkOpen()
  updateOpenSheet()
}
function retryOpen(){
  if(Object.keys(openNames).every(k=>Date.now()-openAttempts[k]<30000))return notify('Chờ 30 giây giữa hai lần kiểm tra nhé.')
  checkOpen(true)
  updateOpenSheet()
}
function updateOpenSheet(){
  const status=el('openStatus')
  if(!status?.isConnected)return
  Object.entries(openNames).forEach(([key,name])=>{
    const n=openPools[key].length,site=key==='words'?'Wikiquote':'Wikisource'
    const time=n?new Date(openTimes[key]).toLocaleString('vi-VN',{hour:'2-digit',minute:'2-digit',day:'numeric',month:'numeric'}):''
    const desc=openFlights[key]?'Đang kiểm tra…':openErrors[key]?(n?'Đang dùng bản lưu '+time:'Chưa kết nối được'):'Đã tải lúc '+time
    let button=status.querySelector('[data-source="'+key+'"]')
    if(!button){
      button=document.createElement('button')
      button.className='row list'
      button.dataset.source=key
      button.onclick=()=>startTrail(key)
      status.append(button)
    }
    button.disabled=!n
    button.innerHTML=`<span class=fill><b>${name}${n?' · '+n:''}</b><small>${site} · ${desc}</small></span>${ic(key==='words'?17:1)}`
  })
}
function openBatch(mode,round){
  const pool=openPools[mode],n=pool.length
  if(!n)return []
  const ids=Array.from({length:Math.min(10,n)},(_,i)=>pool[(round*10+i)%n])
  if(ids.length===10)ids.push('pause')
  return ids
}
// Fill only cards still ahead of the user. Keep the visible item, active sheet and scroll position.
function mixedOpen(ids,mode,round,offset=0,from=0,mood=feeling){
  const picks=mode==='all'?[[mood>=0&&round===0?9:5,'words'],[8,'tales']]:mode==='saying'?[[1,'words'],[3,'words'],[5,'words'],[7,'words'],[9,'words']]:[]
  for(const [j,key] of picks){
    const i=offset+j,pool=openPools[key]
    if(!pool.length||i<from||!ids[i]||ids[i]==='pause'||openID(ids[i]))continue
    const id=pool[(mode==='saying'?round*5+(j-1)/2:round)%pool.length]
    if(!ids.includes(id))ids[i]=id
  }
  return ids
}
function mixAhead(){
  const root=el('stream')
  if(!root?.isConnected||tab!==0||!['all','saying'].includes(feedMode))return
  const next=mixedOpen([...trail],feedMode,batch,Math.max(0,trail.length-11),place+2)
  next.forEach((id,i)=>{
    if(id===trail[i])return
    root.children[i].outerHTML=feedEntry(id,i)
    trail[i]=id
  })
}
const taleCache=new Map()
function taleText(html){
  const template=document.createElement('template')
  template.innerHTML=html
  const doc=template.content
  doc.querySelectorAll('table,nav,style,script,.noprint,sup,.reference,.mw-editsection,.mw-references-wrap,.reflist,.ws-noexport,.licenseContainer,.pagenum').forEach(e=>e.remove())
  doc.querySelectorAll('br').forEach(e=>e.replaceWith('\n'))
  const paras=[...doc.querySelectorAll('.mw-parser-output p')].map(e=>e.textContent.trim())
    .filter(text=>text.length>0&&!/https?:|www\.|Wikidata|dự án wiki|Creative Commons/i.test(text))
  const result=paras.join('\n\n')
  if(result.length<60||result.length>20000)throw Error('unsupported story')
  return result
}
async function readOpen(id){
  const c=feedCards.get(id),word=c.kind==='words'
  const url='https://'+openSources[c.kind]+'/w/index.php?'+(word?'oldid='+c.rev:'curid='+c.page)
  const note=word?'Câu do cộng đồng sưu tầm. Tên chủ đề không xác nhận tác giả.':'Jean de La Fontaine · Bản tiếng Việt trên Wikisource. Xem người dịch và chú thích ở bản gốc.'
  const question=word?'Câu này gợi bạn nhớ đến điều gì trong ngày hôm nay?':'Nếu được bước vào truyện, bạn muốn nói gì với một nhân vật?'
  sheet(word?esc(c.body):esc(c.title),`<div class=wisdomText>
    ${word?`<blockquote cite="${url}">${esc(c.title)}</blockquote>`:'<p id=taleBody role=status>Đang mở truyện…</p>'}
    <div class=sourceNote><small>${note}</small>
    <a href="${url}" target="_blank" rel="noopener noreferrer">${word?'Wikiquote':'Wikisource'} · Bản gốc</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>
    <small>Chỉ hiển thị văn bản, đã lược định dạng.</small></div>
    <aside class=hint>${question}</aside></div>
    <button class="wide pill" onclick="closeSheet();moodJournal(feeling,feedCards.get('${id}').title)">${ic(4)} Viết suy nghĩ</button>
    <button class=wide onclick="closeSheet();breathe(0,0,feeling,30)">${ic(10)} Thở 30 giây</button>`)
  if(word)return
  const body=el('taleBody')
  try{
    if(!taleCache.has(id)){
      const {parse}=await getOpenJSON('tales',{action:'parse',pageid:c.page,prop:'text'})
      if(parse.pageid!==c.page||parse.title!==c.title||typeof parse.text!=='string')throw Error('mismatch')
      taleCache.set(id,taleText(parse.text))
    }
    body.textContent=taleCache.get(id)
  }catch{
    body.innerHTML=`Chưa mở được bản truyện này. Bạn có thể xem bản gốc bên dưới.<button class="outline wide" onclick="readOpen('${id}')">Thử lại</button>`
  }
}
