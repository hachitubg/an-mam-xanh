// IDs follow the original 45 course exercises, which keep their historical IDs.
const shortScenes=[
 ['leaf','Lá trôi trên suối',90,'Bạn muốn dành chỗ cho điều gì sau khi buông suy nghĩ ấy?',[
  'Cảm nhận mặt ghế nâng đỡ bạn. Nếu một ý nghĩ cứ quay lại, hãy gọi tên nó bằng vài từ.',
  'Đặt ý nghĩ ấy lên chiếc lá. Bạn có thể viết hoặc chỉ nghĩ thầm. Chạm “Thả lá” rồi thử để mắt đi theo dòng nước.',
  'Dù ý nghĩ còn ở đó, hãy trở về với cảm giác hai bàn chân chạm đất. Thở một hơi tự nhiên.']],
 ['pond','Mặt hồ lắng lại',60,'Sau khoảng dừng này, bạn muốn nói điều gì?',[
  'Khoan trả lời vội. Đặt điện thoại xuống một mặt phẳng nếu tiện. Nhận ra chỗ nào trên người đang căng.',
  'Chạm nhẹ lên mặt hồ. Khi vòng nước tan dần, thử thả lỏng hàm và mở bàn tay.',
  'Trước khi lên tiếng, thử nói thầm một câu bắt đầu bằng “Mình cần…”. Bạn có thể đợi thêm.']],
 ['candle','Một ngọn nến',60,'Điều đầu tiên bạn muốn chú tâm sau buổi tập là gì?',[
  'Để mắt nghỉ ở quầng sáng quanh ngọn nến. Cứ chớp mắt tự nhiên, không cần nhìn chăm chú.',
  'Quan sát đầu ngọn lửa. Nếu thấy tâm trí đi xa, chạm vào ngọn nến rồi nhẹ nhàng nhìn lại.',
  'Nhìn sang một vật ở xa hơn. Chọn một việc thật nhỏ để làm ngay khi rời An.']],
 ['flowers','Hoa biết ơn',120,'Bạn muốn gửi lời cảm ơn đến ai hôm nay?',[
  'Nhớ một điều thật nhỏ đã làm ngày hôm nay dễ chịu hơn. Có thể chỉ là một cốc nước mát.',
  'Viết vài từ rồi chạm “Cho hoa nở”, hoặc nghĩ thầm và chạm. Mỗi bông hoa dành cho một điều bạn biết ơn.',
  'Ngắm những bông hoa. Nếu có ai đó hiện lên trong tâm trí, bạn có thể gửi họ một lời cảm ơn sau buổi tập.']],
 ['night','Đêm xuống dịu dàng',180,'Điều gì có thể để đến sáng mai?',[
  'Nằm hoặc ngồi ở tư thế dễ chịu. Giảm độ sáng nếu muốn. Để vai và gáy được nâng đỡ.',
  'Cảm nhận sức nặng của hai bàn tay. Khi trời tối dần, để mỗi hơi thở ra mang theo một chút căng thẳng.',
  'Bạn có thể khép mắt. Thả lỏng đầu ngón chân. Khi sẵn sàng, đặt điện thoại xuống và nghỉ ngơi.']],
 ['shelter','Một chút ấm áp',90,'Lúc này bạn muốn được lắng nghe điều gì?',[
  'Tìm một điểm tựa cho lưng. Nhận ra nỗi buồn đang ở đây, không cần tìm cách xua nó đi.',
  'Nếu thấy dễ chịu, đặt tay lên ngực. Thử nói với mình như với người bạn thân đang buồn.',
  'Nhìn quanh và tìm một điều quen thuộc. Bạn muốn ở yên thêm một chút hay nhắn cho ai đó?']],
 ['rest','Nghỉ đôi vai',60,'Bây giờ cơ thể bạn muốn được nghỉ như thế nào?',[
  'Tựa lưng, để hai tay nghỉ trên đùi. Nhìn ra xa hoặc nhắm mắt nếu thấy thoải mái.',
  'Khi thở ra, thử buông lỏng hai vai. Thả nhẹ các ngón tay, rồi để bàn tay nằm yên.',
  'Cảm nhận điểm tựa dưới chân. Nếu muốn, vươn vai thật nhẹ trước khi tiếp tục ngày của bạn.']]
].map(([art,title,seconds,reflection,steps],i)=>({id:45+i,art,title,seconds,reflection,steps,min:seconds/60}))
const allSessions=[...practices,...shortScenes]
const sceneColors={
  leaf:['#c2e9e8','#ffefce','#437969','#285951','#71b9ac'],
  pond:['#f7ac91','#ffebaf','#875471','#4d435b','#a78092'],
  candle:['#25203f','#925275','#4f284c','#3e203d','#351e39'],
  flowers:['#99d9e8','#fff0b3','#73a982','#3a7b62','#5e9f62'],
  night:['#8c7bb7','#ffc099','#6b547e','#393c62','#665379'],
  shelter:['#ed9e85','#ffdda4','#a17675','#664465','#865476'],
  rest:['#b8e0f2','#fff4cb','#7ea58b','#416f65','#74ab9e']
}
function sceneCard(p){
  return `<button class=visualCard onclick="startScene(${p.id})">${sceneArt(p.art,'tile'+p.id,1,true)}<span>${p.title}<small>${timeLabel(p.seconds)}</small></span></button>`
}
function sceneArt(kind,key,stage,mini=false){
  const [sky,base,far,near,water]=sceneColors[kind]
  const fire=kind==='candle',night=kind==='night'
  const gradient=(name,a,b)=>`<linearGradient id="${key+name}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`
  const stars=Array.from({length:30},(_,i)=>`<circle cx="${7+(i*103)%344}" cy="${8+(i*23)%91}" r="${i%3?.85:1.6}" fill="#fffcda" style="animation-delay:-${i*.41}s"/>`).join('')
  const ripples=Array.from({length:19},(_,i)=>`<path d="M${(i*89)%346} ${132+(i*13)%66}h${10+(i*23)%39}"/>`).join('')
  const tree=(x,y,r)=>`<g transform="translate(${x} ${y}) scale(${r})"><path fill="${near}" d="M-2 0V-19l-14 4 9-15-7 2 10-16-5 1 9-22 10 22-6-1 10 17-6-2 10 15-16-5V0Z"/></g>`
  const hills=`${night?'':'<circle cx="240" cy="68" r="29" fill="#fff3c1"/>'}
   <path d="M0 64Q45 45 93 79T172 84Q229 49 265 87T360 52V153H0" fill="${far}" opacity=".72"/>
   <path d="M0 67Q39 64 88 98T175 111Q272 91 305 85T360 73V132H0" fill="${near}"/>
   ${[0,19,34,58,81,289,314,331,354].map((x,i)=>tree(x,119,[1.4,.9,1,.7,.48,.6,.89,1.2,1.6][i])).join('')}
   <path d="M0 111Q74 121 170 114T360 110V210H0" fill="url(#${key}pool)"/>
   <path d="M220 114h39l-9 4h18l-38 5h24l-8 3h16l-34 4 16 2-33 1 20-6-8-4 15-4Z" fill="#fff7ce" opacity=".64"/>
   <g class=waterLines fill="none" stroke="#fffde1" stroke-width="1.6" stroke-linecap="round" opacity=".42">${ripples}</g>`
  const petal=(x,y,r,color,i)=>`<g transform="translate(${x},${y}) scale(${r})"><g class=bloom style="animation-delay:${i*.08}s">
   <path d="M0 62Q8 42 0 0" stroke="#235842" fill="none" stroke-width="3"/><path d="M3 43Q-20 43-18 26Q-4 27 3 43M4 32Q26 26 25 16Q8 16 4 32" fill="#397251"/>
   ${[0,60,120,180,240,300].map(a=>`<ellipse rx="8" ry="12" cy="-11" transform="rotate(${a})" fill="${color}"/>`).join('')}<circle r="7" fill="#eb9f38"/></g></g>`
  const flowers=[ [179,128,1.18,'#fff1cf'],[114,149,.9,'#ffb5a2'],[237,140,1,'#ffe88d'],[60,160,.75,'#f7dcfe'],[296,158,.8,'#ffd1bd']]
  const count=mini?5:session?.buds||0
  const art={
    leaf:`<g id="${key}leaf" class="floatingLeaf"><g transform="translate(171,151) rotate(-8)">
      <path d="M-52-12Q-24-44 17-26L49-8Q17 26-25 8Z" fill="#a9cc59" stroke="#436d38" stroke-width="2"/>
      <path d="M-65-16Q-9-2 44-9M-24-8l-5-17m23 18 10-17M9-6l18-8M-14-6l8 12" stroke="#4c813f" stroke-width="2" fill="none"/>
      <circle cx="3" cy="-15" r="4" fill="#fffde3"/></g></g>`,
    pond:`<g class=pondRings fill="none" stroke="#fff1ce" stroke-width="2">
     ${[0,1,2].map(i=>`<ellipse cx="172" cy="151" rx="109" ry="33" style="animation-delay:${i*-1.6}s"/>`).join('')}</g>`,
    flowers:`<path d="M0 148Q95 109 178 150T360 144V210H0" fill="#6bad6e"/><path d="M0 184Q129 174 227 159T360 171V210H0" fill="#44835e"/>
      <g id="${key}flowers">${flowers.slice(0,count).map((a,i)=>petal(...a,i)).join('')}</g>`,
    candle:`<rect width="360" height="205" fill="url(#${key}sky)"/><g opacity=".33">${stars}</g>
      <path d="M0 173Q190 158 360 169V210H0" fill="#321c2b"/>
      <ellipse cx="180" cy="178" rx="76" ry="13" fill="#c08368"/><ellipse cx="180" cy="174" rx="73" ry="10" fill="#e5ad84"/>
      <path d="M149 98v70q29 15 62 0V98" fill="url(#${key}wax)"/><ellipse cx="180" cy="98" rx="31" ry="7" fill="#fff0c6"/>
      <path d="M180 99l-1-17" stroke="#3e2536" stroke-width="3"/>
      <g class=flame><circle cx="180" cy="68" r="75" fill="url(#${key}halo)"/>
      <path d="M182 23Q145 82 179 90Q206 83 182 23" fill="#ffb745"/><path d="M178 50Q161 86 180 89Q192 83 178 50" fill="#fffdda"/></g>`,
    night:`<rect width="360" height="210" class=nightVeil fill="#071633" opacity="${[.19,.55,.79][stage]}"/>
      <g class=starlight>${stars}</g><path d="M261 26a24 24 0 1 0 23 34 26 26 0 0 1-23-34" fill="#ffefc5"/>`,
    shelter:`<path d="M0 168Q92 122 206 154T360 146V210H0" fill="#704459"/>
      <path d="M119 108v50h76v-50l-37-32Z" fill="#ffcf92"/><path d="M104 111l54-48 52 48h-19l-33-31-35 31Z" fill="#643b40"/>
      <path d="M149 158v-32q10-13 20 0v32" fill="#9e5950"/><path d="M126 119h14v15h-14zm51 0h12v15h-12z" fill="#fff5b8"/>
      <circle class=lantern cx="158" cy="125" r="73" fill="url(#${key}halo)"/>`,
    rest:`<g class=highCloud fill="#fff9ea"><path d="M97 64a20 20 0 1 1 8-38 33 30 0 0 1 58 9 17 14 0 1 1 5 29Z"/></g>`
  }
  return `<svg class="sceneArt ${kind} step${stage}" viewBox="0 0 360 202" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
   <defs>${gradient('sky',sky,base)}${gradient('pool',water,near)}${gradient('wax','#fff6da','#c97844')}
   <radialGradient id="${key}halo"><stop stop-color="#ffed71" stop-opacity=".7"/><stop offset="1" stop-color="#ffc348" stop-opacity="0"/></radialGradient></defs>
   <rect width="360" height="210" fill="url(#${key}sky)"/>${fire?'':hills}${art[kind]}
  </svg>`
}
function startScene(id,mood=-1,seconds){
  const p=allSessions[id]
  if(!p?.art||panel||session)return
  if(el('welcome').open&&!closeWelcome())return
  session={p,from:tab,mood,minutes:(seconds||p.seconds)/60,cuts:[0,.22,.81,1],answers:[],i:0,ms:0,running:false,finished:false,buds:0}
  showLayer().classList.toggle('paused',false)
  begin()
}
function sceneStep(){
  const s=session,{i,p}=s,kind=p.art,leaf=kind==='leaf',flowers=kind==='flowers'
  const tap=['pond','candle'].includes(kind)
  const middle={leaf:'Để ý nghĩ trôi đi',pond:'Chạm nhẹ vào nước',candle:'Nhìn vào quầng sáng',flowers:'Một điều biết ơn',night:'Chiều buông',shelter:'Dịu dàng với mình',rest:'Thả lỏng đôi vai'}
  const title=['Dừng một chút',middle[kind],kind==='night'?'Chúc ngủ ngon':'Trở về']
  const art=sceneArt(kind,'live',i)
  const layer=el('layer')
  layer.innerHTML=`<div class=row><button class=back onclick="exitSession()">${ic(8)} Rời bài</button>${soundButton()}
    <button id=spokenBtn class=chip onclick="toggleVoice()">${d.voice?'Tắt lời dẫn':'Bật lời dẫn'}</button></div>
    <section class=liveScene>
    <div class="row sceneLabel"><small>${p.title}</small><small id=clock></small></div>
    ${tap&&i===1?`<button class=touchArt aria-label="${kind==='pond'?'Chạm mặt hồ':'Trở về ngọn nến'}" onclick="touchScene(this,event)">${art}</button>`:art}
    <progress id=bar max="1" aria-label="Tiến độ"></progress>
    <small class=eyebrow>Bước ${i+1} / 3</small><h2>${title[i]}</h2>
    <p class=guide aria-live=polite>${p.steps[i]}</p>
    ${i===1&&(leaf||flowers)?`<div class=letGo><input type=text id=momentText aria-label="Viết vài từ" placeholder="Viết vài từ nếu muốn…" maxlength=100 autocomplete=off oninput="sceneInput()" onkeydown="if(event.key==='Enter'&&!event.isComposing)releaseMoment()"><button class=outline onclick="releaseMoment()">${leaf?'Thả lá':'Cho hoa nở'}</button></div><small id=momentHint role=status>Chữ bạn viết sẽ biến mất, không lưu vào Sổ tay.</small>`:''}
    ${i===1&&tap?'<small id=touchHint role=status></small>':''}</section>
    <footer class="actions controls"><button class=outline onclick="jump(-1)" ${i?'':'disabled'}>Trước</button>
    <button class=outline id=hold onclick="pauseSession()">Dừng</button>
    <button class=pill onclick="jump(1)">${i===2?'Hoàn tất':'Tiếp'}</button></footer>`
  layer.scrollTop=0
  if(i===1&&flowers&&s.buds===5)el('momentText').parentElement.hidden=true
  if(d.voice&&s.running)narrate(p.steps[i])
}
function touchScene(button,event){
  if(!session?.running)return
  if(session.p.art==='pond'){
    const rect=button.getBoundingClientRect()
    const x=event.detail?Math.max(42,Math.min(318,(event.clientX-rect.left)*360/rect.width)):180
    const rings=button.querySelector('.pondRings')
    rings.setAttribute('transform',`translate(${x-172} 0)`)
    rings.getAnimations?.({subtree:true}).forEach(a=>a.currentTime=0)
    el('touchHint').textContent='Theo vòng nước đến khi mặt hồ yên lại.'
  }else{
    button.classList.remove('refocus')
    void button.offsetWidth
    button.classList.add('refocus')
    el('touchHint').textContent='Bạn vừa nhận ra và quay về.'
  }
}
function sceneInput(){
  const text=el('momentText').value
  if(text&&session.running)pauseSession()
  if(session.p.art==='leaf'){
    const leaf=el('liveleaf')
    if(!leaf.querySelector('text'))leaf.insertAdjacentHTML('beforeend','<g><rect x="78" y="75" width="186" height="37" rx="18" fill="#fff9e7"/><path d="M164 111l7 8 7-8" fill="#fff9e7"/><text x="171" y="99" fill="#223f25" font-size="17" text-anchor="middle"></text></g>')
    const label=leaf.querySelector('text')
    label.parentElement.style.display=text?'':'none'
    const chars=Array.from(text)
    label.textContent=chars.slice(0,16).join('')+(chars.length>16?'…':'')
    label.removeAttribute('textLength')
    if(label.getComputedTextLength()>165){label.setAttribute('textLength','165');label.setAttribute('lengthAdjust','spacingAndGlyphs')}
  }
}
function releaseMoment(){
  const s=session,field=el('momentText')
  if(!s||!field||field.parentElement.hidden)return
  field.value='';field.blur()
  if(!s.running)pauseSession()
  if(s.p.art==='leaf'){
    el('liveleaf').classList.add('released')
    field.parentElement.hidden=true
    el('momentHint').textContent='Để chiếc lá đi xa dần. Bạn có thể ở lại bên bờ.'
  }else{
    s.buds=Math.min(s.buds+1,5)
    const holder=el('liveflowers')
    const sample=document.createElement('div')
    sample.innerHTML=sceneArt('flowers','sample',1)
    holder.append(sample.querySelector('#sampleflowers').lastElementChild)
    if(s.buds===5)field.parentElement.hidden=true
    el('momentHint').textContent=`${s.buds} bông hoa đã nở. Hãy dành một nhịp để ngắm hoa.`
  }
}
