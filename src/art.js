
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

