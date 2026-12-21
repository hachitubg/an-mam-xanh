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
function run(){
  const src=fs.readFileSync('dist/An.html','utf8').split('<script>')[1].split('</script>')[0]
  let frame,ms=0
  const handlers={}, nodes={},noop=()=>{}
  function element(){
    return {querySelector:()=>null,classList:{toggle:noop},style:{},contentWindow:{},remove:noop,
      setAttribute:noop,append:noop,showModal(){this.open=true},close(){this.open=false},value:''}
  }
  const canvas=new Proxy({},{get:(obj,k)=>obj[k]||(()=>({addColorStop:noop}))})
  const ctx=vm.createContext({TextDecoder,atob,clearInterval,setInterval:noop,setTimeout:noop,
    window:{addEventListener:(e,f)=>handlers[e]=f},document:{body:{...element(),append(e){frame=e}},
    addEventListener:noop,createElement:element,getElementById:k=>['mini','garden'].includes(k)?null:(nodes[k]??=element())},
    app:element(),nav:element(),performance:{now:()=>ms},scrollTo:noop,scrollY:0,confirm:()=>true,Path2D:class{},canvas})
  nodes.field={getContext:()=>canvas,isConnected:true}
  const evaluate=str=>vm.runInContext(str,ctx)
  evaluate(src+';d.still=true;d.bell=false')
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
  evaluate('for(let i=1;i<6;i++)plantSlot(i);for(let i=0;i<6;i++)render(canvas,360,800,1,false,i,i);front(canvas,1,0,titles[0],false)')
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
