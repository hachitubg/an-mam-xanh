// Stable ids only. The mood and the current position live in this tab.
let trail=[],place=0,feeling=-1,feedMode='all'
let bookmarkTrail=false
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
// Keep q0–q11 attached to the original prompts for existing bookmarks.
// The theme is for filtering only. It isn't an answer or a reported mood.
const reflections=[
  [0,sparks[0][2],'Nhớ lại khoảnh khắc ngay trước khi bạn mở An.'],
  [1,sparks[1][2],'Thử nghĩ đến một việc trong danh sách hôm nay.'],
  [2,sparks[2][2],'Kể cả những việc chỉ mình bạn biết.'],
  [3,sparks[3][2],'Bạn có thể thử viết ở đây rồi để đó.'],
  [4,sparks[4][2],'Thử nói lời ấy với chính mình.'],
  [5,sparks[5][2],'Nhớ lại một cử chỉ nhỏ của người ấy.'],
  [5,sparks[6][2],'Có thể là mùi cà phê hay một vệt nắng trên tường.'],
  [4,sparks[7][2],'Người ấy đã làm gì để bạn thấy dễ nói hơn?'],
  [2,sparks[8][2],'Hình dung một bữa cơm hay đoạn đường về nhà.'],
  [5,sparks[9][2],'Dành một nhịp để nghe lại trong trí nhớ.'],
  [1,sparks[10][2],'Trời có thể vừa mưa vừa nắng.'],
  [0,sparks[11][2],'Thử chọn một việc làm được trong hai phút.'],
  [0,'Khi đặt điện thoại xuống, bạn muốn làm gì đầu tiên?','Hình dung động tác đầu tiên của mình.'],
  [1,'Điều bạn đang lo có phần nào còn chưa chắc sẽ xảy ra?','Thử kể lại riêng những gì bạn biết chắc.'],
  [2,'Nếu có mười phút thật sự rảnh, bạn muốn dùng chúng thế nào?','Nghỉ một lát cũng là một lựa chọn.'],
  [3,'Trong chuyện vừa rồi, điều gì khiến bạn thấy mình chưa được hiểu?','Thử bắt đầu bằng “Mình đã mong…”.'],
  [4,'Nếu một người bạn cũng trải qua hôm nay, bạn sẽ nói gì với họ?','Đọc lại lời ấy như thể họ đang nói với bạn.'],
  [5,'Khoảnh khắc nào hôm nay bạn muốn được sống lại một lần nữa?','Nhớ thêm một chi tiết nhỏ của lúc ấy.'],
  [0,'Trước khi bị ngắt quãng, bạn đang làm đến đâu?','Tìm lại dòng đang đọc hoặc câu đang viết dở.'],
  [1,'Có điều gì bạn có thể nhờ người khác giúp một tay?','Thử nghĩ đến một người và một lời nhờ cụ thể.'],
  [2,'Lúc này, phần nào trên cơ thể bạn đang muốn được nghỉ?','Để ý đôi mắt, quai hàm và hai vai.'],
  [3,'Nếu đợi thêm một phút rồi mới trả lời, bạn sẽ chọn lời nào?','Thử đọc thầm câu ấy một lần.'],
  [4,'Có ai bạn thấy dễ chịu khi ngồi cạnh, kể cả lúc cả hai im lặng?','Bạn có thể chỉ nhớ đến họ một lát.'],
  [3,'Sau cuộc trò chuyện này, bạn mong điều gì sẽ thay đổi?','Chọn một điều bạn có thể nói ra thật nhẹ nhàng.']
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
  sparks.forEach(([title,body],i)=>{
    cards.push(['s'+i,'Một chút bình yên',title,body,'Thử thực hành','practice',moods[i]?.[1]??[10,11,4,7,16,6][i-6]])
  })
  reflections.forEach(([theme,question,hint],i)=>{
    cards.push(['q'+i,'Câu hỏi cho mình',question,hint,'Viết vài dòng','write',theme])
  })
  poetry.forEach(([name,author,body],i)=>cards.push(['w'+i,'Thơ Việt · '+author,name,body,'Đọc bài thơ','poem',i]))
  lessons.forEach((sections,j)=>sections.forEach(([title,para],k)=>{
    const line=para.length<=132?para:(para.match(/^.{32,128}?[.!?](?= |$)/u)?.[0]||para.slice(0,114).replace(/\s+\S*$/u,'')+'…')
    cards.push(['l'+j+'-'+k,'Bài đọc · An',title,line,'Đọc tiếp','read',j,k])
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
for(const collection of [storyIndex,trueIndex,folkIndex]){
  for(const [key,entry] of collection)feedCards.set(key,entry)
}
poemPicks.forEach(([lines],i)=>Object.assign(feedCards.get('w'+i),{body:lines,cta:'Đọc và cảm nhận'}))
// Unlisted items can still be opened from an existing bookmark.
const selectedPoems=['w0','w1','w2']
const retired=new Set(['saying-peace','saying-lens','saying-trust','saying-examined','saying-past','saying-study','excerpt-seasons','excerpt-cloak'])
const modes={all:'Dành cho bạn',folk:'Lời ông bà',saying:'Danh ngôn',story:'Chuyện thật',essay:'Triết lý',poem:'Thơ Việt',excerpt:'Trích sách',write:'Câu hỏi'}
const themes=['Tập trung','An tâm','Nghỉ ngơi','Bình tĩnh','An ủi','Biết ơn']
const selectedWisdom=[...wisdomIndex.values()].filter(c=>!retired.has(c.id))
const keysOf=kind=>selectedWisdom.filter(c=>c.kind===kind).map(c=>c.id)
const shelves={
  folk:[...folkIndex.keys()], story:[...trueIndex.keys()], poem:selectedPoems,
  saying:['saying-voice',...keysOf('saying').filter(id=>id!=='saying-voice')],
  essay:keysOf('essay'), excerpt:keysOf('excerpt'), write:reflections.map((_,i)=>'q'+i)
}
function startTrail(mode='all',m=-1,id){
  if(!leaveNote())return
  if(openNames[mode]&&!openPools[mode].length)return openMenu(mode)
  closeSheet()
  if(openNames[mode])checkOpen()
  place=0;feeling=m;feedMode=mode
  bookmarkTrail=!!id
  trail=suggestPage(pageSize())
  if(id&&feedCards.has(id))trail=[id,...trail.filter(x=>x!==id)].slice(0,10)
  show(homePage(),0)
}
function resetTrail(){
  place=0;feeling=-1;feedMode='all';trail=[];bookmarkTrail=false
}
function moreMoments(){
  if(place<trail.length-1){stepFeed(1);return}
  const next=nextPage()
  if(!next.length||next[0]===trail.at(-1))return startTrail()
  travelPictures(trail.length-place)
  place=trail.length
  trail.push(...next)
  trimTrail()
  go(0)
}
function feedChooser(){
  sheet('Chọn chủ đề',`<button class="outline wide" onclick="todaySheet()">${ic(15)} Hôm nay${dueReviews().length?' · Có bài ôn':''}</button>
    <div class=chooserTop><button class=outline onclick="chooseTopics()">${ic(1)} 8 chủ đề mới</button><button class=outline onclick="interests()">${ic(12)} Sở thích</button></div>
    <h3>Đọc theo thể loại</h3><div class=choices>${Object.entries(modes).map(([key,label])=>`<button class=outline aria-pressed="${key===feedMode&&feeling<0}" onclick="startTrail('${key}')">${label}</button>`).join('')}</div>
    <h3>Theo tâm trạng</h3>
    <div class=chips>${themes.map((v,i)=>`<button class=chip aria-pressed="${feeling===i}" onclick="startTrail('all',${i})">${v}</button>`).join('')}</div>
    <button class="outline wide" onclick="openMenu()">${ic(1)} Kho mở</button>
    <button class="wide outline" onclick="closeSheet();quietReading(true)">Chỉ hiện nội dung</button>
    <small>Chạm vào tranh để ngắm trọn hình. Chạm hai lần để ẩn hoặc hiện các nút.</small>
    <button class=wide onclick="installHelp()">Cài An trên điện thoại</button>
    <details class=personalInfo><summary>Gợi ý trên thiết bị này</summary>
      <p>Mỗi lần vuốt lên, An chọn một bài ngẫu nhiên trong chủ đề bạn đang đọc.</p>
      <p>Chạm ngón tay hướng lên để xem thêm bài tương tự, hướng xuống để xem ít hơn. Chạm lại để bỏ chọn.</p>
      <p>Phản hồi và lịch sử đọc gần đây chỉ nằm trong trình duyệt này. Người dùng chung trình duyệt sẽ có cùng gợi ý.</p>
      <button class="outline wide" onclick="clearDiscovery()">Đặt lại gợi ý</button>
    </details>`)
}
function saveButton(id){
  const active=d.kept.includes(id)
  return `<button class="round kept" data-set="kept" aria-label="${active?'Bỏ lưu':'Lưu vào sổ tay'}" aria-pressed="${active}" onclick="keepMoment('${id}','kept')">${ic(6,active)}</button>`
}
function feedEntry(id,i){
  const c=feedCards.get(id),extra=wisdomIndex.get(id)
  const type=c.kind==='folk'?'folk':c.kind==='poem'?'versePick':c.kind==='story'?'excerpt story':c.kind==='write'?'reflection':c.kind==='words'?'saying openWords':c.kind==='tales'?'excerpt openTales':extra?c.kind:''
  const badge=c.kind==='excerpt'?'Trích sách':c.kind==='essay'?'Triết lý':c.label
  const byline=trueIndex.has(id)?c.work.split(' · ')[0]:c.kind==='story'?c.author+' · An kể lại':c.kind==='excerpt'?extra.author+' · '+extra.book:c.kind==='tales'?'La Fontaine · Wikisource':''
  return `<article class="moment ${c.kind==='knowledge'?'knowledge':type}" aria-label="${esc(c.title)}" data-moment="${id}" ${i!==place?'inert':''}>
    <div class=verse>
      <div class=kind>${ic(({saying:17,words:17,essay:11,write:4})[c.kind]??1)} ${esc(badge)}</div>
      <h1 class="${c.title.length>52?'long':c.title.length>29?'mid':''}">${esc(c.title)}</h1>
      <p>${esc(c.kind==='tales'?'Một truyện ngụ ngôn ngắn':c.body)}</p>
      ${byline?`<small class=credit>${esc(byline)}</small>`:''}
      <div class=responses>
        <button class="pill begin" onclick="enterMoment('${id}')">${ic(c.kind==='write'?4:1)} ${c.cta}</button>
        ${voteButtons(id)}
        ${saveButton(id)}
      </div>
    </div><button type=button class=artTap aria-label="Ngắm tranh" aria-haspopup="dialog"></button></article>`
}
function homePage(){
  if(!trail.length)trail=nextPage()
  return `${villageMarkup()}
  <div class=skyGlow aria-hidden=true></div>${daylightArt()}
  <aside id=audioDock hidden></aside><button class=topic onclick="feedChooser()"><span>${themes[feeling]||modes[feedMode]||openNames[feedMode]||libraryTopics[feedMode]}</span> ${ic(7)}</button>
  <div class=stream id=stream aria-label="Khoảnh khắc của An">${trail.map(feedEntry).join('')}</div>
  <div class=rail><button class=round aria-label="Bài trước" onclick="stepFeed(-1)">${ic(8)}</button><div class=dots aria-hidden=true>${'<i></i>'.repeat(5)}</div><button class=round aria-label="Bài tiếp theo" onclick="stepFeed(1)">${ic(7)}</button></div>
  <span id=discoveryHint role=status></span>`
}
function mountTrail(){
  const root=el('stream')
  if(!root?.isConnected)return
  rememberPainting(currentPainting())
  setupReadingGestures(root)
  let lastOpenCheck=0
  const align=()=>{root.scrollTop=root.children[place].offsetTop}
  align()
  function update(){
    // A queued scroll event can fire after opening another tab.
    if(!root.isConnected||root!==el('stream'))return
    let i=0
    for(const child of root.children)if(child.offsetTop<=root.scrollTop+root.clientHeight*.5)i++;else break
    const prior=place
    place=Math.max(0,i-1)
    if(travelPictures(place-prior))displayPainting()
    if(listening&&listening.id!==trail[place])listenToCard()
    if(place>0)bookmarkTrail=false
    if(!bookmarkTrail){seenMoment(trail[place]);countCard(trail[place])}
    if(place>0&&['words','tales'].includes(feedMode)&&Date.now()-lastOpenCheck>60000){
      lastOpenCheck=Date.now()
      checkOpen()
    }
    if(place===trail.length-1&&trail.length>1){
      const next=nextPage()
      if(next.length){
        const start=trail.length
        trail.push(...next)
        root.insertAdjacentHTML('beforeend',next.map((id,k)=>feedEntry(id,start+k)).join(''))
        trimTrail(root)
      }
    }
    Array.from(root.children).forEach((a,j)=>a.inert=j!==place)
    if(feedCards.get(trail[place])?.kind==='tales')previewTale(root.children[place],trail[place])
    const arrows=app.querySelectorAll('.rail button')
    arrows[0].disabled=place===0;arrows[1].disabled=false
    app.querySelectorAll('.dots i').forEach((dot,j)=>dot.classList.toggle('now',j===place%5))
  }
  root.onscroll=update;update()
}
function stepFeed(dir){
  if(dir>0&&place===trail.length-1){moreMoments();return}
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
  if(!account)return requireAccount(key==='kept'?'Lưu vào sổ tay':'Bài yêu thích',()=>{keepMoment(id,key);refreshView()})
  const active=d[key].includes(id)
  if(key==='kept')reviewChange(id,!active)
  d[key]=active?d[key].filter(x=>x!==id):[id,...d[key]]
  save()
  document.querySelectorAll?.(`[data-moment="${id}"] [data-set="${key}"]`).forEach(btn=>{
    btn.setAttribute('aria-pressed',!active)
    if(key==='kept')btn.setAttribute('aria-label',active?'Lưu vào sổ tay':'Bỏ lưu')
    btn.innerHTML=ic(key==='hearts'?12:6,!active)
  })
  if(tab===4)updateJournal()
  notify(active?'Đã bỏ khỏi danh sách':key==='kept'?'Đã lưu vào sổ tay':'Đã thêm vào Yêu thích')
}
function enterMoment(id){
  stopListening()
  const c=feedCards.get(id)
  if(c?.kind==='knowledge')return readKnowledge(c)
  if(c?.kind==='folk')return reader(id,c.label,c.title,'Dân gian Việt Nam',
    '<h3>Góc nhìn của An</h3>'+paragraphs(c.body+'\n'+c.comment),
    sourceInfo('Đối chiếu · '+c.work,c.url,!c.url.startsWith('https://cadao.me/'))+'<p class=prompt>'+esc(c.question)+'</p>')
  if(trueIndex.has(id))return reader(id,c.label,c.title,c.author+' · An kể lại',
    c.parts.map(part=>'<p>'+esc(part)+'</p>').join(''),
    sourceInfo(c.work,c.url)+'<p class=prompt>'+esc(c.question)+'</p>')
  if(c?.kind==='story')return reader(id,c.label,c.title,'An kể lại theo '+c.author,
    c.parts.map(part=>'<p>'+esc(part)+'</p>').join(''),
    sourceInfo(c.work,c.url)+'<p class=prompt>'+esc(c.question)+'</p>')
  if(openID(id))return readOpen(id)
  if(/^t\d+$/.test(id))return reader(id,'Danh ngôn',c.title,c.body,'',sourceInfo('Xem nguồn',quotes[+id.slice(1)][1]))
  if(wisdomIndex.has(id))return readWisdom(id)
  if(c.kind==='practice')return play(c.n,0,feeling)
  if(c.kind==='quick')return breathe(0,0,feeling,30)
  if(c.kind==='rest')return breathe(0,0,feeling,60)
  if(c.kind==='sound')return soundSheet()
  if(c.kind==='write')return moodJournal(-1,c.title,true)
  if(c.kind==='poem'&&poemPicks[c.n]){
    const [name,author,hint]=poetry[c.n]
    return reader(id,'Thơ Việt',name,author,
      '<blockquote>'+esc(c.body)+'</blockquote><h3>Góc nhìn của An</h3>'+paragraphs(poemPicks[c.n][1]),
      sourceInfo('Wikisource tiếng Việt','https://vi.wikisource.org/wiki/'+encodeURIComponent(name),true)+'<p class=prompt>'+esc(hint)+'</p>',
      '<button class=thoughtBtn onclick="openPoem('+c.n+')">Đọc toàn bài</button>')
  }
  if(c.kind==='poem')return openPoem(c.n)
  const [title,...ps]=lessons[c.n][c.k]
  reader(id,'Bài đọc',title,'An',paragraphs(ps.join('\n\n')))
}
function openSaved(id){
  startTrail('all',-1,id)
  if(tab===0&&trail[place]===id)enterMoment(id)
}
function savedTray(key='kept'){
  if(!account)return requireAccount('Sổ tay của bạn',()=>{go(4);savedTray(key)})
  const saved=d[key].map(id=>feedCards.get(id)||{id,missing:true})
  sheet(key==='kept'?'Đã lưu':'Yêu thích',saved.length?saved.map(c=>{
    const prompt=c.missing?'Bài chưa có trên máy hoặc đã thay đổi.':esc(c.title)
    return `<div class="row savedRow"><button class=fill onclick="${c.missing?'openMenu()':`openSaved('${c.id}')`}"><small>${c.missing?'Kiểm tra Kho mở':esc(c.label)}</small>${prompt}</button>
    <button class=round aria-label="Bỏ khỏi danh sách" onclick="keepMoment('${c.id}','${key}');savedTray('${key}')">${ic(key==='kept'?6:12,true)}</button></div>`
  }).join(''):
    `<p>${key==='kept'?'Chạm biểu tượng đánh dấu trên một bài để giữ lại ở đây.':'Các bài bạn từng yêu thích sẽ hiện ở đây.'}</p><button class="wide pill" onclick="startTrail()">Khám phá</button>`)
}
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
  const [name,author]=poetry[i]
  reader('w'+i,'Thơ Việt',name,author,'<div class=stanza role=status>Đang mở bài thơ…</div>',
    sourceInfo('Wikisource tiếng Việt','https://vi.wikisource.org/wiki/'+encodeURIComponent(name),true))
  const body=el('sheet').querySelector('.stanza')
  const stop=new AbortController(),limit=setTimeout(()=>stop.abort(),8000)
  try{
    if(!poetryCache.has(name)){
      const response=await fetch(poemURL(name),{credentials:'omit',referrerPolicy:'no-referrer',signal:stop.signal})
      if(!response.ok)throw Error()
      const data=await response.json()
      if(data.parse?.title!==name)throw Error()
      poetryCache.set(name,poemLines(data.parse.text))
    }
    body.innerHTML=poetryCache.get(name).split('\n').map(line=>`<span>${esc(line)}</span>`).join('')
  }catch{
    body.innerHTML=`<p>Chưa tải được bài thơ từ Wikisource.</p><button class="outline wide" onclick="openPoem(${i})">Thử lại</button>`
  }finally{clearTimeout(limit)}
}
