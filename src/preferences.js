// Local reading suggestions. No account, note, raw text or selected mood is
// persisted here. Only public item IDs and their current catalogue signatures.
const discoveryKey='anDiscoveryV1'
const catalogIds=Object.values(shelves).flat()
const catalogMarks=Object.fromEntries(catalogIds.map(id=>{
  const c=feedCards.get(id)
  return [id,lineKey(JSON.stringify([c.title,c.body,wisdomIndex.get(id),trueIndex.get(id),
    folkIndex.get(id),c.kind==='poem'?poemPicks[c.n]:null]))]
}))
let discovery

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
  const genres=new Map(),topics=new Map(),favourite=topicWeights()
  for(const [id,v] of discovery.votes){
    const c=feedCards.get(id)
    if(!c)continue
    const topic=cardTheme(id)
    genres.set(c.kind,(genres.get(c.kind)||0)+v)
    if(topic!==undefined)topics.set(topic,(topics.get(topic)||0)+v)
  }
  const cap=n=>Math.max(-3,Math.min(3,n||0))
  return id=>favourite(id)+cap(genres.get(feedCards.get(id).kind))*5+cap(topics.get(cardTheme(id)))*3
    -(discovery.votes.get(id)===-1?36:0)
}
function activePool(mode=feedMode,m=feeling){
  if(openNames[mode])return openPools[mode]
  if(Object.hasOwn(libraryTopics,mode))return topicIds(mode)
  if(mode!=='all')return shelves[mode]
  return m<0?catalogIds:catalogIds.filter(id=>cardTheme(id)===m)
}

// Fill the next few scroll positions with independent weighted draws.
// Each eligible item has a chance, including less preferred topics.
// Recent reads are excluded before sampling, even across browser visits.
function suggestPage(count,history=[],random=Math.random){
  const pool=activePool()
  const mixed=feedMode==='all'&&feeling<0
  const limit=Math.min(count,pool.length)
  const horizon=mixed?59:Math.min(59,Math.max(1,pool.length-2))
  const eligible=new Set(pool)
  const previous=[...new Set([...history.slice(-60).reverse(),...discovery.recent])]
    .filter(id=>eligible.has(id)).slice(0,Math.min(pool.length-1,horizon))
  const score=preferenceScores(),recent=new Set(discovery.recent)
  const weights=pool.map(id=>{
    const preference=Math.exp(Math.max(-3,Math.min(2,score(id)/6)))
    return preference*(recent.has(id)?1:2)
  })
  const result=[]
  while(result.length<limit){
    const lastKind=feedCards.get(previous[0])?.kind
    let pick,best=Infinity
    for(let i=0;i<pool.length;i++){
      const id=pool[i]
      if(previous.includes(id)||result.includes(id))continue
      const variety=mixed&&feedCards.get(id).kind===lastKind ? 0.24 : 1
      // An exponential draw selects an item in proportion to its weight.
      const draw=-Math.log1p(-random())/(weights[i]*variety)
      const priority=discovery.fresh.has(id)?-1/(1+draw):draw
      if(priority<best){best=priority;pick=id}
    }
    if(!pick)break
    result.push(pick)
    previous.unshift(pick)
    if(previous.length>horizon)previous.pop()
  }
  return result
}
function pageSize(){
  return feeling>=0?6:Math.min(activePool().length,10)
}
function nextPage(){
  return suggestPage(pageSize(),trail)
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
  const tail=suggestPage(pageSize(),trail.slice(0,start))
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
  place-=excess
  if(root){
    for(let j=0;j<excess;j++)root.firstElementChild.remove()
    root.scrollTop=root.children[place].offsetTop
  }
}
function clearDiscovery(){
  if(!confirm('Xóa phản hồi và lịch sử gợi ý trên trình duyệt này? Các bài đã lưu trong Sổ tay vẫn được giữ.'))return
  d.interests=[];save()
  discovery={votes:new Map(),recent:[],fresh:new Set(),day:dayKey(),dayChanged:false}
  storeDiscovery()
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
// Returning from the app switcher is a new visit to the feed. Leave
// readers, private screens, saved items and practice sessions untouched.
function resumeFeed(){
  if(listening||document.visibilityState!=='visible'||tab!==0||session||panel||bookmarkTrail||
     !el('stream')||document.querySelector('dialog[open]')||activePool().length<2)return
  startTrail(feedMode,feeling)
}
document.addEventListener('visibilitychange',resumeFeed)
