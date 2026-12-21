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
test('practice returns to garden and adds a day',()=>{
  const src=fs.readFileSync('dist/index.html','utf8').split('<script>')[1].split('</script>')[0]
  let message,frame
  const ctx={TextDecoder,atob,clearInterval,window:{addEventListener:(e,f)=>message=f},document:{body:{classList:{toggle(){}},style:{},append(e){frame=e}},createElement:()=>({contentWindow:{},remove(){}}),getElementById:()=>null},app:{querySelector:()=>null},nav:{},scrollTo(){}}
  vm.runInNewContext(src+';go(3);play(0,3)',ctx)
  assert.match(ctx.app.innerHTML,/Gieo hạt/)
  new Function(frame.srcdoc.split('<script>')[1].split('</script>')[0])
  for(let data of ['complete','back'])message({source:frame.contentWindow,data})
  assert.match(ctx.app.innerHTML,/1 ngày thực hành/)
})
