const fs=require('node:fs'),vm=require('node:vm')
const files=['practices','scenes','session','cues']
const source=files.map(f=>fs.readFileSync('src/'+f+'.js','utf8')).join('\n')
const script=vm.runInNewContext(source+'\nObject.fromEntries([...guidanceClips()].map(([text,file])=>[file,text]))',{document:{addEventListener(){}}})
if(require.main===module)console.log(JSON.stringify(script))
module.exports=script
