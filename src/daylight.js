const lightNames=['Bình minh','Vườn nắng','Hoàng hôn','Đom đóm','Đêm sao']
function lightPhase(h=new Date().getHours()){
  return h<5||h>=22?4:h<8?0:h<16?1:h<18?2:3
}
function updateLight(){
  const phase=d.lightMode<0?lightPhase():d.lightMode
  const dark=tab===0?phase>=3:d.dark
  document.body.classList.toggle('dark',!!dark)
  app.setAttribute('data-light',phase)
  if(tab===0){
    const badge=el('lightBtn')
    if(badge){badge.innerHTML=ic(dark?13:5);badge.setAttribute('aria-label','Không gian · '+lightNames[phase])}
  }
}
setInterval(()=>{if(tab===0&&!document.hidden)updateLight()},30000)
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&tab===0)updateLight()})
function daylightArt(){
  return `<div aria-hidden=true class=weather>
   <i class=orb></i><i class=mist></i>
   ${Array.from({length:26},(_,i)=>`<i class=spark style="left:${(13+i*31)%98}%;top:${5+(i*17)%78}%;animation-delay:-${i*.68}s"></i>`).join('')}
   <svg class=twig viewBox="0 0 100 114" fill="#538957" stroke="#416e4e" stroke-width="1.4">
    <path d="M99 114Q98 44 23 15" fill="none"/><path d="M43 26Q10 30 3 6Q32 1 43 26M69 48Q41 65 18 48Q38 31 69 48M83 67Q67 31 87 8Q104 41 83 67"/>
   </svg><svg class=flutter viewBox="0 0 42 40" fill="#f9ba60" stroke="#7e522e" stroke-width="1.4"><path d="M21 26Q-3 21 4 3Q19 4 21 26Q6 39 8 21"/><path d="M21 26Q44 21 38 3Q23 4 21 26Q36 39 34 21"/><path d="M21 28L21 15M17 10L21 15L25 10" fill="none"/></svg>
  </div>`
}
function lightSettings(){
  sheet('Không gian',`<button class="wide outline pictureShelf" onclick="villageShelf()">
      <img src="${villageImages[currentPainting()]}" alt=""><span><b>Miền ký ức</b><small>${villageRoute.locked?'Nền cố định':'Đổi sau mỗi 3 bài'} · ${villageArt.length} tranh</small></span>${ic(7)}</button>
    ${listening?'':'<button class="wide outline" onclick="listenPanel()">'+readerIcon('listen')+' Nghe cùng An</button>'}
    <h3>Ánh sáng</h3><p class=muted>${d.lightMode<0?'Theo giờ trên máy · '+lightNames[lightPhase()]:'Ánh sáng '+lightNames[d.lightMode].toLowerCase()}.</p>
    <div class=lights>${['Theo giờ',...lightNames].map((name,i)=>`<button class=outline aria-pressed="${d.lightMode===i-1}" onclick="setLight(${i-1})"><i class="tone t${i}"></i>${name}</button>`).join('')}</div>
    <label><input type=checkbox ${d.still?'checked':''} onchange="d.still=this.checked;document.body.classList.toggle('still',d.still);save()"> Giảm chuyển động</label>
    <label><input type=checkbox ${d.noBreak?'':'checked'} onchange="d.noBreak=!this.checked;resetBreak();save()"> Nhắc nghỉ sau 10 bài hoặc 5 phút</label>
    <h3>Âm thanh khi đọc</h3><div class=choices>${habitats.map((name,i)=>`<button class=outline aria-pressed="${(nature?.kind||0)===i}" onclick="startNature(${i});lightSettings()">${name}</button>`).join('')}</div>
    <small>Âm thanh dừng khi bạn rời Khám phá.</small><button class="wide pill" onclick="closeSheet()">Xong</button>`)
}
function setLight(i){
  d.lightMode=i;save();updateLight();closeSheet()
}
