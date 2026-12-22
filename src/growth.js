const stages = ['Gieo hạt','Nảy mầm','Vươn lá','Đón bướm','Kết nụ','Nở hoa']
const thresholds = [0,3,7,14,30,60]

function growth(days) {
  const level = thresholds.filter(n => n <= days).length - 1
  return {level, label: stages[level], next: thresholds[level+1]}
}

function dayKey(now = new Date()){
  return [now.getFullYear(),now.getMonth()+1,now.getDate()].join('-')
}
function complete(state, exercise, now = new Date()) {
  const key = dayKey(now)
  state.done.push(exercise)
  state.days = [...new Set([...(state.days || []), key])]
  return key
}

const plants=[
 ['Mầm Xanh','Sự chú ý',0],['Hồng An','Đồng cảm',28],['Nắng Mai','Động lực',24],
 ['Sen Nhỏ','Bình an',2],['Cỏ May','Biết ơn',31],['Xương Rồng','Phục hồi',26]
]
let selected=0
const positions=[[180,226,.68],[64,161,.41],[297,161,.41],[62,295,.4],[180,347,.37],[298,295,.4]]
function record(id,seconds=0){
  if(!account)return
  const date=complete(d,id)
  d.events.push({date,id,seconds:Math.min(86400,Math.max(0,Math.round(seconds)||0))})
  if(d.planDay<84)d.planDay=Math.max(d.planDay,Math.min(84,d.days.length))
  for(let k=1;k<plants.length;k++){
    if(d.planted[k] && (plants[k][2]===id||k===selected))d.planted[k]=[...new Set([...d.planted[k],date])]
  }
  save()
}
function plantDays(k){return k?d.planted[k]?.length||0:d.days.length}
function earnedSeeds(state){
  return Math.min(plants.length-1,state.read.length+Math.floor(state.days.length/3))
}
function plantSlot(k){
  if(!account)return go(3)
  delightedUntil=performance.now()+2500
  selected=k
  if(k&&!d.planted[k]){
    if(earnedSeeds(d)<Object.keys(d.planted).length+1){selected=0;go(3);notify('Tập đủ ba ngày hoặc đọc xong một chương để nhận thêm hạt.');return}
    d.planted[k]=[];save()
  }
  go(3)
}
function drawGarden(cv){
  const c=cv.getContext('2d')

  function oval(x,y,a,b,color){
    c.fillStyle=color;c.beginPath();c.ellipse(x,y,a,b,0,0,2*Math.PI);c.fill()
  }
  function frame(t){
    if(!cv.isConnected)return
    c.setTransform(2,0,0,2,0,0)
    const sky=conditions(),night=sky.night
    landscape(c,360,380,t/1000,sky)
    positions.forEach(([x,y,s],k)=>{
      if(k&&!d.planted[k]){
        oval(x,y-12,30,17,'#ffffd98c');c.fillStyle='#416846';c.font='26px Nuni';c.textAlign='center';c.fillText('+',x,y-4);return
      }
      if(k===selected){oval(x,y,95*s,18*s,'#fff8a2');oval(x,y,87*s,13*s,'#e3bc68')}
      c.save();c.translate(x,y-s*126);c.scale(s,s)
      render(c,360,795,t/1000+k,false,growth(plantDays(k)).level,k)
      c.restore()
    })
    if(!lowMotion())setTimeout(()=>requestAnimationFrame(frame),65)
  }
  frame(0)
}
function gardenCard(){
  if(!account)return ""
  let k=selected, days=plantDays(k),[name,skill,id]=plants[k]
  let {label,next}=growth(days),planted=!k||d.planted[k]
  return `<small class=eyebrow>Góc bình yên</small><h1>Khu vườn nội tâm</h1><p class=muted>${d.days.length} ngày thực hành · ${d.done.length} buổi · ${Math.max(0,earnedSeeds(d)-Object.keys(d.planted).length)} hạt</p>
  <div class=row><button class=chip onclick="weatherSheet()" data-sky>${skyLabel()}</button><button class=chip onclick="greetPlant()">Chào Mầm Xanh</button></div>
  <div class=plot><canvas id=field width=720 height=760></canvas>
  ${positions.map(([x,y,s],i)=>'<button aria-label="'+plants[i][0]+'" onclick="plantSlot('+i+')" style="left:'+x/3.6+'%;top:'+(y-s*60)/3.8+'%"></button>').join('')}</div>
  <div class=card><div class=row><h2>${name}</h2><span class=badge>${planted?label:'Chưa trồng'}</span></div>
  <p>${skill} · ${days} ngày</p><progress max="${next||60}" value="${Math.min(60,days)}"></progress>
  <p>${next?'Còn '+(next-days)+' ngày tập để đạt mốc '+growth(next).label+'.':'Hoa đã nở. Hãy tiếp tục chăm cây theo nhịp riêng.'}</p>
  <button class="pill wide" onclick="play(${id},3)">Thiền để tưới cây</button></div>
  ${recapButton()}
  <details><summary>Chăm vườn như thế nào?</summary><p>Chạm vào dấu cộng để trồng cây. Cứ ba ngày có tập, bạn nhận một hạt mà không cần tập liên tiếp. Đọc xong một chương cũng nhận một hạt. Vườn có năm chỗ trồng. Mầm Xanh nhận nước từ mọi buổi tập. Cây phụ nhận nước khi đang được chọn hoặc khi bạn tập bài của cây ấy. Mỗi ngày tính một lần, nghỉ tập vẫn giữ nguyên.</p>
  ${plants.map(([v,skill],i)=>list(v,skill,'plantSlot('+i+')')).join('')}
  <p>${stages.map((s,j)=>s+' · '+thresholds[j]+' ngày').join('<br>')}</p></details>
  <button class="chip wide" onclick="plan()">Hành trình 12 tuần</button>`
}
