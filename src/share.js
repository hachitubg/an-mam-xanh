// Generate a public reading card locally. Never use a note, selection or identity.
function shareCopy(id){
  const c=feedCards.get(id),extra=wisdomIndex.get(id)
  if(!c)return
  const by=extra?.author||c.author||(c.kind==='words'?'Wikiquote · '+c.body:c.kind==='folk'?'Dân gian Việt Nam':c.kind==='poem'?poetry[c.n]?.[1]:c.kind==='knowledge'?c.source:'An')
  const quote=c.kind==='poem'?c.body:c.title
  const caption=['knowledge','story','essay','folk','write'].includes(c.kind)?c.body:''
  return {quote,by,caption,label:c.label,from:c.kind==='words'?'vi.wikiquote.org/w/index.php?oldid='+c.rev+' · CC BY-SA 4.0':'an-mam-xanh.t-h-ch-1372.chatgpt.site'}
}
function shareLines(ctx,text,width){
  const lines=[]
  for(const para of text.split('\n')){
    let line=''
    for(const word of para.split(/\s+/)){
      const next=line?line+' '+word:word
      if(ctx.measureText(next).width>width&&line){lines.push(line);line=word}
      else line=next
    }
    if(line)lines.push(line)
  }
  return lines
}
function paintShare(canvas,copy){
  const ctx=canvas.getContext('2d')
  const serif=getComputedStyle(document.documentElement).getPropertyValue('--prose').trim()
  const sky=ctx.createLinearGradient(0,0,0,1350)
  sky.addColorStop(0,'#dbeade');sky.addColorStop(.47,'#fffbec');sky.addColorStop(1,'#ffe0ae')
  ctx.fillStyle=sky;ctx.fillRect(0,0,1080,1350)
  ctx.fillStyle='#fff8ce';ctx.beginPath();ctx.arc(774,1114,144,0,Math.PI*2);ctx.fill()
  for(const [y,color] of [[1100,'#a0b9a0'],[1170,'#619585'],[1240,'#20554b']]){
    ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(0,y)
    ctx.bezierCurveTo(380,y-230,510,y+275,1080,y-93);ctx.lineTo(1080,1350);ctx.lineTo(0,1350);ctx.fill()
  }
  ctx.textAlign='center';ctx.fillStyle='#29584a'
  ctx.font='bold 52px '+serif;ctx.fillText('An',540,108)
  ctx.font='bold 29px system-ui';ctx.fillText(copy.label.toLocaleUpperCase('vi'),540,196,895)
  let size=78,lines
  do{ctx.font=size+'px '+serif;lines=shareLines(ctx,copy.quote,900);if(lines.length*size*1.23<=440||size<=38)break;size-=2}while(true)
  const body=copy.caption
  ctx.font='36px system-ui'
  const cap=body?shareLines(ctx,body,850):[]
  ctx.font=size+'px '+serif
  let y=555-(lines.length-1)*size*.615-Math.min(105,cap.length*23)
  ctx.fillStyle='#163d36'
  for(const line of lines){ctx.fillText(line,540,y,920);y+=size*1.23}
  ctx.font='36px system-ui';ctx.fillStyle='#37584b'
  for(const line of cap){ctx.fillText(line,540,y,880);y+=50}
  ctx.font='bold 27px system-ui'
  for(const line of shareLines(ctx,copy.by,850)){ctx.fillText(line,540,y+30,880);y+=38}
  ctx.fillStyle='#fffbe9';ctx.font='26px system-ui';ctx.fillText(copy.from,540,1312,985)
}
function shareCard(id){
  const copy=shareCopy(id)
  if(!copy)return
  if(el('shareView'))return
  const overlay=document.createElement('div')
  overlay.id='shareView'
  overlay.innerHTML=`<div class=row><h3>Thiệp từ An</h3><button class=round aria-label="Đóng thiệp" onclick="hideShare()">×</button></div>
    <canvas width=1080 height=1350 role=img aria-label="${esc(copy.quote)}"></canvas>
    <div class=row><a class=outline download="An.png">Tải ảnh</a><button class=pill disabled>Chia sẻ</button></div>
    <small role=status></small>`
  const modal=el('sheet')
  for(const child of modal.children)child.inert=true
  modal.append(overlay)
  const canvas=overlay.querySelector('canvas')
  paintShare(canvas,copy)
  overlay.querySelector('button').focus()
  const link=overlay.querySelector('a'),btn=overlay.querySelector('.pill')
  link.href=canvas.toDataURL('image/png')
  canvas.toBlob(blob=>{
    if(!blob||!overlay.isConnected)return
    const file=new File([blob],'An.png',{type:'image/png'})
    if(!navigator.canShare?.({files:[file]})){btn.hidden=true;return}
    btn.disabled=false
    btn.onclick=async()=>{
      try{await navigator.share({files:[file],title:'Một điều từ An'})}
      catch(e){if(e.name!=='AbortError')overlay.querySelector('small').textContent='Bạn có thể tải ảnh để chia sẻ.'}
    }
  })
}
function hideShare(){
  el('shareView')?.remove()
  for(const child of el('sheet').children)child.inert=false
  el('sheet').querySelector('[aria-label="Chia sẻ ảnh"]')?.focus()
}
