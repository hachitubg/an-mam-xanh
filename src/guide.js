// One cue per step. Existing practice IDs also identify journal and history entries.
const featured=[0,6,2,39,3,4]
const intentions=['Thở một chút','Tập trung','Thả lỏng','Trước khi trả lời','Gửi lời chúc','Chậm lại']
const cueMap=[
 'shoulder belly inhale exhale air look',
 'feet air inhale exhale look whole',
 'face shoulder belly heels whole',
 'friend send self share',
 'stand shift walk stop',
 'phone feet chest read speak',
 'heel meal press plan return feet',
 'hear thought hear look',
 'sit whole belly air hear',
 'sit air feet',
 'cup air look',
 'pair talk listen share',
 'pair talk listen switch share',
 'belly inhale air face',
 'sit whole thought air',
 'hands whole hands air',
 'thought shoulder chest feet whole',
 'write read self',
 'thought write read speak',
 'thought plan chest look',
 'thought speak whole self',
 'thought chest write plan',
 'write read thought speak',
 'sit self chest look',
 'thought share read write',
 'look walk air write',
 'feet thought air friend look',
 'write read thought plan',
 'friend pair self feet',
 'friend pair send self',
 'pair talk listen speak switch',
 'friend write send',
 'friend thought pair share',
 'look thought send feet',
 'read plan write pair share',
 'thought read chest speak plan',
 'write read speak hear',
 'feet belly plan',
 'cup phone whole',
 'phone shoulder chest speak',
 'write thought plan',
 'write pair speak',
 'pair talk listen plan switch',
 'friend speak plan',
 'thought look write plan'
].map(row=>row.split(' '))
const cueLabels={
 sit:'Tìm tư thế thoải mái',shoulder:'Để hai vai hạ xuống',belly:'Cảm nhận bụng chuyển động',
 inhale:'Nhận ra hơi vào',exhale:'Nhận ra hơi ra',look:'Nhìn quanh bạn',whole:'Cảm nhận toàn thân',
 face:'Thả lỏng trán và hàm',chest:'Để ý vùng ngực',feet:'Cảm nhận hai bàn chân',heels:'Từ đầu gối đến gót chân',
 heel:'Tìm gót chân trái',press:'Ấn nhẹ rồi thả',meal:'Nhận ra một ý nghĩ',return:'Trở về điểm tựa',
 plan:'Chọn bước tiếp theo',thought:'Nhận ra điều vừa đến',air:'Dành một khoảng lặng',
 stand:'Chọn nơi bằng phẳng',shift:'Chuyển sức nặng',walk:'Nhấc · đưa · đặt',stop:'Dừng và cảm nhận',
 friend:'Nhớ một người',send:'Gửi một lời chúc',self:'Trở về với mình',share:'Mang theo sự tử tế',
 phone:'Đặt điện thoại xuống',read:'Đọc lại thật chậm',speak:'Thử nói thành lời',write:'Viết một dòng',
 hear:'Lắng nghe',hands:'Để ý bàn tay',cup:'Cảm nhận bằng giác quan',
 pair:'Nghĩ đến cả hai',talk:'Một người kể',listen:'Lắng nghe người kia',switch:'Đổi vai'
}
const cueTitles={
 0:['Để tay nghỉ','Tìm hơi thở','Hơi vào','Hơi ra','Trở về','Nhìn quanh'],
 1:['Thả lỏng vai','Ngắm cành cây','Khí vào','Khí ra','Tìm lại cánh bướm','Thở theo nhịp riêng'],
 2:['Trán · mắt · hàm','Vai · cánh tay · bàn tay','Lưng · ngực · bụng','Đùi · chân · gót','Cảm nhận cả cơ thể'],
 3:['Nhớ một người thân','Chúc người ấy an lành','Dành lời chúc cho mình','Mở rộng lòng mình'],
 4:['Đứng vững, mắt nhìn đường','Trái rồi phải','Nhấc · đưa · đặt','Dừng ở nơi an toàn'],
 6:['Tìm gót chân trái','Nghĩ đến bữa ăn','Ấn nhẹ gót rồi thả','Nhận ra lúc đi xa','Quay lại với gót chân','Cảm nhận cả hai chân'],
 39:['Khoan nhấn gửi','Thả lỏng bàn tay và vai','Gọi tên điều mình cần','Chọn lời để đáp']
}
function cueTitle(id,i){return cueTitles[id]?.[i]||cueLabels[cueMap[id][i]]}
function guideArt(id,i,override){
 const k=override||cueMap[id][i],caption=override?cueLabels[k]:cueTitle(id,i)
 // All coordinates are local to the 320 x 156 stage.
 const path=(d,fill,stroke='none',w=2)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`
 const oval=(x,y,rx,ry,color,cls='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${color}" class="${cls}"/>`
 const group=(cls,inside)=>`<g class="${cls}">${inside}</g>`
 const at=(x,y,obj,scale=1)=>`<g transform="translate(${x} ${y}) scale(${scale})">${obj}</g>`
 const pine='#164d45',sage='#518d75',skin='#efb083',peach='#e57855',cream='#fff9df'
 const light=(x,y,r=12,cls='radiate')=>at(x,y,oval(0,0,r*1.45,r*1.45,'#ffcc5d80',cls)+oval(0,0,r,r,'#ffd671ad')+oval(0,0,r*.48,r*.48,'#fffce0'))
 const leaf=path('M0 0 Q-6 -14 15 -17Q16 -3 0 0','#53966d')+path('M0 0L11 -13','none','#bbd899',1.2)
 const shore=oval(247,40,23,23,'#fff6c8')+
  path('M-80 75Q4 28 74 64T190 74T292 49T400 65V135H-80Z','#b3d4ba')+
  path('M-80 62Q12 38 85 82T241 77T400 54V135H-80Z','#8fbca5')+
  path('M-150 93 Q112 84 470 95V210H-150Z','#b6dcd0')+
  path('M219 99h40m-25 6h44m-52 8h26M49 102h45M29 109h28','none','#fff8d5',2)+
  path('M-120 130Q21 109 105 126T248 119T440 124V250H-120Z','#87b597')+
  oval(160,183,150,57,'#e9d9ac')+
  [0,1].map(n=>`<g transform="translate(${n?320:0} 154) scale(${n?-1:1} 1)">${path('M-25 2Q-19 -61 9 -20Q7 -74 24 -55Q37 -45 27 -18Q53 -56 59 -33Q62 -15 43 2Z',sage)}${at(42,-6,leaf,1.4)}${oval(39,-32,4,4,cream)}${oval(60,-15,3,3,'#ffe695')}</g>`).join('')
 function person(coat,eyes=false){
   return oval(0,138,42,5,'#60473224')+
    path('M-32 90L-32 136M32 90L32 136M-32 90V52Q-32 43 -23 43H23Q32 43 32 52V90','none','#a9684c',5)+
    path('M-34 91H34','none','#a9684c',5)+
    path('M-19 83Q-30 47 0 43Q30 48 19 83Z',coat)+
    path('M-13 83Q-25 80 -20 97L-16 127M13 83Q25 80 20 97L16 127','none',pine,17)+
    path('M-16 127L-20 134H-26M16 127L20 134H26','none',skin,9)+
    path('M-14 53Q-31 59 -27 78L-17 86M14 53Q31 59 27 78L17 86','none',coat,12)+
    oval(-16,86,7,5,skin)+oval(16,86,7,5,skin)+
    oval(0,44,7,7,skin)+oval(0,27,18,19,'#343e33')+oval(6,10,8,7,'#343e33')+
    path('M-15 26Q-8 26 -4 16Q2 24 15 24V31Q14 44 0 45Q-15 44 -15 26Z',skin)+
    path('M-9 30q3 3 6 0m6 0q3 3 6 0m-12 7q3 2 6 0','none','#643e33',1.6)+
    (eyes?oval(-6,30,1.6,1.6,pine)+oval(6,30,1.6,1.6,pine):'')
 }
 const heart=path('M0 14C-28 -3 -9 -19 0 -8C9 -19 28 -3 0 14','#ed7654','#fff5da',2)
 const page=path('M-40 -48H40V48H-40Z',cream,pine,2)+path('M-25 -24H23M-25 -8H13M-25 8H24M-25 24H5','none','#7aaca0',4)
 const cloud=path('M-28 16C-53 12 -45 -13 -27 -11C-20 -36 13 -31 17 -12C46 -18 51 16 27 16Z',cream,'#83a995')
 const body=at(160,7,person(sage,k==='look'))
 const pair=at(110,14,person(sage),.91)+at(210,14,person('#cd7754'),.91)
 const ripple=oval(0,0,25,7,'#fff1b6','radiate')
 let art=''
 if(['heel','press','feet','return','shift','stand','stop','walk'].includes(k)){
   const footprint=side=>`<g transform="scale(${side} 1)">`+path('M-12 33C-8 15 -28 -10 -11 -20Q3 -30 15 -17Q22 -10 12 11Q9 15 14 30Q15 45 1 45Q-13 46 -12 33Z',pine)+[0,1,2,3,4].map(j=>oval(-17+8*j,-26-j*2,3+j*.55,4+j*.8,pine)).join('')+'</g>'
   if(k==='walk'){
     art=Array.from({length:5},(_,j)=>at(68+j*46,j%2?60:98,`<g transform="rotate(78)" class="walking" style="animation-delay:${j*.95}s">${footprint(j%2?1:-1)}</g>`,.53)).join('')
   }else{
     art=[-1,1].map(side=>at(160+side*36,75,footprint(-side)+
       (side===-1||!['heel','press','return'].includes(k)?light(0,32,10,k==='shift'?(side===1?'weightR':'weightL'):k==='press'?'pressDown':'radiate'):''))).join('')
     if(k==='return')art+=at(230,30,group('driftAway',cloud),.58)+at(124,107,group('comeHome',oval(0,0,7,7,cream)))
     if(k==='stop'||k==='stand')art+=at(160,136,ripple,1.7)
   }
 }else if(k==='meal'||k==='plan'||k==='thought'){
   const bowl=path('M-21 -4H21Q17 11 0 11Q-16 10 -21 -4',peach)+oval(0,-5,20,4,'#ffd372')+path('M9 -6l11 -13M14 -6l12 -10','none',pine)
   art=at(119,14,person(sage),.93)+oval(143,46,3,3,cream)+oval(152,39,5,5,cream)+at(202,39,group(k==='meal'?'liftThought':'driftAway',cloud+(k==='meal'?bowl:k==='plan'?at(0,-5,page,.35):[-1,0,1].map(v=>oval(v*10,-3,3,3,sage)).join(''))))
   if(id===6)art+=light(100,138,7)
 }else if(['friend','send','share','pair','talk','listen','switch'].includes(k)){
   art=pair
   if(k==='talk'||k==='listen'||k==='switch'||k==='pair'){
     const speech=path('M-23 -12H23Q31 -12 31 -4V6Q31 12 23 12H-10L-20 20L-18 12H-23Q-31 12 -31 5V-5Q-31 -12 -23 -12',cream,pine)+[-1,0,1].map(n=>oval(10*n,0,3,3,sage)).join('')
     art+=at(160,39,group(k==='switch'?'backForth':k==='listen'?'receiveWords':'sendWords',speech),.83)
   }else art+=at(k==='send'?110:160,65,group(k==='send'?'sendLove':'radiate',heart))
   if(k==='share')art+=at(109,70,group('liftThought',heart),.58)+at(209,70,group('liftThought',heart),.58)
   if(k==='friend')art+=light(211,73,8)
 }else if(['phone','write','read','speak','cup'].includes(k)){
   if(k==='phone')art=at(160,59,group('putDown',path('M-25 -40Q-25 -47 -18 -47H18Q25 -47 25 -40V40Q25 47 18 47H-18Q-25 47 -25 40Z',pine)+path('M-20 -35H20V32H-20Z',cream)+oval(0,39,3,3,cream)+path('M-10 -1H9M-10 8H2','none',sage,3)))+at(160,138,ripple,1.5)
   if(k==='read'||k==='write')art=at(160,78,page+group('traceLine',k==='read'?oval(0,0,12,5,'#ffbc5599'):path('M0 0l4 -11 34 -35 7 7 -34 35Z','#ffc85b',pine)))
   if(k==='speak')art=at(121,14,person(sage),.94)+at(208,52,group('liftThought',cloud+path('M-20 -9H20M-20 2H7','none',sage,4)))
   if(k==='cup')art=at(160,89,path('M28 -17C71 -29 61 24 28 16','none',pine,7)+path('M-35 -22H35V0Q33 26 0 26Q-33 26 -35 0Z',sage,pine)+oval(0,-22,35,7,'#cf8f58')+group('liftThought',path('M-7 -30q-11 -7 0 -15t0 -14M8 -30q-11 -8 0 -15','none',cream,4)))
 }else{
   const marks={face:[[160,36,15]],shoulder:[[139,62,10],[181,62,10]],belly:[[160,80,14]],chest:[[160,65,13]],hands:[[144,93,9],[176,93,9]],heels:[[140,116,11],[180,116,11]],sit:[[160,98,12]],inhale:[[160,40,8]],exhale:[[160,40,8]],whole:[[160,78,47]],look:[[152,37,6],[168,37,6]],hear:[[142,37,8],[178,37,8]],air:[[160,72,16]]}
   art=body
   if(k==='shoulder'&&id===2)art+=[-1,1].map(side=>at(160+side*20,61,group(side===1?'armR':'armL',light(0,0,8)))).join('')
   else if(k==='self')art+=at(160,72,group('radiate',heart))
   else art+=marks[k].map(([x,y,r])=>light(x,y,r,k==='shoulder'?'lowerShoulder':k==='heels'?'downLeg':k==='look'?'backForth':'radiate')).join('')
   if(k==='hear'||k==='air'||k==='inhale'||k==='exhale')art+=[-1,1].map(side=>`<g transform="translate(160 42) scale(${side} 1)">`+group(k==='exhale'?'flowOut':'flowIn',path('M27 0Q52 -16 89 3M30 9Q54 -6 77 9','none',cream,4))+'</g>').join('')
 }
 return `<svg class="guideArt" viewBox="0 0 320 156" role="img" aria-label="${esc(caption)}" data-cue="${k}" stroke-linecap="round" stroke-linejoin="round">${shore}${art}</svg>`
}
