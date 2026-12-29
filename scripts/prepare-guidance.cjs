// Pass the directory extracted from the an-vi artifact. Stretch time without
// lowering pitch and verify every published cue before packaging the site.
const fs=require('node:fs'),path=require('node:path'),{execFileSync}=require('node:child_process')
const cues=require('./cues.cjs')
const source=process.argv[2],output=path.resolve('dist/guidance')
if(!source||path.resolve(source)===output)throw Error('Provide an input directory separate from dist/guidance')
for(const name of Object.keys(cues)){
  if(!fs.existsSync(path.join(source,name)))throw Error('Missing '+name)
}
fs.mkdirSync(output,{recursive:true})
for(const name of Object.keys(cues)){
  const dest=path.join(output,name)
  execFileSync('ffmpeg',['-loglevel','error','-xerror','-y','-i',path.resolve(source,name),
    '-af','atempo=0.84,volume=-1dB','-codec:a','libmp3lame','-b:a','56k',dest])
  if(fs.statSync(dest).size<2000)throw Error('Invalid audio '+name)
}
console.log('Prepared',Object.keys(cues).length,'Vietnamese clips')
