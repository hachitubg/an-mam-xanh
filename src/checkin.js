// A feeling stays in this dialog or the active session until a note is explicitly saved.
const moods=[
  ['Xao nhãng',6,13,'Mình sẽ thử một lượt với ý nghĩ về đồ ăn, rồi quay về cảm giác ở gót chân.','Điều gì cứ kéo sự chú ý của bạn đi?','#e9e2ff','#664a90'],
  ['Lo lắng',0,16,'Mình có thể nghỉ hai phút, thả lỏng vai và cảm nhận một hơi thở tự nhiên.','Có điều gì bạn muốn đặt xuống một lát?','#deedff','#37597e'],
  ['Mệt mỏi',2,9,'Mình thử đi từ trán xuống bàn chân để xem chỗ nào cần được nghỉ.','Cơ thể bạn đang muốn được nghỉ ở đâu?','#f8e1d8','#8e5040'],
  ['Bực bội',39,5,'Mình thử dừng tay, nới hàm rồi tìm một câu để nói điều bạn cần.','Điều gì vừa khiến bạn bực? Bạn mong người kia hiểu điều gì?','#ffdfdc','#a44139'],
  ['Buồn',23,3,'Mình sẽ bắt đầu từ chỗ lưng tựa ghế. Bạn có thể dừng hoặc bỏ qua bất kỳ bước nào.','Nếu có một người ngồi nghe, bạn muốn kể điều gì?','#e6e4fc','#5e588f'],
  ['Bình yên',3,32,'Bạn có thể dành một lời chúc cho người mình quý, rồi cho chính mình.','Điều gì vừa mang đến chút bình yên này?','#d7efdb','#326147']
]
function moodIcon(i){
  const [,,,,,bg,ink]=moods[i]
  const eyes=i===2||i===5?'M10 15q3 4 6 0m6 0q3 4 6 0':
    i===0?'M9 13h5m9 4h5M12 16v1m13-5v1':
    (i===3?'M9 11l6 3m8 0l6-3':i===1?'M10 13l5-3m8 0l5 3':'')+'M13 16v2m12-2v2'
  const mouth=['M15 25q2-3 4 0t4 0','M15 26q4-4 8 0','M16 25h6','M15 26q4-5 8 0','M15 27q4-5 8 0','M14 23q5 6 10 0'][i]
  return `<svg aria-hidden=true viewBox="0 0 38 38"><circle cx="19" cy="19" r="18" fill="${bg}"/><path d="${eyes}${mouth}" fill="none" stroke="${ink}" stroke-width="2.2" stroke-linecap="round"/></svg>`
}
function openWelcome(html){
  const w=el('welcome')
  w.innerHTML=html
  if(!w.open)w.showModal()
  w.scrollTop=0
}
function closeWelcome(){
  const w=el('welcome')
  if(w.querySelector('#thought')?.value.trim()&&!confirm('Bỏ phần bạn vừa viết mà chưa lưu?'))return false
  w.close();w.innerHTML=''
  return true
}
function welcomeTop(label){
  return `<div class=row><span class=brand>${ic(2)}${label}</span>
    <button class=round aria-label="Đóng lời hỏi thăm" onclick="closeWelcome()">×</button></div>`
}
function askMood(){
  openWelcome(`<div class=welcomeView><canvas id=hello width=860 height=244 aria-hidden=true></canvas>${welcomeTop(conditions().tones[0])}</div>
    ${quotePanel()}
    <h2 id=welcomeTitle>Bạn đang cảm thấy thế nào?</h2>
    <div class=moods>${moods.map(([name],i)=>`<button class=outline onclick="suggestMood(${i})">${moodIcon(i)}${name}</button>`).join('')}</div>
    <button class="wide outline" onclick="moodJournal()">${ic(4)} Mình chỉ muốn viết</button>
    <button class=wide onclick="closeWelcome()">Để sau</button>
`)
  const ctx=el('hello')?.getContext?.('2d')
  if(ctx){
    ctx.scale(2,2)
    landscape(ctx,430,122,0,conditions(),true)
    ctx.translate(287,68);ctx.scale(.37,.37);render(ctx,430,122,2,false)
  }
}
function suggestMood(i,alternate=false){
  const [name,first,second,reason]=moods[i]
  const p=practices[alternate?second:first]
  openWelcome(`${welcomeTop('Mầm gợi ý')}
    <button class=back onclick="askMood()">${ic(8)} Chọn lại cảm xúc</button>
    <div class=chosen>${moodIcon(i)}${name}</div>
    <h2 id=welcomeTitle>${p.title}</h2>
    <small>${p.min} phút · ${kinds[p.kind]}</small>
    <p>${alternate?p.goal:reason}</p>
    <button class="wide pill" onclick="closeWelcome();play(${p.id},0,${i})">${ic(9,true)} ${p.id===0?'Bắt đầu thở':'Vào bài tập'}</button>
    <button class="wide outline" onclick="closeWelcome();startTrail('all',${i})">${ic(14)} Khám phá theo cảm xúc</button>
    <button class="wide outline" onclick="moodJournal(${i})">${ic(4)} Mở ghi chú</button>
    <button class=wide onclick="suggestMood(${i},${!alternate})">${alternate?'Xem lại bài đầu':'Thử bài khác'}</button>
    <small>Kết thúc buổi tập, Mầm sẽ mở một trang ghi chú cho bạn.</small>`)
}
function moodJournal(i=-1,prompt){
  if(!account)return requireAccount('Viết vài dòng',()=>moodJournal(i,prompt))
  openWelcome(`${welcomeTop('Sổ tay')}
    <h2 id=welcomeTitle>${i<0?'Một chút cho mình':moods[i][0]}</h2>
    <label for=thought>${prompt?esc(prompt):i<0?'Lúc này bạn muốn viết điều gì?':moods[i][4]}</label>
    <textarea maxlength=50000 id=thought placeholder="Bạn có thể bắt đầu bằng vài từ…" oninput="el('keepThought').disabled=!this.value.trim()"></textarea>
    <small>Chỉ gửi phần viết và cảm xúc đến tài khoản của bạn khi bạn bấm lưu.</small>
    <button class="pill wide" id=keepThought disabled onclick="keepThoughtNote(${i})">Lưu vào sổ tay</button>
    <button class=wide onclick="if(closeWelcome())${prompt?'void 0':i<0?'askMood()':'suggestMood('+i+')'}">Quay lại</button>`)
}
function keepThoughtNote(i){
  if(!account)return
  const field=el('thought'),value=field.value.trim()
  if(!value)return
  const question=el('welcome').querySelector('label[for=thought]')?.textContent
  addNote((question&&question!==moods[i]?.[4]&&question!=='Lúc này bạn muốn viết điều gì?'?question+'\n':'')+(moods[i]?moods[i][0]+'\n':'')+value,i)
  field.value='';closeWelcome();go(4);notify(syncText(account))
}
function firstVisit(){
  el('welcome').oncancel=e=>{e.preventDefault();closeWelcome()}

}
