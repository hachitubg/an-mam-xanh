// Data is public and untrusted. It contains only editorial text, never HTML.
const libraryTopics={stoic:'Khắc kỷ',east:'Minh triết phương Đông',mind:'Tâm lý học',history:'Lịch sử',talk:'Giao tiếp',paradox:'Nghịch lý',science:'Khoa học',folkway:'Dân gian Việt Nam'}
const builtInDaily=__DAILY_JSON__
const dailyPath='https://raw.githubusercontent.com/hachitubg/an-mam-xanh/an-daily/src/daily.json'
const dailyKey='anPublicEditions1'
let dailyRequest,dailyChecked='',dailyFailed=false
function isDailyKey(id){return typeof id==='string'&&/^daily-\d{8}-\d\d$/.test(id)}
function validReadingCard(c){
  if(!c||!isDailyKey(c.id)||!isCalendarDate(c.date)||!c.id.startsWith('daily-'+c.date.replaceAll('-','')+'-')||
     !Object.hasOwn(libraryTopics,c.topic)||!Number.isInteger(c.mood)||c.mood<0||c.mood>5||
     !Number.isInteger(c.score)||c.score<85||c.score>100)return false
  const limits={title:70,body:115,story:750,meaning:520,question:175,action:210,source:135}
  return typeof c.url==='string'&&/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}\/[^\s<>"\\]{0,550}$/i.test(c.url)&&
    Object.entries(limits).every(([k,max])=>typeof c[k]==='string'&&c[k].trim().length>=5&&c[k].length<=max&&!/[\u0000-\u001f<>\u202a-\u202e\u2066-\u2069]/.test(c[k]))
}
function addEdition(rows,live=false){
  if(!Array.isArray(rows)||rows.length>2000)return 0
  const seen=new Set(shelves.knowledge.map(id=>norm(feedCards.get(id).title)))
  let added=0
  for(const r of rows){
    if(!validReadingCard(r)||feedCards.has(r.id)||seen.has(norm(r.title)))continue
    const {id,date,mood,topic,title,body,story,meaning,question,action,source,url}=r
    feedCards.set(id,{id,date,mood,topic,title,body,story,meaning,question,action,source,url,label:libraryTopics[topic],kind:'knowledge',cta:'Đọc tiếp'})
    seen.add(norm(title));shelves.knowledge.push(id);added++
    if(live){
      catalogIds.push(id)
      catalogMarks[id]=lineKey(JSON.stringify([title,body,null,null,null,null]))
      if(discovery)discovery.fresh.add(id)
    }
  }
  return added
}
shelves.knowledge=[]
modes.knowledge='Tri thức'
addEdition(builtInDaily)
function restoreEdition(){
  try{
    const saved=JSON.parse(storage[dailyKey])
    if(addEdition(saved.rows,true)||saved.rows?.some?.(validReadingCard))dailyChecked=saved.checked
  }catch{}
}
function dailyStatus(){
  const stamp=shelves.knowledge.map(id=>feedCards.get(id).date).sort().at(-1)
  return `${shelves.knowledge.length} bài · Mới nhất ${dateLabel(stamp)}${dailyFailed?' · Đang dùng bản có sẵn':dailyRequest?' · Đang cập nhật':''}`
}
// A check before the morning edition must not block the rest of the day.
function editionWindow(now=Date.now()){
  const vn=new Date(now+7*3600000)
  return vn.toISOString().slice(0,10)+'-'+(vn.getUTCHours()<6?'early':vn.getUTCHours()<12?'morning':'later')
}
function refreshEdition(force=false){
  if(dailyRequest)return dailyRequest
  if((!force&&dailyChecked===editionWindow())||!window.fetch)return
  dailyRequest=(async()=>{
    const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),12000)
    try{
      const result=await window.fetch(dailyPath,{credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal,cache:'no-cache'})
      if(!result.ok)throw Error()
      const text=await result.text()
      if(text.length>3500000)throw Error()
      const rows=JSON.parse(text)
      if(!Array.isArray(rows)||!rows.length||rows.length>2000||!rows.every(validReadingCard)||new Set(rows.map(c=>c.id)).size!==rows.length)throw Error()
      const n=addEdition(rows,true)
      dailyChecked=editionWindow();dailyFailed=false
      try{storage[dailyKey]=JSON.stringify({rows,checked:dailyChecked})}catch{}
      if(n){storeDiscovery();if(tab===4&&account)updateJournal()}
      if(force)notify(n?`Đã thêm ${n} bài`:'Bạn đã có bản mới nhất.')
    }catch{dailyFailed=true;if(force)notify('Chưa tải được bài mới. Bạn vẫn đọc được kho hiện tại.')}
    finally{
      clearTimeout(timeout)
      const status=el('editionStatus')
      if(status)status.textContent=dailyStatus().replace(' · Đang cập nhật','')
    }
  })().finally(()=>{dailyRequest=null})
  return dailyRequest
}
function readKnowledge(c){
  reader(c.id,c.label,c.title,'An biên soạn · '+dateLabel(c.date),paragraphs(c.story)+
    '<h3>Góc nhìn của An</h3>'+paragraphs(c.meaning),
    `<p class=prompt>${esc(c.question)}</p><aside class=smallStep><b>Thử hôm nay</b>${esc(c.action)}</aside>`+
    sourceInfo(c.source,c.url))
}
function topicIds(topic){
  return shelves.knowledge.filter(id=>feedCards.get(id).topic===topic)
}
function pickTopic(topic){
  if(!Object.hasOwn(libraryTopics,topic))return
  const ids=topicIds(topic)
  if(ids.length===1){enterMoment(ids[0]);return}
  startTrail(topic)
}
function chooseTopics(){
  sheet('Thế giới tri thức',`<small id=editionStatus>${dailyStatus()}</small>
    <button class="wide pill" onclick="startTrail('knowledge')">Lướt tất cả chủ đề</button>
    <div class=learnGrid>${Object.entries(libraryTopics).map(([key,label])=>`<button class=outline onclick="pickTopic('${key}')"><span>${label}</span><small>${topicIds(key).length} bài</small></button>`).join('')}</div>
    <h3>Mới trong An</h3>
    ${shelves.knowledge.slice().sort((a,b)=>b.localeCompare(a)).slice(0,6).map(id=>list(esc(feedCards.get(id).title),feedCards.get(id).label,`enterMoment('${id}')`)).join('')}
    <button class="wide outline" onclick="refreshEdition(true)">Kiểm tra bài mới</button>`)
}
function topicWeights(){
  const weights={}
  const add=(id,n)=>{
    const c=feedCards.get(id)
    if(!c)return
    const k=c.topic||c.kind
    weights[k]=(weights[k]||0)+n
  }
  if(account)for(const id of d.kept.slice(0,30))add(id,1)
  for(const [id,v] of discovery.votes)if(isDailyKey(id))add(id,v*2)
  return id=>{
    const c=feedCards.get(id)
    if(!c)return 0
    const k=c.topic||c.kind
    return (d.interests.includes(k)?6:0)+Math.min(5,Math.max(-5,weights[k]||0))
  }
}
function interests(){
  sheet('Sở thích đọc',`<p>Chọn vài chủ đề để gặp thường xuyên hơn. Bạn vẫn sẽ thấy những điều ngoài lựa chọn của mình.</p>
    <div class=chips>${Object.entries({...libraryTopics,...modes}).filter(([k])=>k!=='all'&&k!=='knowledge').map(([k,v])=>`<button class=chip data-interest="${k}" aria-pressed="${d.interests.includes(k)}" onclick="this.setAttribute('aria-pressed',this.getAttribute('aria-pressed')!=='true')">${v}</button>`).join('')}</div>
    <small>Lựa chọn và phản hồi ở trên thiết bị này. Khi đăng nhập, An cũng ưu tiên những chủ đề bạn đã lưu.</small>
    <button class="wide pill" onclick="setInterests()">Áp dụng</button>`)
}
function setInterests(){
  d.interests=Array.from(el('sheet').querySelectorAll('[data-interest][aria-pressed=true]'),b=>b.dataset.interest)
  save();startTrail()
}
