
function render(c,w,h,t,g,level=3){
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
p('M-57 53Q-53 111 -37 122Q0 132 37 122Q53 111 57 53Z',grad(-58,88,57,88,'#ef997a','#ffc8a7','#ffbb94','#ea8469'),ink,3.6)
p('M-54 62L54 62L52 76Q0 83 -52 76Z','#c45b4144')
p('M-62 43Q-62 36 -54 36L54 36Q62 36 62 43L62 60Q62 67 54 67L-54 67Q-62 67 -62 60Z',grad(0,36,0,67,'#ffd0ad','#ffa584','#ff967a'),ink,3.5)
p('M-49 44H-28M-20 44H-17',null,'#fff1d3',4)
for(let i of [-1,1]){c.save();c.scale(i,1);o(30,99,8,4.5,'#fa8181');p('M14 89Q20 96 26 89',null,ink,3.4);c.restore()}
p('M-5 97Q0 103 5 97',null,ink,2.8)
c.restore()
}

function front(c,t,idx,title,dark){
const ink=dark?'#fff6df':'#503829',sub=dark?'#d0e0c9':'#84664f',pine=dark?'#acdfbc':'#346c51',brown='#543526',forest='#286348'
function box(x,y,w,h,r,f,b){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill();if(b){c.lineWidth=1.3;c.strokeStyle=b;c.stroke()}}
function text(v,x,y,n,col=ink,align='left',max=360){c.fillStyle=col;c.font=n+'px Nuni';c.textAlign=align;c.fillText(v,x,y,max)}
function path(s,f,b,l=2){let p=new Path2D(s);if(f){c.fillStyle=f;c.fill(p)}if(b){c.strokeStyle=b;c.lineWidth=l;c.stroke(p)}}
function dot(x,y,r,f){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=f;c.fill()}
function face(x,y){for(let i of [-1,1]){dot(x+i*12,y+3,3,'#ffaca3');dot(x+i*8,y,1.7,brown)}path('M'+(x-3)+' '+(y+2)+'q3 4 6 0',null,brown,1.5)}
c.lineCap=c.lineJoin='round'
box(0,3,350,208,26,'#efc887');box(0,0,350,208,26,'#ffe8ae')
c.save();c.beginPath();c.roundRect(0,0,350,208,26);c.clip()
path('M-10 170Q97 121 188 162T360 140V220H-10Z','#ffda92')
path('M110 220Q215 113 370 156V220Z','#ffcc84')
c.translate(261,101);c.scale(.679,.679);render(c,360,795,t,false);c.restore()
text('THIỀN HƠI THỞ',19,34,11,'#885126')
text('Thở cùng',18,72,26,brown);text('Mầm Xanh',18,102,26,brown)
text('2 phút bên bướm nhỏ',19,126,13,'#765236')
box(18,146,138,46,23,'#204d3e');box(18,143,138,46,23,forest)
path('M39 160L39 172L49 166Z','#fff8de','#fff8de',2)
text('Bắt đầu',60,172,16,'#fff9e7')
function bar(y,left,right){text(left,1,y,21);text(right,330,y-1,14,pine,'right');path('M339 '+(y-11)+'l5 5 -5 5',null,pine)}
bar(252,'Đọc tiếp','Mục lục')
box(0,269,350,112,21,dark?'#294838':'#f4e3ca');box(1,266,348,112,21,dark?'#26493b':'#fffdf6',dark?'#3a6650':'#ebdcc4')
c.save();c.translate(48,322);c.rotate(-.09)
box(-27,-38,57,80,6,'#34694f',brown);box(-26,-38,55,76,5,'#fff5d4',brown);box(-27,-41,57,74,5,'#9ed4a0',brown)
path('M-19 -40V32',null,forest)
text('Search',5,-26,9,forest,'center');text('Inside',5,-15,9,forest,'center');text('Yourself',5,-4,9,forest,'center')
path('M4 21Q-15 20 -12 7Q2 6 4 21Q5 4 20 6Q20 20 4 21','#fff7b7',forest,1.5);c.restore()
text('Chương '+(idx+1)+' / 9',96,297,13,sub)
text(title,96,325,18,ink,'left',207);box(96,341,197,7,4,'#e8e8d5');box(96,341,197*(idx+1)/9,7,4,'#74b583')
path('M320 316l6 6 -6 6',null,pine)
bar(423,'Thực hành nhanh','Tất cả')
for(let j=0;j<3;j++){c.save();c.translate(j*120,440);box(0,3,110,126,19,['#b7dbc7','#d0c8ee','#facbbb'][j]);box(0,0,110,126,19,['#daf1df','#ebe5fc','#ffe0d5'][j])
if(!j){path('M37 59C18 59 18 35 34 34C34 10 70 9 71 33C93 30 93 59 74 59Z','#fffef1','#47735b',2.5);face(54,42);path('M24 64H47M40 69H59',null,'#7bb49b')}
if(j===1){path('M59 15C32 11 21 42 38 57C55 72 76 60 80 44C60 51 43 30 59 15Z','#ffe395',brown,2.4);path('M38 40q3 4 6 0M49 44q3 4 6 0',null,brown);path('M74 13Q75 23 83 24Q75 25 74 33Q73 25 65 24Q73 23 74 13','#fff8cf',brown,1.6)}
if(j===2){path('M55 65C1 34 37 1 55 25C76 1 108 36 55 65Z','#ff908f',brown,2.3);face(55,38);path('M35 31Q36 25 42 25',null,'#ffd5cd',3)}
text(['Hơi thở','Thư giãn','Tâm từ'][j],55,91,16,brown,'center');text([5,10,5][j]+' phút',55,111,13,'#715140','center');c.restore()}
}

const tip='Khi tâm trí đi xa, hãy nhẹ nhàng trở về với hơi thở.';const breatheFile='__BREATH__'
let panel,source,which
function breathe(j,from){source=from;which=j;panel=document.createElement('iframe');panel.title='Thở cùng Mầm Xanh';panel.allowFullscreen=true;panel.srcdoc=new TextDecoder().decode(Uint8Array.from(atob(breatheFile),v=>v.charCodeAt(0)));document.body.append(panel);document.body.style.overflow='hidden';panel.onload=()=>{let q=panel.contentDocument;if(j===1)q.querySelector('#dur button:nth-child(2)').click();if(j===0)q.getElementById('startBtn').click()}}
window.addEventListener('message',e=>{if(!panel||e.source!==panel.contentWindow)return;if(e.data==='complete'){record(which)}if(e.data==='back'){panel.contentWindow.speechSynthesis?.cancel();panel.remove();panel=null;document.body.style.overflow='';if(source===3)go(3)}})
function animateMascot(){let cv=document.getElementById('garden')||document.getElementById('mini');if(!cv)return;let c=cv.getContext('2d'),big=cv.id==='garden';function frame(t){if(!cv.isConnected)return;c.setTransform(3,0,0,3,0,0);c.clearRect(0,0,360,580);if(big)front(c,t/1000,d.c,titles[d.c],d.dark);else{c.translate(41,54);c.scale(.36,.36);render(c,360,795,t/1000,false,tab===3?growth((d.days||[]).length).level:3)}setTimeout(()=>requestAnimationFrame(frame),38)}document.fonts.load('18px Nuni').then(()=>frame(performance.now()))}

const paths=['M3 10L12 3L21 10V21H15V14H9V21H3Z','M12 6Q8 3 2 5V20Q8 18 12 21Q16 18 22 20V5Q16 3 12 6V21','M12 20Q3 21 2 10Q7 10 9 13M12 20Q21 21 22 10Q17 10 15 13M12 20Q4 13 12 3Q20 13 12 20Z','M5 18C5 8 18 18 18 6M5 21a3 3 0 1 1 .1 0M18 6a2.5 2.5 0 1 1 .1 0','M5 3H20V21H5ZM3 8H7M3 16H7M11 8H16M11 12H15','M21 14A9 9 0 0 1 10 3A9 9 0 1 0 21 14Z','M6 3H18V21L12 17L6 21Z','M9 6L15 12L9 18','M15 6L9 12L15 18','M6 3L20 12L6 21Z','M2 9H14C21 9 17 2 14 5M3 13H19C23 13 22 8 20 9M5 17H14C18 17 17 22 14 21','M3 14Q7 11 11 14T21 14M3 18Q7 15 11 18T21 18M7 10A5 5 0 0 1 17 10M12 1V3M3 5L5 7M21 5L19 7','M12 6C5 -1 -3 9 12 21C27 9 19 -1 12 6Z','M12 7A5 5 0 1 0 12.1 7M12 1V3M12 21V23M1 12H3M21 12H23M4 4L6 6M18 18L20 20M4 20L6 18M18 6L20 4']
function ic(i,f=false){return '<svg viewBox="0 0 24 24" fill="'+(f?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[i]+'"/></svg>'}
let storage={};try{storage=window.localStorage||{}}catch{};let d=JSON.parse(storage.anBook||'{"c":1,"mark":[],"notes":[],"done":[],"size":20}'),tab=0,timer,restore=0
const save=()=>{try{storage.anBook=JSON.stringify(d)}catch{}}
const titles=['Trí tuệ cảm xúc','Hơi thở và sự chú ý','Chánh niệm mỗi ngày','Hiểu mình sâu hơn','Làm chủ cảm xúc','Động lực từ bên trong','Lắng nghe để đồng cảm','Lãnh đạo bằng lòng từ bi','Từ mình đến thế giới']
const copy=[
'Nhận ra cảm xúc là một kỹ năng có thể tập mỗi ngày. Hãy bắt đầu từ khoảnh khắc ngay trước khi bạn đáp lại một lời nhận xét.|Đôi khi vai đã căng lên trước cả khi ta biết mình khó chịu. Nhận ra tín hiệu nhỏ ấy cho ta thêm thời gian để lựa chọn câu trả lời.',
'Bạn đang đọc một trang sách và chợt nhận ra mình vừa nghĩ đến việc ngày mai. Mắt vẫn lướt qua từng dòng, nhưng bạn chẳng nhớ câu cuối nói gì.|Khoảnh khắc nhận ra mình đã đi xa chính là lúc sự chú ý trở về. Trong thiền, hơi thở cho ta một nơi quen thuộc để quay lại.|Hãy thử cảm nhận luồng khí qua đầu mũi. Nếu khó nhận ra, bạn có thể đặt tay lên bụng và cảm nhận chuyển động dưới lòng bàn tay.|Khi một ý nghĩ xuất hiện, chỉ cần thầm ghi nhận rồi trở về với nhịp thở tự nhiên. Mỗi lần quay về là một lần luyện tập.',
'Đi bộ là dịp để quan sát sự chú ý trong chuyển động. Cảm giác ở lòng bàn chân thay đổi ra sao khi trọng lượng chuyển từ gót đến mũi chân?|Bạn cũng có thể thử khi trò chuyện. Khi nhận ra mình đang chuẩn bị câu trả lời, hãy quay về nghe nốt câu người kia đang nói.',
'Ta thường gọi tên một cảm xúc rất nhanh. Nếu dành thêm vài giây, bạn có thể nhận thấy nhiều lớp cảm giác khác nhau.|Hãy thử ghi lại điều bạn quan sát được ở cơ thể trước khi đưa ra lời giải thích về bản thân.',
'Một email ngắn có thể khiến ta bực mình. Trước khi nhấn gửi phản hồi, hãy dừng lại để nhận ra điều gì trong câu chữ vừa chạm tới mình.|Tách sự việc khỏi suy đoán về người viết giúp ta chọn một câu hỏi rõ ràng hơn.',
'Có những việc khiến bạn muốn tiếp tục ngay cả khi chẳng ai yêu cầu. Hãy nhớ lại một việc như thế.|Điều gì trong đó có ý nghĩa với bạn? Hãy chọn một hành động nhỏ trong tuần này để dành thêm thời gian cho giá trị ấy.',
'Khi lắng nghe, ta dễ dùng trải nghiệm của mình để lấp những phần còn thiếu trong câu chuyện của người khác.|Hãy thử nhắc lại điều mình nghe được rồi hỏi xem bạn đã hiểu đúng chưa.',
'Trước một cuộc trò chuyện khó, hãy thử nhìn cả kết quả công việc lẫn nhu cầu của người đang đối diện.|Bạn có thể mở đầu bằng một sự việc mà cả hai cùng quan sát được và mời họ kể lại góc nhìn của mình.',
'Một thay đổi nhỏ trong cách lắng nghe có thể ảnh hưởng đến cả một cuộc họp.|Hãy chọn một người mà hôm nay bạn có thể dành cho họ vài phút chú ý trọn vẹn.']
const ex=['Thở cùng Mầm Xanh','Hơi thở','Thư giãn','Tâm từ','Bước chân','Khoảng dừng'],mins=[2,5,10,5,5,3],guide=['Ngồi thoải mái. Nhận biết hơi thở tự nhiên.','Cảm nhận không khí đi qua mũi khi hít vào và thở ra.','Thả lỏng vai. Chậm rãi đưa sự chú ý từ đầu xuống bàn chân.','Nghĩ về một người thân. Thầm mong người ấy được bình an.','Đi chậm ở nơi an toàn. Cảm nhận từng lần bàn chân chạm đất.','Tạm dừng. Thở tự nhiên và nhận ra cảm xúc hiện tại.'],link=[0,1,4,2,5,0,3,5,3]
function list(t,s,fn,i=7){return '<button class="row list" onclick="'+fn+'"><span class=fill><small>'+s+'</small><b>'+t+'</b></span>'+ic(i)+'</button>'}
function show(html,t=tab){clearInterval(timer);tab=t;document.body.classList.toggle('dark',!!d.dark);app.innerHTML='<header><button class="brand" onclick="go(0)">'+ic(2)+' An</button><div><button aria-label="Đổi nền" onclick="d.dark=!d.dark;save();document.body.classList.toggle(\'dark\');this.innerHTML=ic(d.dark?13:5)">'+ic(d.dark?13:5)+'</button><button aria-label="Đã đánh dấu" onclick="go(4)">'+ic(6,d.mark.length)+'</button></div></header>'+html;nav.innerHTML=['Trang chủ','Đọc sách','Thực hành','Khu vườn','Sổ tay'].map((v,i)=>'<button class="'+(t==i?'on':'')+'" onclick="go('+i+')"><span>'+ic(i)+'</span>'+v+'</button>').join('');if(t&&app.querySelector('h1')){let h=app.querySelector('h1');h.outerHTML='<div class=intro>'+h.outerHTML+'<canvas id=mini width=246 height=312></canvas></div>'}scrollTo(0,0);animateMascot()}
function go(i){let c=d.c,p=Math.round(c/9*100),rows=titles.map((v,j)=>list(v,'Chương '+(j+1)+(j===c?' · Đang đọc':''),'read('+j+')')).join('')
if(!i)show('<div class=home><canvas id=garden width=1050 height=1710></canvas>'+[['Thở cùng Mầm Xanh, 2 phút',0,0,350,210,'play(0,0)'],['Mục lục',240,211,110,53,'go(1)'],['Đọc tiếp '+titles[c],0,266,350,114,'read(d.c,true)'],['Tất cả bài tập',240,384,110,54,'go(2)'],...['Hơi thở','Thư giãn','Tâm từ'].map((v,k)=>[v,k*120,440,110,129,'play('+(k+1)+',0)'])].map(([v,x,y,w,h,f])=>'<button aria-label="'+v+'" onclick="'+f+'" style="top:'+y/5.7+'%;left:'+x/3.5+'%;width:'+w/3.5+'%;height:'+h/5.7+'%"></button>').join('')+'</div><div class=tip><b>Mầm nhắn bạn</b><br>'+tip+'</div>',0)
if(i===1)show('<small>Chade-Meng Tan · Bản đọc thử</small><h1>Search Inside Yourself</h1>'+rows,1)
if(i===2)show('<h1>Thực hành</h1><p class=muted>Chọn bài tập và thời lượng phù hợp với bạn.</p>'+ex.map((v,j)=>list(v,mins[j]+' phút · '+(j<2?'Cơ bản':'Mở rộng'),'play('+j+',2)',9)).join(''),2)
if(i===3)show('<h1>Khu vườn nội tâm</h1>'+gardenCard()+['Làm quen','Chú ý và cơ thể','Cảm xúc và kết nối'].map((v,k)=>'<h2>'+v+'</h2>'+[0,1,4,2,5,3].slice(k*2,k*2+2).map(j=>list(ex[j],d.done.includes(j)?'Đã tập':'Chưa tập','play('+j+',3)')).join('')+'<br>').join(''),3)
if(i===4){show('<h1>Sổ tay</h1><p class=muted>Ghi chú chỉ lưu trên trình duyệt này.</p><textarea id=note placeholder="Bạn vừa nhận ra điều gì?"></textarea><button class=pill onclick="writeNote()">Lưu ghi chú</button><br><h2>Đã đánh dấu</h2>'+(d.mark.map(j=>list(titles[j],'Chương '+(j+1),'read('+j+')')).join('')||'<p class=muted>Nhấn Đánh dấu khi đọc để lưu chương.</p>')+'<h2>Nhật ký</h2><div id=entries></div>',4);d.notes.forEach(n=>{let el=document.createElement('p');el.className='card note';el.textContent=n;entries.append(el)})}}
function writeNote(){if(note.value.trim()){d.notes.unshift(new Date().toLocaleDateString('vi-VN')+'\n'+note.value.trim());save();go(4)}}
function read(j,res=false){let y=res?d.y||0:0;d.c=j;save();show(`<div class=row><button onclick="go(1)">${ic(8)} Mục lục</button><button class=chip onclick="resize()">Aa</button><button onclick="mark()">${d.mark.includes(j)?'Bỏ đánh dấu':'Đánh dấu'}</button></div><br><small>Chương ${j+1} · Bản diễn giải ngắn</small><h1>${titles[j]}</h1><article id=bodytext style="font-size:${d.size}px"><p>${copy[j].split('|').join('</p><p>')}</p></article><button class="pill wide" onclick="d.y=scrollY;save();play(${link[j]},1)">${ic(9,true)} Thực hành · ${ex[link[j]]}</button>${j<8?list(titles[j+1],'Chương tiếp theo','read('+(j+1)+')'):''}`,1);scrollTo(0,y)}
onscroll=()=>{if(document.querySelector('article')){d.y=scrollY;save()}}
function resize(){d.size=d.size===24?18:d.size+2;bodytext.style.fontSize=d.size+'px';save()}
function mark(){d.mark=d.mark.includes(d.c)?d.mark.filter(x=>x!==d.c):d.mark.concat(d.c);d.y=scrollY;read(d.c,true)}
function play(j,from,m=mins[j],auto=false){if(j<2)return breathe(j,from);let back=from===1?'read(d.c,true)':'go('+from+')';show(`<button onclick="${back}">${ic(8)} ${from===1?'Trở lại trang sách':'Quay lại'}</button><div class=center><h1>${ex[j]}</h1><p id=hint>${guide[j]}</p><div class=clock id=time></div><div class=row id=options>${[2,3,5,10].map(x=>'<button class="chip '+(x===m?'sel':'')+'" onclick="play('+j+','+from+','+x+')">'+x+' phút</button>').join('')}</div><br><button class="pill wide" id=start>Bắt đầu</button><button id=reset>Đặt lại</button></div>`,2)
let left=m*60,end,running=false;function tick(){if(running)left=Math.max(0,Math.ceil((end-Date.now())/1000));time.textContent=String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0');if(!left){clearInterval(timer);record(j);hint.textContent='Bạn đã hoàn thành buổi tập.';start.textContent=from===1?'Đọc tiếp':'Trở về';start.onclick=()=>from===1?read(d.c,true):go(from);reset.hidden=true}}
reset.onclick=()=>play(j,from,m);start.onclick=()=>{running=!running;options.style.display='none';end=Date.now()+left*1000;start.textContent=running?'Tạm dừng':'Tiếp tục';clearInterval(timer);if(running)timer=setInterval(tick,250)};tick();if(auto)start.click()}
go(0)
