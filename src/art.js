
function render(c,w,h,t,g,level=3,variant=0){
const {sin,cos,PI}=Math,ink='#583c34',green='#315c46',a=g?.5-.5*cos(PI*(t%10<4?t%10/4:(10-t%10)/6)):.48-.34*cos(t*.92)-.11*cos(t*1.51)
function grad(x,y,u,v,...cols){let f=c.createLinearGradient(x,y,u,v);cols.forEach((s,i)=>f.addColorStop(i/(cols.length-1),s));return f}
c.save();c.lineJoin=c.lineCap='round'
function p(s,f,b,d=3){let path=new Path2D(s);if(f){c.fillStyle=f;c.fill(path)}if(b){c.strokeStyle=b;c.lineWidth=d;c.stroke(path)}}
function o(x,y,r,q,f,b,d=3){c.beginPath();c.ellipse(x,y,r,q,0,0,2*PI);c.fillStyle=f;c.fill();if(b){c.strokeStyle=b;c.lineWidth=d;c.stroke()}}
let glow=c.createRadialGradient(0,-35,8,0,-28,155);glow.addColorStop(0,'#fff1af');glow.addColorStop(1,'#fff3b000');o(0,-28,155,155,glow)
for(let [x,y,s] of [[-96,-96,7],[82,-110,5],[112,2,6],[-95,72,4]]){
c.save();c.translate(x,y+3*sin(t*1.6+x));let z=s*(.8+.2*sin(t*2+y));c.scale(z,z);p('M0 -1.4Q.14 -.13 1 0Q.13 .12 0 1.4Q-.12 .1 -1 0Q-.14 -.13 0 -1.4','#f5ba52');c.restore()}
o(0,128,87,11,'#edc68154');o(0,126,61,7,'#d6936e48')
let x=13-24*a+3*sin(t*1.57),y=-73-26*a
function stalk(){
let s='M0 48C-10 0 '+(x+10)+' -12 '+x+' '+y
p(s,null,green,9);p(s,null,'#80ba65',4.2)}
function leaf(X,Y,r,k,bright){
c.save();c.translate(X,Y);c.rotate(r);c.scale(k,Math.abs(k))
let s='M0 0C-4 -29 18 -54 60 -47C72 -45 72 -35 66 -21C55 6 27 15 0 0Z'
p(s,grad(30,-48,36,10,...(bright?['#d6e982','#94cd66','#5ea869']:['#95d58e','#61b77d','#459874'])),green,3.5)
p('M2 -1 Q19 -18 48 -32M21 -16L22 -29 M31 -22L43 -20',null,'#428157',2.3)
p('M15 -31Q24 -40 36 -40',null,'#fffabaaf',4);o(43,-40,2,2,'#fffcc6');c.restore()}
if(level===0){
o(0,34,21,10,'#aa754e',ink);p('M0 30Q-2 9 12 8',null,green,5)
}else if(level===1){
p('M0 38Q5 23 0 8',null,green,5);leaf(0,10,0,.58,true);leaf(0,10,0,-.58,true)
}else{
if(level===2){p('M0 40L0 -24',null,green,6);x=0}else stalk()
leaf(1,21,-.63+.23*a+.035*sin(t*2),-.91,false)
leaf(2,13,.66-.26*a+.04*sin(t*1.8),.97,false)
leaf(x*.56,-21-7*a,-.16+.36*a+.045*cos(t*1.7),-.99,true)
leaf(x*.58,-28-7*a,.12-.35*a+.035*sin(t*2),.88,true)
if(level>=3){leaf(x,y,.24-.22*a,.52,true)
leaf(x,y,-.15+.32*a,-.43,false)
if(level===4)o(x,y-12,15,21,'#ff9e9a',ink)
if(level===5){for(let n=0;n<5;n++)o(x+21*cos(n*PI*.4),y-13+21*sin(n*PI*.4),17,17,'#ff9b91',ink,2);o(x,y-13,12,12,'#ffdc73',ink)}
c.save();c.translate(x+(level>3?60:0),y-5);c.rotate(-.14+.1*sin(t*1.5))
for(let i of [-1,1]){
c.save();c.scale(i,1);p('M1 -7Q2 -17 8 -20',null,ink,1.8);o(8,-20,2,2,ink)
let theta=.44+.98*a+.037*sin(t*4+i*.24)+.053*sin(t*7)*Math.pow(.5+.5*cos(2*t),4)
c.transform(sin(theta),-.32*cos(theta),0,1,1,0)
p('M0 0C1 -20 25 -36 31 -21Q36 -10 19 -3C36 8 14 24 1 5Z',grad(6,-28,20,14,'#ffb8a3','#ff797d','#ef6683'),ink,2.5)
o(21,-16,6,6,'#ffdf98');o(12,-10,2,2,'#fff5dd');o(15,6,3.5,3,'#ffd7c1');p('M4 1Q11 -3 19 -3',null,ink,1.8);c.restore()}
o(0,0,3.3,9,ink);o(0,-7,4.5,4.5,ink);c.restore()}}
p('M-57 53Q-53 111 -37 122Q0 132 37 122Q53 111 57 53Z',grad(-58,88,57,88,...([['#ef997a','#ffc8a7','#ffbb94','#ea8469'],['#d67caa','#ffd6e3','#fab2be'],['#edaa43','#fff1a3','#fac653'],['#9d95cf','#f2dfff','#bab1fa'],['#68bd88','#daffaf','#91df99'],['#6bb3c2','#b9eeff','#97d6d9']][variant])),ink,3.6)
p('M-54 62L54 62L52 76Q0 83 -52 76Z','#c45b4144')
p('M-62 43Q-62 36 -54 36L54 36Q62 36 62 43L62 60Q62 67 54 67L-54 67Q-62 67 -62 60Z',grad(0,36,0,67,'#ffd0ad','#ffa584','#ff967a'),ink,3.5)
p('M-49 44H-28M-20 44H-17',null,'#fff1d3',4)
const joy=performance.now()<delightedUntil,asleep=conditions().night&&!joy
for(let i of [-1,1]){
  c.save();c.scale(i,1);o(31,100,8.5,4.5,'#f78382')
  if(joy)p('M13 93Q20 83 27 93',null,ink,3.4)
  else if(asleep||sin(t*1.59+variant)>.994)p('M14 89Q20 96 26 89',null,ink,3.4)
  else{o(20,91,4.5,6.1,ink);o(21,89,1.6,1.8,'white')}
  c.restore()
}
if(joy)p('M-8 97Q0 114 8 97Z','#c96053',ink,2.5)
else p('M-5 97Q0 103 5 97',null,ink,2.8)
c.restore()
}

// The weather is an illustration, selected locally. No location requests.
const skyNames=['Tự đổi','Nắng nhẹ','Mây trôi','Mưa bụi']
const moments=[
 ['Chào buổi sáng','Bình minh','#ffcf9e','#ffedb6','#a6ceac','#659e82','#d1e699','#7bbd88'],
 ['Chào bạn','Ban ngày','#83d6dc','#fff4c5','#9dcfb0','#679e84','#d4eb9e','#81c68a'],
 ['Chiều dịu dàng','Hoàng hôn','#ed9c94','#ffe6a6','#b6a298','#7b9481','#ecd48c','#88ac77'],
 ['Chào buổi tối','Đêm yên','#243057','#987db3','#625f88','#284c65','#518078','#205951']
]
function conditions(now=new Date(),mode=d.sky){
  const hour=now.getHours()+now.getMinutes()/60
  const phase=hour<5||hour>=19?3:hour<9?0:hour<16?1:2
  const weather=mode||[1,2,1,3,2,1][(now.getDate()+Math.floor(hour/3))%6]
  return {hour,phase,weather,night:phase===3,tones:moments[phase]}
}
function landscape(c,w,h,time,sky,banner=false){
  const {tones,night,weather,hour,phase}=sky
  const {sin,cos,PI}=Math
  c.save();c.scale(w/360,h/380)
  function oval(x,y,rx,ry,color){
    c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,0,0,2*PI);c.fill()
  }
  function hill(x,y,width,height,color){oval(x,y+height,width,height,color)}
  const color=c.createLinearGradient(0,0,0,237)
  color.addColorStop(0,weather===3&&!night?'#a4c7d4':tones[2])
  color.addColorStop(.67,tones[3]);color.addColorStop(1,tones[4])
  c.fillStyle=color;c.fillRect(0,0,360,380)
  const x=banner?300:night?234:80+(hour-5)*14,y=banner?62:night?50:74-32*sin((hour-5)*PI/14)
  const halo=c.createRadialGradient(x,y,14,x,y,78)
  halo.addColorStop(0,'#fff6cebb');halo.addColorStop(1,'#fff6ce00')
  oval(x,y,78,78,halo);oval(x,y,23,23,night?'#fff8d4':'#fffbcd')
  if(night){
    oval(x+9,y-7,21,21,'#696195')
    for(let i=0;i<38;i++)oval(i*59%360,i*29%120,1,1,'#fff8ce')
  }
  for(let i=0;i<(weather===1?3:7);i++){
    const cx=(time*(1+i%3)+i*163+50)%520-80,cy=30+i*37%80
    c.fillStyle=night?'#d6ceef35':weather===3?'#eef3ff9f':'#fffdf1ac'
    c.beginPath();c.moveTo(cx-48,cy)
    c.bezierCurveTo(cx-49,cy-11,cx-32,cy-22,cx-19,cy-16)
    c.bezierCurveTo(cx-12,cy-48,cx+26,cy-38,cx+26,cy-14)
    c.bezierCurveTo(cx+34,cy-21,cx+53,cy-12,cx+56,cy);c.fill()
  }
  if(!night&&weather!==3)for(let i=0;i<3;i++){
    const bx=38+i*19+12*sin(time*.12),by=58-i%2*10,dy=3+2*sin(time*2+i)
    c.beginPath();c.moveTo(bx-6,by-dy);c.quadraticCurveTo(bx-1,by-dy,bx,by)
    c.quadraticCurveTo(bx+1,by-dy,bx+6,by-dy);c.strokeStyle='#527775';c.lineWidth=1.6;c.stroke()
  }
  const horizon=banner?224:98
  for(let i=0;i<5;i++)hill(i*99,horizon+19*sin(i*2.6),101,139,tones[4])
  for(let i=0;i<27;i++){
    const cx=i*14,cy=horizon+39+15*cos(i*.48),size=8+6*cos(i*7)
    oval(cx,cy,size,1.8*size,tones[5])
  }
  hill(35,horizon+35,246,150,tones[5]);hill(350,horizon+28,204,150,tones[5])
  const grass=c.createLinearGradient(0,horizon+38,0,380)
  grass.addColorStop(0,tones[6]);grass.addColorStop(1,tones[7])
  hill(186,horizon+46,378,342,grass)
  for(let i=0;i<64;i++){
    const xx=i*257%360,yy=horizon+65+(i*71)%(305-horizon)
    oval(xx,yy,3+i%4,1.7,night?'#c8ffcc36':'#faffbc80')
    if(i%5===0){
      for(let j=0;j<5;j++)oval(xx+4*cos(j*1.26),yy+4*sin(j*1.26),3,3,i%2?'#ffe8d7':'#fffbe7')
      oval(xx,yy,2.3,2.3,'#f4b040')
    }
  }
  for(let i=0;i<21;i++){
    const side=i%2?1:-1
    c.save();c.translate(180+side*(96+(i*27)%89),394)
    c.rotate(-side*(i%4*.22)+.04*sin(time+i))
    const size=14+i*23%47
    oval(0,-size,9+i%7,size,night?['#214751','#336466','#357766'][i%3]:['#4a9175','#68a979','#84bd75'][i%3])
    c.restore()
  }
  if(weather===3){
    c.strokeStyle='#f8ffff77';c.lineWidth=1.2;c.beginPath()
    for(let i=0;i<53;i++){
      const y=(i*67+time*(84+i%5*15))%400-10,x=i*113%400-y*.13
      c.moveTo(x,y);c.lineTo(x-1.4,y+10)
    }
    c.stroke()
  }
  if(night||phase===2){
    for(let i=0;i<19;i++){
      const x=i*137%360+sin(time*.6+i)*11,y=130+i*83%244+10*cos(time*.8+i)
      c.globalAlpha=.55+.42*sin(time*1.5+i)
      oval(x,y,5,5,'#fff7a133');oval(x,y,1.8,1.8,'#fff9af')
    }
  }
  c.restore()
}
function skyLabel(){
  const sky=conditions()
  return sky.tones[1]+' · '+(sky.weather===1&&sky.night?'Trời trong':skyNames[sky.weather])
}
function weatherSheet(){
  sheet('Bầu trời của Mầm',`<p>Vườn đổi ánh sáng theo giờ trên máy. Thời tiết là khung cảnh minh họa, không cần vị trí của bạn.</p>
    <div class=choices>${skyNames.map((name,i)=>`<button class=outline onclick="setSky(${i})" aria-pressed="${d.sky===i}">${i===1?'Trời quang':name}</button>`).join('')}</div>
    <label><input type=checkbox ${d.still?'checked':''} onchange="d.still=this.checked;save();go(3)"> Giảm chuyển động</label>`)
}
function setSky(i){d.sky=i;save();closeSheet();go(3)}
function lowMotion(){return d.still||!!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches}
let delightedUntil=0
function greetPlant(){
  delightedUntil=performance.now()+3300
  const today=d.days.includes(dayKey())
  const greetings=['Mình cùng hít thở một chút nhé?','Bạn thử thả lỏng đôi vai nhé.','Có điều gì bạn muốn đặt xuống?','Mình ngồi yên một lát nhé.']
  notify(today?'Cảm ơn bạn đã ghé thăm vườn hôm nay.':greetings[conditions().phase])
}
function refreshSky(){
  const sky=conditions()
  document.querySelectorAll?.('[data-greeting]').forEach(n=>n.textContent=sky.tones[0])
  document.querySelectorAll?.('[data-sky]').forEach(n=>n.textContent=skyLabel())
  const hero=document.querySelector?.('.hero')
  if(hero)hero.dataset.phase=sky.phase
  if(lowMotion()) {
    if(el('mini'))animateMascot()
    if(el('field')?.isConnected)drawGarden(el('field'))
  }
}
setInterval(refreshSky,60000)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshSky()})
