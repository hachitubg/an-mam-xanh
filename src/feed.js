// Stable ids only. The mood and the current position live in this tab.
let trail=[],place=0,feeling=-1,batch=0,feedMode='all'
const trailSeed=Math.floor(Math.random()*10000)
const storeKeys=['hearts','kept']
const sparks=[
  ['Nơi bàn chân chạm đất','Tâm trí vừa đi xa một chút? Thử tìm một điểm dưới gót chân. Chạm nhẹ xuống sàn, rồi thả ra. Bạn đã trở về.','Điều gì vừa kéo sự chú ý của bạn đi?'],
  ['Để ngày mai chờ một lát','Đặt tay lên đầu gối. Cảm nhận hơi ấm dưới lòng bàn tay. Trong một nhịp thở, bạn chỉ cần ở đây.','Có điều gì có thể đợi đến ngày mai?'],
  ['Cho đôi vai được nghỉ','Thử nhấc hai vai lên thật nhẹ rồi để chúng rơi xuống. Cảm nhận chiếc ghế đang đỡ lấy bạn.','Hôm nay bạn đã cố gắng vì điều gì?'],
  ['Trước khi nhấn gửi','Đặt điện thoại xuống một nhịp. Nới lỏng hàm. Khi đọc lại tin nhắn, bạn muốn người kia hiểu điều gì nhất?','Nếu có thể nói lại bằng một câu thật lòng, bạn sẽ nói gì?'],
  ['Ngồi bên nỗi buồn','Tựa lưng vào một nơi dễ chịu. Bạn có thể buồn một lát, như ngồi cạnh một người bạn đang cần được lắng nghe.','Bạn muốn được nghe lời nào vào lúc này?'],
  ['Giữ lại một niềm vui','Nhớ lại một điều nhỏ đã khiến bạn mỉm cười. Thử ở thêm với cảm giác ấy trong một hơi thở.','Bạn muốn cảm ơn ai hôm nay?'],
  ['Chiếc cốc trên tay','Đặt cả hai tay quanh chiếc cốc. Trước khi uống, thử nhận ra độ ấm, trọng lượng và mùi hương rất khẽ.','Có điều quen thuộc nào hôm nay bạn vừa để ý lại?'],
  ['Khoảng lặng trong lời nói','Lần tới khi trò chuyện, hãy thử để người đối diện nói hết câu. Chờ thêm một nhịp trước khi đáp lời.','Lần gần nhất bạn thấy mình được lắng nghe là khi nào?'],
  ['Mỗi bước một lần về','Trên đoạn đường ngắn từ bàn đến cửa, thử cảm nhận bàn chân nhấc lên, đưa tới rồi đặt xuống.','Bạn muốn đi chậm lại ở đoạn nào trong ngày?'],
  ['Một âm thanh ở xa','Lắng nghe âm thanh xa nhất mà bạn nhận ra. Rồi nghe âm thanh gần nhất. Cứ để chúng đến rồi đi.','Âm thanh nào khiến bạn nhớ đến nhà?'],
  ['Gọi tên điều đang có','Nếu cảm giác lúc này là thời tiết, bầu trời trong bạn đang thế nào? Nắng nhẹ, nhiều mây hay một cơn mưa?','Hãy kể về thời tiết trong lòng bạn bằng một câu.'],
  ['Một việc thôi','Chọn một việc nhỏ bạn có thể làm trong hai phút. Khép các cửa sổ khác lại và dành trọn hai phút cho việc ấy.','Việc nhỏ nào đáng để bạn dành sự chú ý bây giờ?']
]
const poetry=[
 ['Nhàn','Nguyễn Bỉnh Khiêm','Nếu có một khoảng thảnh thơi giữa ngày, bạn muốn dành nó ở đâu?'],
 ['Thu điếu','Nguyễn Khuyến','Đọc thật chậm và thử hình dung một gợn sóng nhỏ trên mặt ao.'],
 ['Bạn đến chơi nhà','Nguyễn Khuyến','Có người bạn nào mà bạn chỉ cần được ngồi cạnh là thấy đủ?'],
 ['Bánh trôi nước','Hồ Xuân Hương','Khi mọi thứ thay đổi, điều gì trong bạn vẫn vẹn nguyên?'],
 ['Thu vịnh','Nguyễn Khuyến','Thử nhìn qua cửa sổ một lần trước khi đọc. Bầu trời hôm nay có màu gì?'],
 ['Thu ẩm','Nguyễn Khuyến','Ghé vào một đêm thu qua những nét phác rất nhỏ của Nguyễn Khuyến.']
]
function momentCards(){
  const cards=[
    ['start','Thiền hơi thở','Thở cùng Mầm Xanh','Thả lỏng đôi vai. Để hơi thở đến và đi thật tự nhiên, cùng Mầm Xanh.','Bắt đầu thở','practice',0],
    ['mini','Thiền ngắn','Ba mươi giây cho mình','Tạm dừng một chút. Ngắm cánh bướm trên cành cây và để hơi thở trở về nhịp quen thuộc.','Thở 30 giây','quick',0],
    ['pause','Một khoảng nghỉ','Đến lúc ngẩng nhìn','Bạn vừa đi qua mười khoảnh khắc. Thử đặt điện thoại xuống, nhìn ra xa và để mắt nghỉ một lát.','Nghỉ cùng Mầm','rest',0],
    ['night','Âm thanh thiên nhiên','Dưới tán lá','Nghe một chút mưa, tiếng suối hay khu vườn về đêm. Bạn có thể nhắm mắt và nghỉ ở đây một lát.','Chọn âm thanh','sound',0]
  ]
  sparks.forEach(([title,body,question],i)=>{
    cards.push(['s'+i,'Một chút bình yên',title,body,'Thử thực hành','practice',moods[i]?.[1]??[10,11,4,7,16,6][i-6]])
    cards.push(['q'+i,'Chiêm nghiệm',question,'Nếu muốn, bạn có thể giữ lại câu trả lời trong sổ tay của mình.','Viết vài dòng','write',i])
  })
  poetry.forEach(([name,author,body],i)=>cards.push(['w'+i,'Thơ Việt · '+author,name,body,'Đọc bài thơ','poem',i]))
  lessons.forEach((sections,j)=>sections.forEach(([title,para],k)=>{
    const line=para.length<=132?para:(para.match(/^.{32,128}?[.!?](?= |$)/u)?.[0]||para.slice(0,114).replace(/\s+\S*$/u,'')+'…')
    cards.push(['l'+j+'-'+k,'Đọc ngắn · Chương '+(j+1),title,line,'Đọc tiếp','read',j,k])
  }))
  practices.slice(1).forEach(p=>cards.push(['p'+p.id,kinds[p.kind],p.title,p.goal,'Vào bài tập','practice',p.id]))
  quotes.forEach(([line],i)=>cards.push(['t'+i,'Search Inside Yourself','“'+line+'”','Chade-Meng Tan · An dịch','Ngồi yên một lát','quick',0]))
  for(const c of wisdomIndex.values()){
    const label=wisdomKinds[c.kind]+(c.kind==='essay'?' · An viết':'')
    cards.push([c.id,label,c.title,c.body,c.kind==='saying'?'Suy ngẫm':'Đọc tiếp',c.kind])
  }
  return new Map(cards.map(([id,label,title,body,cta,kind,n,k])=>[id,{id,label,title,body,cta,kind,n,k}]))
}
const feedCards=momentCards()
const modes={all:'Dành cho bạn',practice:'Thiền',...wisdomKinds,read:'Đọc ngắn',write:'Chiêm nghiệm',poem:'Thơ Việt'}
function orderMoments(round=0,mode=feedMode,m=feeling,seed=trailSeed){
  if(openNames[mode])return openBatch(mode,round)
  const base=seed+round*7
  const choose=(prefix,index)=>prefix+((index+12)%12)
  const readAt=(j)=>'l'+j+'-'+(base%lessons[j].length)
  const lines=[...feedCards.keys()].filter(id=>id[0]==='l')
  const slot=(i)=>lines[(base+i)%lines.length]
  const fresh=round===0,day=(base+8)%9
  const j=m<0?base%12:(m+round*2)%12
  const saying=pickWisdom('saying',seed,round,m)
  const excerpt=pickWisdom('excerpt',seed+1,round,m)
  const essay=pickWisdom('essay',seed+2,round,m)
  const all=[
    fresh?(m<0?'start':'s'+m):slot(0),
    m>=0&&fresh?'q'+m:saying,
    'mini',essay,excerpt,
    m>=0&&fresh?saying:choose('q',j+2),
    'p'+(m<0||!fresh?1+(base*3)%44:moods[m][2]),
    base%2?'night':'w'+((seed+round)%6),
    readAt(m<0||!fresh?day:[1,2,3,4,6,8][m]),
    base%2?choose('s',base):'t'+(base%quotes.length)
  ]
  let ids=all
  if(mode!=='all'){
    const pool=[...feedCards.values()].filter(c=>c.kind===mode||(mode==='read'&&c.id.startsWith('t'))||(mode==='practice'&&c.kind==='quick'))
    ids=Array.from({length:Math.min(10,pool.length)},(_,i)=>pool[(i+round*10+(mode==='practice'?0:seed))%pool.length].id)
  }
  const unique=[...new Set(ids)]
  if(mode==='all')for(const id of lines){if(unique.length===10)break;if(!unique.includes(id))unique.push(id)}
  if(unique.length===10)unique.push('pause')
  return mixedOpen(unique,mode,round,0,0,m)
}
function startTrail(mode='all',m=-1,id){
  closeSheet()
  if(openNames[mode]&&!openPools[mode].length)return openMenu()
  if(mode==='saying'||openNames[mode])checkOpen()
  batch=0;place=0;feeling=m;feedMode=mode
  trail=orderMoments()
  if(id)trail=[id,...trail.filter(x=>x!==id&&x!=='pause')].slice(0,10).concat('pause')
  go(0)
}
function resetTrail(){
  place=batch=0;feeling=-1;feedMode='all';trail=[]
}
function moreMoments(){
  if(place<trail.length-1){stepFeed(1);return}
  if(feedMode==='poem')return startTrail()
  if(openNames[feedMode]&&openPools[feedMode].length<10)return openMenu()
  const next=orderMoments(++batch)
  if(next[0]===trail.at(-1))[next[0],next[1]]=[next[1],next[0]]
  trail.push(...next)
  place=trail.length-next.length
  if(trail.length>44){trail.splice(0,next.length);place-=next.length}
  go(0)
}
function feedChooser(){
  sheet('Bạn muốn làm gì?',`<div class=choices>${Object.entries(modes).map(([key,label])=>`<button class=outline aria-pressed="${key===feedMode&&feeling<0}" onclick="startTrail('${key}')">${label}</button>`).join('')}</div>
    <button class="wide pill" onclick="openMenu()">${ic(1)} Kho mở · Câu hay và ngụ ngôn</button>
    <button class="outline wide" onclick="closeSheet();askMood()">${ic(12)} Chọn theo cảm xúc</button>
    <button class=wide onclick="closeSheet();go(1)">${ic(6)} Xem bài đã lưu</button>`)
}
function feedEntry(id,i){
  const c=feedCards.get(id),rest=id==='pause'
  const extra=wisdomIndex.get(id)||openNames[c.kind]
  const isText=extra||['read','poem','write'].includes(c.kind)
  const duration=c.kind==='practice'?practices[c.n].min+' phút':c.kind==='quick'?'30 giây':''
  const icon={practice:10,quick:10,write:4,rest:11,read:1,poem:1,saying:17,excerpt:1,essay:11,words:17,tales:1}
  return `<article class="moment ${c.kind==='words'?'saying openWords':c.kind==='tales'?'essay openTales':extra?c.kind:''} ${id==='start'?'first':''}" aria-label="${esc(c.title)}" data-moment="${id}" ${i!==place?'inert':''}>
  <div class=verse>
    <div class=kind>${c.kind==='sound'?soundIcon():ic(icon[c.kind])} ${c.label}${duration?'<i></i>'+duration:''}</div>
    <h1 class="${c.title.length>52?'long':c.title.length>29?'mid':''}">${c.id==='start'?'Thở cùng<br><em>Mầm Xanh</em>':esc(c.title)}</h1>
    <p>${esc(c.body)}</p>
    ${extra?.kind==='excerpt'?`<small class=credit>${esc(extra.byline)}</small>`:''}
    <div class=responses>
      <button class="pill begin" onclick="enterMoment('${id}')">${ic(isText?c.kind==='write'?4:1:9,!isText)} ${c.cta}</button>
      ${rest?'<button class="outline" onclick="moreMoments()">Xem tiếp</button>':storeKeys.map((key,j)=>`<button class="round ${key}" data-set="${key}" aria-label="${j?'Lưu bài':'Yêu thích'}" aria-pressed="${d[key].includes(id)}" onclick="keepMoment('${id}','${key}')">${ic(j?6:12,d[key].includes(id))}</button>`).join('')}
    </div>
  </div></article>`
}
function homePage(){
  if(!trail.length)trail=orderMoments()
  return `<div class=land aria-hidden=true></div>
  <div class=skyGlow aria-hidden=true></div>
  <button class=topic onclick="feedChooser()">${moods[feeling]?.[0]||modes[feedMode]||openNames[feedMode]} ${ic(7)}</button>
  <div class=stream id=stream aria-label="Khoảnh khắc của An">${trail.map(feedEntry).join('')}</div>
  <div class=rail><button class=round aria-label="Bài trước" onclick="stepFeed(-1)">${ic(8)}</button><div class=dots aria-hidden=true>${'<i></i>'.repeat(5)}</div><button class=round aria-label="Bài tiếp theo" onclick="stepFeed(1)">${ic(7)}</button></div>
  <button class=nextMoment onclick="stepFeed(1)"><span></span>${ic(7)}</button>`
}
function mountTrail(){
  const root=el('stream')
  if(!root?.isConnected)return
  let lastOpenCheck=0
  const align=()=>{root.scrollTop=root.children[place].offsetTop}
  align()
  function update(){
    // A queued scroll event can fire after opening another tab.
    if(!root.isConnected||root!==el('stream'))return
    let i=0
    for(const child of root.children)if(child.offsetTop<=root.scrollTop+root.clientHeight*.5)i++;else break
    place=Math.max(0,i-1)
    if(place>0&&['all','saying','words','tales'].includes(feedMode)&&Date.now()-lastOpenCheck>60000){
      lastOpenCheck=Date.now()
      checkOpen()
    }
    Array.from(root.children).forEach((a,j)=>a.inert=j!==place)
    const next=app.querySelector('.nextMoment'),last=place===trail.length-1
    next.querySelector('span').textContent=last?(feedMode==='poem'?'Dành cho bạn':'Xem thêm'):window.matchMedia('(max-width:760px),(max-aspect-ratio:1/1)').matches?'Vuốt lên':'Lướt để khám phá'
    next.hidden=trail[place]==='pause'
    const arrows=app.querySelectorAll('.rail button')
    arrows[0].disabled=place===0;arrows[1].disabled=next.hidden
    app.querySelectorAll('.dots i').forEach((dot,j)=>dot.classList.toggle('now',j===place%5))
    app.dataset.palette=place%5
  }
  root.onscroll=update;update()
}
function stepFeed(dir){
  if(dir>0&&place===trail.length-1){if(trail[place]!=='pause')moreMoments();return}
  const root=el('stream')
  const target=root.children[Math.max(0,place+dir)]
  root.scrollTo({top:target.offsetTop,behavior:lowMotion()?'instant':'smooth'})
}
document.addEventListener('keydown',e=>{
  if(tab!==0||panel||session||document.querySelector('dialog[open]')||e.altKey||e.metaKey||e.ctrlKey)return
  if(['ArrowDown','ArrowUp','PageUp','PageDown'].includes(e.key)){
    e.preventDefault();if(!e.repeat)stepFeed(e.key.endsWith('Up')?-1:1)
  }
})
function keepMoment(id,key){
  if(!account)return requireAccount(key==='kept'?'Lưu vào thư viện':'Bài yêu thích',()=>{keepMoment(id,key);refreshView()})
  const active=d[key].includes(id)
  d[key]=active?d[key].filter(x=>x!==id):[id,...d[key]]
  save()
  app.querySelectorAll?.(`[data-moment="${id}"] [data-set="${key}"]`).forEach(btn=>{
    btn.setAttribute('aria-pressed',!active)
    btn.innerHTML=ic(key==='hearts'?12:6,!active)
  })
  notify(active?'Đã bỏ khỏi danh sách':key==='kept'?'Đã lưu vào Thư viện':'Đã thêm vào Yêu thích')
}
function enterMoment(id){
  const c=feedCards.get(id)
  if(openID(id))return readOpen(id)
  if(wisdomIndex.has(id))return readWisdom(id)
  if(c.kind==='practice')return play(c.n,0,feeling)
  if(c.kind==='quick')return breathe(0,0,feeling,30)
  if(c.kind==='rest')return breathe(0,0,feeling,60)
  if(c.kind==='sound')return soundSheet()
  if(c.kind==='write')return moodJournal(feeling,c.title)
  if(c.kind==='poem')return openPoem(c.n)
  const [title,...ps]=lessons[c.n][c.k]
  const exercises=practices.filter(p=>p.chapter===c.n+1)
  const p=exercises[c.k%exercises.length]
  sheet(esc(title),`<small>Chương ${c.n+1} · Sổ học của An</small>
    <div class=poemBody>${ps.map(esc).join('\n\n')}</div>
    <button class="pill wide" onclick="closeSheet();play(${p.id},0,feeling)">${ic(9,true)} ${p.title} · ${p.min} phút</button>
    <button class=wide onclick="closeSheet();read(${c.n},false,${c.k})">${ic(1)} Mở cả chương</button>`)
}
function savedTray(key='kept'){
  if(!account)return requireAccount('Thư viện của bạn',()=>{go(1);savedTray(key)})
  const saved=d[key].map(id=>feedCards.get(id)||{id,missing:true})
  sheet(key==='kept'?'Đã lưu':'Yêu thích',saved.length?saved.map(c=>c.missing?`<div class=hint>Bài từ Kho mở chưa có trên thiết bị hoặc đã thay đổi.<button class=wide onclick="openMenu()">Kiểm tra Kho mở</button><button class=wide onclick="keepMoment('${c.id}','${key}');savedTray('${key}')">Bỏ khỏi danh sách</button></div>`:list(esc(c.title),c.label,`startTrail('all',-1,'${c.id}')`)).join(''):
    `<p>Bạn có thể chạm biểu tượng ${key==='kept'?'đánh dấu':'trái tim'} trên một bài để xem lại ở đây.</p><button class="wide pill" onclick="startTrail()">Khám phá</button>`)
}
function shelf(){
  return `<small class=eyebrow>Góc đọc</small><h1>Thư viện</h1>
  <div class=choices>${storeKeys.map((key,j)=>`<button class=outline onclick="savedTray('${key}')">${ic(j?6:12)} ${j?'Đã lưu':'Yêu thích'}${account?' · '+d[key].length:''}</button>`).reverse().join('')}</div>
  <div class=heading><h2>Đọc một chút</h2></div>
  <button class="row list openShelf" onclick="openMenu()">${ic(1)}<span class=fill><b>Kho mở</b><small>Câu hay và ngụ ngôn từ cộng đồng</small></span>${ic(7)}</button>
  <div class="choices shelves">
  ${Object.entries(wisdomKinds).map(([key,name],i)=>`<button class="tile ${i%2?'':'poemTile'}" onclick="startTrail('${key}')">${ic([17,1,11][i])}${name}</button>`).join('')}
  <button class=tile onclick="startTrail('read')">${ic(1)}Đọc ngắn</button>
  <button class="tile poemTile"  onclick="startTrail('poem')">${ic(1)}Thơ Việt</button>
  <button class=tile onclick="startTrail('write')">${ic(4)}Chiêm nghiệm</button></div>
  ${quotePanel()}<div class=heading><h2>Sách đang đọc</h2></div>
  <div class=bookTitle><span class=bookIcon>${ic(1)}<i></i></span><span>Search Inside Yourself<small>Chade-Meng Tan · Sổ học do An biên soạn</small></span></div>`
}
// Only fixed Vietnamese work titles leave the device. Render text, never remote HTML.
function poemURL(title){
  return 'https://vi.wikisource.org/w/api.php?action=parse&prop=text&format=json&formatversion=2&origin=*&page='+encodeURIComponent(title)
}
function poemLines(html){
  const tpl=document.createElement('template')
  tpl.innerHTML=html
  const doc=tpl.content
  doc.querySelectorAll('sup,script,style,.reference,.mw-editsection,.noprint,table,.reflist,.mw-references-wrap,nav').forEach(n=>n.remove())
  doc.querySelectorAll('br').forEach(n=>n.replaceWith('\n'))
  const poems=doc.querySelectorAll('.poem, .prp-poem')
  const lines=Array.from(poems.length?poems:doc.querySelectorAll('.mw-parser-output > p')).flatMap(p=>p.textContent.split('\n')).map(l=>l.trim()).filter(l=>l.length>4&&l.length<=96)
  if(lines.length<4||lines.length>20)throw Error('unexpected poem')
  return lines.join('\n')
}
const poetryCache=new Map()
async function openPoem(i){
  const [name,author,question]=poetry[i]
  sheet(name,`<small>${author}</small><div class=poemBody role=status>Đang mở bài thơ…</div>
    <p>${question}</p><button class="pill wide" onclick="closeSheet();moodJournal(feeling,poetry[${i}][2])">${ic(4)} Viết cảm nhận</button>
    <p class=muted>Nguồn <a href="https://vi.wikisource.org/wiki/${encodeURIComponent(name)}" target="_blank" rel="noreferrer">Wikisource tiếng Việt</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a> · chỉ hiện phần thơ</p>`)
  const body=el('sheet').querySelector('.poemBody')
  const stop=new AbortController(),limit=setTimeout(()=>stop.abort(),8000)
  try{
    if(!poetryCache.has(name)){
      const response=await fetch(poemURL(name),{credentials:'omit',referrerPolicy:'no-referrer',signal:stop.signal})
      if(!response.ok)throw Error()
      const data=await response.json()
      if(data.parse?.title!==name)throw Error()
      poetryCache.set(name,poemLines(data.parse.text))
    }
    body.textContent=poetryCache.get(name)
  }catch{
    body.innerHTML=`<p>Chưa tải được bài thơ từ Wikisource.</p><button class="outline wide" onclick="openPoem(${i})">Thử lại</button><button class=wide onclick="startTrail('read')">Đọc bài có sẵn của An</button>`
  }finally{clearTimeout(limit)}
}
