// Local reading suggestions. No account, note, raw text or selected mood is
// persisted here. Only public item IDs and their current catalogue signatures.
const discoveryKey='anDiscoveryV1'
const mixedIds=[...new Set(mix)].flatMap(kind=>shelves[kind])
const catalogIds=Object.values(shelves).flat()
const catalogMarks=Object.fromEntries(catalogIds.map(id=>{
  const c=feedCards.get(id)
  return [id,lineKey(JSON.stringify([c.title,c.body,wisdomIndex.get(id),trueIndex.get(id),
    folkIndex.get(id),c.kind==='poem'?poemPicks[c.n]:null]))]
}))
let discovery,shuffling=false,trailBase=0

function restoreDiscovery(today=dayKey()){
  let saved={}
  try{saved=JSON.parse(storage[discoveryKey])||{}}catch{}
  const valid=id=>typeof id==='string'&&(Object.hasOwn(catalogMarks,id)||openID(id))
  const ids=list=>Array.isArray(list)?[...new Set(list.filter(valid))]:[]
  const votes=new Map()
  for(const pair of Array.isArray(saved.votes)?saved.votes.slice(-300):[]){
    if(Array.isArray(pair)&&valid(pair[0])&&[1,-1].includes(pair[1]))votes.set(pair[0],pair[1])
  }
  const fresh=new Set(ids(saved.fresh).filter(id=>feedCards.has(id)))
  if(saved.catalog&&typeof saved.catalog==='object'){
    for(const id of catalogIds)if(saved.catalog[id]!==catalogMarks[id])fresh.add(id)
  }
  const recent=ids(saved.recent).filter(id=>!fresh.has(id)).slice(0,120)
  const dayChanged=typeof saved.day==='string'&&saved.day!==today
  discovery={votes,recent,fresh,day:today,dayChanged}
  return discovery
}
function storeDiscovery(){
  const {votes,recent,fresh,day}=discovery
  try{
    storage[discoveryKey]=JSON.stringify({votes:[...votes],recent,fresh:[...fresh],day,catalog:catalogMarks})
  }catch{memoryOnly=true}
}
function recordOpenChanges(previous,ids){
  if(!discovery||!previous.length)return
  const prior=new Set(previous),next=new Set(ids)
  for(const id of ids)if(!prior.has(id))discovery.fresh.add(id)
  for(const id of prior)if(!next.has(id))discovery.fresh.delete(id)
  storeDiscovery()
}
function seenMoment(id){
  if(!Object.hasOwn(catalogMarks,id)&&!openID(id))return
  const state=discovery
  if(state.recent[0]===id&&!state.fresh.has(id)&&state.day===dayKey()&&!state.dayChanged)return
  state.recent=[id,...state.recent.filter(x=>x!==id)].slice(0,120)
  state.fresh.delete(id)
  state.day=dayKey()
  state.dayChanged=false
  storeDiscovery()
}
function cardTheme(id){
  const c=feedCards.get(id)
  if(!c)return
  if(c.kind==='words')return c.body
  return wisdomIndex.get(id)?.mood??c.mood??(c.kind==='write'?c.n:undefined)
}
// Theme and genre both matter. A cap stops any one subject from taking over.
function preferenceScores(){
  const genres=new Map(),topics=new Map()
  for(const [id,v] of discovery.votes){
    const c=feedCards.get(id)
    if(!c)continue
    const topic=cardTheme(id)
    genres.set(c.kind,(genres.get(c.kind)||0)+v)
    if(topic!==undefined)topics.set(topic,(topics.get(topic)||0)+v)
  }
  const cap=n=>Math.max(-3,Math.min(3,n||0))
  return id=>cap(genres.get(feedCards.get(id).kind))*5+cap(topics.get(cardTheme(id)))*3
    -(discovery.votes.get(id)===-1?36:0)
}
function activePool(surprise=false){
  if(openNames[feedMode])return openPools[feedMode]
  if(feedMode!=='all')return shelves[feedMode]
  if(feeling>=0)return catalogIds.filter(id=>cardTheme(id)===feeling)
  return shuffling||surprise?catalogIds:mixedIds
}
// Keep the editorial pattern as a default. Rank only inside the selected
// shelf or mood, always protecting recent reads before considering scores.
function suggestPage(start,count,history=[],surprise=false){
  const pool=activePool(surprise)
  const mixed=feedMode==='all'&&feeling<0
  const limit=Math.min(count,pool.length)
  const blocked=[...new Set([...history.slice(-60).reverse(),...discovery.recent])]
    .filter(id=>pool.includes(id))
  const score=preferenceScores(),result=[]
  const recent=new Set(discovery.recent)
  // Re-shuffling a small shelf must not force a replay in exactly the same order.
  const relax=!mixed&&(surprise||(shuffling&&start===0))
  const recentLimit=mixed?59:relax?Math.max(1,Math.floor(pool.length/3)):pool.length-1
  const random=shuffling||discovery.dayChanged||surprise
  const editorial=orderMoments(0,feedMode,feeling,(mixed?mixOffset:trailSeed)+start)
  const seed=mixed?mixOffset:trailSeed
  const ranks=new Map(pool.map((id,i)=>[id,i]))
  for(let step=0;step<limit;step++){
    const index=seed+start+step
    const baseline=editorial[step%editorial.length]
    const desired=feedCards.get(baseline)?.kind
    const avoid=new Set(blocked.slice(0,recentLimit))
    const previous=feedCards.get(blocked[0])?.kind
    let pick,best=-Infinity
    for(const id of pool){
      if(avoid.has(id)||result.includes(id))continue
      const c=feedCards.get(id)
      const position=(ranks.get(id)-index%pool.length+pool.length)%pool.length
      let value=surprise?Math.random()*16:random?Math.random()*6:1-position/pool.length
      if(!surprise){
        if(c.kind===desired)value+=random?1:4
        if(!random&&id===baseline)value+=1
        if(mixed&&c.kind===previous)value-=26
        if(discovery.fresh.has(id))value+=42
        if(!recent.has(id))value+=2
      }
      value+=score(id)
      if(value>best){best=value;pick=id}
    }
    if(!pick)break
    result.push(pick)
    blocked.unshift(pick)
  }
  return result
}
function pageSize(){
  return feeling>=0?6:Math.min(activePool().length,10)
}
function nextPage(){
  return suggestPage(trailBase+trail.length,pageSize(),trail)
}
function discoveryHint(text){
  const hint=el('discoveryHint')
  if(!hint)return
  clearTimeout(noticeTimer)
  hint.textContent=text
  noticeTimer=setTimeout(()=>{hint.textContent=''},2200)
}
function changeVote(id,direction){
  if(id!==trail[place]||![1,-1].includes(direction))return
  const votes=discovery.votes
  const undo=votes.get(id)===direction
  votes.delete(id)
  if(!undo)votes.set(id,direction)
  if(votes.size>300)votes.delete(votes.keys().next().value)
  storeDiscovery()
  const root=el('stream')
  for(const b of root.querySelectorAll('[data-moment="'+id+'"] [data-vote]')){
    b.setAttribute('aria-pressed',votes.get(id)===Number(b.dataset.vote))
  }
  // Preserve this card, keyboard focus and the entire backward path.
  const start=place+1
  const tail=suggestPage(trailBase+start,pageSize(),trail.slice(0,start))
  if(tail.length>1){
    trail.length=start
    while(root.children.length>start)root.lastElementChild.remove()
    trail.push(...tail)
    root.insertAdjacentHTML('beforeend',tail.map((key,i)=>feedEntry(key,start+i)).join(''))
    trimTrail(root)
  }
  discoveryHint(undo?'Đã bỏ phản hồi':direction>0?'An sẽ gợi ý thêm bài tương tự':'An sẽ gợi ý ít bài tương tự hơn')
}
function trimTrail(root){
  const excess=trail.length-40
  if(excess<=0)return
  trail.splice(0,excess)
  trailBase+=excess
  place-=excess
  if(root){
    for(let j=0;j<excess;j++)root.firstElementChild.remove()
    root.scrollTop=root.children[place].offsetTop
  }
}
function shuffleTrail(){
  if(activePool().length<2)return discoveryHint('Chủ đề này chỉ có một bài')
  const current=trail[place]
  startTrail(feedMode,feeling,null,true,current)
  discoveryHint('Đã xáo trộn danh sách')
}
function surpriseMe(){
  if(activePool().length<2)return discoveryHint('Chủ đề này chỉ có một bài')
  const before=trail.slice(0,place+1)
  const [id]=suggestPage(trailBase+before.length,1,before,true)
  if(!id)return
  trail=[...before,id]
  place=before.length
  trail.push(...nextPage())
  trimTrail()
  show(homePage(),0)
  app.querySelector('.surprise')?.focus({preventScroll:true})
}
function clearDiscovery(){
  if(!confirm('Xóa phản hồi và lịch sử gợi ý trên trình duyệt này? Các bài đã lưu trong Sổ tay vẫn được giữ.'))return
  discovery={votes:new Map(),recent:[],fresh:new Set(),day:dayKey(),dayChanged:false}
  storeDiscovery()
  try{storage.anMixPosition='0'}catch{}
  startTrail(feedMode,feeling)
  discoveryHint('Đã đặt lại gợi ý')
}
function voteButtons(id){
  if(!Object.hasOwn(catalogMarks,id)&&!openID(id))return ''
  return [[1,'Mình thích nội dung này'],[-1,'Ít hiển thị nội dung tương tự']].map(([n,label])=>
    `<button class="round rate" data-vote="${n}" aria-label="${label}" title="${label}" aria-pressed="${discovery.votes.get(id)===n}" onclick="changeVote('${id}',${n})">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10H3v11h4zm0 0 4-5 1-3c2 0 3 1 3 3l-1 4h5a2 2 0 0 1 2 2.5l-1.6 7.7A2.3 2.3 0 0 1 17 21H7Z"/></svg>
    </button>`).join('')
}
function bindPull(root){
  const tip=el('pullHint')
  let origin=null,armed=false
  const cancel=()=>{origin=null;armed=false;tip.hidden=true}
  root.addEventListener('touchstart',e=>{
    cancel()
    if(e.touches.length===1&&root.scrollTop<=0&&place===0&&!e.target.closest('button,a')){
      const {clientX:x,clientY:y}=e.touches[0]
      origin={x,y}
    }
  },{passive:true})
  root.addEventListener('touchmove',e=>{
    if(!origin)return
    if(e.touches.length!==1||root.scrollTop>1||place!==0)return cancel()
    const dy=e.touches[0].clientY-origin.y,dx=Math.abs(e.touches[0].clientX-origin.x)
    if(dy<0||dx>Math.max(12,dy))return cancel()
    if(dy<8){armed=false;tip.hidden=true;return}
    if(e.cancelable)e.preventDefault()
    armed=dy>=76
    tip.hidden=false
    tip.textContent=armed?'Thả để xáo trộn':'Kéo xuống để xáo trộn'
    tip.classList.toggle('ready',armed)
  },{passive:false})
  root.addEventListener('touchcancel',cancel,{passive:true})
  root.addEventListener('touchend',e=>{
    const ok=armed&&!e.touches.length&&root===el('stream')&&place===0
    cancel()
    if(ok)shuffleTrail()
  },{passive:true})
}


// Reopen the home feed on a new local day. Do not interrupt a reader,
// a meditation, a locked screen, a filtered list or an unfinished note.
document.addEventListener('visibilitychange',()=>{
  if(document.visibilityState!=='visible'||dayKey()===discovery.day||tab!==0||
     session||panel||feedMode!=='all'||feeling>=0||bookmarkTrail||document.querySelector('dialog[open]'))return
  startTrail('all',-1,null,true,trail[place])
})
