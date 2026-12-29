const fs=require('node:fs')
const get=file=>fs.readFileSync('src/'+file,'utf8')
const config=process.env.AN_FIREBASE_WEB?JSON.parse(process.env.AN_FIREBASE_WEB):null
if(config){
  const keys=['apiKey','authDomain','projectId','appId']
  if(Object.keys(config).some(k=>!keys.includes(k))||keys.some(k=>!config[k]||!/^[\w.:-]+$/.test(config[k]))
    ||config.authDomain!==config.projectId+'.firebaseapp.com')throw Error('Invalid Firebase web identifiers')
}
const code=['growth.js','book.js','practices.js','guide.js','session.js','quotes.js','checkin.js','account.js','privacy.js','sounds.js','journey.js','wisdom.js','discovery.js','open.js','feed.js','daily.js','preferences.js','reader.js','notebook.js','village.js','daylight.js','scenes.js','rescue.js','memories.js','today.js','recovery.js','practice-space.js','listen.js','cues.js','voice.js','share.js','install.js','app.js']
  .map(get).join('\n').replace('__DAILY_JSON__',()=>JSON.stringify(JSON.parse(get('daily.json'))).replaceAll('<','\\u003c')).replace('__FIREBASE_WEB__',()=>JSON.stringify(config)).replace('__BREATH__',()=>Buffer.from(get('breath.html').replace('</style>',()=>get('guide.css')+'</style>')).toString('base64'))
new Function(code)
fs.mkdirSync('dist',{recursive:true})
const standalone=get('shell.html').replace('</style>',()=>get('theme.css').replace('__SERIF_VI__',get('noto-serif-vi.woff.b64').replace(/\s/g,''))+get('guide.css')+get('feed.css').replace('__COVERS__',get('covers.webp.b64').replace(/\s/g,'')).replace('__LAKE__',get('lake.webp.b64').replace(/\s/g,''))+get('notebook.css').replace('__PAPER__',get('paper.webp.b64').trim())+get('daylight.css')+get('scenes.css')+get('reading.css')+get('village.css')+get('space.css')+'</style>')
  .replace('</nav>','</nav><dialog id="privacy" aria-labelledby="pinTitle"></dialog><dialog id="sheet" aria-labelledby="sheetTitle"></dialog><dialog id="login" aria-labelledby="loginTitle"></dialog><dialog id="welcome" aria-labelledby="welcomeTitle"></dialog><dialog id="layer" aria-label="Bài thực hành"></dialog>')
  .replace('__APP__',()=>code)
// Standalone keeps all the art, while the hosted feed loads a single WebP at a time.
const hash=data=>require('node:crypto').createHash('sha256').update(data).digest('hex').slice(0,12)
const pictures=Array.from({length:fs.readdirSync('src/landscapes').filter(f=>/^\d+\.webp\.b64$/.test(f)).length},(_,i)=>{
  const body=get('landscapes/'+(i+1)+'.webp.b64').trim()
  const path='que-'+(i+1)+'-'+hash(body)+'.webp'
  fs.writeFileSync('dist/'+path,Buffer.from(body,'base64'))
  return {path,inline:'data:image/webp;base64,'+body}
})
const hosted=pictures.map(x=>x.path)
const html=standalone.replace('__VILLAGE_IMAGES__',()=>JSON.stringify(hosted)).replace('<title>', '<link rel="apple-touch-icon" href="icon192.png"><meta name="apple-mobile-web-app-capable" content="yes"><link rel="manifest" href="manifest.webmanifest"><meta name="theme-color" content="#286348"><title>')
 .replace('</script>','\nif(location.protocol==="https:"||location.hostname==="localhost")navigator.serviceWorker?.register("./sw.js")\n</script>')
fs.writeFileSync('dist/index.html',html)
fs.writeFileSync('dist/An.html',standalone.replace('__VILLAGE_IMAGES__',()=>JSON.stringify(pictures.map(x=>x.inline))))
fs.copyFileSync('src/icon.svg','dist/icon.svg')
const pngIcons=[192,512].map(n=>{
  const src='icon'+n+'.png'
  fs.writeFileSync('dist/'+src,Buffer.from(get('icon'+n+'.b64'),'base64'))
  return {src,type:'image/png',sizes:n+'x'+n}
})
fs.writeFileSync('dist/manifest.webmanifest',JSON.stringify({name:'An · Mầm Xanh',short_name:'An',display:'standalone',start_url:'./',lang:'vi',theme_color:'#286348',background_color:'#fffaed',id:'./',scope:'./',shortcuts:[{name:'Thiền',url:'./#thien',icons:pngIcons}],icons:[...pngIcons,{src:'icon.svg',type:'image/svg+xml',sizes:'any'}]}))
const version=require('node:crypto').createHash('sha256').update(html+get('icon.svg')+get('sw.js')+get('icon192.b64')+get('icon512.b64')).digest('hex').slice(0,12)
fs.writeFileSync('dist/sw.js',get('sw.js').replace('VERSION',version).replace('__ART_PATHS__',JSON.stringify(hosted)))
