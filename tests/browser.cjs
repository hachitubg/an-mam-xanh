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
  const stream=el('stream')
  check(stream&&!welcome.open&&stream.children.length===11,'start directly in feed')
  check(stream.scrollWidth<=innerWidth+1&&stream.firstElementChild.offsetHeight===innerHeight,'feed size')
  const topic=app.querySelector('.topic').getBoundingClientRect()
  check(topic.left>=app.querySelector('.brand').getBoundingClientRect().right&&topic.right<=app.querySelector('.moodEntry').getBoundingClientRect().left,'header overlap')
  stepFeed(1);stream.onscroll()
  check(place===1&&!stream.children[1].inert&&stream.children[0].inert,'next moment')
  stepFeed(-1);stream.onscroll()
  check(place===0,'previous moment')
  app.querySelector('.moodEntry').click()
  check(welcome.open,'missing check-in')
  const gate=el('login')
  welcome.querySelector('button[onclick="moodJournal()"]').click()
  check(gate.open&&!el('thought')&&gate.scrollWidth<=gate.clientWidth+1,'guest check-in')
  dismissLogin();closeWelcome()
  go(3);check(gate.open&&!el('field'),'private garden');dismissLogin()
  go(4);check(gate.open&&!el('note'),'private notebook');dismissLogin()
  read(0);annotate(0);check(gate.open,'private reading note');dismissLogin()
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
  choosePath()
  drawer.querySelector('[data-goal="2"]').click()
  drawer.querySelector('[data-budget="3"]').click()
  savePath()
  check(d.goal===2&&d.budget===3&&app.querySelector('.daily'),'path')
  go(3);weatherSheet();setSky(3)
  check(app.querySelector('[data-sky]').textContent.includes('Mưa'),'weather')
  startTrail('all',3)
  check(trail[0]==='s3'&&trail[1]==='q3','mood feed')
  keepMoment('s3','kept');keepMoment('s3','hearts')
  go(1);savedTray()
  check(drawer.innerText.includes(feedCards.get('s3').title),'saved shelf')
  drawer.querySelector('.list').click()
  check(tab===0&&trail[0]==='s3','open bookmark')
  keepMoment('s3','kept');keepMoment('s3','hearts')
  check(!d.kept.length&&!d.hearts.length,'remove bookmark')
  enterMoment('l0-0')
  check(drawer.open&&drawer.innerText.includes('Mở cả chương')&&tab===0,'read within feed')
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
      check(Boolean(drawer.querySelector('blockquote[cite]'))===Boolean(c.url),'source '+c.id)
      closeSheet()
    }
  }
  startTrail('saying')
  enterMoment('saying-tam')
  drawer.querySelector('.pill').click()
  check(welcome.open&&welcome.textContent.includes(wisdomIndex.get('saying-tam').question),'reflection from saying')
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
  startTrail('tales')
  const specimen='<div class="mw-parser-output"><table><tr><td><p>external</p></td></tr></table><p>'+openSample.line+'<br>Hãy thử thêm một lần nữa.<sup>note</sup></p></div>'
  window.fetch=async()=>({ok:true,json:async()=>({parse:{pageid:42,title:'Bài đọc thử',text:specimen}})})
  await readOpen('ws42')
  check(el('taleBody').textContent.includes('thử thêm')&&!/note|external/.test(el('taleBody').textContent),'extract fable')
  closeSheet()
  const testPoem='<div class=poem><p>Dòng một<br>Dòng hai<br>Dòng ba<br>Dòng bốn<sup>note</sup></p></div>'
  check(poemLines(testPoem).split(String.fromCharCode(10)).length===4&&!poemLines(testPoem).includes('note'),'poem extraction')
  resetTrail()
  go(1);askMood()
  const clock=Date.now
  const shelfTitle=app.querySelector('.bookTitle')
  for(const [i,[line,source]] of quotes.entries()){
    Date.now=()=>i*quoteInterval
    document.body.classList.toggle('dark',!!(i%2))
    syncQuotes()
    for(const root of [welcome,app]){
      const quote=root.querySelector('.bookQuote blockquote')
      check(quote.textContent===line&&quote.cite===source,'quote '+i)
      check(root.scrollWidth<=root.clientWidth+1,'quote overflow '+i)
    }
    check(shelfTitle===app.querySelector('.bookTitle'),'library retained '+i)
  }
  document.body.classList.remove('dark')
  Date.now=clock
  syncQuotes()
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
  Date.now=()=>clock()+quoteInterval
  syncQuotes()
  check(el('thought')===field&&field.value==='Bài thử','draft during quote change')
  Date.now=clock
  syncQuotes()
  el('thought').dispatchEvent(new Event('input'))
  el('keepThought').click()
  check(d.notes.length===1&&d.notes[0].includes('Bài thử')&&d.notes[0].includes('Xao nhãng'),'quick journal')
  deleteNote(0)
  for(let j=0;j<5;j++){go(j);fit('tab '+j);check(!welcome.open,'repeated welcome')}
  plan();fit('plan')
  go(1)
  for(let j=0;j<9;j++){
    read(j);fit('chapter '+j)
    check(!el('bodytext').querySelector('.practice, .quiz, p button'),'reader interruption')
    check(el('related').querySelector('.practice'),'no related exercises')
    for(const size of sizes){resize();fit('font '+d.size)}
    const tools=el('part0').querySelector('summary')
    tools.click();el('lit0').click()
    check(el('line0-0').classList.contains('highlight'),'highlight')
    tools.click();el('lit0').click()
    check(!el('line0-0').classList.contains('highlight'),'clear highlight')
    document.querySelector('nav button:last-child').click()
    check(el('related').getBoundingClientRect().top<innerHeight,'reader navigation')
    toggleTheme(document.querySelector('header .round'))
    fit('theme '+j)
    toggleTheme(document.querySelector('header .round'))
    document.querySelectorAll('#quiz button')[checks[j][3]].click()
    check(el('feedback').textContent.startsWith('Đúng hướng'),'quiz '+j)
  }
  read(1);mark();highlight(0);doneReading()
  go(3);plantSlot(1)
  for(let i=2;i<45;i++){
    play(i,2)
    const layer=el('layer')
    check(layer.scrollWidth<=layer.clientWidth+1,'setup overflow '+i)
    begin();pauseSession()
    check(layer.scrollWidth<=layer.clientWidth+1,'practice overflow '+i)
    check(layer.querySelector('.instruction')&&!layer.querySelector('.instruction button'),'guide isolation')
    check(layer.querySelector('.controls').getBoundingClientRect().bottom<=innerHeight,'controls off screen')
    exitSession()
  }
  check(!d.done.length,'early exit')
  play(5,3);begin()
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
  go(3);play(0,3,1)
  await new Promise(resolve=>setTimeout(resolve,1500))
  const f=panel.contentWindow
  check(f.eval('active'),'breath session did not start')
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
  go(3)
  await new Promise(resolve=>setTimeout(resolve,200))
  check(!panel&&el('field'),'return to garden')
  play(1,3)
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
