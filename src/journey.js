// Local calendar dates keep a practice on the day it was completed.
const goals=['Theo lộ trình','Thư giãn','Tập trung','Hiểu mình','Kết nối']
const trails=[
  [],[0,2,7,16,20,23,4,9],[6,13,10,14,8,15,4,7],[16,17,19,21,24,40,26,27,44],[3,28,11,31,43,30,29,32,36]
]
const shortPaths=[[0,37,10],[0,37,10],[37,10,0],[5,0,37],[31,10,0]]
const relatedPart=[3,2,1,1,0,2,1,3,0,4,3,1,1,4,2,2,0,2,3,4,1,0,2,4,0,2,4,4,1,1,0,2,0,1,2,3,5,3,0,3,3,4,4,1,3]
const validDay=k=>typeof k==='string'&&/^\d{4}-\d{1,2}-\d{1,2}$/.test(k)
function moodEntry(before,after,date=dayKey()){
  const b=Number.isInteger(before)&&moods[before]?before:null
  const a=Number.isInteger(after)&&after>=0&&after<3?after:null
  return (b===null&&a===null)||!validDay(date)?null:{date,before:b,after:a}
}
function extraState(o){
  const option=(x,max)=>Number.isInteger(x)&&x>=0&&x<=max?x:0
  return {
    ambience:option(o?.ambience,3),volume:Number.isInteger(o?.volume)&&o.volume>=0&&o.volume<=100?o.volume:35,
    rate:[.72,.85,1].includes(o?.rate)?o.rate:.85,sky:option(o?.sky,3),
    goal:option(o?.goal,goals.length-1),budget:[3,5,10,15].includes(o?.budget)?o.budget:5,
    events:Array.isArray(o?.events)?o.events.filter(e=>validDay(e?.date)&&Number.isInteger(e.id)&&allSessions[e.id]&&Number.isInteger(e.seconds)&&e.seconds>=0&&e.seconds<=86400).map(({date,id,seconds,period})=>({date,id,seconds,...(Number.isInteger(period)&&period>=0&&period<4?{period}:{})})):[],
    feelings:Array.isArray(o?.notes)?o.notes.flatMap((v,i)=>{
      if(typeof v!=='string')return []
      const f=o.feelings?.[i]
      return [f&&validDay(f.date)?moodEntry(f.before,f.after,f.date):null]
    }):[]
  }
}
function nextPractice(state,day=dayKey()){
  const today=state.days.includes(day)
  const n=Math.max(0,state.days.length-Number(today))
  const base=state.goal?trails[state.goal]:weeks[Math.floor(n/7)%weeks.length].slice(1)
  const choices=base.filter(id=>practices[id].min<=state.budget)
  const pool=choices.length?choices:shortPaths[state.goal]
  const index=state.goal||!choices.length?n:n%7
  let pick=pool[index%pool.length]
  if(!today&&pool.length>1&&pick===state.done.at(-1))pick=pool[(index+1)%pool.length]
  const p=practices[pick],chapter=p.chapter-1
  return {n,p,chapter,part:Math.min(relatedPart[pick],lessons[chapter].length-1),today}
}
function dayCard(){
  const {n,p,today}=nextPractice(d)
  return `<div class=heading><h2>${today?'Bạn đã tập hôm nay':'Gợi ý hôm nay'}</h2>
    <button onclick="choosePath()">Điều chỉnh</button></div>
    <section class="card daily">
      <small>${goals[d.goal]} · ${d.budget} phút mỗi ngày${!d.goal?' · Tuần '+(Math.floor(n/7)%12+1):''}</small>
      <button onclick="play(${p.id},0)"><i class=play>${ic(9,true)}</i><span class=fill><small>${today?'Tập thêm nếu muốn':'Thực hành'} · ${p.min} phút</small><b>${p.title}</b></span>${ic(7)}</button>
    </section>`
}
function choosePath(){
  sheet('Nhịp tập của bạn',`<p>Bạn muốn dành khoảng thời gian này cho điều gì?</p>
    <div class=chips>${goals.map((label,i)=>`<button class=chip data-goal="${i}" aria-pressed="${d.goal===i}" onclick="pickOption(this,'goal')">${label}</button>`).join('')}</div>
    <h3>Mỗi ngày bạn có bao lâu?</h3>
    <div class=chips>${[3,5,10,15].map(n=>`<button class=chip data-budget="${n}" aria-pressed="${d.budget===n}" onclick="pickOption(this,'budget')">${n} phút</button>`).join('')}</div>
    <small>An chọn một bài tập trong thời gian bạn có. Nghỉ vài hôm cũng không mất tiến độ.${account?'':' Đăng nhập để giữ lựa chọn trên nhiều thiết bị.'}</small>
    <button class="wide pill" onclick="savePath()">Áp dụng</button>`)
}
function pickOption(btn,key){
  el('sheet').querySelectorAll('[data-'+key+']').forEach(b=>b.setAttribute('aria-pressed',b===btn))
}
function savePath(){
  const get=key=>+el('sheet').querySelector('[data-'+key+'][aria-pressed=true]').dataset[key]
  d.goal=get('goal');d.budget=get('budget')
  closeSheet();save();refreshView()
}
function weekOf(offset,now=new Date()){
  const start=now.getDate()-(now.getDay()+6)%7+7*offset
  return Array.from({length:7},(_,i)=>new Date(now.getFullYear(),now.getMonth(),start+i,12))
}
function summaryFor(state,dates){
  const keys=dates.map(date=>dayKey(date))
  const events=state.events.filter(e=>keys.includes(e.date))
  const feelings=state.feelings.filter(f=>f&&keys.includes(f.date))
  const totals=keys.map(k=>events.filter(e=>e.date===k).reduce((v,e)=>v+e.seconds,0))
  const active=keys.map(k=>state.days.includes(k))
  const frequency=(field,i)=>feelings.filter(f=>f[field]===i).length
  return {active,dates,events,totals,feelings,days:active.filter(Boolean).length,seconds:totals.reduce((a,b)=>a+b,0),
    before:moods.map((_,i)=>frequency('before',i)),after:afterChoices.map((_,i)=>frequency('after',i))}
}
function timeLabel(sec){
  if(sec<60)return sec+' giây'
  return Math.floor(sec/60)+' phút'+(sec%60?' '+sec%60+' giây':'')
}
const shortDay=date=>date.getDate()+'/'+(date.getMonth()+1)
function practicePeriod(hour){
  return hour<5?3:hour<12?0:hour<18?1:hour<22?2:3
}
function weekInsights(w){
  const lines=[]
  const recent=w.events.filter(e=>Number.isInteger(e.period))
  const periods=['buổi sáng','buổi chiều','buổi tối','đêm muộn']
  const counts=periods.map((_,i)=>recent.filter(e=>e.period===i).length)
  const max=Math.max(...counts)
  if(recent.length>=3&&max>recent.length/2){
    const period=periods[counts.indexOf(max)]
    lines.push(max===recent.length?`Cả ${max} lần tập đều kết thúc vào ${period}.`:
      `Bạn thường tập vào ${period}. Có ${max} trong ${recent.length} lần tập kết thúc vào lúc này.`)
  }
  const paired=w.feelings.filter(f=>Number.isInteger(f.before)&&Number.isInteger(f.after))
  const groups=moods.map((_,i)=>paired.filter(f=>f.before===i))
  const byMood=groups.slice().sort((a,b)=>b.length-a.length)[0]
  if(paired.length>=2){
    const set=byMood.length>=2?byMood:paired
    const label=set===byMood?' khi thấy '+moods[set[0].before][0].toLowerCase():''
    const results=afterChoices.map((text,i)=>{
      const n=set.filter(f=>f.after===i).length
      return n?`${n} lần “${text}”`:''
    }).filter(Boolean).join(', ')
    lines.push(`Bạn đã tập ${set.length} lần${label}. Sau khi tập, bạn ghi lại ${results}.`)
  }
  if(!lines.length)return ''
  return `<section class=insights><h3>Điều bạn có thể nhận ra</h3>${lines.map(x=>'<p>'+x+'</p>').join('')}<small>Chỉ tính những lần bạn đã lưu khung giờ hoặc ghi cảm xúc cả trước và sau khi tập.</small></section>`
}
function recapButton(){
  const week=summaryFor(d,weekOf(0))
  const scale=Math.max(60,...week.totals)
  const bars=week.totals.map((n,i)=>`<i style="height:${week.active[i]?Math.max(20,100*n/scale):11}%;opacity:${week.active[i]?1:.28}"></i>`).join('')
  return `<button class="wide recap" onclick="weekly()">
    <span class=sparkWeek aria-hidden=true>${bars}</span><span class=fill><b>Nhìn lại tuần này</b><small>${week.events.length?week.events.length+' buổi · '+timeLabel(week.seconds):'Một lá thư từ Mầm Xanh'}</small></span>${ic(7)}
  </button>`
}
function moodGraph(title,labels,values){
  const max=Math.max(...values)
  if(!max)return ''
  return `<h3>${title}</h3>`+values.map((v,i)=>v?`<div class=gauge><span>${labels[i]}</span><span><i style="width:${100*v/max}%"></i></span><b>${v}</b></div>`:'').join('')
}
function letter(w,offset=0){
  const common=w.before.indexOf(Math.max(...w.before))
  const start=w.days===0?'Có những tuần mình cần nghỉ. Khi bạn muốn quay lại, mình vẫn ở đây.':
    `${offset?'Tuần ấy':'Tuần này'} bạn đã dành ${w.days} ngày để dừng lại bên mình.${w.events.length?' Lần gần nhất, bạn đã thử bài “'+allSessions[w.events.at(-1).id].title+'”.':''}`
  const prompt=w.after[2]?'Có lúc bạn thấy nặng hơn sau khi tập. Lần tới, mình có thể dừng sớm hoặc chỉ lắng nghe âm thanh quanh mình.':
    w.before[common]?`Bạn từng ghi lại cảm giác “${moods[common][0].toLowerCase()}”. Khi nhớ về lúc ấy, có điều gì bạn muốn nói với chính mình?`:
    'Có khoảnh khắc nhỏ nào trong tuần khiến bạn muốn mỉm cười khi nhớ lại?'
  return `<article class=letter><h3>Thư từ Mầm Xanh</h3><p>${start}</p><p>${prompt}</p><b>Hẹn bạn bên tán lá.</b></article>`
}
function weekly(offset=0){
  if(!account)return requireAccount('Nhìn lại tuần này',()=>weekly())
  const w=summaryFor(d,weekOf(offset)),peak=Math.max(60,...w.totals)
  const days=['T2','T3','T4','T5','T6','T7','CN']
  const chart=moodGraph('Cảm xúc đã ghi · số lần',moods.map(m=>m[0]),w.before)+moodGraph('Sau buổi tập · số lần',afterChoices,w.after)
  sheet('Một tuần của bạn',`<div class="row weekNav">
    <button aria-label="Tuần trước" onclick="weekly(${offset-1})">${ic(8)}</button>
    <b>${shortDay(w.dates[0])}${w.dates[0].getFullYear()===w.dates[6].getFullYear()?'':'/'+w.dates[0].getFullYear()} – ${shortDay(w.dates[6])}/${w.dates[6].getFullYear()}</b>
    <button aria-label="Tuần sau" ${offset===0?'disabled':''} onclick="weekly(${offset+1})">${ic(7)}</button></div>
    <div class=weekSummary><b>${w.days} ngày tập</b><span>${w.events.length} buổi · ${timeLabel(w.seconds)}</span></div>
    <div class=weekBars>${days.map((day,i)=>`<button onclick="el('dayCaption').textContent=this.title" title="${shortDay(w.dates[i])} · ${w.totals[i]?timeLabel(w.totals[i]):w.active[i]?'Đã tập':'Chưa có buổi tập'}">
      <span class=stem><i style="height:${w.active[i]?Math.max(8,100*w.totals[i]/peak):0}%"></i></span>${day}</button>`).join('')}</div>
    <small id=dayCaption role=status>Chạm vào một ngày để xem thời gian.</small>
    ${w.active.some((active,i)=>active&&!w.totals[i])?'<small>Một số ngày đã tập chưa có thông tin về thời lượng.</small>':''}
    ${weekInsights(w)}
    ${chart||'<p>Chưa có cảm xúc đã lưu trong tuần này.</p>'}
    <small>Chỉ tính cảm xúc bạn chọn lưu trong Sổ tay. An không phân tích nội dung nhật ký.</small>
    ${letter(w,offset)}
    <details><summary>Lịch sử trong tuần</summary>${w.events.slice().reverse().map(e=>`<p>${e.date.split('-').reverse().slice(0,2).join('/')} · ${allSessions[e.id].title}<small>${timeLabel(e.seconds)}</small></p>`).join('')||'<p>Chưa có buổi nào được ghi thời lượng.</p>'}</details>`)
}
