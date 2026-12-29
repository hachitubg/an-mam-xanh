const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm')
const logic=fs.readFileSync('src/growth.js','utf8')
const {complete}=vm.runInNewContext(logic+';({complete})')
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
  const ctx=vm.createContext({location:{protocol:'https:'},TextEncoder,TextDecoder,atob,clearTimeout,clearInterval,setInterval:noop,setTimeout:noop,
    window:{addEventListener:(e,f)=>handlers[e]=f},document:{body:{...element(),append(e){frame=e}},
    addEventListener:noop,createElement:element,getElementById:k=>['mini','garden'].includes(k)?null:(nodes[k]??=element())},
    app:element(),nav:element(),performance:{now:()=>ms},scrollTo:noop,scrollY:0,confirm:()=>true,Path2D:class{},canvas})
  nodes.field={getContext:()=>canvas,isConnected:true}
  const evaluate=str=>vm.runInContext(str,ctx)
  evaluate(src+';d.still=true;d.bell=false')
  if(signedIn)evaluate("useAccount({uid:'test',email:'test@example.test',raw:null,write:async()=>{}})")
  return {evaluate,handlers,ctx,nodes,frame:()=>frame,advance:n=>ms+=n}
}
test('practice returns to meditation, ignores unrelated message and adds a day',()=>{
  const {evaluate,handlers,ctx,frame}=run()
  evaluate('go(2);play(0,2)')
  assert.match(ctx.app.innerHTML,/Thở 30 giây/)
  new Function(frame().srcdoc.split('<script>')[1].split('</script>')[0])
  handlers.message({source:{},data:'complete'})
  assert.equal(evaluate('d.done.length'),0)
  for(let data of ['complete','back'])handlers.message({source:frame().contentWindow,data})
  assert.ok(evaluate('session.finished && session.p.id===0'))
  assert.equal(evaluate('d.done.length'),1)
  evaluate('exitSession()')
  assert.match(ctx.app.innerHTML,/Chọn bài tập/)
})
test('all exercises have lesson and week links',()=>{
  const {evaluate}=run()
  assert.equal(evaluate('new Set(weeks.flatMap(w=>w.slice(1))).size'),45)
  assert.equal(evaluate('lessons.length'),9)
  assert.ok(evaluate('practices.every(p=>p.steps.length && lessons[p.chapter-1] && kinds[p.kind] && weeks.some(w=>w.includes(p.id)))'))
})
test('three main destinations, no garden or book navigation',()=>{
 const {evaluate,ctx}=run()
 for(const i of [0,2,4]){
   evaluate('go('+i+')')
   assert.equal((ctx.nav.innerHTML.match(/<button/g)||[]).length,3)
   assert.match(ctx.nav.innerHTML,/Khám phá.*Thiền.*Sổ tay/)
   assert.doesNotMatch(ctx.nav.innerHTML,/Khu vườn|Thư viện|Đọc tiếp chương/)
   assert.doesNotMatch(ctx.app.innerHTML,/Khu vườn|Thư viện(?! Quốc hội Hoa Kỳ)|Đọc tiếp chương/)
 }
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
test('reader shows context-specific actions and type preferences',()=>{
 const {evaluate,nodes}=run()
 for(const [id,expected] of [['excerpt-page',false],['saying-tam',false],['essay-map',true]]){
   evaluate("readWisdom('"+id+"')")
   assert.equal(nodes.sheet.innerHTML.includes('Viết suy nghĩ'),expected)
   assert.match(nodes.sheet.innerHTML,/Tiếp tục khám phá/)
   assert.doesNotMatch(nodes.sheet.innerHTML,/Thở 30 giây/)
 }
 evaluate("readWisdom('saying-attention')")
 assert.match(nodes.sheet.innerHTML,/Thở 30 giây/)
 for(const size of [22,24,17,18,20]){
   evaluate('readerSize()')
   assert.equal(evaluate('loadState(JSON.stringify(d)).size'),size)
 }
})
test('journal, selected passages, garden and settings survive backup round trip',async()=>{
  const {evaluate}=run()
  evaluate('d.mark=[3];d.highlights=["3-0-0"];d.read=[3];d.planted={1:["2026-1-1"]};record(28);addNote("Lắng nghe");d.dark=true')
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
test('old marked passages still open without the retired course',()=>{
 const {evaluate,nodes}=run()
 evaluate('d.mark=[3];d.highlights=["1-0-0"];notebook()')
 assert.ok(evaluate('app.innerHTML.includes("l1-0")&&app.innerHTML.includes("l3-0")'))
 evaluate('openSaved("l3-0")')
 assert.match(nodes.sheet.innerHTML,/Tiếp tục khám phá/)
 assert.doesNotMatch(nodes.sheet.innerHTML,/Mở cả chương/)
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

test('old quote bookmarks still have sources but no dedicated course',()=>{
 const {evaluate,nodes}=run()
 evaluate('openSaved("t0")')
 assert.match(nodes.sheet.innerHTML,/href="https:/)
 assert.match(nodes.sheet.innerHTML,/Tiếp tục khám phá/)
})
test('last article continues to a new batch in the same topic',()=>{
 const {evaluate}=run()
 for(const mode of ['saying','excerpt','essay','poem']){
  evaluate('startTrail("'+mode+'")')
  for(let i=0;i<6;i++){
    const old=evaluate("place=trail.length-1;trail[place]")
    evaluate("moreMoments()")
    assert.notEqual(evaluate('trail[place]'),old)
    assert.equal(evaluate('feedCards.get(trail[place]).kind'),mode)
    assert.ok(evaluate('trail.length<=40'))
  }
 }
})
test('guest has no access to notebook, saved items, old notes, backup or practice credit',async()=>{
  const {evaluate,nodes,ctx}=run(false)
  evaluate('storage.anBook=JSON.stringify({notes:["do not upload"]});closeWelcome();go(4)')
  assert.ok(nodes.login.open)
  assert.doesNotMatch(ctx.app.innerHTML,/do not upload|id=note/)
  for(const expr of ['go(4)','moodJournal(1)','savedTray()','keepMoment("w1","kept")']){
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
test('dense prose preserves dialogue and escapes text safely',()=>{
 const {evaluate,ctx}=run()
 ctx.line='Một buổi chiều tôi đi ra bờ sông. '.repeat(16)+'“Có ai ở đó không?” Ông lão đáp lời.'
 assert.ok(evaluate('paragraphParts(line).length>=3&&paragraphParts(line).join(" ")===line'))
 assert.doesNotMatch(evaluate('paragraphs("<i>Chữ</i>")'),/<i>/)
 assert.ok(evaluate('lowMotion()'))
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

test('readings and questions, unique pages and mood-specific themes',()=>{
 const {evaluate}=run()
 assert.ok(evaluate(`Object.keys(modes).filter(key=>key!=='tales').every(mode=>Array.from({length:31},(_,i)=>[-1,0,1,2,3,4,5].every(m=>{
    feedMode=mode;feeling=mode==='all'?m:-1;const ids=suggestPage(pageSize())
    return ids.length>1&&new Set(ids).size===ids.length&&ids.every(id=>feedCards.has(id)&&['essay','saying','excerpt','poem','write','story','folk','knowledge'].includes(feedCards.get(id).kind))&&
      (mode!=='all'||m<0||ids.every(id=>(wisdomIndex.get(id)?.mood??feedCards.get(id).mood??feedCards.get(id).n)===m))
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

test('wisdom entries have stable ids, explicit sources and separate commentary',()=>{
  const {evaluate}=run()
  assert.equal(evaluate('wisdomIndex.size'),58)
  assert.equal(evaluate('sayings.length+excerpts.length+essays.length'),56)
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
    const picked=activePool('all',m).map(id=>wisdomIndex.get(id)).find(c=>c?.kind===kind)
    feedMode=kind;feeling=-1;const group=suggestPage(10)
    return picked?.mood===m&&group.length===10&&group.slice(0,10).every(id=>wisdomIndex.get(id)?.kind===kind)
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
 assert.equal(evaluate("feedMode='tales';const group=suggestPage(10);new Set([...group,...suggestPage(10,group)]).size"),20)
 assert.ok(evaluate("activePool('all',-1).every(id=>!openID(id)&&!retired.has(id)&&!storyIndex.has(id))"))
 assert.ok(evaluate("activePool('saying',-1).every(id=>!openID(id))"))
 assert.ok(evaluate("installOpen('tales',[{title:'Truyện mới',page:123}],Date.now());suggestPage(10).join()==='ws123'"))
})

test('reflections remain available by mood and in their own random shelf',()=>{
 const {evaluate}=run()
 assert.ok(evaluate(`
   reflections.length===24 && sparks.every((s,i)=>feedCards.get('q'+i).title===s[2]) &&
   new Set(reflections.map(r=>r[1])).size===24 &&
   themes.every((_,m)=>activePool('all',m).filter(id=>id.startsWith('q')).length===4) &&
   (feedMode='write',new Set(suggestPage(24)).size===24&&suggestPage(10).every(id=>feedCards.get(id).kind==='write'))
 `))
})

test('each exercise has an explicit illustrated cue per step',()=>{
 const {evaluate}=run()
 for(const [id,n] of JSON.parse(evaluate("JSON.stringify(practices.map(p=>[p.id,p.steps.length]))"))){
   assert.equal(evaluate('cueMap['+id+'].length'),n,'map '+id)
   for(let i=0;i<n;i++){
     const svg=evaluate('guideArt('+id+','+i+')')
     assert.match(svg,/class="guideArt"/)
     assert.doesNotMatch(svg,/undefined|NaN/)
     assert.ok(evaluate('cueTitle('+id+','+i+')'))
   }
 }
 assert.ok(evaluate("featured.every(id=>new Set(cueMap[id]).size===practices[id].steps.length)"))
})
test('stories are readable offline with sources and save as stable bookmarks',()=>{
 const {evaluate,nodes}=run()
 const ids=JSON.parse(evaluate("JSON.stringify([...storyIndex.keys(),...trueIndex.keys()])"))
 assert.equal(new Set(ids).size,18)
 for(const id of ids){
   evaluate("enterMoment('"+id+"')")
   assert.match(nodes.sheet.innerHTML,/An kể lại/)
   assert.match(nodes.sheet.innerHTML,/href="https:/)
   assert.match(nodes.sheet.innerHTML,/Tiếp tục khám phá/)
   assert.ok(!nodes.sheet.innerHTML.includes('thoughtBtn'))
   evaluate("closeSheet();keepMoment('"+id+"','kept')")
 }
 assert.equal(evaluate('loadState(privateData(d)).kept.length'),18)
 assert.equal(evaluate("activePool('poem').length"),3)
 assert.ok(evaluate("feedCards.has('w5')&&feedCards.has('saying-peace')"))
})

test('cold starts and subsequent cards use fresh draws, ignoring the old fixed cursor',()=>{
 const {evaluate}=run(false)
 assert.ok(evaluate(`(()=>{
   storage.anMixPosition='0'
   const drawAt=n=>{let i=0;return ()=>i++===n?0:0.7}
   const first=suggestPage(10,[],drawAt(4))
   const other=suggestPage(10,[],drawAt(8))
   if(first[0]!==catalogIds[4]||other[0]!==catalogIds[8])return false
   if(suggestPage(10,first,drawAt(90))[0]===suggestPage(10,first,drawAt(95))[0])return false
   const all=suggestPage(catalogIds.length)
   return new Set(all).size===catalogIds.length&&all.every(id=>!retired.has(id)&&!openID(id)&&!storyIndex.has(id))
 })()`))
})
test('new readings open offline with attribution, reflection, navigation and stable ids',()=>{
 const {evaluate,nodes}=run()
 const ids=JSON.parse(evaluate("JSON.stringify([...folkIndex.keys(),...trueIndex.keys(),...selectedPoems,'saying-voice','saying-pen'])"))
 assert.equal(ids.length,32)
 for(const id of ids){
   evaluate("enterMoment('"+id+"')")
   assert.match(nodes.sheet.innerHTML,/href="https:/)
   assert.match(nodes.sheet.innerHTML,/class=prompt/)
   assert.match(nodes.sheet.innerHTML,/Tiếp tục khám phá/)
   assert.doesNotMatch(nodes.sheet.innerHTML,/undefined|Đang mở/)
   evaluate("closeSheet();keepMoment('"+id+"','kept')")
 }
 assert.deepEqual(JSON.parse(evaluate("JSON.stringify(loadState(privateData(d)).kept)")),ids.reverse())
})

test('the discovery profile accepts only bounded public IDs, survives reload and stays out of sync',()=>{
 const {evaluate}=run()
 evaluate(`
   d.notes=['private text'];d.kept=['folk-leaf']
   storage[discoveryKey]=JSON.stringify({votes:[['true-point',1],['notes',1],['folk-ant',5],['q0',-1]],
     recent:['true-seat','bad','true-seat'],fresh:['garbage']})
   restoreDiscovery();storeDiscovery();restoreDiscovery()
 `)
 assert.ok(evaluate("discovery.votes.size===2&&discovery.votes.get('q0')===-1&&discovery.recent.join()==='true-seat'"))
 assert.doesNotMatch(evaluate('storage[discoveryKey]'),/private text|notes|hearts|kept|email|uid|true-seat.*bad/)
 assert.doesNotMatch(evaluate('privateData(d)'),/true-point|true-seat|anDiscoveryV1|recent|votes/)
 assert.ok(evaluate("storage[discoveryKey]='broken';restoreDiscovery().votes.size===0"))
 assert.ok(evaluate("Object.defineProperty(storage,discoveryKey,{get(){throw Error()},set(){throw Error()}});restoreDiscovery();seenMoment('q1');discovery.recent[0]==='q1'"))
})
test('likes and fewer requests affect both theme and category without editing saved items',()=>{
 const {evaluate}=run(false)
 const totals=evaluate(`[1,0,-1].map(v=>{
   discovery.votes.clear()
   if(v)discovery.votes.set('true-point',v)
   let seed=27,count=0
   const draw=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
   for(let i=0;i<100;i++)count+=suggestPage(10,['true-point'],draw).filter(id=>trueIndex.has(id)).length
   return count
 })`)
 assert.ok(totals[0]>totals[1]&&totals[1]>totals[2],String(totals))
 assert.ok(evaluate("preferenceScores()('folk-rim')<preferenceScores()('folk-river')&&d.kept.length===0"))
})
test('changed and newly published readings lead on the next day and lose priority once seen',()=>{
 const {evaluate}=run(false)
 evaluate(`
   const previousCatalog={...catalogMarks,'folk-leaf':'earlier'}
   delete previousCatalog['true-seat']
   storage[discoveryKey]=JSON.stringify({catalog:previousCatalog,day:'2001-1-1',recent:['true-seat','true-point','folk-leaf']})
   restoreDiscovery()
 `)
 assert.ok(evaluate("discovery.dayChanged&&discovery.fresh.size===2&&discovery.recent.join()==='true-point'"))
 assert.ok(evaluate("suggestPage(2).every(id=>discovery.fresh.has(id))"))
 assert.ok(evaluate("seenMoment('folk-leaf');restoreDiscovery();!discovery.dayChanged&&!discovery.fresh.has('folk-leaf')&&suggestPage(1)[0]==='true-seat'"))
})
test('personalized shuffle retains 60 distinct readings in any uninterrupted 60 forward swipes',()=>{
 const {evaluate}=run(false)
 assert.ok(evaluate(`(()=>{
   discovery.votes.set('true-point',1);discovery.votes.set('q8',-1)
   const viewed=[]
   for(let i=0;i<17;i++){
     const page=suggestPage(10,viewed.slice(-40))
     if(page.length!==10)return false
     for(const id of page){
       if(viewed.slice(-59).includes(id)||!catalogIds.includes(id))return false
       viewed.push(id);seenMoment(id)
     }
   }
   return true
 })()`))
})
test('swipe draws stay in the filter, retain saved items and avoid the last card on reopening',()=>{
 const {evaluate}=run()
 assert.ok(evaluate(`(()=>{
   d.kept=['true-point','w0']
   for(const [mode,m] of [...Object.keys(shelves).map(k=>[k,-1]),...themes.map((_,i)=>['all',i])]){
     startTrail(mode,m)
     const old=trail[0]
     seenMoment(old)
     startTrail(mode,m)
     if(trail[0]===old||new Set(trail).size!==trail.length)return false
     const last=trail.at(-1)
     place=trail.length-1
     moreMoments()
     if(trail[place]===last)return false
     if(trail.some(id=>m<0?feedCards.get(id).kind!==mode:cardTheme(id)!==m))return false
   }
   return d.kept.join()==='true-point,w0'
 })()`))
})
test('a one-entry open shelf is safe, new material stays in that shelf',()=>{
 const {evaluate}=run(false)
 assert.ok(evaluate(`(()=>{
   const old={page:11,title:'Bài đọc một'}
   installOpen('tales',[old],Date.now());startTrail('tales')
   if(suggestPage(10).length!==1)return false
   if(trail.join()!=='ws11')return false
   installOpen('tales',[old,{page:12,title:'Bài đọc hai'}],Date.now())
   if(suggestPage(1)[0]!=='ws12')return false
   startTrail()
   return trail.every(id=>!openID(id))
 })()`))
})
test('notebook keeps date, mood and pins aligned on insert, delete and backup restore',()=>{
  const {evaluate}=run()
  evaluate(`addNote('Học thở',1,2); d.pinned=[0]; addNote('Trời nắng');`)
  assert.equal(evaluate('journalRows()[0].text'),'Học thở')
  assert.equal(evaluate('journalRows()[0].after'),'Nặng hơn')
  assert.equal(evaluate('d.pinned.join()'),'1')
  assert.ok(evaluate('deleteNote(0); d.pinned[0]===0&&d.feelings[0].before===1'))
  assert.equal(evaluate('loadState(JSON.stringify(JSON.parse(backupText()).an)).pinned[0]'),0)
  assert.equal(evaluate('loadState(JSON.stringify({notes:["x"],pinned:[-1,0,0,"0",1]})).pinned.join()'),'0')
  assert.equal(evaluate('deleteNote(0); d.pinned.length+d.feelings.length+d.notes.length'),0)
})
test('journal works with old stamps, undated multiline text, Vietnamese and missing saved articles',()=>{
  const {evaluate}=run()
  evaluate(`d.notes=['10:08:05 12/5/2025\\nĐón nắng', '28/12/2026, 09:15:35\\nĐi chợ','Một ngày\\nThứ hai'];d.feelings=[null,null,null]`)
  assert.equal(evaluate(`journalView().query='don nang';journalRows()[0].text`),'Đón nắng')
  assert.equal(evaluate(`journalView().query='';journalView().month='2026-12';journalRows()[0].time`),'09:15')
  assert.equal(evaluate(`journalView().month='';journalRows().at(-1).text`),'Một ngày\nThứ hai')
  assert.equal(evaluate(`d.kept=['w1','ws112233','q0'];journalView().section='kept';journalView().query='nguyen khuyen';journalRows()[0].id`),'w1')
  assert.ok(evaluate(`journalView().query='';journalView().kind='missing';journalRows()[0].missing`))
})
test('notebook draft and query stay out of Firestore, preferences and backups',()=>{
  const {evaluate}=run()
  evaluate(`go(4);journalView().query='private-query';account.editing={initial:''};el('note').value='private-draft';entryInput();save()`)
  assert.ok(evaluate('hasDraft()'))
  assert.doesNotMatch(evaluate('privateData(d)+backupText()+JSON.stringify(storage)'),/private-draft|private-query/)
  assert.ok(evaluate(`logout();useAccount({uid:'other',raw:null,email:'other'});!account.draft&&!journalView().query`))
})

test('external sign-out clears a visible draft without a second discard prompt',()=>{
  const {evaluate,ctx}=run()
  evaluate("go(4);account.draft={text:'private'};el('note').value='private';confirm=()=>false;logout(true)")
  assert.ok(evaluate("!account&&tab===0"))
  assert.doesNotMatch(ctx.app.innerHTML,/entryEdit|bookRows/)
})
test('local light boundaries and manual selection survive restart',()=>{
  const {evaluate}=run()
  assert.equal(evaluate('[0,4,5,7,8,15,16,17,18,21,22,23].map(lightPhase).join()'),'4,4,0,0,1,1,2,2,3,3,4,4')
  assert.equal(evaluate('setLight(3);guestState().lightMode'),3)
  assert.equal(evaluate('setLight(-1);guestState().lightMode'),-1)
})
test('short scenes pause, time out and restore with their own history IDs',()=>{
  const {evaluate,advance}=run()
  for(let i=45;i<=51;i++){
    evaluate(`startScene(${i})`)
    advance(42000);evaluate('tick();pauseSession()')
    assert.equal(evaluate('session.i'),1)
    advance(300000);evaluate('tick()')
    assert.ok(evaluate('!session.finished'))
    evaluate('pauseSession()');advance(300000)
    evaluate('tick();finishPractice();exitSession()')
  }
  assert.equal(evaluate('loadState(privateData(d)).done.join()'),'45,46,47,48,49,50,51')
  assert.equal(evaluate('loadState(privateData(d)).events.length'),7)
})
test('only active readers hit the break and can disable it',()=>{
  const {evaluate}=run()
  evaluate("el('stream').isConnected=true;document.querySelector=()=>null;pauseMeter.seconds=300;document.hidden=true;checkBreak()")
  assert.ok(evaluate("!el('welcome').open"))
  evaluate("document.hidden=false;checkBreak()")
  assert.ok(evaluate("el('welcome').open&&pauseMeter.seconds===0"))
  evaluate("closeWelcome();d.noBreak=true;pauseMeter.cards=new Set(Array.from({length:10},(_,i)=>i));checkBreak()")
  assert.ok(evaluate("!el('welcome').open"))
  assert.ok(evaluate("d.noBreak=false;checkBreak();el('welcome').open&&pauseMeter.cards.size===0"))
})
test('month and anniversary use local calendar days, hashtags use whole Vietnamese words',()=>{
  const {evaluate}=run()
  evaluate(`d.notes=['20:01:17 29/2/2024\\nTrà #Biết_ơn #biết_ơn','28/2/2024\\n#biết_ơn_nhiều'];d.feelings=[moodEntry(2,0,'2024-2-29'),null]`)
  assert.equal(evaluate("monthFacts(0,new Date(2024,1,1)).dates.length"),29)
  assert.equal(evaluate("monthFacts(0,new Date(2024,1,1)).before[2]"),1)
  assert.equal(evaluate("anniversary(new Date(2025,1,28))[0].i"),1)
  assert.equal(evaluate("journalView().tag='#biết_ơn';journalRows().length"),1)
  assert.equal(evaluate("hashtags(d.notes[0]).length"),1)
})
test('mail is account only, does not leak through search, and cannot open before its date',()=>{
  const {evaluate,nodes}=run()
  evaluate(`go(4);el('mailBody').value='my future letter';el('mailDate').value=localISO();saveMail()`)
  assert.equal(evaluate('d.letters.length'),0)
  assert.doesNotMatch(evaluate('privateData(d)+JSON.stringify(storage)+backupText()'),/my future letter/)
  evaluate("el('mailDate').value=tomorrow();saveMail();readMail(0)")
  assert.doesNotMatch(nodes.sheet.innerHTML,/my future letter/)
  assert.ok(evaluate('d.letters.length===1&&loadState(privateData(d)).letters.length===1&&!d.notes.length'))
  assert.doesNotMatch(evaluate('JSON.stringify(storage)+journalResults()'),/my future letter/)
  evaluate("d.letters[0].open=localISO();readMail(0)")
  assert.match(nodes.sheet.innerHTML,/my future letter/)
  assert.ok(evaluate("!isCalendarDate('2026-02-29')&&isCalendarDate('2028-02-29')"))
  assert.equal(evaluate("logout();d.letters.length"),0)
})
test('daily editions have 8 verified topics, safe fields and no repeats',async()=>{
  const {ctx,evaluate}=run(false)
  assert.equal(evaluate('new Set(shelves.knowledge.map(id=>feedCards.get(id).topic)).size'),8)
  assert.equal(evaluate('builtInDaily.every(validReadingCard)'),true)
  assert.equal(evaluate('addEdition(builtInDaily,true)'),0)
  assert.equal(evaluate('dailySeed().id===dailySeed().id'),true)
  evaluate("var addition={...builtInDaily[0],title:'Một điều mới',id:'daily-20261229-01',date:'2026-12-29'}")
  for(const value of ["{score:84}","{body:'<img onerror>'}","{url:'javascript:alert(1)'}","{date:'2026-02-29'}","{topic:'constructor'}"])
    assert.equal(evaluate(`validReadingCard({...addition,...${value}})`),false)
  ctx.AbortController=AbortController
  evaluate("window.fetch=async(url,options)=>({ok:options.credentials==='omit'&&options.referrerPolicy==='no-referrer',text:async()=>JSON.stringify([addition])})")
  await evaluate('refreshEdition()')
  assert.equal(evaluate('discovery.fresh.has(addition.id)&&catalogIds.includes(addition.id)&&!dailyFailed'),true)
  evaluate('window.fetch=async()=>({ok:true,text:async()=>"bad data"})')
  await evaluate('refreshEdition(true)')
  assert.equal(evaluate('dailyFailed&&JSON.parse(storage[dailyKey]).rows[0].id===addition.id'),true)
})
test('saved reading is reviewed at days 1, 7, 30 and can be removed',()=>{
  const {evaluate}=run()
  evaluate("var item=shelves.knowledge[0];keepMoment(item,'kept');d.reviews[0].saved='2026-12-27'")
  assert.equal(evaluate("dueReviews('2026-12-27').length"),0)
  for(const day of ['2026-12-28','2027-01-03','2027-01-26']){
    assert.equal(evaluate(`dueReviews('${day}').length`),1)
    evaluate(`finishReview(item,'${day}')`)
    assert.equal(evaluate(`dueReviews('${day}').length`),0)
  }
  assert.equal(evaluate('d.reviews.length'),0)
  evaluate("keepMoment(item,'kept');keepMoment(item,'kept');keepMoment(item,'kept')")
  assert.equal(evaluate('d.reviews.length'),0)
})
test('reading interests affect scoring, only public cards are shared or narrated',()=>{
  const {evaluate}=run()
  evaluate("var card=dailySeed();d.interests=[card.topic];d.notes=['private canary']")
  assert.equal(evaluate('topicWeights()(card.id)'),6)
  assert.equal(evaluate("shareCopy('private canary')"),undefined)
  assert.equal(evaluate("JSON.stringify(shareCopy(card.id)).includes('private canary')||publicText(card).includes('private canary')"),false)
  assert.equal(evaluate("speechParts(publicText(card)).every(text=>text.length<=155)"),true)
  assert.match(evaluate("startListening();el('listenError').textContent"),/chưa hỗ trợ/)
})
test('mobile installation assets are valid PNGs with matching sizes',()=>{
  const manifest=JSON.parse(fs.readFileSync('dist/manifest.webmanifest'))
  for(const n of [192,512]){
    const file=manifest.icons.find(x=>x.sizes===n+'x'+n)
    const bytes=fs.readFileSync('dist/'+file.src)
    assert.equal(bytes.toString('ascii',1,4),'PNG')
    assert.equal(bytes.readUInt32BE(16),n)
    assert.equal(bytes.readUInt32BE(20),n)
  }
})
test('optional heading and body round-trip as text, older entries remain readable',()=>{
  const {evaluate}=run()
  evaluate(`var oldNote='09:00 2/3/2026\\nTrà sáng\\nBên hiên nhà',copy=splitEntry(oldNote)`)
  assert.equal(evaluate('entryParts(copy.text).title'),'')
  assert.equal(evaluate('copy.prefix+entryContent("",copy.text)'),evaluate('oldNote'))
  const title='Một điều đáng nhớ'
  evaluate(`var journalText=entryContent('${title}','Thở chậm.\\n\\n#bình_yên')`)
  assert.equal(evaluate('entryParts(journalText).title'),title)
  assert.equal(evaluate('entryParts(journalText).body'),'Thở chậm.\n\n#bình_yên')
  assert.equal(evaluate("entryParts('a'.repeat(91)+'\\n\\nbody').title"),'')
})
test('a title-only draft is private, resumable and cannot overwrite the journal',()=>{
  const {evaluate}=run()
  evaluate(`go(4);account.editing={initial:''};el('entryName').value='Riêng tư';entryInput();save()`)
  assert.equal(evaluate("account.draft.title==='Riêng tư'&&hasDraft()&&el('saveEntry').disabled"),true)
  assert.doesNotMatch(evaluate('privateData(d)+backupText()+JSON.stringify(storage)'),/Riêng tư/)
  assert.equal(evaluate('d.notes.length'),0)
})
test('preview escapes markup and renders hashtag filters outside the note button',()=>{
  const {evaluate}=run()
  evaluate("addNote('<script>test</script>\\n\\nCà phê #Buổi_sáng #buổi_sáng',5)")
  const html=evaluate('notePreview(journalRows()[0])')
  assert.doesNotMatch(html,/<script>/)
  assert.match(html,/&lt;script&gt;/)
  assert.match(html,/<\/button><div class=paperTags>/)
  assert.equal((html.match(/onclick="filterTag/g)||[]).length,1)
})
test('editing the mood preserves the date of practice, reflection and original entry',()=>{
  const {evaluate}=run()
  evaluate(`go(4);d.notes=['07:01 28/12/2026\\nThả lỏng\\n\\nHít vào'];d.feelings=[moodEntry(4,1,'2026-12-28')];
    account.editing={target:entrySnapshot(0),initialMood:'4'};el('entryName').value='Thả lỏng';el('note').value='Hít vào';el('entryMood').value='0';writeNote()`)
  assert.equal(evaluate("d.notes[0]"),'07:01 28/12/2026\nThả lỏng\n\nHít vào')
  assert.equal(evaluate("d.feelings[0].date==='2026-12-28'&&d.feelings[0].after===1&&d.feelings[0].before===0"),true)
})
test('village route keeps a picture for 3 cards, restores history and deals complete sets',()=>{
  const {evaluate}=run(false)
  const list=Array.from(evaluate(`Array.from({length:300},(_,i)=>{if(i)travelPictures(1);return currentPainting()})`))
  for(let i=0;i<300;i+=3){
    assert.equal(new Set(list.slice(i,i+3)).size,1)
    if(i)assert.notEqual(list[i-1],list[i])
    if(i%75===0)assert.equal(new Set(list.slice(i,i+75)).size,25)
  }
  for(let i=298;i>=260;i--)assert.equal(evaluate('travelPictures(-1);currentPainting()'),list[i])
  for(let i=261;i<300;i++)assert.equal(evaluate('travelPictures(1);currentPainting()'),list[i])
})
test('picture choice stays on the device and malformed preferences are ignored',()=>{
  const {evaluate}=run()
  assert.ok(evaluate("['',null,'3.2','25','-1',undefined,'__proto__'].every(s=>pictureIndex(s)===-1)"))
  const chosen=evaluate('currentPainting()')
  assert.equal(evaluate('setPicturePin(true);travelPictures(24);villageRoute=null;currentPainting()'),chosen)
  assert.doesNotMatch(evaluate('privateData(d)+backupText()'),/anVillage|villageRoute/)
  assert.equal(evaluate('setPicturePin(false);travelPictures(2);currentPainting()'),chosen)
  assert.notEqual(evaluate('travelPictures(1);currentPainting()'),chosen)
  assert.equal(evaluate('rememberPainting(currentPainting());villageRoute=null;currentPainting()!==Number(storage.anVillageLast)'),true)
})
test('all village images are delivered as distinct WebP files and embedded only in standalone',()=>{
  const html=fs.readFileSync('dist/index.html','utf8'),sw=fs.readFileSync('dist/sw.js','utf8')
  const matches=JSON.parse(html.match(/const villageImages=(\[.*?\])/)[1])
  assert.equal(matches.length,25)
  const copies=new Set()
  for(const path of matches){
    const data=fs.readFileSync('dist/'+path)
    assert.equal(data.toString('ascii',8,12),'WEBP')
    assert.ok(data.length>7000)
    assert.ok(sw.includes(path))
    copies.add(data.toString('base64'))
  }
  const {evaluate}=run(false)
  assert.equal(copies.size,25)
  assert.equal(evaluate('villageArt.length'),matches.length)
  assert.ok(Array.from(evaluate('villageImages')).every(uri=>copies.has(uri.split(',')[1])))
})

test('web and offline copies use the same Vietnamese font for reading and sharing',()=>{
  const face=fs.readFileSync('src/noto-serif-vi.woff.b64','utf8').replace(/\s/g,'')
  assert.equal(Buffer.from(face,'base64').toString('ascii',0,4),'wOFF')
  for(const file of ['index.html','An.html']){
    const html=fs.readFileSync('dist/'+file,'utf8')
    assert.ok(html.includes('font-family:AnSerif;src:url(data:font/woff;base64,'+face+')'))
    assert.ok(html.includes('--prose:AnSerif,')&&html.includes('--display:var(--prose)'))
    assert.ok(html.includes("getPropertyValue('--prose')"))
    assert.ok(!html.includes('__SERIF_VI__')&&!html.includes('Georgia,serif'))
  }
})

test('recordings cover the public instructions, breathing modes and samples only',()=>{
  const {evaluate}=run(false)
  const clips=require('../scripts/cues.cjs')
  assert.deepEqual(JSON.parse(evaluate('JSON.stringify(Object.fromEntries([...guidanceFiles].map(([text,name])=>[name,text])))')),JSON.parse(JSON.stringify(clips)))
  assert.equal(evaluate('allSessions.length'),52)
  assert.ok(evaluate('allSessions.every(p=>p.steps.every(s=>guidanceFiles.has(s)))'))
  assert.ok(evaluate('[...quickPrompts,voiceSample,rateSample,breathSample,"Hít vào","Thở ra"].every(s=>guidanceFiles.has(s))'))
  assert.ok(evaluate('focusChoices.every(([,g])=>guidanceFiles.has(g+" "+returnAnchor))'))
  assert.equal(Object.keys(clips).length,221)
  assert.equal(evaluate("narrate('private journal entry');currentNarration"),null)
  assert.ok(!evaluate('atob(breatheFile)').includes('speechSynthesis'))
})
test('a late Vietnamese voice is used, never an English or unrelated default',()=>{
  const {ctx,evaluate}=run(false)
  const calls=[]
  let ready,voices=[{lang:'en-US'},{lang:'vii'}]
  ctx.location.protocol='file:'
  ctx.window.SpeechSynthesisUtterance=class{constructor(text){this.text=text}}
  ctx.window.speechSynthesis={getVoices:()=>voices,speak:u=>calls.push(u),cancel(){},
    addEventListener:(_,f)=>ready=f,removeEventListener:()=>ready=null}
  evaluate('narrate(voiceSample)')
  assert.equal(calls.length,0)
  const late=ready
  evaluate('silence()')
  assert.equal(ready,null)
  late();assert.equal(calls.length,0)
  evaluate('narrate(voiceSample)')
  const voice={lang:'VI_vn',localService:true}
  voices.push({lang:'vi-VN'},voice)
  ready()
  assert.equal(calls.length,1)
  assert.equal(calls[0].lang,'vi-VN')
  assert.equal(calls[0].voice,voice)
  evaluate('silence()');calls[0].onend()
  assert.equal(calls.length,1)
})
test('when a recording fails the device must explicitly support Vietnamese',async()=>{
  const {ctx,evaluate}=run(false)
  let spoken,timeout
  ctx.setTimeout=cb=>{timeout=cb}
  ctx.window.SpeechSynthesisUtterance=class{}
  ctx.window.speechSynthesis={getVoices:()=>[{lang:'en-US'}],cancel(){},speak:u=>spoken=u}
  await evaluate('narrate(voiceSample)')
  timeout()
  assert.equal(spoken,undefined)
  assert.equal(evaluate('currentNarration'),null)
})
test('web plays the requested recording without speech synthesis and ignores superseded downloads',async()=>{
  const {ctx,evaluate}=run(false)
  const requests=[],starts=[],stops=[]
  ctx.AbortController=AbortController
  ctx.fetch=(path,{signal})=>new Promise(resolve=>requests.push({path,signal,ok:()=>resolve({ok:true,arrayBuffer:async()=>path})}))
  ctx.window.AudioContext=class{
    constructor(){this.state='running'}
    async decodeAudioData(path){return path}
    createBufferSource(){
      return {playbackRate:{},connect(){},disconnect(){},start(){starts.push(this.buffer)},stop(){stops.push(this.buffer)}}
    }
  }
  const p1=evaluate('narrate(voiceSample)'),p2=evaluate('narrate(quickPrompts[0])')
  assert.equal(requests.length,2)
  assert.equal(requests[0].signal.aborted,true)
  assert.match(requests[1].path,/^\.\/guidance\/vi-[a-f0-9]{8}\.mp3$/)
  requests[1].ok();await p2
  requests[0].ok();await p1
  assert.deepEqual(starts,[requests[1].path])
  evaluate('setVoice(false)')
  assert.deepEqual(stops,starts)
})

test('direct meditation shortcut, unaccented scene search, device pins and lengths',()=>{
  const {ctx,handlers,evaluate:e,nodes}=run(false)
  const manifest=JSON.parse(fs.readFileSync('dist/manifest.webmanifest','utf8'))
  assert.equal(manifest.shortcuts[0].url,'./#thien')
  ctx.location.hash='#thien'
  handlers.hashchange()
  assert.equal(e('tab'),2)
  e("el('lengthFilter').value='60';filter()")
  assert.equal((nodes.results.innerHTML.match(/class="practice row"/g)||[]).length,52)
  e("el('kind').value='scene';el('q').value='mot ngon nen';filter()")
  assert.match(nodes.results.innerHTML,/Một ngọn nến/)
  assert.equal(e("findPractices('nghi doi vai')[0].id"),51)
  assert.equal(e("findPractices('  Nghỉ   đôi vai ')[0].id"),51)
  assert.equal(e("findPractices('xao nhang')[0].id"),6)
  assert.equal(e("for(const id of [51,2,3,4,5,6,7])flipPin(id,el('pin'));practiceSpace=null;space().pins.join()"),'51,2,3,4,5,6')
  assert.equal(e('openPin(51);session.p.id'),51)
  assert.equal(e('exitSession();play(2,2);session.minutes=3;begin();exitSession();practiceSpace=null;openPin(2);session.total'),180000)
  assert.equal(e('exitSession();takePause(3);session.total'),300000)
  assert.equal(e('exitSession();practiceSpace=null;space().lengths[2]'),3)
})
test('a timed focus break can end quietly without opening a second exercise',()=>{
  const {advance,evaluate:e,nodes}=run(false)
  e('go(2);takePause(1);takePause(3)')
  assert.equal(e('session.total'),60000)
  advance(60000)
  e('tick()')
  assert.match(nodes.layer.innerHTML,/Mình sẵn sàng rồi/)
  assert.ok(e('settle();!session&&tab===2&&el("sheet").open'))
  assert.match(nodes.sheet.innerHTML,/Quay lại An/)
  assert.equal(e('closeSheet();takePause(2);session.total'),180000)
})
test('only the same account can resume its tab draft, never via backup or sync',()=>{
  const tab=new Map(),sessionStorage={getItem:k=>tab.get(k),setItem:(k,v)=>tab.set(k,v),removeItem:k=>tab.delete(k)}
  const first=run(),e=first.evaluate
  first.ctx.window.sessionStorage=sessionStorage
  e("go(4);account.editing={initial:''};el('note').value='nháp mẫu';el('entryMood').value='0';entryInput();save()")
  assert.equal(tab.size,1)
  assert.doesNotMatch(e('privateData(d)+backupText()+JSON.stringify(storage)'),/nháp mẫu/)
  const second=run(false)
  second.ctx.window.sessionStorage=sessionStorage
  assert.equal(second.evaluate("useAccount({uid:'test',raw:null});account.draft.text"),'nháp mẫu')
  assert.equal(second.evaluate("account.draft.mood"),'0')
  second.evaluate("useAccount({uid:'other',raw:null})")
  assert.ok(!second.evaluate('account.draft'))
  assert.equal(tab.size,0)
  e('cacheDraft();logout(true)')
  assert.equal(tab.size,0)
})
test('trash round-trips pins and mood through a private snapshot and expires at 30 days',()=>{
  const {evaluate:e}=run()
  e("addNote('ghi chú',2,0);d.pinned=[0];deleteNote(0);d=loadState(privateData(d));addNote('khác',3,1);d.pinned=[0]")
  assert.equal(e("JSON.parse(backupText()).an.trash.length"),1)
  assert.equal(e('activeBin(d.trash,d.trash[0].deleted+binLifetime-1).length'),1)
  assert.equal(e('activeBin(d.trash,d.trash[0].deleted+binLifetime).length'),0)
  e('showBin();readEntry=()=>{};restoreEntry(0)')
  assert.equal(e("d.pinned.join()"),'0,1')
  assert.ok(e("d.feelings[0].before===2&&d.feelings[0].after===0&&d.notes[0].endsWith('ghi chú')&&d.trash.length===0"))
  e('deleteNote(0);showBin();d.trash=activeBin(d.trash);restoreEntry(0)')
  assert.equal(e('d.trash.length'),1)
  e('d.trash[0].deleted-=binLifetime')
  assert.doesNotMatch(e('backupText()+privateData(d)'),/ghi chú/)
  assert.equal(e('deleteNote(0);showBin();confirm=()=>false;purgeEntry(0);d.trash.length'),1)
  assert.equal(e('confirm=()=>true;purgeEntry(0);d.trash.length'),0)
})
test('weekly observations wait for sufficient pairs and timed sessions',()=>{
  const {evaluate:e}=run()
  assert.equal(e("weekInsights({events:[{}, {period:0},{period:0}],feelings:[{before:1,after:null},{before:1,after:0}]})"),'')
  const html=e("weekInsights({events:[{period:1},{period:1},{period:2}],feelings:[{before:0,after:0},{before:0,after:2},{before:0,after:null}]})")
  assert.match(html,/buổi chiều/)
  assert.match(html,/1 lần “Nhẹ hơn”/)
  assert.match(html,/1 lần “Nặng hơn”/)
  assert.equal(e("record(47,60);JSON.stringify(loadState(privateData(d)).events)===JSON.stringify(d.events)"),true)
})
