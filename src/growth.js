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
function record(id){
  if(!account)return
  const date=complete(d,id)
  if(d.planDay<84)d.planDay=Math.max(d.planDay,Math.min(84,d.days.length))
  for(let k=1;k<plants.length;k++){
    if(d.planted[k] && (plants[k][2]===id||k===selected))d.planted[k]=[...new Set([...d.planted[k],date])]
  }
  save()
}
function plantDays(k){return k?d.planted[k]?.length||0:d.days.length}
function plantSlot(k){
  if(!account)return go(3)
  selected=k
  if(k&&!d.planted[k]){
    if(d.read.length<Object.keys(d.planted).length+1){selected=0;go(3);notify('Đánh dấu đọc xong một chương mới để nhận hạt giống.');return}
    d.planted[k]=[];save()
  }
  go(3)
}
function drawGarden(cv){
  const c=cv.getContext('2d')
  const hour=new Date().getHours(),night=d.dark||hour>=19||hour<5
  function oval(x,y,a,b,color){
    c.fillStyle=color;c.beginPath();c.ellipse(x,y,a,b,0,0,2*Math.PI);c.fill()
  }
  function frame(t){
    if(!cv.isConnected)return
    c.setTransform(2,0,0,2,0,0)
    const sky=c.createLinearGradient(0,0,0,340)
    sky.addColorStop(0,night?'#253768':hour>15?'#ffbc94':'#c1ecdf');sky.addColorStop(.49,night?'#978db4':'#fff5c7');sky.addColorStop(1,'#a5da82')
    c.fillStyle=sky;c.fillRect(0,0,360,380)
    oval(180,62,31,31,night?'#fffbd5':'#ffe57a')
    if(night)oval(192,54,28,28,'#46517c')
    for(let i=0;i<4;i++)oval(i*112,146,133,62+27*Math.cos(i*2),night?'#485f76':'#9ad5a4')
    for(let i=0;i<8;i++)oval(i*55,174,71,52+16*Math.sin(i),night?'#275550':'#6cb67d')
    oval(180,330,370,186,night?'#467266':'#c9e991')
    for(let i=0;i<31;i++){
      let x=(i*257)%361,y=171+(i*67)%195
      oval(x,y,4,2,night?'#89a375':'#faf4bc')
      if(i%4===0){for(let j=0;j<5;j++)oval(x+5*Math.cos(j*1.26),y+5*Math.sin(j*1.26),3.6,3.6,'#fff3dd');oval(x,y,3,3,'#f7b04e')}
    }
    for(let i=0;i<16;i++)oval((i*137)%360,35+i*18+6*Math.sin(t/1200+i),1.8,1.8,'#fff5be')
    positions.forEach(([x,y,s],k)=>{
      if(k&&!d.planted[k]){
        oval(x,y-12,30,17,'#ffffd98c');c.fillStyle='#416846';c.font='26px Nuni';c.textAlign='center';c.fillText('+',x,y-4);return
      }
      if(k===selected){oval(x,y,95*s,18*s,'#fff8a2');oval(x,y,87*s,13*s,'#e3bc68')}
      c.save();c.translate(x,y-s*126);c.scale(s,s)
      render(c,360,795,t/1000+k,false,growth(plantDays(k)).level,k)
      c.restore()
    })
    if(!d.still)setTimeout(()=>requestAnimationFrame(frame),65)
  }
  frame(0)
}
function gardenCard(){
  if(!account)return ""
  let k=selected, days=plantDays(k),[name,skill,id]=plants[k]
  let {label,next}=growth(days),planted=!k||d.planted[k]
  return `<small class=eyebrow>Góc bình yên</small><h1>Khu vườn nội tâm</h1><p class=muted>${d.days.length} ngày thực hành · ${d.done.length} buổi · ${Math.max(0,d.read.length-Object.keys(d.planted).length)} hạt</p>
  <div class=plot><canvas id=field width=720 height=760></canvas>
  ${positions.map(([x,y,s],i)=>'<button aria-label="'+plants[i][0]+'" onclick="plantSlot('+i+')" style="left:'+x/3.6+'%;top:'+(y-s*60)/3.8+'%"></button>').join('')}</div>
  <div class=card><div class=row><h2>${name}</h2><span class=badge>${planted?label:'Chưa trồng'}</span></div>
  <p>${skill} · ${days} ngày</p><progress max="${next||60}" value="${Math.min(60,days)}"></progress>
  <p>${next?'Còn '+(next-days)+' ngày tập để đạt mốc '+growth(next).label+'.':'Hoa đã nở. Hãy tiếp tục chăm cây theo nhịp riêng.'}</p>
  <button class="pill wide" onclick="play(${id},3)">Thiền để tưới cây</button></div>
  <details><summary>Chăm vườn như thế nào?</summary><p>Chạm vào dấu cộng để trồng cây. Mỗi chương đánh dấu đọc xong tặng một hạt giống. Mầm Xanh nhận nước từ mọi buổi tập. Cây phụ nhận nước khi đang được chọn hoặc khi bạn tập bài của cây ấy. Mỗi ngày tính một lần, nghỉ tập vẫn giữ nguyên.</p>
  ${plants.map(([v,skill],i)=>list(v,skill,'plantSlot('+i+')')).join('')}
  <p>${stages.map((s,j)=>s+' · '+thresholds[j]+' ngày').join('<br>')}</p></details>
  <button class="chip wide" onclick="plan()">Hành trình 12 tuần</button>`
}
