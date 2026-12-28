const rapidChoices=[
  ['Bực bội',3,46,60],['Lo lắng',1,0,30],['Buồn',4,50,90],
  ['Mệt mỏi',2,51,60],['Xao nhãng',0,47,60],['Khó ngủ',-1,49,180]
]
function quickCare(){
  openWelcome(`${welcomeTop('Một phút cho mình')}
    <h2 id=welcomeTitle>Lúc này bạn thấy thế nào?</h2>
    <p class=muted>Chọn một cảm giác để bắt đầu ngay.</p>
    <div class=rapid>${rapidChoices.map(([label,m,id,sec],i)=>`<button class=outline onclick="quickStart(${i})">${m===-1?ic(5):moodIcon(m)}<span>${label}<small>${timeLabel(sec)}</small></span></button>`).join('')}</div>
    <button class="wide pill" onclick="askMood()">Xem gợi ý theo cảm xúc</button>
    <button class=wide onclick="moodJournal()">${ic(4)} Mình chỉ muốn viết</button>`)
}
function quickStart(i){
  const [,m,id,sec]=rapidChoices[i]
  closeWelcome()
  if(id===0)breathe(0,tab,m,sec)
  else startScene(id,m,sec)
}
// Count distinct cards in the foreground. Do not interrupt a reader, a
// sign-in or a draft. No browsing clock or mood history is persisted.
let pauseMeter,breakTimer
function resetBreak(){
  clearTimeout(breakTimer)
  pauseMeter={cards:new Set(),seconds:0}
}
resetBreak()
function observingFeed(){
  return !d.noBreak&&!listening&&tab===0&&!document.hidden&&!session&&!panel&&!bookmarkTrail&&
    !!el('stream')?.isConnected&&!document.querySelector('dialog[open]')
}
function countCard(id){
  if(!id||!observingFeed())return
  clearTimeout(breakTimer)
  breakTimer=setTimeout(()=>{
    if(!observingFeed()||trail[place]!==id)return
    pauseMeter.cards.add(id)
    checkBreak()
  },650)
}
function checkBreak(){
  if(!observingFeed()||(pauseMeter.seconds<300&&pauseMeter.cards.size<10))return
  const message=pauseMeter.cards.size>=10?'Bạn đã ghé qua 10 bài.':'Bạn đã đọc được 5 phút.'
  resetBreak()
  openWelcome(`${welcomeTop('Một khoảng nghỉ')}
    <h2 id=welcomeTitle>Bạn đã tìm thấy điều mình cần chưa?</h2>
    <p>${message} Thử rời mắt khỏi màn hình một lát, thả lỏng vai và nhìn ra xa.</p>
    <button class="wide pill" onclick="closeWelcome();breathe(0,0,-1,30)">Thở 30 giây</button>
    <button class=wide onclick="closeWelcome()">Tiếp tục đọc</button>`)
}
setInterval(()=>{if(observingFeed()){pauseMeter.seconds++;checkBreak()}},1000)
