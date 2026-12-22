const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const logic=fs.readFileSync('src/growth.js','utf8')
const {growth,complete}=vm.runInNewContext(logic+';({growth,complete})')
test('six stages including upper boundaries',()=>{
  for (const [n,i] of [[0,0],[1,0],[2,0],[3,1],[6,1],[7,2],[13,2],[14,3],[29,3],[30,4],[59,4],[60,5],[90,5]])assert.equal(growth(n).level,i)
})
test('same day counts once, breaks preserve days',()=>{
  let d={done:[]}
  for(const i of [1,1,20,25])complete(d,1,new Date(2026,11,i))
  assert.equal(d.days.length,3);assert.equal(d.done.length,4)
})
function run(signedIn=true){
  const src=fs.readFileSync('dist/An.html','utf8').split('<script>')[1].split('</script>')[0]
  let frame,ms=0
  const handlers={}, nodes={},noop=()=>{}
  function element(){
    return {querySelector:()=>null,classList:{toggle:noop},style:{},contentWindow:{},remove:noop,
      setAttribute:noop,append:noop,showModal(){this.open=true},close(){this.open=false},value:''}
  }
  const canvas=new Proxy({},{get:(obj,k)=>obj[k]||(()=>({addColorStop:noop}))})
  const ctx=vm.createContext({location:{protocol:'https:'},TextEncoder,TextDecoder,atob,clearInterval,setInterval:noop,setTimeout:noop,
    window:{addEventListener:(e,f)=>handlers[e]=f},document:{body:{...element(),append(e){frame=e}},
    addEventListener:noop,createElement:element,getElementById:k=>['mini','garden'].includes(k)?null:(nodes[k]??=element())},
    app:element(),nav:element(),performance:{now:()=>ms},scrollTo:noop,scrollY:0,confirm:()=>true,Path2D:class{},canvas})
  nodes.field={getContext:()=>canvas,isConnected:true}
  const evaluate=str=>vm.runInContext(str,ctx)
  evaluate(src+';d.still=true;d.bell=false')
  if(signedIn)evaluate("useAccount({uid:'test',email:'test@example.test',raw:null,write:async()=>{}})")
  return {evaluate,handlers,ctx,nodes,frame:()=>frame,advance:n=>ms+=n}
}
test('practice returns to garden, ignores unrelated message and adds a day',()=>{
  const {evaluate,handlers,ctx,frame}=run()
  evaluate('go(3);play(0,3)')
  assert.match(ctx.app.innerHTML,/Gieo hạt/)
  new Function(frame().srcdoc.split('<script>')[1].split('</script>')[0])
  handlers.message({source:{},data:'complete'})
  assert.equal(evaluate('d.done.length'),0)
  for(let data of ['complete','back'])handlers.message({source:frame().contentWindow,data})
  assert.ok(evaluate('session.finished && session.p.id===0'))
  assert.equal(evaluate('d.done.length'),1)
  evaluate('exitSession()')
  assert.match(ctx.app.innerHTML,/1 ngày thực hành/)
})
test('all exercises have lesson and week links',()=>{
  const {evaluate}=run()
  assert.equal(evaluate('new Set(weeks.flatMap(w=>w.slice(1))).size'),45)
  assert.equal(evaluate('lessons.length'),9)
  assert.ok(evaluate('practices.every(p=>p.steps.length && lessons[p.chapter-1] && kinds[p.kind] && weeks.some(w=>w.includes(p.id)))'))
})
test('all five tabs, plan, search, chapter navigation and garden art run',()=>{
  const {evaluate,nodes}=run()
  evaluate('for(let i=0;i<5;i++)go(i);plan();for(let i=0;i<9;i++){read(i);doneReading()}')
  evaluate('findText("dong cam")')
  assert.match(nodes.results.innerHTML,/đồng cảm/i)
  evaluate('for(let i=1;i<6;i++)plantSlot(i);for(let i=0;i<6;i++)render(canvas,360,800,1,false,i,i)')
  assert.equal(evaluate('Object.keys(d.planted).length'),5)
})
test('43 sessions with manual and clock transitions, no double credit',()=>{
  const {evaluate,advance}=run()
  for(let id=2;id<45;id++){
    evaluate('play('+id+',2);begin()')
    if(evaluate('session.manual'))evaluate('for(let i=0;i<session.p.steps.length;i++)jump(1)')
    else{advance(3600001);evaluate('tick()')}
    assert.ok(evaluate('session.finished'))
    evaluate('finishPractice();exitSession()')
  }
  assert.equal(evaluate('d.done.length'),43)
  assert.equal(evaluate('d.days.length'),1)
})
test('timer pause and quitting early',()=>{
  const {evaluate,advance}=run()
  evaluate('play(2,2);begin()');advance(5000);evaluate('pauseSession()');advance(800000);evaluate('tick()')
  assert.equal(evaluate('session.ms'),5000)
  evaluate('pauseSession();exitSession()')
  assert.equal(evaluate('d.done.length'),0)
})
test('notes escape markup and invalid imports are normalized',()=>{
  const {evaluate,ctx}=run()
  evaluate('addNote("<img src=x>");notebook()')
  assert.ok(ctx.app.innerHTML.includes('&lt;img'))
  assert.equal(evaluate('loadState(JSON.stringify({c:789,notes:[false]})).c'),0)
})
test('first reading, font choices and quizzes in every chapter',()=>{
  const {evaluate,nodes}=run()
  assert.equal(evaluate('d.c'),0)
  assert.equal(evaluate('lessons.flat().length'),46)
  assert.equal(evaluate('weeks.length'),12)
  for(let j=0;j<9;j++){
    evaluate('read('+j+');answerQuiz(d.c,1-checks[d.c][3])')
    assert.match(nodes.feedback.textContent,/Bạn thử nghĩ/)
    evaluate('answerQuiz(d.c,checks[d.c][3])')
    assert.match(nodes.feedback.textContent,/^Đúng hướng\. .{15}/)
    assert.ok(evaluate('practices.some(p=>p.chapter===d.c+1)'))
  }
  for(const size of [22,24,17,18,20]){
    evaluate('resize()')
    assert.equal(evaluate('loadState(JSON.stringify(d)).size'),size)
  }
})
test('journal, selected passages, garden and settings survive backup round trip',async()=>{
  const {evaluate}=run()
  evaluate('read(3);mark();highlight(0);doneReading();plantSlot(1);record(28);addNote("Lắng nghe");d.dark=true')
  const before=evaluate('backupText()')
  await evaluate('const saved=backupText();d=loadState(null);restoreBackup({text:async()=>saved})')
  assert.equal(evaluate('backupText()'),before)
  for(const raw of ['{','{}','{"version":1,"an":{"done":[109],"notes":[]}}']){
    await evaluate('restoreBackup({text:async()=>'+JSON.stringify(raw)+'})')
    assert.equal(evaluate('backupText()'),before)
  }
  await evaluate('confirm=()=>false;restoreBackup({text:async()=>JSON.stringify({version:1,an:{notes:[],done:[]}})})')
  assert.equal(evaluate('backupText()'),before)
})
test('daily plan advances only once and does not suggest tomorrow as today',()=>{
  const {evaluate,ctx}=run()
  evaluate('plan()')
  assert.match(ctx.app.innerHTML,/Ngày 1 · 2 phút · Hôm nay/)
  evaluate('record(0);record(0);plan()')
  assert.match(ctx.app.innerHTML,/Ngày 1 · 2 phút · Đã tập/)
  assert.doesNotMatch(ctx.app.innerHTML,/Hôm nay/)
})
test('all existing paragraph anchors survive the nine rewrites',()=>{
  const {evaluate}=run()
  assert.equal(evaluate('openings.length'),9)
  assert.equal(evaluate('lessons.flat().reduce((n,p)=>n+p.length-1,0)'),83)
  assert.ok(evaluate('lessons.every(ch=>ch.every((p,i)=>p.length===(i===ch.length-2?2:3)))'))
  for(let i=0;i<9;i++){
    assert.ok(evaluate('read('+i+');app.innerHTML.includes(openings[d.c])'))
    assert.ok(evaluate('app.innerHTML.indexOf("</article>")<app.innerHTML.indexOf("id=quiz")&&app.innerHTML.indexOf("id=quiz")<app.innerHTML.indexOf("id=related")'))
  }
})
test('service worker and offline assets are built',()=>{
  new Function(fs.readFileSync('dist/sw.js','utf8'))
  for(const name of ['icon.svg','index.html','manifest.webmanifest'])assert.ok(fs.existsSync('dist/'+name))
})
test('45 specific goals, prompts and valid timed steps',()=>{
  const {evaluate}=run()
  assert.equal(evaluate('new Set(practices.map(p=>p.reflection)).size'),45)
  assert.equal(evaluate('new Set(practices.map(p=>p.goal)).size'),45)
  assert.ok(evaluate('practices.every(p=>p.steps.length>=3&&p.goal&&p.reflection&&stepTimes(p).length===p.steps.length+1&&p.steps.every((v,i)=>v&&stepTimes(p)[i]<stepTimes(p)[i+1]))'))
  assert.ok(evaluate('moods.every(([,a,b])=>a!==b&&practices[a]&&practices[b])'))
})
test('distraction practice has repeatable help, preserves time and optional mood note',()=>{
  const {evaluate,advance,nodes}=run()
  evaluate('closeWelcome();play(6,0,0);begin()')
  advance(32000);evaluate('tick()')
  assert.match(nodes.layer.innerHTML,/món ăn/)
  evaluate('focusHelp();focusHelp(1)')
  advance(180000);evaluate('tick();leaveHelp()')
  assert.ok(evaluate('session.running&&session.ms===32000&&session.i===1'))
  evaluate('pauseSession();focusHelp();focusHelp(3);leaveHelp()')
  assert.ok(evaluate('!session.running&&d.notes.length===0&&session.i===1'))
  evaluate('pauseSession()');advance(280000);evaluate('tick()')
  assert.ok(evaluate('session.finished&&d.done.length===1&&d.notes.length===0'))
  evaluate('el("reflection").value="Gót chân";savePractice();savePractice()')
  assert.ok(evaluate('d.notes.length===1&&d.notes[0].includes("Xao nhãng")&&d.notes[0].includes("Gót chân")'))
})

test('quotes follow quarter-hour boundaries and vary at the same time tomorrow',()=>{
  const {evaluate}=run()
  const at=ms=>evaluate('quoteAt('+ms+')[0]')
  const start=Date.parse('2026-12-22T09:00:00+07:00')
  const cycle=Array.from({length:13},(_,i)=>at(start+i*900000))
  assert.equal(new Set(cycle).size,13)
  assert.equal(at(start+899999),cycle[0])
  assert.notEqual(at(start+86400000),cycle[0])
  assert.equal(at(start+13*900000),cycle[0])
  assert.equal(run().evaluate('quoteAt('+start+')[0]'),cycle[0])
})
test('refreshes both quotes on the boundary and resynchronizes after sleep',()=>{
  const events={},timers=new Map(),nodes=[{},{}]
  let now=899999,id=0
  const ctx=vm.createContext({
    Date:{now:()=>now},window:{addEventListener:(e,f)=>events[e]=f},
    document:{addEventListener:(e,f)=>events[e]=f,querySelectorAll:()=>nodes},
    setTimeout(fn,ms){timers.set(++id,{fn,ms});return id},
    clearTimeout(n){timers.delete(n)}
  })
  vm.runInContext(fs.readFileSync('src/quotes.js','utf8'),ctx)
  assert.equal(timers.get(id).ms,1)
  const line=nodes[0].textContent
  now++
  timers.get(id).fn()
  assert.notEqual(nodes[0].textContent,line)
  assert.deepEqual(nodes[0],nodes[1])
  assert.match(nodes[0].cite,/^https:/)
  assert.equal(timers.get(id).ms,900000)
  ctx.document.hidden=true
  events.visibilitychange()
  assert.equal(timers.size,0)
  now+=2700123
  ctx.document.hidden=false
  events.visibilitychange()
  events.pageshow()
  assert.equal(timers.size,1)
  assert.equal(timers.get(id).ms,899877)
  assert.equal(nodes[0].textContent,vm.runInContext('quoteAt(Date.now())[0]',ctx))
})

test('guest has no access to notebook, garden, old notes, backup or practice credit',async()=>{
  const {evaluate,nodes,ctx}=run(false)
  evaluate('storage.anBook=JSON.stringify({notes:["do not upload"]});closeWelcome();go(4)')
  assert.ok(nodes.login.open)
  assert.doesNotMatch(ctx.app.innerHTML,/do not upload|id=note/)
  for(const expr of ['go(3)','moodJournal(1)','annotate(0)','plantSlot(1)','doneReading()','mark()','highlight(0)']){
    evaluate('dismissLogin();'+expr)
    assert.ok(nodes.login.open)
  }
  evaluate('dismissLogin();record(1);addNote("secret");play(5,0);begin();finishPractice();savePractice()')
  assert.doesNotMatch(nodes.layer.innerHTML,/id=reflection/)
  assert.equal(evaluate('backupText()'),'')
  assert.equal(evaluate('d.notes.length+d.done.length+d.days.length+d.read.length'),0)
  evaluate('loginAfterPractice();firebaseClient={signIn:async()=>({uid:"a",email:"a@sample.test",raw:null,write:async()=>{}})}')
  await evaluate('loginGoogle()')
  assert.equal(evaluate('d.done.length'),1)
  assert.match(nodes.layer.innerHTML,/id=reflection/)
  assert.equal(evaluate('d.notes.length'),0)
  assert.equal(evaluate('JSON.parse(storage.anBook).notes[0]'),'do not upload')
})
test('private writes never enter browser preferences, and logout clears the current view',async()=>{
  const {evaluate,ctx}=run(false)
  evaluate('let sent; useAccount({uid:"a",email:"A",raw:null,write:async payload=>sent=payload});addNote("my secret");go(4)')
  await new Promise(setImmediate)
  assert.match(evaluate('sent'),/my secret/)
  assert.doesNotMatch(evaluate('JSON.stringify(storage)'),/secret|notes|days|done/)
  assert.match(ctx.app.innerHTML,/my secret/)
  evaluate('logout();useAccount({uid:"b",email:"B",raw:null,write:async()=>{}});go(4)')
  assert.equal(evaluate('d.notes.length'),0)
  assert.doesNotMatch(ctx.app.innerHTML,/my secret/)
})
test('failed sync retains changes and offers retry without claiming they were saved',async()=>{
  const {evaluate}=run(false)
  evaluate('useAccount({uid:"a",email:"A",raw:null,write:async()=>{throw Error("network")}});addNote("hello")')
  await new Promise(setImmediate)
  assert.match(evaluate('syncText(account)'),/Chưa đồng bộ/)
  evaluate('account.write=async()=>{};retrySync()')
  await new Promise(setImmediate)
  assert.match(evaluate('syncText(account)'),/^Đã đồng bộ$/)
  assert.match(evaluate('account.saved'),/hello/)
})
test('cloud transaction handles Unicode across chunks, stale devices and account separation',async()=>{
  const {evaluate,ctx}=run(false)
  const data=new Map()
  ctx.api={
    doc:(...parts)=>parts.join('/'),Bytes:{fromUint8Array:v=>({toUint8Array:()=>v})},
    runTransaction:(_,fn)=>fn({
      get:async ref=>({exists:()=>data.has(ref),data:()=>data.get(ref)}),
      set:(ref,val)=>data.set(ref,val),delete:ref=>data.delete(ref)
    })
  }
  const first=await evaluate('openVault(api,"db","first")')
  const stale=await evaluate('openVault(api,"db","first")')
  const large=JSON.stringify({notes:['🌿'.repeat(160000)],done:[3]})
  await first.write(large)
  assert.equal((await evaluate('openVault(api,"db","first")')).raw,large)
  assert.equal((await evaluate('openVault(api,"db","other")')).raw,null)
  await assert.rejects(stale.write(large),/conflict/)
  await first.write('{"notes":[],"done":[]}')
  assert.equal(data.size,2)
})

test('legacy transfer requires confirmation and never reopens for another account',async()=>{
  const {evaluate}=run(false)
  evaluate('storage.anBook=JSON.stringify({notes:["legacy"],days:["2026-1-1"],done:[2,2]}); let copies=[];useAccount({uid:"u1",email:"first",raw:null,write:async p=>copies.push(p)})')
  evaluate('confirm=()=>false;importLegacy()')
  assert.equal(evaluate('copies.length+d.notes.length'),0)
  evaluate('confirm=()=>true;importLegacy()')
  await new Promise(setImmediate)
  assert.equal(evaluate('copies.length'),1)
  assert.equal(evaluate('d.notes[0]'),"legacy")
  assert.equal(evaluate('d.done.length'),2)
  assert.equal(evaluate('storage.anImported'),"1")
  evaluate('logout();useAccount({uid:"u2",email:"second",raw:null,write:async p=>copies.push(p)});importLegacy()')
  assert.equal(evaluate('copies.length'),1)
  assert.equal(evaluate('d.notes.length'),0)
})

test('personal suggestions fit every budget and link to an existing reading',()=>{
  const {evaluate}=run()
  assert.ok(evaluate(`goals.every((goal,g)=>[3,5,10,15].every(budget=>Array.from({length:85},(_,n)=>{
    const {p,chapter,part}=nextPractice({...d,goal:g,budget,days:Array(n).fill("day")})
    return p.min<=budget&&lessons[chapter][part][1].length>5
  }).every(Boolean)))`))
})
test('summary uses local Monday through Sunday, saved moods only, and supports older history',()=>{
  const {evaluate}=run()
  assert.equal(evaluate('weekOf(0,new Date(2027,0,1)).map(x=>dayKey(x)).join()'),'2026-12-28,2026-12-29,2026-12-30,2026-12-31,2027-1-1,2027-1-2,2027-1-3')
  evaluate('d=loadState(JSON.stringify({notes:["legacy"],days:[dayKey()],done:[1]}));record(6,73);record(5,20);addNote("hello",0,0)')
  assert.ok(evaluate('let w=summaryFor(d,weekOf(0)); w.days===1&&w.events.length===2&&w.seconds===93&&w.before[0]===1&&w.after[0]===1'))
  evaluate('deleteNote(0)')
  assert.ok(evaluate('d.feelings.length===1&&!summaryFor(d,weekOf(0)).before.some(Boolean)'))
  assert.equal(evaluate('loadState(backupText()).events.length'),0)
  assert.equal(evaluate('loadState(JSON.stringify(JSON.parse(backupText()).an)).events.length'),2)
})
test('practice clock excludes time paused and does not credit skipped steps as elapsed minutes',()=>{
  const {evaluate,advance}=run()
  evaluate('play(6,2);begin()')
  advance(4200);evaluate('pauseSession()');advance(120000);evaluate('pauseSession();jump(1)')
  advance(2700);evaluate('finishPractice();finishPractice()')
  assert.equal(evaluate('d.events.length'),1)
  assert.equal(evaluate('d.events[0].seconds'),7)
  assert.equal(evaluate('d.feelings.length'),0)
})
test('PIN verifier is bound to the browser and never exported',async()=>{
  const {evaluate,ctx}=run()
  ctx.crypto=require('node:crypto').webcrypto
  const proof=await evaluate('pinDigest("240583",[1,2,3,4])')
  assert.equal(proof.length,32)
  assert.notDeepEqual(proof,await evaluate('pinDigest("240584",[1,2,3,4])'))
  evaluate('storage[pinKey()]="verifier"')
  assert.doesNotMatch(evaluate('backupText()+privateData(d)'),/verifier/)
  assert.ok(evaluate('logout();useAccount({uid:"other",email:"b",raw:null});!pinSetup()'))
})
test('two-device refresh preserves draft, rejects stale reads, stops on logout',async()=>{
  const {evaluate,nodes}=run(false)
  evaluate(`let stopped=false,head,rev=2;useAccount({uid:'member',email:'a',raw:null,revision:()=>1,
    refresh:async()=>({revision:()=>2,raw:JSON.stringify({notes:["remote"],done:[2]})}),
    watch(cb){head=cb;return ()=>stopped=true}});go(4);el("note").value="draft";head(2)`)
  await new Promise(setImmediate)
  assert.equal(evaluate('d.notes[0]'),'remote')
  assert.equal(nodes.note.value,'draft')
  evaluate('logout();head(3)')
  assert.ok(evaluate('stopped&&!account&&!d.notes.length'))
})
test('simulated skies respect day phases, manual weather and reduced movement',()=>{
 const {evaluate}=run()
 assert.equal(evaluate('[7,12,17,22].map(h=>conditions(new Date(2026,11,1,h),3).phase).join()'),'0,1,2,3')
 assert.ok(evaluate('conditions(new Date(),3).weather===3&&lowMotion()'))
})
test('browser-only settings and mood records survive validation without persisting user text on device',()=>{
  const {evaluate}=run()
  evaluate('d.volume=0;d.sky=3;d.rate=.72;d.ambience=2;d.budget=10;d.goal=3;addNote("my journal",2,1)')
  assert.ok(evaluate('const restored=loadState(privateData(d));restored.budget===10&&restored.goal===3&&restored.feelings[0].after===1'))
  assert.ok(evaluate('const prefs=guestState();prefs.volume===0&&prefs.ambience===2&&prefs.rate===.72&&!prefs.notes.length&&!prefs.goal'))
  assert.doesNotMatch(evaluate('storage.anPreferences'),/journal|feelings|events/)
})

test('real Web Crypto PIN setup, failed unlock, successful unlock, removal',async()=>{
  const {evaluate,ctx}=run()
  ctx.crypto=require('node:crypto').webcrypto
  evaluate('memoryOnly=false;pinDialog(1);el("pinInput").value=el("pinRepeat").value="159723"')
  await evaluate('submitPin(1)')
  assert.ok(evaluate('pinSetup()&&!el("privacy").open'))
  evaluate('lockNow();el("pinInput").value="000000"')
  await evaluate('submitPin(0)')
  assert.ok(evaluate('el("privacy").open&&!el("pinInput").value'))
  evaluate('el("pinInput").value="159723"')
  await evaluate('submitPin(0)')
  assert.ok(evaluate('!el("privacy").open&&pinSetup()'))
  evaluate('pinDialog(2)')
  await evaluate('submitPin(2)')
  assert.ok(evaluate('!el("privacy").open&&!pinSetup()'))
})

test('feed has valid actions, relevant starts, unique cards and an optional pause',()=>{
  const {evaluate}=run()
  assert.ok(evaluate(`[...feedCards.values()].every(c=>c.title&&c.body&&c.cta&&
   (c.kind!=='practice'||practices[c.n])&&(c.kind!=='read'||lessons[c.n][c.k])&&(c.kind!=='poem'||poetry[c.n]))`))
  assert.ok(evaluate(`Object.keys(modes).every(mode=>Array.from({length:31},(_,i)=>moods.every((m,j)=>{
    const ids=orderMoments(0,mode,j,i+1)
    return new Set(ids).size===ids.length&&ids.every(id=>feedCards.has(id))&&(mode==='poem'||ids[10]==='pause')&&(mode!=='all'||ids[0]==='s'+j)
  })).every(Boolean))`))
})
test('feed saves ids to the account only and drops invalid ids on import and logout',()=>{
 const {evaluate}=run()
 evaluate('startTrail("all",4);keepMoment("s4","kept");keepMoment("s4","hearts")')
 assert.ok(evaluate('loadState(privateData(d)).kept[0]==="s4"&&!guestState().hearts.length'))
 assert.equal(evaluate('loadState(JSON.stringify({hearts:["bad","pause","q3","q3"]})).hearts.join()'),'q3')
 evaluate('logout()')
 assert.ok(evaluate('feeling===-1&&!d.kept.length&&!d.hearts.length'))
})
test('poetry requests include only public title and MediaWiki parameters',()=>{
 const {evaluate}=run()
 evaluate('startTrail("all",3);addNote("private words")')
 const url=new URL(evaluate('poemURL(poetry[0][0])'))
 assert.equal(url.hostname,'vi.wikisource.org')
 assert.equal(url.searchParams.get('page'),'Nhàn')
 assert.deepEqual([...url.searchParams.keys()],['action','prop','format','formatversion','origin','page'])
})

test('garden seeds can all be earned by meditation alone, including breaks',()=>{
 const {evaluate}=run()
 assert.equal(evaluate('earnedSeeds({read:[],days:Array(2)})'),0)
 assert.equal(evaluate('earnedSeeds({read:[],days:Array(15)})'),5)
 assert.equal(evaluate('earnedSeeds({read:[1,3],days:Array(3)})'),3)
})

test('wisdom entries have stable ids, explicit sources and separate commentary',()=>{
  const {evaluate}=run()
  assert.equal(evaluate('wisdomIndex.size'),50)
  assert.equal(evaluate('sayings.length+excerpts.length+essays.length'),50)
  const data=JSON.parse(evaluate('JSON.stringify([...wisdomIndex.values()])'))
  for(const c of data){
    assert.ok(c.comment&&c.passage&&c.question.endsWith('?'))
    assert.match(c.id,/^(essay|saying|excerpt)-[a-z]+$/)
    if(c.kind==='essay')assert.ok(!c.url&&c.author==='An')
    else{
      assert.ok(c.book&&c.author&&c.part&&c.credit)
      assert.equal(new URL(c.url).protocol,'https:')
    }
  }
})
test('each mood receives a relevant saying, reading and original reflection, also available separately',()=>{
  const {evaluate}=run()
  assert.ok(evaluate(`moods.every((_,m)=>Object.keys(wisdomKinds).every(kind=>{
    const picked=orderMoments(0,'all',m,1).map(id=>wisdomIndex.get(id)).find(c=>c?.kind===kind)
    const group=orderMoments(0,kind,-1,1)
    return picked?.mood===m&&group.length===11&&group.slice(0,10).every(id=>wisdomIndex.get(id)?.kind===kind)
  }))`))
})
test('favorite and saved entries survive reload while old bookmarks still resolve',()=>{
  const {evaluate}=run()
  evaluate('keepMoment("saying-tam","hearts");keepMoment("essay-map","kept");keepMoment("excerpt-page","kept");keepMoment("t0","kept")')
  assert.ok(evaluate('const copy=loadState(privateData(d));copy.kept.length===3&&copy.hearts[0]==="saying-tam"&&copy.kept.every(id=>feedCards.has(id))'))
  assert.doesNotMatch(evaluate('storage.anPreferences'),/essay-map|saying-tam|excerpt-page/)
})

const publicLine='Một giây đủ để nhận ra mình vừa đi xa.'
function mockWiki(text){
 return {query:{pages:[{pageid:1,title:'Hạnh phúc',revisions:[{revid:7,slots:{main:{content:text}}}]}]}}
}
test('remote text is limited to plain lines, deduplicated, and attributed to a revision',()=>{
 const {evaluate,ctx}=run(false)
 ctx.pages=mockWiki('* '+publicLine+'\n** Người được gán tên\n* '+publicLine+'\n* <a>Liên kết không đáng tin cậy</a>\n* https://example.net/khong-doc\n== Xem thêm ==\n* Một trang khác có thể được liên kết.').query.pages
 assert.equal(evaluate("wikiWords(pages).length"),1)
 assert.equal(evaluate("openCard('words',wikiWords(pages)[0]).rev"),7)
 assert.equal(evaluate("openCard('tales',{title:'<img src=x>',page:12})"),undefined)
 assert.ok(evaluate("!openID('ws1\\'')&&!openID('wq1-1<p>')&&!openID('ws-1')"))
})
test('one request per public API per day, independent of journal and mood, with offline fallback',async()=>{
 const {evaluate,ctx}=run()
 const calls=[]
 Object.assign(ctx,{AbortController,clearTimeout,fetch:async(url,options)=>{
   calls.push({url,options})
   const query={categorymembers:[{ns:0,title:'Câu chuyện nhỏ',pageid:4}]}
   return {ok:true,json:async()=>url.includes('wikiquote')?mockWiki('* '+publicLine):{query}}
 }})
 evaluate('feeling=3;addNote("personal")')
 await evaluate('Promise.all([checkOpen(),checkOpen()])')
 await evaluate('checkOpen()')
 assert.equal(calls.length,2)
 for(const {url,options} of calls){
   assert.equal(options.credentials,'omit')
   assert.equal(options.referrerPolicy,'no-referrer')
   assert.doesNotMatch(decodeURIComponent(url),/personal|Bực bội|example.test/)
   assert.ok(['vi.wikiquote.org','vi.wikisource.org'].includes(new URL(url).hostname))
 }
 assert.ok(evaluate("openPools.words.length===1&&openPools.tales[0]==='ws4'"))
 assert.ok(evaluate("!JSON.stringify(privateData(d)).includes('Câu chuyện nhỏ')"))
 ctx.fetch=async()=>{throw Error('network')}
 await evaluate("openTimes.words-=openDay;openAttempts.words-=openDay;checkOpen()")
 assert.ok(evaluate("openErrors.words&&!openErrors.tales&&openPools.words.length===1"))
 assert.ok(evaluate("openPools.words=[];restoreOpen();openPools.words.length===1"))
})
test('new catalog updates without code changes and does not erase saved IDs when offline',()=>{
 const {evaluate}=run()
 assert.equal(evaluate("loadState(JSON.stringify({kept:['ws4','wq1-4p','ws-1']})).kept.join()"),'ws4,wq1-4p')
 evaluate("installOpen('tales',Array.from({length:24},(_,i)=>({title:'Truyện số '+i,page:i+1})),Date.now())")
 assert.equal(evaluate("new Set([...openBatch('tales',0),...openBatch('tales',1)]).size"),21)
 assert.ok(evaluate("orderMoments(0,'all',1)[0]==='s1'&&orderMoments(0,'all',1)[8].startsWith('ws')"))
 assert.ok(evaluate("installOpen('tales',[{title:'Truyện mới',page:123}],Date.now());openBatch('tales',0).join()==='ws123'"))
})
