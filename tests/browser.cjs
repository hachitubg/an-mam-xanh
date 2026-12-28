const fs=require('node:fs'),{execFileSync}=require('node:child_process')
const src=fs.readFileSync('dist/An.html','utf8')
const test=`
const report=window.parent.document.documentElement.dataset
window.addEventListener('error',e=>report.error=e.message+' at '+e.lineno)
;(async()=>{
  const check=(a,m)=>{if(!a)throw Error(m)}
  const fit=name=>check(document.documentElement.scrollWidth<=innerWidth+1,'overflow '+name)
  await document.fonts.ready
  report.width=innerWidth
  d.bell=false;d.still=true
  window.confirm=()=>true
  const welcome=el('welcome')
  window.fetch=async()=>{throw Error('offline')}
  function resetSuggestions(){
    delete storage.anDiscoveryV1
    restoreDiscovery()
    startTrail()
  }
  resetSuggestions()
  const stream=el('stream')
  check(stream&&!welcome.open&&stream.children.length===10,'start directly in feed')
  check(stream.scrollWidth<=innerWidth+1&&stream.firstElementChild.offsetHeight===innerHeight,'feed size')
  const topic=app.querySelector('.topic').getBoundingClientRect()
  check(topic.left>=app.querySelector('.brand').getBoundingClientRect().right&&topic.right<=app.querySelector('.moodEntry').getBoundingClientRect().left,'header overlap')
  stepFeed(1);stream.onscroll()
  check(place===1&&!stream.children[1].inert&&stream.children[0].inert,'next moment')
  stepFeed(-1);stream.onscroll()
  check(place===0,'previous moment')
  check(!app.querySelector('.nextMoment,.surprise,.feedTools')&&!app.innerText.includes('Ngẫu nhiên'),'swipe only')
  const beforeReturn=trail[place]
  resumeFeed()
  check(trail[place]!==beforeReturn,'random on return to feed')
  startTrail('write')
  const questionBeforeReturn=trail[place]
  resumeFeed()
  check(feedMode==='write'&&trail[place]!==questionBeforeReturn,'keep selected topic on return')
  check(place===0&&el('stream').children[0].classList.contains('reflection')&&!document.querySelector('dialog[open]'),'guest can reflect')
  el('stream').children[0].querySelector('.begin').click()
  const behindLogin=trail[place]
  resumeFeed()
  check(behindLogin===trail[place]&&el('login').open&&!el('thought'),'guest writing gated')
  dismissLogin()
  stepFeed(1);el('stream').onscroll()
  check(place===1&&!el('login').open,'skip reflection')
  app.querySelector('.moodEntry').click()
  check(welcome.open,'missing check-in')
  const gate=el('login')
  welcome.querySelector('button[onclick="moodJournal()"]').click()
  check(gate.open&&!el('thought')&&gate.scrollWidth<=gate.clientWidth+1,'guest check-in')
  dismissLogin();closeWelcome()
  check(nav.children.length===3&&!nav.innerText.includes('vườn'),'three destinations')
  go(4);check(gate.open&&!el('note'),'private notebook');dismissLogin()
  keepMoment('w2','kept');check(gate.open,'private bookmark');dismissLogin()
  play(5,2);begin()
  check(!el('answer'),'private practice writing')
  finishPractice()
  check(!el('reflection')&&!d.done.length,'guest finish')
  loginAfterPractice()
  check(gate.open,'login after practice')
  dismissLogin();exitSession()
  firebaseClient={signOut:async()=>{},signIn:async()=>({uid:'tester',email:'test@example.test',raw:null,write:async()=>{}})}
  go(4);await loginGoogle()
  check(!gate.open&&el('note'),'resume after login')
  check(el('bookRows').querySelector('.bookEmpty'),'empty journal')
  composeEntry()
  el('note').value='Đường về nhà'
  el('entryMood').value='0'
  entryInput()
  closeEntry()
  go(0);go(4);composeEntry()
  check(el('note').value==='Đường về nhà'&&el('entryMood').value==='0'&&!d.notes.length,'resume private draft')
  el('saveEntry').click()
  check(!account.draft&&d.notes.length===1&&d.feelings[0].before===0,'save mood')
  el('bookQuery').value='duong'
  el('bookQuery').dispatchEvent(new Event('input'))
  check(el('bookRows').querySelector('.note'),'accent independent')
  bookFilters()
  el('bookMood').value='Buồn';applyBookFilters()
  check(!el('bookRows').querySelector('.note'),'filter mood')
  resetBookFilters()
  el('bookRows').querySelector('.note').click()
  check(el('entry').open&&el('entryBody').textContent.includes('Đường'),'full entry')
  toggleEntryPin()
  check(d.pinned.includes(0),'pin entry')
  const initialStamp=splitEntry(d.notes[0]).prefix
  readEntry(0);editEntry()
  el('note').value='Đường về nhà hôm nay'
  entryInput();writeNote()
  check(d.notes[0]===initialStamp+'Đường về nhà hôm nay'&&d.feelings[0].before===0&&!hasDraft(),'edit original')
  readEntry(0);editEntry()
  el('note').value='Bản sửa trên máy'
  entryInput()
  d.notes[0]='Bản sửa từ xa'
  refreshView()
  window.confirm=()=>false;writeNote()
  check(el('entry').open&&hasDraft()&&d.notes[0]==='Bản sửa từ xa','conflict preserves both')
  window.confirm=()=>true;writeNote()
  check(d.notes.length===2&&d.notes[1]==='Bản sửa từ xa'&&d.pinned[0]===1,'conflict copy')
  readEntry(1);removeEntry()
  deleteNote(0)
  d.kept=['w1','q0']
  resetBookFilters('kept')
  bookFilters();el('bookGenre').value='poem';applyBookFilters()
  check(app.querySelectorAll('.savedCard').length===1,'saved genre')
  app.querySelector('.savedCard').click()
  check(tab===4&&el('sheet').open,'read inside notebook')
  el('sheet').querySelector('.continue').click()
  check(tab===4&&!el('sheet').open&&journalView().kind==='poem','return to filtered notebook')
  app.querySelector('.removeMark').click()
  check(d.kept.join()==='q0','remove from saved')
  d.kept=[]
  resetBookFilters('notes')
  fit('notebook')
  // Chromium virtual time advances past native PBKDF2 work. Exercise the
  // dialog here and the same submit flow with real Web Crypto in app.test.cjs.
  const nativeDigest=pinDigest
  pinDigest=async pin=>Array.from(pin,Number)
  showAccount();pinDialog(1)
  el('pinInput').value='162534';el('pinRepeat').value='123456'
  await submitPin(1)
  check(el('privacy').open&&el('pinError').textContent,'mismatch')
  el('pinRepeat').value='162534'
  await submitPin(1)
  check(!el('privacy').open&&pinSetup(),'pin set')
  closeSheet()
  el('note').value='writing'
  lockNow()
  check(el('privacy').open&&el('privacy').scrollWidth<=el('privacy').clientWidth+1,'screen lock')
  el('pinInput').value='222222';await submitPin(0)
  check(el('privacy').open&&el('pinError').textContent,'wrong pin')
  el('pinInput').value='162534';await submitPin(0)
  check(!el('privacy').open&&el('note').value==='writing','correct pin')
  lockNow()
  firebaseClient.verify=async()=>{throw Error('cancelled')}
  await recoverPin()
  check(el('privacy').open&&pinSetup(),'cancel reset')
  firebaseClient.verify=async uid=>check(uid==='tester','account verification')
  await recoverPin()
  check(!el('privacy').open&&!pinSetup()&&el('note').value==='writing','reset pin')
  pinDigest=nativeDigest
  addNote('private');deleteNote(0)
  check(el('note').value==='writing','preserve draft when deleting')
  window.confirm=()=>false;logout()
  check(account&&el('note').value==='writing','confirm discard')
  window.confirm=()=>true
  addNote('private');logout();go(4)
  check(gate.open&&!app.innerText.includes('private')&&!d.notes.length,'logout clears private data')
  await loginGoogle();go(0);askMood()
  check(welcome.scrollWidth<=welcome.clientWidth+1,'check-in overflow')
  closeWelcome()
  soundSheet()
  const drawer=el('sheet')
  check(drawer.open&&drawer.querySelectorAll('[data-tone]').length===4,'sound controls')
  drawer.querySelector('[data-tone="1"]').click()
  check(nature?.kind===1,'rain')
  drawer.querySelector('[data-tone="2"]').click()
  check(nature?.kind===2,'stream')
  drawer.querySelector('[data-tone="3"]').click()
  check(nature?.kind===3,'night')
  setTone(0)
  check(!nature,'silence')
  closeSheet()
  go(4);choosePath()
  drawer.querySelector('[data-goal="2"]').click()
  drawer.querySelector('[data-budget="3"]').click()
  savePath()
  check(d.goal===2&&d.budget===3&&app.querySelector('.daily'),'path')
  startTrail('all',3)
  check(trail.every(id=>(wisdomIndex.get(id)?.mood??feedCards.get(id).mood??feedCards.get(id).n)===3),'mood feed')
  startTrail('folk')
  const clip=trail[0]
  enterMoment(clip)
  drawer.querySelector('.kept').click()
  check(d.kept.includes(clip),'save from reader')
  drawer.querySelector('.continue').click()
  check(place===1&&!drawer.open,'continue to next card')
  go(4);savedTray()
  check(drawer.textContent.includes(feedCards.get(clip).title),'saved shelf')
  drawer.querySelector('.savedRow .fill').click()
  check(tab===0&&trail[0]===clip&&drawer.open,'open bookmark')
  drawer.querySelector('.kept').click()
  check(!d.kept.length,'remove bookmark')
  closeSheet()
  enterMoment('l0-0')
  const selection=window.getSelection(),range=document.createRange()
  const snippet=drawer.querySelector('.prose p')
  range.selectNodeContents(snippet)
  selection.removeAllRanges()
  selection.addRange(range)
  document.dispatchEvent(new Event('selectionchange'))
  check(!drawer.querySelector('.saveClip').hidden,'contextual clip')
  drawer.querySelector('.saveClip').click()
  check(d.notes[0].includes(snippet.textContent)&&d.notes[0].includes(feedCards.get('l0-0').title),'source and snippet')
  deleteNote(0)
  check(drawer.open&&!drawer.innerText.includes('Mở cả chương')&&tab===0,'read legacy clip')
  closeSheet()
  for(const kind of Object.keys(wisdomKinds)){
    startTrail(kind)
    check(trail.slice(0,10).every(id=>feedCards.get(id).kind===kind),'filter '+kind)
    for(const c of wisdomIndex.values()){
      if(c.kind!==kind)continue
      const slot=el('stream').firstElementChild
      slot.outerHTML=feedEntry(c.id,0)
      const current=el('stream').firstElementChild
      check(current.scrollWidth<=innerWidth+1&&current.querySelector('.responses').getBoundingClientRect().bottom<innerHeight-106,'moment layout '+c.id)
      current.querySelector('.begin').click()
      check(drawer.open&&drawer.scrollWidth<=drawer.clientWidth+1&&drawer.textContent.includes(c.question),'detail '+c.id)
      check(Boolean(drawer.querySelector('a[href]'))===Boolean(c.url),'source '+c.id)
      closeSheet()
    }
  }
  startTrail('story')
  for(const id of [...trueIndex.keys(),...folkIndex.keys(),...selectedPoems]){

    const current=el('stream').firstElementChild
    current.outerHTML=feedEntry(id,0)
    const card=el('stream').firstElementChild
    check(card.scrollWidth<=innerWidth+1&&card.querySelector('.responses').getBoundingClientRect().bottom<innerHeight-106,'story layout '+id)
    card.querySelector('.begin').click()
    check(drawer.open&&drawer.querySelectorAll('.prose p').length>=(trueIndex.has(id)?4:1)&&drawer.querySelector('a[href]'),'story source')
    closeSheet()
  }
  resetSuggestions()
  const readIds=[]
  for(let j=0;j<64;j++){
    check(!readIds.slice(-59).includes(trail[place]),'repeat at '+j)
    readIds.push(trail[place])
    check(discovery.recent[0]===trail[place],'remember seen card '+j)
    const active=el('stream').children[place]
    check(!active.inert&&active.querySelector('.responses').getBoundingClientRect().bottom<innerHeight-106,'mixed layout '+trail[place])
    if(feedCards.get(trail[place]).kind==='write'){
      stepFeed(1)
      el('stream').onscroll()
    }else{
      enterMoment(trail[place])
      drawer.querySelector('.continue').click()
    }
  }
  startTrail('folk')
  check(trail.every(id=>folkIndex.has(id)),'folk shelf')
  startTrail()
  check(!discovery.recent.slice(1,60).includes(trail[0]),'resume public feed')
  resetSuggestions()
  const voteCard=trail[0],voteNext=trail.slice(1).join()
  const vote=n=>el('stream').children[place].querySelector('[data-vote="'+n+'"]')
  vote(1).click()
  check(vote(1).getAttribute('aria-pressed')==='true'&&trail[0]===voteCard&&trail.slice(1).join()!==voteNext,'like reorders only future cards')
  vote(-1).click()
  check(vote(1).getAttribute('aria-pressed')==='false'&&vote(-1).getAttribute('aria-pressed')==='true','switch feedback')
  vote(-1).click()
  check(!discovery.votes.size,'undo feedback')
  const base=trail[0]
  const swipe=el('stream')
  swipe.scrollTop=swipe.children[1].offsetTop
  swipe.onscroll()
  check(place===1&&trail[place]!==base,'swipe advances')
  swipe.scrollTop=0;swipe.onscroll()
  check(place===0&&trail[place]===base,'down returns to previous')
  feedChooser()
  check(!drawer.querySelector('.shuffleList')&&!drawer.textContent.includes('Xáo trộn'),'no shuffle mode')
  closeSheet()
  startTrail('folk')
  check(trail.every(k=>folkIndex.has(k)),'filtered random feed')
  const slot=el('stream').children[place]
  const row=slot.querySelector('.responses').getBoundingClientRect()
  check(row.left>=0&&row.right<=innerWidth&&row.bottom<nav.getBoundingClientRect().top,'controls fit')
  vote(1).click()
  const kept=d.kept.join()
  feedChooser()
  drawer.querySelector('.personalInfo button').click()
  check(!discovery.votes.size&&d.kept.join()===kept,'reset keeps saved shelf')
  startTrail('write')
  const question=feedCards.get(trail[0]).title
  el('stream').firstElementChild.querySelector('.begin').click()
  check(welcome.open&&welcome.querySelector('label').textContent===question,'prompt copied')
  const answer=el('thought')
  answer.value='Một việc thôi'
  answer.dispatchEvent(new Event('input'))
  el('keepThought').click()
  check(d.notes[0].includes(question)&&d.notes[0].endsWith('Một việc thôi')&&!welcome.open&&tab===0&&place===0,'answer stays in feed')
  deleteNote(0)
  for(let i=0;i<reflections.length;i++){
    el('stream').firstElementChild.outerHTML=feedEntry('q'+i,0)
    const card=el('stream').firstElementChild
    check(card.scrollWidth<=innerWidth+1&&card.querySelector('.responses').getBoundingClientRect().bottom<innerHeight-106,'prompt layout '+i)
  }
  startTrail('excerpt')
  for(let k=0;k<43;k++){
    const id=trail[place]
    enterMoment(id)
    check(!drawer.querySelector('.thoughtBtn'),'no generic journal CTA')
    readerSize()
    const scroll=drawer.querySelector('.readScroll')
    check(scroll.scrollWidth<=scroll.clientWidth+1,'reader width')
    check(drawer.querySelector('.continue').getBoundingClientRect().bottom<=innerHeight+1,'visible footer')
    drawer.querySelector('.continue').click()
    check(!drawer.open&&trail[place]!==id,'next, even across batch '+k)
  }
  startTrail('essay')
  enterMoment('essay-map')
  drawer.querySelector('.thoughtBtn').click()
  check(welcome.open&&welcome.textContent.includes(wisdomIndex.get('essay-map').question),'journal from reflection')
  closeWelcome()
  const openSample={page:77,rev:101,title:'Hạnh phúc',line:'Mỗi lần trở về với hơi thở, ta lại có một dịp để bắt đầu.'}
  installOpen('words',[openSample],Date.now())
  installOpen('tales',[{page:42,title:'Bài đọc thử'}],Date.now())
  openMenu()
  check(drawer.innerText.includes('Câu hay')&&drawer.scrollWidth<=innerWidth,'open shelf')
  drawer.querySelector('[data-source=words]').click()
  check(feedMode==='words'&&trail.length===1,'open quote')
  enterMoment(trail[0])
  check(drawer.querySelector('a').href.endsWith('oldid=101'),'quote revision')
  closeSheet()
  const specimen='<div class="mw-parser-output"><table><tr><td><p>external</p></td></tr></table><p>'+openSample.line+'<br>Hãy thử thêm một lần nữa.<sup>note</sup></p></div>'
  window.fetch=async()=>({ok:true,json:async()=>({parse:{pageid:42,title:'Bài đọc thử',text:specimen}})})
  startTrail('tales')
  await readOpen('ws42')
  check(el('taleBody').textContent.includes('thử thêm')&&!/note|external/.test(el('taleBody').textContent),'extract fable')
  closeSheet()
  const testPoem='<div class=poem><p>Dòng một<br>Dòng hai<br>Dòng ba<br>Dòng bốn<sup>note</sup></p></div>'
  check(poemLines(testPoem).split(String.fromCharCode(10)).length===4&&!poemLines(testPoem).includes('note'),'poem extraction')
  resetTrail()
  go(0);askMood()
  const click=(container,selector)=>container.querySelector(selector).click()
  for(let i=0;i<moods.length;i++){
    welcome.querySelectorAll('.moods button')[i].click()
    check(welcome.innerText.includes(practices[moods[i][1]].title),'suggestion '+i)
    click(welcome,'button[onclick*="suggestMood"]')
    check(welcome.innerText.includes(practices[moods[i][2]].title),'alternative '+i)
    click(welcome,'.back')
  }
  closeWelcome();go(0);askMood()
  click(welcome,'.moods button')
  click(welcome,'.pill')
  check(!welcome.open&&session.p.id===6,'distraction route')
  click(el('layer'),'.actions .pill')
  click(el('layer'),'#drift')
  check(!session.running,'pause while reflecting')
  click(el('layer'),'button[onclick="focusHelp(0)"]')
  check(el('layer').innerText.includes('gót chân'),'return example')
  click(el('layer'),'.actions button')
  check(session.running,'resume')
  exitSession()
  check(d.done.length===0&&d.notes.length===0,'no auto save')
  click(app,'.moodEntry')
  click(welcome,'.moods button')
  click(welcome,'button[onclick*="moodJournal"]')
  el('thought').value='Bài thử'
  const field=el('thought')
  check(el('thought')===field&&field.value==='Bài thử','journal text')
  el('thought').dispatchEvent(new Event('input'))
  el('keepThought').click()
  check(d.notes.length===1&&d.notes[0].includes('Bài thử')&&d.notes[0].includes('Xao nhãng'),'quick journal')
  deleteNote(0)
  for(const j of [0,4,2]){go(j);fit('tab '+j);check(nav.children.length===3,'tab count')}
  check(el('results').querySelectorAll('.practice').length===45,'all exercises')
  check(document.querySelectorAll('.sessionCard').length===6&&!document.querySelector('.morePractice').open,'featured sessions')
  document.body.classList.remove('still')
  document.querySelector('.sessionCard').click()
  const intro=el('layer').querySelector('.guideArt')
  const hasMotion=!matchMedia('(prefers-reduced-motion: reduce)').matches
  if(hasMotion)check(intro.getAnimations({subtree:true}).length>0,'active preview motion')
  document.querySelector('.previewPanel summary').click()
  check(getComputedStyle(intro).display==='none','one illustration during preview')
  document.body.classList.add('still')
  check(el('previewCue').getAnimations({subtree:true}).length===0,'static reduced motion preview')
  check(el('layer').open&&el('previewSteps').childElementCount===6,'breath preview')
  exitSession()
  document.querySelector('.morePractice summary').click()
  el('q').value='xao nhang';filter()
  check(el('results').textContent.includes('Nhận ra xao nhãng'),'search')
  plan();fit('plan')
  d.mark=[1];d.highlights=['1-0-0'];d.planted={1:['2026-1-1']}
  go(2)
  for(let i=2;i<45;i++){
    play(i,2)
    const layer=el('layer')
    check(layer.scrollWidth<=layer.clientWidth+1,'setup overflow '+i)
    check(layer.querySelector('.guideArt').dataset.cue===cueMap[i][0],'intro art '+i)
    layer.querySelector('#previewSteps button:last-child').click()
    check(layer.querySelector('#previewCue .guideArt').dataset.cue===cueMap[i].at(-1),'preview cue '+i)
    if(featured.includes(i))document.body.classList.remove('still')
    begin();pauseSession()
    const motion=layer.querySelector('.guideArt').getAnimations({subtree:true})
    if(featured.includes(i)&&hasMotion)check(motion.length&&motion.every(a=>a.playState==='paused'),'paused animation '+i)
    document.body.classList.add('still')
    check(layer.classList.contains('paused'),'pause guide')
    if(featured.includes(i)){
      for(let k=0;k<practices[i].steps.length;k++){
        if(k)jump(1)
        const art=layer.querySelector('.guideArt')
        check(art.dataset.cue===cueMap[i][k]&&art.getAttribute('aria-label')===cueTitle(i,k),'cue '+i+'/'+k)
        check(layer.querySelector('.guide').textContent===practices[i].steps[k],'text '+i+'/'+k)
      }
    }
    check(layer.scrollWidth<=layer.clientWidth+1,'practice overflow '+i)
    check(layer.querySelector('.instruction')&&!layer.querySelector('.instruction button'),'guide isolation')
    check(layer.querySelector('.controls').getBoundingClientRect().bottom<=innerHeight,'controls off screen')
    exitSession()
  }
  check(!d.done.length,'early exit')
  play(5,2);begin()
  check(el('layer').scrollWidth<=el('layer').clientWidth+1,'dialog overflow')
  el('answer').value='Tôi đang nghe'
  el('answer').dispatchEvent(new Event('input'))
  for(let j=0;j<session.p.steps.length;j++)jump(1)
  check(d.done.length===1,'step completion')
  el('reflection').value='Bình tâm';savePractice()
  check(d.notes[0].includes('đang nghe')&&d.notes[0].includes('Bình tâm'),'practice note')
  go(4)
  el('note').value='<b>Thư giãn</b>';writeNote()
  const file=new File([backupText()],'An.json')
  deleteNote(0)
  await restoreBackup(file)
  check(d.notes.length===2&&document.querySelector('.note').textContent.includes('<b>'),'journal restore')
  check(d.planted[1].length===1&&d.highlights.length&&d.mark.includes(1),'garden and book restore')
  go(0);enterMoment('mini')
  await new Promise(resolve=>setTimeout(resolve,650))
  check(panel.contentWindow.breathDuration()===30,'short breath')
  panel.contentWindow.eval('home()')
  panel.contentWindow.document.querySelector('header button').click()
  await new Promise(resolve=>setTimeout(resolve,200))
  check(!panel&&d.done.length===1,'interrupted short breath')
  go(2);play(0,2,1)
  await new Promise(resolve=>setTimeout(resolve,1500))
  const f=panel.contentWindow
  check(f.eval('active'),'breath session did not start')
  for(let k=0;k<6;k++){
    f.eval('promptAt('+(k*20+1)+')')
    check(f.document.querySelector('#cueArt svg')?.dataset.cue===cueMap[0][k],'breath illustration '+k)
  }
  f.eval('elapsed=119.999;frame(last+5)')
  await new Promise(resolve=>setTimeout(resolve,300))
  check(d.done.length===2&&d.days.length===1,'breath completion')
  check(session.finished&&el('reflection')&&el('layer').innerText.includes('lo lắng'),'breath reflection')
  click(el('layer'),'#after button')
  el('reflection').value='Một hơi thở'
  savePractice()
  check(d.notes[0].includes('Lo lắng')&&d.notes[0].includes('Nhẹ hơn')&&d.notes[0].includes('Một hơi thở'),'breath journal')
  weekly()
  check(drawer.querySelector('.letter')&&drawer.querySelectorAll('.weekBars button').length===7,'weekly')
  check(drawer.scrollWidth<=drawer.clientWidth+1,'weekly layout')
  check(drawer.querySelectorAll('.gauge').length===2,'saved feelings')
  drawer.querySelector('[aria-label="Tuần trước"]').click()
  check(!drawer.querySelector('.gauge'),'last week')
  closeSheet()
  go(2)
  await new Promise(resolve=>setTimeout(resolve,200))
  check(!panel&&el('results'),'return to practices')
  play(1,2)
  await new Promise(resolve=>setTimeout(resolve,700))
  check(panel.contentWindow.eval('!active&&seconds===300&&mode===0'),'guided setup')
  const doc=panel.contentDocument
  const art=doc.getElementById('art').getBoundingClientRect()
  const setup=doc.getElementById('setup').getBoundingClientRect()
  check(art.height>100&&art.bottom<=setup.top+1,'breath setup overlap')
  check(doc.querySelector('#setup p').getBoundingClientRect().height>20,'hidden instructions')
  check(doc.documentElement.scrollWidth<=innerWidth+1,'breath overflow')
  report.result='passed'
})().catch(e=>report.error=e.message+' at '+e.lineno)
`
const page=src.replace('</script>',()=>test+'</script>').replaceAll('&','&amp;').replaceAll('"','&quot;')
const file='dist/check.html'
try{
  for(const [w,h] of [[320,640],[390,844],[430,932]]){
    fs.writeFileSync(file,'<!doctype html><html><meta charset=utf-8><body style="margin:0"><iframe style="border:0" width="'+w+'" height="'+h+'" srcdoc="'+page+'"></iframe></body></html>')
    const result=execFileSync(process.env.CHROME||'google-chrome',['--headless','--disable-gpu','--window-size=550,1050','--virtual-time-budget=16000','--dump-dom','file://'+process.cwd()+'/'+file],{encoding:'utf8',maxBuffer:12000000,timeout:45000})
    const html=result.match(/<html[^>]*>/)[0]
    console.log(w,h,html)
    if(!html.includes('data-width="'+w+'"')||!html.includes('data-result="passed"')||html.includes('data-error'))process.exitCode=1
  }
}finally{fs.rmSync(file,{force:true})}
