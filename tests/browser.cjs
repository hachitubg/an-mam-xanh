const fs=require('node:fs'),{execFileSync}=require('node:child_process')
const src=fs.readFileSync('dist/An.html','utf8')
const test=`
const report=window.parent.document.documentElement.dataset
window.addEventListener('error',e=>report.error=e.message)
;(async()=>{
  const check=(a,m)=>{if(!a)throw Error(m)}
  const fit=name=>check(document.documentElement.scrollWidth<=innerWidth+1,'overflow '+name)
  await document.fonts.ready
  report.width=innerWidth
  d.bell=false;d.still=true
  window.confirm=()=>true
  for(let j=0;j<5;j++){go(j);fit('tab '+j)}
  plan();fit('plan')
  go(1)
  for(let j=0;j<9;j++){
    read(j);fit('chapter '+j)
    document.querySelectorAll('#quiz button')[checks[j][3]].click()
    check(el('feedback').textContent.startsWith('Đúng hướng'),'quiz '+j)
  }
  read(1);mark();highlight(0);doneReading()
  go(3);plantSlot(1)
  play(2,2);begin();pauseSession();exitSession()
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
  go(3);play(0,3)
  await new Promise(resolve=>setTimeout(resolve,1500))
  const f=panel.contentWindow
  check(f.eval('active'),'breath session did not start')
  f.eval('elapsed=119.999;frame(last+5)')
  await new Promise(resolve=>setTimeout(resolve,300))
  check(d.done.length===2&&d.days.length===1,'breath completion')
  f.document.querySelector('#done button').click()
  await new Promise(resolve=>setTimeout(resolve,200))
  check(!panel&&el('field'),'return to garden')
  play(1,3)
  await new Promise(resolve=>setTimeout(resolve,700))
  check(panel.contentWindow.eval('!active&&seconds===300&&mode===0'),'guided setup')
  report.result='passed'
})().catch(e=>report.error=e.message)
`
const page=src.replace('</script>',()=>test+'</script>').replaceAll('&','&amp;').replaceAll('"','&quot;')
const file='dist/check.html'
try{
  for(const [w,h] of [[320,640],[390,844],[430,932]]){
    fs.writeFileSync(file,'<!doctype html><html><meta charset=utf-8><body style="margin:0"><iframe style="border:0" width="'+w+'" height="'+h+'" srcdoc="'+page+'"></iframe></body></html>')
    const result=execFileSync(process.env.CHROME||'google-chrome',['--headless','--disable-gpu','--window-size=550,1050','--virtual-time-budget=9000','--dump-dom','file://'+process.cwd()+'/'+file],{encoding:'utf8',maxBuffer:12000000,timeout:45000})
    const html=result.match(/<html[^>]*>/)[0]
    console.log(w,h,html)
    if(!html.includes('data-width="'+w+'"')||!html.includes('data-result="passed"')||html.includes('data-error'))process.exitCode=1
  }
}finally{fs.rmSync(file,{force:true})}
