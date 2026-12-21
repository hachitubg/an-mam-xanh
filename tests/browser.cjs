const fs=require('node:fs'),{execFileSync}=require('node:child_process')
const src=fs.readFileSync('dist/An.html','utf8')
const test=`
window.addEventListener('error',e=>document.documentElement.dataset.error=e.message)
;(async()=>{
const check=(a,m)=>{if(!a)throw Error(m)}
await document.fonts.ready
for(let j=0;j<5;j++){
  go(j)
  check(document.body.scrollWidth<=window.innerWidth+1,'overflow '+j)
}
d.bell=false
go(1);read(1);mark();highlight(0)
play(5,1);begin()
for(let j=0;j<5;j++)jump(1)
check(d.done.length===1,'step completion')
exitSession()
go(3);play(0,3)
await new Promise(resolve=>setTimeout(resolve,1500))
const f=panel.contentWindow
check(f.eval('active'),'breath session did not start')
f.eval('elapsed=119.999;frame(last+5)')
await new Promise(resolve=>setTimeout(resolve,250))
check(d.done.length===2,'breath completion')
document.documentElement.dataset.result='passed'
})().catch(e=>document.documentElement.dataset.error=e.message)
`
fs.writeFileSync('dist/check.html',src.replace('</script>',()=>test+'</script>'))
try{
  const result=execFileSync(process.env.CHROME||'google-chrome',['--headless','--disable-gpu','--window-size=390,844','--virtual-time-budget=6000','--dump-dom','file://'+process.cwd()+'/dist/check.html'],{encoding:'utf8',maxBuffer:12000000,timeout:45000})
  const html=result.match(/<html[^>]*>/)[0]
  console.log(html)
  if(!html.includes('data-result="passed"')||html.includes('data-error'))process.exitCode=1
}finally{fs.rmSync('dist/check.html',{force:true})}
