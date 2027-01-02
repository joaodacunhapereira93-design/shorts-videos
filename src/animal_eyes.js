// "How do animals see you?": one storybook world, and every blink hands the camera to another pair of eyes.
const DUR=31.6,F='Archivo Black',CUT=[3.3,7.5,11.5,15.6,19.4,23.2,28],NAVY='#17213f';
document.body.insertAdjacentHTML('beforeend','<svg width=0 height=0 style="position:absolute"><filter id=dog color-interpolation-filters=linearRGB><feColorMatrix values="0.152 1.053 -0.205 0 0  0.115 0.786 0.099 0 0  -0.004 -0.048 1.052 0 0  0 0 0 1 0"/></filter></svg>');
const say=(t,a,b,l1,l2,l3,y3=1540)=>{pop(t,a,b,CX,335,()=>txt(l1,0,0,92,{f:F,lw:.2,sc:NAVY,max:840}));pop(t,a+.15,b,CX,452,()=>txt(l2,0,0,112,{f:F,lw:.19,sc:NAVY,c:'#ffdf4a',max:840}));
 if(l3)pop(t,a+.6,b,CX,y3,()=>{g.font='800 42px Inter';const w=Math.min(800,g.measureText(l3).width);g.fillStyle=NAVY;g.beginPath();g.roundRect(-w/2-30,-50,w+60,74,37);g.fill();txt(l3,0,3,42,{f:'Inter',w:800,sh:0,max:800})})};
const el=(x,y,a,b,f,r=0)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);g.fill()};
const arc=(x,y,r,a,b,s,w)=>{g.strokeStyle=s;g.lineWidth=w;g.beginPath();g.arc(x,y,r,a,b);g.stroke()};
// ---- faces of the six viewers, radius 100
const FACE={
 dog(t,lx,ly){disc(0,0,100,'#ffb45e');path('M-52 -58 C-104 -62 -108 30 -74 52 C-52 46 -46 -10 -36 -40Z M52 -58 C104 -62 108 30 74 52 C52 46 46 -10 36 -40Z','#6b3f22');el(0,4,56,66,'#b87842');el(0,36,34,30,'#f6e3c6');path('M-9 -58 h18 l6 70 h-30Z','#f6e3c6');
  for(const m of[-1,1]){el(m*25,-10,14,15,'#fff');disc(m*25+lx*6,-10+ly*6,9,'#23160e')}el(0,24,15,11,'#23160e');path('M0 34 V44 M0 44 C-6 54 -18 52 -20 46 M0 44 C6 54 18 52 20 46','','#23160e',4);path('M-9 50 h18 v10 q-9 12 -18 0Z','#f0607a')},
 bee(t,lx,ly){disc(0,0,100,'#8fdcff');path('M-22 -48 C-26 -74 -40 -80 -48 -76 M22 -48 C26 -74 40 -80 48 -76','','#2a1c10',7);disc(-50,-76,8,'#2a1c10');disc(50,-76,8,'#2a1c10');el(0,4,54,58,'#ffc62e');g.save();g.beginPath();g.ellipse(0,4,54,58,0,0,TAU);g.clip();g.fillStyle='#2a1c10';g.fillRect(-60,40,120,13);g.restore();
  for(const m of[-1,1]){el(m*32,-4,21,32,'#2a1c10',m*.15);el(m*32+lx*6-5,-14+ly*6,6,10,'#fff')}path('M-12 32 Q0 42 12 32','','#2a1c10',5)},
 fly(t,lx,ly){disc(0,0,100,'#c9f0a0');el(0,8,48,54,'#45506b');for(const m of[-1,1]){el(m*36,-12,34,42,'#a32638',m*.25);for(let i=-2;i<3;i++)for(let j=-2;j<3;j++)if(Math.abs(i)+Math.abs(j)<4)disc(m*36+i*11+(j%2?5:0),-12+j*13,4,'#e0566a');el(m*36-8+lx*6,-28+ly*5,7,9,'rgba(255,255,255,.85)')}path('M0 38 V62','','#232b40',12);disc(0,64,10,'#232b40');path('M-8 -40 L-16 -62 M8 -40 L16 -62','','#232b40',5)},
 eagle(t,lx,ly){disc(0,0,100,'#7fb2ff');path('M-62 64 C-74 -20 -50 -66 0 -66 C50 -66 74 -20 62 64 L40 52 L24 76 L0 58 L-24 76 L-40 52Z','#8a5a2c');path('M-48 20 C-56 -30 -34 -62 0 -62 C34 -62 56 -30 48 20 L30 8 L16 30 L0 14 L-16 30 L-30 8Z','#d49a4a');
  for(const m of[-1,1]){disc(m*26,-16,15,'#ffd23f');disc(m*26+lx*5,-16+ly*5,8,'#1c130a');path(`M${m*8} -24 L${m*46} -38`,'','#5b3715',9)}path('M-16 -4 Q0 -18 16 -4 Q14 24 0 40 Q-14 24 -16 -4Z','#ffc22e');path('M0 40 Q14 24 16 -4 Q8 -12 0 -12Z','#e0981a')},
 snake(t,lx,ly){disc(0,0,100,'#ffd36a');path('M0 -62 C34 -62 66 -34 62 0 C58 36 30 62 0 62 C-30 62 -58 36 -62 0 C-66 -34 -34 -62 0 -62Z','#4f8a4b');path('M0 -62 L22 -36 L0 -10 L-22 -36Z','#2f5c35');
  for(const m of[-1,1]){el(m*36,-8,15,17,'#ffe26a');el(m*36+lx*4,-8+ly*3,4,14,'#16240f');disc(m*23,18,6,'#1a2d18');disc(m*9,32,3.5,'#1a2d18')}path('M-34 44 Q0 56 34 44','','#1a2d18',5);const k=Math.sin(t*9)>.1?1:.2;path(`M0 52 V${52+26*k} l-9 ${12*k} M0 ${52+26*k} l9 ${12*k}`,'','#e8364f',5)},
 scallop(t,lx,ly){disc(0,0,100,'#3fc1b4');path('M-16 60 L-28 76 H28 L16 60Z','#e0705a');path('M0 66 C-60 40 -84 -10 -66 -34 Q-52 -60 -36 -50 Q-22 -74 0 -62 Q22 -74 36 -50 Q52 -60 66 -34 C84 -10 60 40 0 66Z','#ff9a7a');for(const x of[-46,-22,0,22,46])path(`M0 58 Q${x*.9} 10 ${x} -42`,'','#d9654f',5);for(const[x,y]of[[-58,-30],[-36,-44],[-12,-56],[12,-56],[36,-44],[58,-30]]){disc(x,y,11,'#fff');disc(x+lx*4,y+ly*4,7,'#1e6fd0')}}};
const NAMES=['dog','bee','fly','eagle','snake','scallop'];
function badge(n,x,y,s,t,r=0){at(x,y,s,r,()=>{disc(0,8,112,'rgba(10,16,40,.35)');disc(0,0,112,'#fff');FACE[n](t,Math.sin(t*1.9),Math.cos(t*1.3)*.5)})}
// ---- meadow
const TUFT=(()=>{const r=rng(12);return Array.from({length:120},()=>[r()*1500-200,r(),r(),r()]).sort((a,b)=>a[1]-b[1])})();
function tuft(x,y,s,t,c){path(`M${x-9*s} ${y} Q${x-12*s} ${y-20*s} ${x-22*s+Math.sin(t*2+x)*4} ${y-34*s} M${x} ${y} Q${x} ${y-26*s} ${x+Math.sin(t*2+x)*5} ${y-48*s} M${x+9*s} ${y} Q${x+12*s} ${y-20*s} ${x+22*s+Math.sin(t*2+x)*4} ${y-32*s}`,'',c,6*s)}
function daisy(x,y,s,c='#fff'){at(x,y,s,x,()=>{for(let i=0;i<7;i++){g.save();g.rotate(i/7*TAU);el(0,-15,7,12,c);g.restore()}disc(0,0,8,'#ffc22e')})}
function man(t,wave=1){ // 730 tall, feet at 0
 path('M-34 -340 L-46 -20 M34 -340 L48 -20','','#2c5cb0',66);path('M34 -340 L48 -20','','#234c96',30);path('M-50 -12 h-34 M52 -12 h34','','#3b2a22',38);
 path('M-82 -560 L-128 -440 L-108 -330','','#b81f2e',52);disc(-106,-312,27,'#c98a62');
 path('M-98 -575 Q-60 -600 0 -600 Q60 -600 98 -575 L82 -320 H-82Z','#e2303f');path('M40 -598 Q80 -592 98 -575 L82 -320 H44Z','#b81f2e');path('M0 -596 V-322','','#ffd9c9',6);path('M-82 -334 H82','','#8e1522',20);
 const a=Math.sin(t*7)*26*wave;path(`M84 -556 L160 -500 L${182+a} -630`,'','#e2303f',52);disc(184+a,-664,29,'#c98a62');for(let i=-1;i<2;i++)path(`M${184+a+i*13} -680 l${i*7} -26`,'','#c98a62',13);
 g.fillStyle='#b57850';g.fillRect(-22,-632,44,44);el(0,-668,48,56,'#d39a70');disc(-48,-664,10,'#c98a62');disc(48,-664,10,'#c98a62');
 path('M-48 -664 C-46 -600 -20 -598 0 -598 C20 -598 46 -600 48 -664 C34 -640 20 -646 0 -646 C-20 -646 -34 -640 -48 -664Z','#4a2c1c');path('M-52 -670 C-62 -742 62 -746 52 -670 C40 -704 -20 -690 -36 -706 C-44 -696 -48 -684 -52 -670Z','#4a2c1c');
 disc(-17,-674,6,'#1d1410');disc(17,-674,6,'#1d1410');path('M-14 -630 Q0 -618 14 -630','','#fff',7)}
function ball(x,y,r,a){el(x,y+r*.96,r*1.05,r*.16,'rgba(20,60,20,.4)');at(x,y,r/100,a,()=>{disc(0,0,100,'#ee2b34');g.save();g.beginPath();g.arc(0,0,100,0,TAU);g.clip();path('M-110 -40 Q0 20 110 -40 M-110 40 Q0 100 110 40','','#b3121f',12);g.restore()});el(x-r*.35,y-r*.42,r*.2,r*.13,'rgba(255,255,255,.8)',-.6)}
function meadow(t,ballx,bally,br,ba){vgrad('#4db7f5','#d5f2ff',0,1120);glow(880,640,330,'255,246,190',.9);disc(880,640,62,'#fff3b0');
 for(const[x,y,s]of[[170,640,1],[640,560,.7],[1050,800,.8]]){const X=((x+t*16+300)%1500)-250;el(X,y,110*s,34*s,'#fff');disc(X-35*s,y-26*s,42*s,'#fff');disc(X+28*s,y-34*s,54*s,'#fff')}
 path('M-60 1010 Q220 800 520 960 T1160 860 V1200 H-60Z','#8ed28a');path('M-60 1060 Q300 920 700 1040 T1160 990 V1240 H-60Z','#63bd68');
 path('M120 1060 L112 800','','#7a4a2a',44);for(const[x,y,r]of[[110,690,120],[30,770,90],[195,770,95],[112,790,90]])disc(x,y,r,'#2f8f4e');for(const[x,y,r]of[[85,660,70],[20,750,45]])disc(x,y,r,'#46ad62');
 vgrad('#56b556','#2f8d44',1080,H);el(540,1090,800,40,'#56b556');
 for(const[x,d,v,w]of TUFT)if(d<.5&&w<=.86)tuft(x,1110+d*760,.5+d*.9,t,v>.5?'#7ad06a':'#2c8440');
 el(470,1392,190,22,'rgba(20,70,30,.45)');at(470,1390,1.06,0,()=>man(t));
 for(const[x,d,v,w]of TUFT)if(w>.86)daisy(x,1120+d*700,.8+d*.8);
 if(br)ball(ballx,bally,br,ba);for(const[x,d,v,w]of TUFT)if(d>.5&&w<=.86)tuft(x,1110+d*760,.5+d*.9,t,v>.5?'#7ad06a':'#2c8440')}
// ---- bee
function flower(x,y,R,a,outer,inner,mid,line){at(x,y,R/100,a,()=>{for(const k of[0,1])for(let i=0;i<9;i++){g.save();g.rotate((i+k*.5)/9*TAU);g.scale(k?1:1.06,k?1:1.06);path('M0 0 C-34 -40 -30 -92 -8 -98 L0 -92 L8 -98 C30 -92 34 -40 0 0Z',outer);if(inner){g.save();g.clip(new Path2D('M0 0 C-34 -40 -30 -92 -8 -98 L0 -92 L8 -98 C30 -92 34 -40 0 0Z'));disc(0,0,60,inner);g.restore()}path('M0 -30 V-80 M-7 -30 Q-13 -55 -10 -76 M7 -30 Q13 -55 10 -76','',line,1.6);g.restore()}
 disc(0,0,25,mid[0]);for(let i=0;i<40;i++){const q=i*2.4,r=3.7*Math.sqrt(i);disc(Math.cos(q)*r,Math.sin(q)*r,1.9,mid[1])}})}
function garden(t,uv){if(uv)vgrad('#1b5c74','#0e3550');else vgrad('#a5dd78','#3f9a4c');const r=rng(6);for(let i=0;i<26;i++){g.globalAlpha=.25;disc(r()*W,r()*H,50+r()*120,uv?(i%2?'#37b0b5':'#22607f'):(i%2?'#e9f7a2':'#2f8a45'))}g.globalAlpha=1;
 path('M500 950 Q560 1400 470 1960 M860 1330 Q880 1600 840 1960 M150 1290 Q120 1600 190 1960','',uv?'#2c8f8f':'#2c7d3b',30);
 const o=uv?'#ffb3f0':'#ffd21f',n=uv?'#5a1466':'',m=uv?['#2a0836','#c45ad0']:['#e8a512','#ffe98a'],l=uv?'rgba(120,20,130,.35)':'rgba(220,150,0,.55)',s=Math.sin(t*1.2)*.05;
 flower(860,1330,165,.4+s,o,n,m,l);flower(160,1290,140,.9-s,o,n,m,l);flower(490,930,345,s,o,n,m,l)}
function bee(t){const w=Math.sin(t*70);g.save();g.globalAlpha=.75;el(-14,-62,26,64,'#e6f7ff',-.5+w*.22);el(26,-62,24,58,'#e6f7ff',.25+w*.22);g.restore();
 g.save();g.beginPath();g.ellipse(0,0,82,48,0,0,TAU);g.clip();g.fillStyle='#ffc62e';g.fillRect(-90,-60,180,120);g.fillStyle='#2a1c10';for(const x of[-66,-26,14])g.fillRect(x,-60,20,120);el(0,42,90,20,'rgba(120,60,0,.25)');g.restore();disc(-84,-4,36,'#3a2817');disc(-94,-12,13,'#fff');disc(-97,-11,7,'#111');path('M-98 -34 Q-112 -60 -128 -58 M-82 -38 Q-88 -66 -100 -72','','#2a1c10',6);path('M-20 44 l-8 24 M8 46 v24 M34 42 l8 22','','#2a1c10',7)}
// ---- fly
function swat(k){ // k 0..1 swing
 vgrad('#ffe2b0','#f6b98a');for(let i=0;i<7;i++){g.fillStyle=i%2?'#fbd39f':'#ffe9c4';g.fillRect(i*160,0,160,1250)}g.fillStyle='#9c5f3d';g.fillRect(0,1250,W,700);g.fillStyle='#fff';g.fillRect(60,620,250,330);g.fillStyle='#7cc9f2';g.fillRect(80,640,210,290);g.fillStyle='#fff';g.fillRect(178,640,14,290);
 g.save();g.translate(590,2020);g.scale(1.75,1.75);man(0,0);g.restore();
 const hx=910,hy=860;at(hx,lerp(hy,900,k),lerp(.8,1.6,k),lerp(.35,-1.5,k),()=>{path('M0 0 V-330','','#5b6b8c',20);g.fillStyle='#ff3f8e';g.beginPath();g.roundRect(-115,-590,230,270,34);g.fill();for(let i=0;i<6;i++)for(let j=0;j<7;j++){g.fillStyle='#ffd0e4';g.fillRect(-96+i*33,-572+j*34,20,20)}disc(0,10,44,'#d39a70')})}
const SM=document.createElement('canvas'),HR=19,HX=HR*Math.sqrt(3),HY=HR*1.5,NC=Math.ceil(W/HX)+2,NR=Math.ceil(H/HY)+1;SM.width=NC*2;SM.height=NR;const sg=SM.getContext('2d',{willReadFrequently:true});
function hexes(){sg.imageSmoothingQuality='high';sg.drawImage(c,0,0,W,H,0,0,SM.width,NR);const d=sg.getImageData(0,0,SM.width,NR).data;g.fillStyle='#1a0f14';g.fillRect(0,0,W,H);
 for(let j=0;j<NR;j++)for(let i=0;i<NC;i++){const o=(j%2),p=(j*SM.width+Math.min(SM.width-1,i*2+o))*4,x=(i+o*.5-.25)*HX,y=j*HY;g.fillStyle=`rgb(${d[p]},${d[p+1]},${d[p+2]})`;g.beginPath();for(let q=0;q<6;q++){const a=q*TAU/6+TAU/12;g.lineTo(x+Math.cos(a)*(HR-1.6),y+Math.sin(a)*(HR-1.6))}g.fill()}}
// ---- eagle
const LAND=(()=>{const r=rng(31),o=[];for(let i=0;i<260;i++)o.push([r()*1500-750,r()*2400-1200,4+r()*9,r()]);return o})();
function rabbit(t){const h=Math.abs(Math.sin(t*5))*7;el(0,2,80,10,'rgba(30,50,10,.4)');g.save();g.translate(0,-h);el(-62,-34,17,16,'#fff');el(-12,-42,60,42,'#a8794f');el(-34,-26,32,27,'#8f6340');path('M-40 -4 h34 M30 -4 h20','','#8f6340',13);const e=Math.sin(t*8)*.12;at(42,-88,1,-.25+e,()=>{el(-4,-40,10,38,'#8f6340');el(-4,-38,5,28,'#f0b9a4')});at(56,-86,1,.12-e,()=>{el(0,-40,10,38,'#a8794f');el(0,-38,5,28,'#f0b9a4')});el(52,-70,30,26,'#a8794f');disc(62,-76,5.5,'#1c120a');disc(81,-68,5,'#e58a86');g.restore()}
function eagleView(t){const u=t-15.6,Z=Math.pow(46,io((u-.75)/1.5)),tx=lerp(210,0,io((u-.5)/1.3)),ty=lerp(-170,0,io((u-.5)/1.3));
 g.fillStyle='#8fbf5a';g.fillRect(0,0,W,H);g.save();g.translate(500-tx*(1)*-1*(1),950-ty*-1);g.scale(Z,Z);
 const q=[['#d8c565',-760,-1250,520,760],['#a9cc62',-240,-1250,460,640],['#c49a4e',220,-1250,560,820],['#7db453',-760,-490,420,600],['#e0cf7a',330,-430,460,560],['#b5d66e',-760,110,560,700],['#d2b257',-200,330,520,560],['#86bb56',320,130,460,800]];for(const[f,x,y,w,h]of q){g.fillStyle=f;g.fillRect(x,y,w,h);if(Z<8){g.strokeStyle='rgba(70,80,20,.16)';g.lineWidth=3;for(let k=12;k<w;k+=24){g.beginPath();g.moveTo(x+k,y);g.lineTo(x+k,y+h);g.stroke()}}}
 if(Z<20){path('M-800 -300 C-400 -420 -300 60 -60 180 S300 320 800 60','','#3f9fd8',46);path('M-800 -300 C-400 -420 -300 60 -60 180 S300 320 800 60','','#7cc9f2',18);path('M-420 1250 C-300 500 300 -100 260 -1250','','#f0e3c0',14)}
 for(const[x,y,s,v]of LAND){if(Math.hypot(x,y)<46)continue;disc(x+2,y+3,s,'rgba(30,60,20,.35)');disc(x,y,s,v>.5?'#3c8a45':'#2d753d');disc(x-s*.25,y-s*.25,s*.5,'#58a655')}
 const near=cl((Z-3)/10);if(near>0){g.globalAlpha=near;disc(0,0,40,'#9ccb5c');g.globalAlpha=1;const r=rng(4);for(let i=0;i<46;i++){const x=r()*26-13,y=r()*42-21;if(Math.abs(x)<4.5&&y>-5&&y<3)continue;g.save();g.translate(x,y);g.scale(.022,.022);g.globalAlpha=near;tuft(0,0,1.1,t,i%2?'#5a9c3c':'#74b84c');g.restore()}g.globalAlpha=1}
 g.save();g.scale(.052,.052);g.translate(0,40);rabbit(t);g.restore();g.restore();
 const cz=1-io((u-.6)/1);if(cz>0){g.globalAlpha=.8*cz;for(const[x,y,s]of[[140,760,1.6],[900,1200,1.9],[260,1620,1.5]]){const k=1+(1-cz)*2;el(500+(x-500)*k,950+(y-950)*k,150*s,46*s,'#fff');disc(500+(x-460)*k,950+(y-990)*k,70*s,'#fff')}g.globalAlpha=1}
 const R=lerp(75,350,io((u-.75)/1.5)),X=500+tx,Y=950+ty,a=cl((u-.3)/.2);g.globalAlpha=a*.45;g.fillStyle='#0b1a33';g.beginPath();g.rect(0,0,W,H);g.arc(X,Y,R,0,TAU,true);g.fill();g.globalAlpha=a;arc(X,Y,R,0,TAU,'#fff',10);for(let i=0;i<4;i++){const b=i*TAU/4+u*.35;path(`M${X+Math.cos(b)*(R+16)} ${Y+Math.sin(b)*(R+16)} L${X+Math.cos(b)*(R+52)} ${Y+Math.sin(b)*(R+52)}`,'','#ffdf4a',12)}g.globalAlpha=1}
// ---- snake
function snakeView(t){const u=t-19.4,k=io((u-.75)/.9);g.fillStyle='#02030a';g.fillRect(0,0,W,H);if(k<=0)return;g.globalAlpha=k;vgrad('#0b0a38','#16105a');
 g.filter='blur(9px)';for(const[x,y,a,b]of[[150,1290,230,120],[930,1330,260,150]])el(x,y,a,b,'#221a78');g.fillStyle='#1c1468';g.fillRect(0,1290,W,700);
 const mx=lerp(760,520,io((u-.7)/2.6)),b=Math.sin(t*6)*4;glow(mx,1090,470,'255,70,90',.45);
 path(`M${mx+190} 1190 C${mx+330} 1230 ${mx+330} 1060 ${mx+420} 1120`,'','#7a2aa8',22);
 const H1=(x,y,a,bb,s)=>{for(const[f,z]of s){el(x,y,a*z,bb*z,f)}};const hot=[['#8e1f9e',1.08],['#e0304e',.96],['#ff7a1f',.8],['#ffc928',.58],['#fff7c0',.32]];
 H1(mx+50,1100+b,190,135,hot);for(const e of[-165,-75])H1(mx+e,975+b,50,56,[['#8e1f9e',1],['#e0304e',.8],['#ff7a1f',.5]]);H1(mx-130,1080+b,112,84,hot);H1(mx-232,1108+b,26,22,[['#5b35c9',1]]);for(const e of[-90,-20,110,170])H1(mx+e,1232,34,17,[['#a8288f',1],['#ff6a3a',.6]]);g.filter='none';
 disc(mx-160,1062+b,13,'#a3122f');for(const q of[-1,0,1])path(`M${mx-226} ${1112+b} l-80 ${q*26-4}`,'','#5b35c9',4);
 const r=rng(15);for(let i=0;i<34;i++){const x=r()*1160-40,h=170+r()*300,s=Math.sin(t*1.5+i)*14;path(`M${x-16} 1960 Q${x} ${1700-h*.3} ${x+s+(r()-.5)*90} ${1640-h} Q${x+12} ${1700-h*.3} ${x+18} 1960Z`,i%2?'#0d0b3c':'#120e4c')}
 g.globalAlpha=1}
// ---- scallop
function seaEye(x,y,r,o,px,py){disc(x,y,r*1.25,'#5a1f2c');disc(x,y,r*o,'#cfefff');disc(x,y,r*.86*o,'#2385e8');disc(x+px*r*.25,y+py*r*.25,r*.45*o,'#071a3a');disc(x-r*.3,y-r*.35,r*.2*o,'#fff')}
function scallop(t){const u=t-23.2,o=io((u-.15)/.8),b=Math.sin(t*1.8)*6;vgrad('#19a7b8','#06405f');for(let i=0;i<5;i++){g.globalAlpha=.1;path(`M${120+i*210} -40 L${i*230-160+Math.sin(t+i)*30} 1500 h170 L${200+i*210} -40Z`,'#e8ffff')}g.globalAlpha=1;
 path('M0 1330 Q280 1270 560 1320 T1080 1290 V1920 H0Z','#e3c68c');path('M0 1440 Q300 1390 600 1440 T1080 1400 V1920 H0Z','#cfac6d');
 const X=x=>500+x*395,up=x=>870-o*120*(1-x*x)+b,dn=x=>870+o*120*(1-x*x)+b,N=44,wv=(i)=>Math.abs(Math.sin(i/N*Math.PI*11))*15;el(500,1160,430,46,'rgba(70,45,20,.4)');
 const shell=(f,dir,ht,c1,c2)=>{g.beginPath();for(let i=0;i<=N;i++){const x=i/N*2-1;g.lineTo(X(x),f(x)+dir*-wv(i)*.9)}for(let i=N;i>=0;i--){const x=i/N*2-1;g.lineTo(X(x),870+b+dir*(o*50+ht*Math.pow(1-x*x,.55)))}g.closePath();const q=g.createLinearGradient(0,870+dir*ht,0,870);q.addColorStop(0,c2);q.addColorStop(1,c1);g.fillStyle=q;g.fill();g.save();g.clip();for(let i=1;i<11;i++){const x=i/11*2-1;path(`M${X(x)} ${f(x)} Q${X(x*.95)} ${870+dir*ht*.7} ${X(x*.35)} ${870+b+dir*(ht+70)}`,'','rgba(130,35,40,.45)',13)}for(const z of[.35,.65,.88]){g.strokeStyle='rgba(255,235,215,.35)';g.lineWidth=10;g.beginPath();g.ellipse(500,870+b,395*(1-z*.35),ht*z+o*50,0,dir<0?Math.PI:0,dir<0?TAU:Math.PI);g.stroke()}g.restore()};
 g.fillStyle='#3a0f1c';g.beginPath();for(let i=0;i<=N;i++){const x=i/N*2-1;g.lineTo(X(x),up(x)-24)}for(let i=N;i>=0;i--){const x=i/N*2-1;g.lineTo(X(x),dn(x)+24)}g.fill();
 shell(up,-1,235,'#ffb08c','#e2604f');shell(dn,1,190,'#ff9f80','#c94a45');
 if(o>.05)for(const[f,d]of[[up,1],[dn,-1]]){g.strokeStyle='#f28b5b';g.lineWidth=46*o;g.beginPath();for(let i=1;i<N;i++){const x=i/N*2-1;g.lineTo(X(x),f(x)+d*(20+5*Math.sin(i*1.4+t*3)))}g.stroke();
  for(let i=0;i<2;i++){g.strokeStyle='#ffd7a8';g.lineWidth=4;g.beginPath();}
  for(let j=0;j<29;j++){const x=(j+.5)/29*1.84-.92,e=back((u-.75-Math.abs(x)*.55-(d<0?.12:0))/.3)*(u>.75?1:0),bl=Math.abs(Math.sin(t*1.3+j*2.1))>.06?1:.15;if(e>0)seaEye(X(x),f(x)+d*(20+5*Math.sin((x+1)/2*N*1.4+t*3)),11.5,Math.max(0,e)*bl,Math.sin(t*2.2),Math.cos(t*1.7)*.6)}}
 // magnifier: light goes in, hits the mirror at the back, and meets on the retina
 const m=back((u-2.15)/.4);if(u>2.15){const mx=500,my=1290;path(`M${X(.03)-10} ${dn(.03)-8} L${mx-110} ${my-120} L${mx+110} ${my-120}Z`,'rgba(255,255,255,.28)');at(mx,my,m,0,()=>{disc(0,8,172,'rgba(6,30,50,.45)');disc(0,0,168,'#fff');disc(0,0,154,'#0c2a55');g.save();g.beginPath();g.arc(0,0,154,0,TAU);g.clip();
  arc(0,-4,112,.35,Math.PI-.35,'#8fa6bd',34);arc(0,-4,112,.35,Math.PI-.35,'#f2fbff',20);for(let i=0;i<15;i++){const a=.38+i*(Math.PI-.76)/14;path(`M${Math.cos(a)*103} ${-4+Math.sin(a)*103} L${Math.cos(a)*121} ${-4+Math.sin(a)*121}`,'','#9db6cc',3)}
  el(0,-78,76,26,'rgba(150,215,255,.5)');path('M-46 18 Q0 2 46 18','','#ff8d5c',13);
  const p=(u*1.1)%1;for(const x of[-70,-40,40,70]){const hy=-4+Math.sqrt(102*102-x*x);g.strokeStyle='#ffe14d';g.lineWidth=6;g.beginPath();g.moveTo(x,-160);g.lineTo(x,hy);g.lineTo(0,14);g.stroke();const L=hy+160,q=p*1.6,y=-160+Math.min(1,q)*L;if(q<1)disc(x,y,9,'#fff');else disc(lerp(x,0,(q-1)/.6),lerp(hy,14,(q-1)/.6),9,'#fff')}g.restore()})}
 const r=rng(8);for(let i=0;i<16;i++){const y=1900-((t*120*(.5+r())+r()*1900)%1900);arc(r()*W,y,5+r()*12,0,TAU,'rgba(230,255,255,.6)',4)}}
function lids(k){if(k<=0)return;k=Math.min(1,k*1.15);const y=lerp(-420,975,k),z=lerp(2340,945,k);path(`M0 -10 H1080 V${y-130} Q540 ${y+330*(1-k)+130} 0 ${y-130}Z`,'#1a1030');path(`M0 1930 H1080 V${z+130} Q540 ${z-330*(1-k)-130} 0 ${z+130}Z`,'#1a1030')}
function draw(t){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.filter='none';const s=CUT.filter(x=>t>=x).length;
 if(s==0){g.save();const z=1+t*.02;g.translate(500,900);g.scale(z,z);g.translate(-500,-900);const h=Math.abs(Math.sin(t*3.4));meadow(t,800,1370-h*210,72,t*3);g.restore();say(t+.4,0,3.25,'HOW DO ANIMALS','SEE YOU?');NAMES.forEach((n,i)=>badge(n,128+i*149,1540-26*Math.abs(Math.sin(t*3+i*.9)),.58,t+i,Math.sin(t*2+i)*.08))}
 else if(s==1){const u=t-3.3,z=1.15,x=lerp(1130,790,io(u/1.6)),sc=()=>{g.save();g.translate(540,1130);g.scale(z,z);g.translate(-570,-1160);meadow(t,x,1340,120,(x-790)/120);g.restore()};sc();const k=io((u-1)/1);if(k>0){const X=k*(W+20);g.save();g.beginPath();g.rect(0,0,X,H);g.clip();g.filter='url(#dog)';g.drawImage(c,0,0);g.filter='none';g.restore();if(k<1){g.fillStyle='#fff';g.fillRect(X-7,0,14,H)}}
  say(t,3.4,7.45,'YOUR DOG SEES','BLUE & YELLOW','Red looks dark brownish-gray');badge('dog',175,1370,1,t)}
 else if(s==2){const u=t-7.5,k=io((u-1.15)/.9),fx=lerp(1200,690,io(u/1.1))+Math.sin(t*3)*10,fy=lerp(620,800,io(u/1.1))+Math.sin(t*5)*10;garden(t,false);if(k>0){const R=k*1500;g.save();g.beginPath();g.arc(540,930,R,0,TAU);g.clip();garden(t,true);g.restore();if(k<1)arc(540,930,R,0,TAU,'#fff',12)}at(fx,fy,1.05,-.12,()=>bee(t));
  say(t,7.6,11.45,'BEES SEE HIDDEN','FLOWER PATTERNS','Ultraviolet, shown here in false color');}
 else if(s==3){const u=t-11.5,fast=u<.95;const k=fast?.74*io((u-.35)/.16):.04+.7*cl((u-.95)/3.1);swat(k);if(!fast)hexes();if(u>.9&&u<1.1){g.fillStyle=`rgba(255,255,255,${1-Math.abs(u-1)/.1})`;g.fillRect(0,0,W,H)}
  say(t,11.6,15.55,'A FLY SEES YOU','IN SLOW MOTION','Its vision is about 4x faster than yours');badge('fly',175,1370,1,t)}
 else if(s==4){eagleView(t);say(t,15.7,19.35,'EAGLES SPOT A RABBIT','OVER A MILE AWAY','More than 1.6 km, for a golden eagle');badge('eagle',175,1390,.92,t)}
 else if(s==5){snakeView(t);say(t,19.5,23.15,'IN TOTAL DARKNESS','VIPERS SENSE HEAT','Pit vipers: from about 1 meter (3 ft)');badge('snake',175,1390,.92,t)}
 else if(s==6){scallop(t);say(t,23.3,27.95,'A SCALLOP HAS UP TO','200 EYES','Each one focuses with a tiny mirror')}
 else{const u=t-28;vgrad('#ff8a5c','#ffc94d');g.save();g.translate(500,1000);g.rotate(t*.12);for(let i=0;i<16;i++){g.rotate(TAU/16);path('M0 0 L-150 -1500 H150Z',i%2?'rgba(255,255,255,.16)':'rgba(255,255,255,0)')}g.restore();
  say(t,28.1,40,'WHOSE EYES WOULD','YOU BORROW?');NAMES.forEach((n,i)=>{const a=28.35+i*.16;if(t>a){const k=back((t-a)/.35);badge(n,i%2?705:295,680+(i>>1)*310+Math.sin(t*3+i)*8,1.22*k,t+i*.4,Math.sin(t*2.2+i)*.06)}})}
 lids(Math.max(...CUT.map(x=>1-Math.abs(t-x)/.17)))}
