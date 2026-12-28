const reviewMilestones=[1,7,30]
function localDayNumber(iso=localISO()){
  return Date.parse(iso+'T00:00:00Z')/86400000
}
function restoredReviews(obj){
  const items=obj?.reviews
  if(!Array.isArray(items))return []
  return items.filter(row=>row&&typeof row.id==='string'&&obj.kept?.includes?.(row.id)&&isCalendarDate(row.saved)&&
    Number.isInteger(row.stage)&&row.stage>=0&&row.stage<reviewMilestones.length)
    .map(({id,saved,stage})=>({id,saved,stage}))
}
function reviewChange(id,keep){
  d.reviews=d.reviews.filter(row=>row.id!==id)
  if(keep)d.reviews.push({id,saved:localISO(),stage:0})
}
function dueReviews(today=localISO()){
  if(!account)return []
  return d.reviews.filter(r=>feedCards.has(r.id)&&d.kept.includes(r.id)&&localDayNumber(today)-localDayNumber(r.saved)>=reviewMilestones[r.stage])
}
function recallCard(id){
  const c=feedCards.get(id)
  if(!account||!c||!dueReviews().some(r=>r.id===id))return todaySheet()
  sheet('Nhớ lại một chút',`<small>${esc(c.label)}</small><h3>${esc(c.title)}</h3>
    <p>Trước khi mở lại, bạn còn nhớ điều gì? Đã có lúc nào bạn thử áp dụng nó chưa?</p>
    <details class=recall><summary>Xem lại ý chính</summary>${paragraphs(c.story||c.parts?.join('\n')||c.body)}
    <p class=prompt>${esc(c.question||wisdomIndex.get(id)?.question||'Điều gì trong bài còn ở lại với bạn?')}</p></details>
    <button class="wide pill" onclick="finishReview('${id}')">Đã ôn xong</button><button class=wide onclick="todaySheet()">Để sau</button>`)
}
function finishReview(id,today=localISO()){
  const r=dueReviews(today).find(item=>item.id===id)
  if(!r)return todaySheet()
  while(r.stage<3&&localDayNumber(today)-localDayNumber(r.saved)>=reviewMilestones[r.stage])r.stage++
  if(r.stage===3)reviewChange(id,false)
  save();todaySheet()
}
function dailySeed(today=localISO()){
  if(storage.anSeedDay===today&&shelves.knowledge.includes(storage.anSeedId))return feedCards.get(storage.anSeedId)
  const newest=shelves.knowledge.map(id=>feedCards.get(id)).filter(c=>c.date===today)
  const pool=newest.length?newest:shelves.knowledge.map(id=>feedCards.get(id))
  const card=pool[localDayNumber(today)%pool.length]
  try{storage.anSeedDay=today;storage.anSeedId=card.id}catch{}
  return card
}
function todaySheet(){
  if(location.protocol==='https:'&&location.hostname)refreshEdition()
  const c=dailySeed(),due=dueReviews()
  sheet('Hôm nay',`<section class=seedTile>
    <small>${ic(15)} Hạt giống · ${dateLabel(localISO())}</small>
    <h3>${esc(c.title)}</h3><p>${esc(c.body)}</p>
    <div class=seedTask><b>Thử một việc nhỏ</b>${esc(c.action)}</div>
    <button class="wide pill" onclick="enterMoment('${c.id}')">Đọc câu chuyện ${ic(7)}</button></section>
    ${due.length?`<h3>Đến lúc ôn lại · ${due.length}</h3>${due.slice(0,5).map(r=>list(esc(feedCards.get(r.id).title),'Mốc '+reviewMilestones[r.stage]+' ngày',`recallCard('${r.id}')`)).join('')}`:''}
    <button class="wide outline" onclick="chooseTopics()">Khám phá 8 chủ đề</button>
    <button class=wide onclick="interests()">Chọn sở thích đọc</button>
    <small>${account?'Bài mới đánh dấu sẽ được gợi ôn sau 1, 7 và 30 ngày.':'Đăng nhập ở Sổ tay để lưu và ôn bài sau 1, 7 và 30 ngày.'}</small>`)
}
function readingDock(){
  return `<div class=readingDock><button onclick="todaySheet()">${ic(15)} Hôm nay${dueReviews().length?' •':''}</button><button aria-label="Chế độ nghe" onclick="listenPanel()">${readerIcon('listen')}</button></div>
    <aside id=audioDock hidden></aside>`
}
function quietReading(active=!document.body.classList.contains('quietRead')){
  if(tab!==0)return
  document.body.classList.toggle('quietRead',active)
  if(!active)discoveryHint('Đã hiện các nút')
}
function setupReadingGestures(root){
  let touch=null
  root.addEventListener('pointerup',e=>{
    if(e.target.closest('button,input,select,a')||!e.isPrimary)return
    const now=performance.now()
    if(touch&&now-touch.at<350&&Math.hypot(touch.x-e.clientX,touch.y-e.clientY)<30){
      quietReading();touch=null
    }else touch={at:now,x:e.clientX,y:e.clientY}
  })
  root.addEventListener('pointercancel',()=>touch=null)
}
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&document.body.classList.contains('quietRead'))quietReading(false)
})
