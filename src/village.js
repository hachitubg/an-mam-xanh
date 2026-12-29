// A trip belongs to the feed, not to the account. Only remember the last
// landscape and an optional fixed choice, never the items being read.
const villageImages=__VILLAGE_IMAGES__
const villageArt=[
  ['Diều trên đồng lúa','Cánh diều đỏ no gió. Đường về nhà hôm ấy dài thêm một quãng.'],
  ['Mùa phượng vĩ','Tiếng ve ran trên vòm lá, mấy đứa rủ nhau đạp xe thật chậm.'],
  ['Chuyến đò chiều','Một mái chèo khua, cả vạt nắng trên sông vỡ ra lấp lánh.'],
  ['Sớm bên ao sen','Chưa kịp mở cổng, đã nghe hương sen theo gió vào nhà.'],
  ['Thuyền giấy sau mưa','Sân gạch vừa ngập nước, mình đã có cả một dòng sông.'],
  ['Đường qua cổng làng','Tiếng đòn gánh kẽo kẹt. Bà đi chợ về, thế nào cũng có quà.'],
  ['Chiều trên triền đê','Mải đuổi chuồn chuồn, đến khi nghe gọi mới biết trời sắp tối.'],
  ['Đêm rước đèn','Qua mấy khúc quanh, đốm đèn ông sao vẫn chờ đứa đi sau cùng.'],
  ['Qua cầu miệt vườn','Bóng dừa chao trên con rạch nhỏ. Bên kia cầu, có bạn đang đợi.'],
  ['Tết nhà bà','Bà gấp lá dong, mình giữ sợi lạt. Chiếc bánh nhỏ nhất là phần mình.'],
  ['Nhặt vỏ ốc','Áp chiếc vỏ ốc vào tai, mình đem được cả tiếng biển về nhà.'],
  ['Trốn sau cây rơm','Nghe tiếng đếm đến mười, hai đứa nín thở mà vẫn bật cười.'],
  ['Ô ăn quan','Vạch phấn rồi cũng nhạt. Viên sỏi trắng nhất, mình vẫn nhớ nằm ở ô nào.'],
  ['Bà chải tóc','Cứ đến chỗ rối, bà lại nắm nhẹ lọn tóc phía trên cho mình đỡ đau.'],
  ['Đợi tàu qua','Đếm đến toa cuối cùng, hai đứa lại hẹn mai ra ngồi đếm tiếp.'],
  ['Đọc bên đèn dầu','Mèo đã ngủ từ lâu. Mình xin mẹ cho đọc nốt một trang nữa thôi.'],
  ['Chung một chiếc ô','Đứa nào cũng nghiêng ô về phía bạn. Về đến nhà, mỗi đứa ướt một bên vai.'],
  ['Tò he đầu ngõ','Chú vê viên bột bé bằng đầu ngón tay. Thoắt một cái, con gà đã có mào.'],
  ['Theo mẹ hái sen','Mẹ đặt một bông vào lòng mình. Suốt đường về, hai tay cứ khum khum giữ lấy.'],
  ['Bong bóng xà phòng','Có cả mái nhà và một khoảng trời trong chiếc bong bóng vừa bay qua.'],
  ['Sau xe của bố','Bố bảo ôm cho chặt. Mình áp má vào lưng áo còn thơm mùi nắng.'],
  ['Ổi chín sau vườn','Bà chỉ quả ổi vừa ngả vàng. Mình hái xuống, lấy vạt áo lau rồi chia đôi.'],
  ['Chợ sớm trên sông','Ghe chưa kịp ghé sát cầu, cô bán dứa đã cười hỏi thăm cả nhà.'],
  ['Buông câu','Phao vừa nhúc nhích, hai đứa đang kể dở câu chuyện bỗng im thin thít.'],
  ['Trăng non bên sông','Đèn nhà ai bật lên bên kia sông. Dưới chân mình, thêm một vì sao.']
]
const villageEvery=3
let villageRoute
function pictureIndex(value){
  const n=Number(value)
  return typeof value==='string'&&String(n)===value&&Number.isInteger(n)&&n>=0&&n<villageArt.length?n:-1
}
function pictureShuffle(last,random=Math.random){
  const list=villageArt.map((_,i)=>i)
  for(let i=list.length-1;i>0;i--){
    const j=Math.floor(random()*(i+1))
    ;[list[i],list[j]]=[list[j],list[i]]
  }
  if(list[0]===last)[list[0],list[1]]=[list[1],list[0]]
  return list
}
function storedArt(key){
  try{return storage[key]}catch{return undefined}
}
function newPictureRoute(first,locked=false){
  const previous=pictureIndex(storedArt('anVillageLast'))
  const order=pictureShuffle(previous)
  const pos=order.indexOf(first)
  if(pos>0)[order[0],order[pos]]=[order[pos],order[0]]
  return {order,steps:0,locked}
}
function currentPainting(){
  if(!villageRoute){
    const pin=pictureIndex(storedArt('anVillagePin'))
    villageRoute=newPictureRoute(pin,pin>=0)
  }
  return villageRoute.order[Math.floor(villageRoute.steps/villageEvery)]
}
function travelPictures(delta){
  const before=currentPainting(),route=villageRoute
  if(!delta||route.locked)return false
  route.steps=Math.max(0,route.steps+delta)
  while(route.steps>=route.order.length*villageEvery)route.order.push(...pictureShuffle(route.order.at(-1)))
  // Keep more history than the maximum 40 cards retained in the DOM.
  if(route.steps>=villageEvery*villageArt.length*3){
    route.order.splice(0,villageArt.length)
    route.steps-=villageEvery*villageArt.length
  }
  return currentPainting()!==before
}
function viewGlyph(){
  return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4" width="19" height="16" rx="4"/><circle cx="8" cy="9.5" r="1.6"/><path d="m3 17 4-4 3.5 3.5 5.5-6 5 5"/></svg>'
}
function villageMarkup(){
  const i=currentPainting()
  return `<div id=panorama class=land aria-hidden=true><img class=visible data-art="${i}" decoding=async fetchpriority=high onerror="this.hidden=true" src="${villageImages[i]}" alt=""></div>`
}
function rememberPainting(i){
  try{storage.anVillageLast=String(i)}catch{}
}
function displayPainting(){
  const frame=el('panorama')
  if(!frame?.isConnected)return
  const i=currentPainting()
  rememberPainting(i)
  // Never fade the old page out until the new file is decoded. A fast swipe
  // back cancels a pending replacement without leaving a blank background.
  const next=new Image()
  next.alt=''
  next.dataset.art=String(i)
  const show=()=>{
    if(!frame.isConnected||currentPainting()!==i)return
    const previous=frame.lastElementChild
    while(frame.childElementCount>1)frame.firstElementChild.remove()
    frame.append(next)
    const finish=()=>previous?.remove()
    if(lowMotion()){next.className='visible';finish();return}
    next.addEventListener('transitionend',finish,{once:true})
    requestAnimationFrame(()=>requestAnimationFrame(()=>next.className='visible'))
    setTimeout(finish,1200)
  }
  if(!next.decode)next.onload=show
  next.src=villageImages[i]
  if(next.decode)next.decode().then(show,()=>{})
}
function setPicturePin(locked,i=currentPainting()){
  villageRoute=newPictureRoute(i,locked)
  try{
    if(locked)storage.anVillagePin=String(currentPainting())
    else delete storage.anVillagePin
  }catch{}
}
function choosePainting(i,locked){
  setPicturePin(locked,i)
  displayPainting()
  closeSheet()
  discoveryHint(locked?'Đã giữ tranh này':'Đã đổi nền · Tự chuyển sau 3 bài')
}
function viewPainting(i=currentPainting()){
  if(tab!==0||!villageArt[i])return
  stopListening()
  const modal=el('sheet'),[name,line]=villageArt[i]
  modal.classList.remove('reader')
  const active=i===currentPainting(),fixed=active&&villageRoute.locked
  const prev=(i+villageArt.length-1)%villageArt.length,next=(i+1)%villageArt.length
  modal.innerHTML=`<div id=artBook>
    <div class=artHead><button aria-label="Bộ tranh" onclick="villageShelf()">${viewGlyph()} Bộ tranh</button>
    <span>${i+1} / ${villageArt.length}</span><button class=round aria-label="Đóng" onclick="closeSheet()">×</button></div>
    <div id=artFrame><img onerror="this.hidden=true;this.nextElementSibling.hidden=false" src="${villageImages[i]}" alt="${name}"><span hidden>Chưa tải được tranh. Hãy thử lại khi có mạng.</span></div>
    <div class=artNav><button aria-label="Tranh trước" onclick="viewPainting(${prev})">${ic(8)}</button>
    <h2 id=sheetTitle aria-live=polite>${name}</h2><button aria-label="Tranh sau" onclick="viewPainting(${next})">${ic(7)}</button></div>
    <p>${line}</p>
    <button class="pill artSet" onclick="choosePainting(${i},${!fixed})">${fixed?'Bật lại tự đổi tranh':active?'Giữ tranh này làm nền':'Chọn làm nền cố định'}</button></div>`
  if(!modal.open)modal.showModal()
  modal.scrollTop=0
  const image=el('artFrame')
  let start
  image.onpointerdown=e=>{if(e.isPrimary){start=[e.clientX,e.clientY];image.setPointerCapture(e.pointerId)}}
  image.onpointercancel=()=>start=null
  image.onpointerup=e=>{
    if(!e.isPrimary||!start)return
    const x=e.clientX-start[0],y=e.clientY-start[1]
    start=null
    if(Math.abs(x)>38&&Math.abs(x)>Math.abs(y)*1.5)viewPainting(x<0?next:prev)
  }
  el('artBook').onkeydown=e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();viewPainting(e.key==='ArrowLeft'?prev:next)}
  }
  el('artBook').querySelector('.round').focus({preventScroll:true})
}
function villageShelf(){
  const selected=currentPainting()
  sheet('Miền ký ức',`<p class=muted>Chạm để ngắm trọn tranh. Vuốt ngang để xem bức tiếp theo.</p>
    <label><input type=checkbox ${villageRoute.locked?'':'checked'} onchange="setPicturePin(!this.checked)"> Tự đổi tranh sau mỗi 3 bài</label>
    <div class=landAlbums>${villageArt.map(([name],i)=>`<button aria-pressed="${i===selected}" onclick="viewPainting(${i})"><img loading=lazy onerror="this.hidden=true" alt="" src="${villageImages[i]}"><span>${name}</span></button>`).join('')}</div>`)
}
