// Flat paper style: one stopwatch, every scene is the same 60 seconds seen in another part of the body.
const DUR=32,INK='#1d1a3a',CY=890,RR=350;
const SC=[[0,'#ffc94d'],[3.3,'#ff8f87'],[6.6,'#ffe3c2'],[9.9,'#8ed8c4'],[13.2,'#9ec9ff'],[16.5,'#ffd66b'],[19.7,'#7d6be0'],[22.9,'#ffb3c7'],[26.2,'#8fe0a0'],[29-.3,'#ffc94d']];
const T=(s,x,y,z,c=INK,o={})=>txt(s,x,y,z,{sh:0,c,max:860,...o});
function pill(s,y,z,bg=INK,c='#ffe14d',r=-.018){g.font=`400 ${z}px Anton`;let w=g.measureText(s).width;if(w>780){z*=780/w;w=780}g.save();g.translate(0,y);g.rotate(r);g.fillStyle=bg;g.beginPath();g.roundRect(-w/2-34,-z*1.0,w+68,z*1.24,22);g.fill();T(s,0,0,z,c);g.restore()}
function cap(t,a,b,l1,l2,l3,c=INK){pop(t,a+.12,b,CX,1366,()=>{T(l1,0,0,84,c)});pop(t,a+.4,b,CX,1484,()=>pill(l2,0,88));if(l3)pop(t,a+.75,b,CX,1562,()=>T(l3,0,0,42,c,{f:'Inter',w:800}))}
const cnt=(n,w)=>{n=Math.round(n);return n+w+(n===1?'':'S')};
function num(t,a,b,s,c=INK,z=170){pop(t,a+.1,b,CX,404,()=>T(s,0,0,z,c))}
function watch(u,face='#fffaf0'){ // u: 0..1 of a minute
 g.fillStyle=INK;g.beginPath();g.roundRect(CX-34,CY-RR-86,68,70,12);g.fill();g.beginPath();g.roundRect(CX-62,CY-RR-104,124,44,20);g.fill();
 at(CX+268,CY-268,1,Math.PI/4,()=>{g.fillStyle=INK;g.beginPath();g.roundRect(-26,-40,52,60,12);g.fill()});
 disc(CX,CY,RR+26,INK);disc(CX,CY,RR,face);
 if(u>0){g.strokeStyle='#ff4d4d';g.lineWidth=26;g.lineCap='butt';g.beginPath();g.arc(CX,CY,RR-15,-Math.PI/2,-Math.PI/2+TAU*Math.min(u,.9999));g.stroke();g.lineCap='round'}
 for(let i=0;i<60;i++){const a=i/60*TAU,l=i%5?12:26;g.strokeStyle=INK;g.lineWidth=i%5?4:8;g.beginPath();g.moveTo(CX+Math.cos(a)*(RR-4),CY+Math.sin(a)*(RR-4));g.lineTo(CX+Math.cos(a)*(RR-4-l),CY+Math.sin(a)*(RR-4-l));g.stroke()}}
function secs(u){const s=Math.round(cl(u)*60);g.fillStyle=INK;g.beginPath();g.roundRect(CX-92,CY+RR-42,184,64,32);g.fill();T((s<60?'0:'+String(s).padStart(2,'0'):'1:00'),CX,CY+RR+7,46,'#fff',{f:'Inter',w:800})}
const BODY=new Path2D('M0 -300 C38 -300 56 -270 54 -236 C52 -206 38 -186 24 -178 L26 -156 C60 -148 104 -144 116 -104 L146 40 C150 62 122 72 114 50 L80 -58 L74 30 L86 270 C88 300 42 302 38 272 L8 72 C4 62 -4 62 -8 72 L-38 272 C-42 302 -88 300 -86 270 L-74 30 L-80 -58 L-114 50 C-122 72 -150 62 -146 40 L-116 -104 C-104 -144 -60 -148 -26 -156 L-24 -178 C-38 -186 -52 -206 -54 -236 C-56 -270 -38 -300 0 -300Z');
const DOTS=(()=>{const r=rng(77),o=[],cs=['#ff5a5f','#ff8a5c','#ff4d6d','#e63e62','#ffb03b'];g.setTransform(1,0,0,1,0,0);for(let y=-298;y<300;y+=11)for(let x=-150;x<=150;x+=11){const X=x+(r()-.5)*5,Y=y+(r()-.5)*5;if(g.isPointInPath(BODY,X,Y))o.push({x:X,y:Y,c:cs[r()*5|0],a:r()*TAU,d:420+r()*200,k:r()})}return o})();
const beat=p=>{p=((p%1)+1)%1;return Math.exp(-p*9)*Math.min(1,p*25)+.55*Math.exp(-Math.abs(p-.28)*16)};
function heart(s,b){g.save();g.scale(s*(1+b*.09),s*(1+b*.09));
 path('M-58 -96 C-62 -190 -20 -226 40 -214 C96 -204 112 -158 104 -118','','#c9283f',44);path('M-10 -214 V-262 M36 -216 V-268','','#c9283f',24);
 path('M-112 -70 V-190','','#4a78d6',38);path('M10 -90 C6 -150 60 -168 128 -160','','#4a78d6',36);
 path('M-20 -110 C-110 -170 -190 -90 -160 10 C-130 104 -10 170 62 226 C130 160 190 60 170 -40 C150 -140 50 -160 -20 -110Z','#f0455a',INK,0.01);
 path('M62 226 C130 160 190 60 170 -40 C160 -96 122 -126 78 -130 C130 -60 120 90 62 226Z','#c9283f');
 path('M-132 -52 C-120 -98 -84 -112 -56 -104','','rgba(255,255,255,.7)',16);
 path('M20 -100 C-8 -30 20 30 52 90 M22 -4 C-20 20 -40 40 -50 76 M34 52 C70 40 90 12 96 -24','','#ffb03b',9);g.restore()}
function bottle(x,f){g.save();g.translate(x,0);const p='M-20 -150 H20 V-112 C20 -92 46 -84 46 -54 V130 C46 146 38 152 24 152 H-24 C-38 152 -46 146 -46 130 V-54 C-46 -84 -20 -92 -20 -112Z';path(p,'#ffffff');g.save();g.clip(new Path2D(p));const y=lerp(152,-100,f);g.fillStyle='#e8354c';g.beginPath();g.moveTo(-50,160);for(let k=-50;k<=50;k+=10)g.lineTo(k,y+(f>0&&f<1?Math.sin(k*.1+f*40)*5:0));g.lineTo(50,160);g.fill();g.fillStyle='rgba(255,255,255,.35)';g.fillRect(-34,-60,12,180);g.restore();path(p,'',INK,8);g.fillStyle=INK;g.beginPath();g.roundRect(-27,-172,54,28,8);g.fill();T('1 L',0,50,38,f>.45?'#fff':INK,{f:'Inter',w:800});g.restore()}
function kidney(m,p){g.save();g.scale(m,1);path('M-20 -34 C10 -20 24 0 56 2 L150 2','','#e8354c',20);path('M-20 20 C10 20 30 30 56 34 L150 34','','#4a78d6',18);
 path('M-30 -118 C40 -120 62 -60 30 -24 C14 -6 16 16 32 36 C58 76 26 126 -34 118 C-106 108 -124 50 -122 -4 C-120 -64 -92 -116 -30 -118Z','#b5483f',INK,8);
 path('M-34 -88 C-78 -84 -94 -40 -94 -2 C-94 40 -80 84 -40 88','','#e58a72',16);
 for(const a of[-50,0,50])path(`M${-52} ${a} q22 -16 34 0 q-10 18 -34 0Z`,'#8a2e30');g.restore();
 for(let i=0;i<4;i++){const u=(p+i/4)%1;disc(m*lerp(150,10,u),lerp(2,-16,u),7,'#ffd0d0')}}
function cup(f){const p='M-120 -90 L-98 110 H98 L120 -90Z';path('M108 -60 C190 -66 186 62 98 56','',INK,20);path(p,'#fff');g.save();g.clip(new Path2D(p));g.fillStyle='#e8354c';const y=lerp(110,10,f);g.beginPath();g.moveTo(-130,120);for(let k=-130;k<=130;k+=13)g.lineTo(k,y+Math.sin(k*.05+f*16)*4);g.lineTo(130,120);g.fill();g.restore();path(p,'',INK,9);
 path('M-110 10 h46 M-118 -74 h46','',INK,7);T('1/2',-12,24,38,INK,{f:'Inter',w:800});T('1 cup',20,-58,38,INK,{f:'Inter',w:800})}
function lungs(b){const k=1+b*.16;path('M0 -250 V-120 M0 -125 L-60 -60 M0 -125 L60 -60','',INK,50);path('M0 -250 V-120 M0 -125 L-60 -60 M0 -125 L60 -60','','#ffd9cc',34);for(let i=0;i<6;i++)path(`M-15 ${-238+i*20} h30`,'','#e59a8a',6);
 for(const m of[-1,1]){g.save();g.translate(m*30,0);g.scale(m*k,k);path('M24 -128 C90 -170 168 -40 178 90 C184 168 150 178 100 150 C66 130 34 128 24 100 C14 60 20 20 14 -20 C8 -60 6 -110 24 -128Z','#ff8fa3',INK,8);path('M26 -52 C70 -30 90 20 104 92 M58 -24 C90 -30 104 -50 106 -64 M84 26 C110 20 130 26 146 46 M76 10 C60 40 54 60 52 88','','#e2566f',11);g.restore()}}
// open 0..1
function eye(s,o,look=0,scr=0){g.save();g.scale(s,s);o=Math.max(.02,o);const up=-112*o+18*(1-o),lo=78*o+18*(1-o);const p=new Path2D(`M-170 10 C-90 ${up*1.3} 90 ${up*1.3} 170 10 C90 ${lo*1.25} -90 ${lo*1.25} -170 10Z`);
 path('M-190 10 C-110 -190 110 -190 190 10 C110 150 -110 150 -190 10Z','#f2b38f');g.fillStyle='#fff';g.fill(p);g.save();g.clip(p);
 if(scr)for(const q of['M-165 10 C-130 0 -120 20 -92 6','M165 10 C130 -6 120 22 94 14','M-140 -20 C-120 -14 -112 -24 -96 -18','M138 36 C120 26 112 40 98 32'])path(q,'','#ff6b6b',5);
 disc(look,-4,80,'#2f7f86');disc(look,-4,72,'#48b5b0');for(let i=0;i<24;i++){const a=i/24*TAU;g.strokeStyle='#2f7f86';g.lineWidth=4;g.beginPath();g.moveTo(look+Math.cos(a)*42,-4+Math.sin(a)*42);g.lineTo(look+Math.cos(a)*66,-4+Math.sin(a)*66);g.stroke()}disc(look,-4,36,INK);
 if(scr){g.fillStyle='#eaf6ff';g.beginPath();g.roundRect(look-22,-34,44,60,7);g.fill();g.fillStyle='#4a78d6';g.beginPath();g.moveTo(look-8,-18);g.lineTo(look+13,-4);g.lineTo(look-8,10);g.fill()}else disc(look-26,-32,15,'#fff');
 g.restore();g.strokeStyle=INK;g.lineWidth=12;g.stroke(p);
 for(let i=0;i<7;i++){const k=i/6,x=lerp(-132,132,k),c=1-Math.pow(x/170,2),y=10+(up*1.3-10)*.75*c;const d=o>.4?-1:1;path(`M${x} ${y} l${(k-.5)*44} ${d*34}`,'',INK,10)}g.restore()}
const lid=p=>{p=Math.abs(p);return p<.16?io(p/.16):1};
function person(n,mode,t,t0){ // dots fly in and build the body
 for(let i=0;i<DOTS.length;i++){const d=DOTS[i];if(mode){disc(d.x,d.y,6.4,d.c);continue}const k=io((t-t0-d.k*n)/.5);if(k<=0)continue;disc(lerp(Math.cos(d.a)*d.d,d.x,k),lerp(Math.sin(d.a)*d.d,d.y,k),lerp(10,6.4,k),d.c)}}
function inside(f){g.save();g.beginPath();g.arc(CX,CY,RR-32,0,TAU);g.clip();g.translate(CX,CY);f();g.restore()}
function draw(t){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;
 let i=0;while(i<SC.length-1&&t>=SC[i+1][0])i++;const a=SC[i][0],b=i<SC.length-1?SC[i+1][0]:99,w=t-a;
 g.fillStyle=i?SC[i-1][1]:SC[0][1];g.fillRect(0,0,W,H);if(i){disc(CX,CY,io(w/.4)*1500,SC[i][1])}else g.fillRect(0,0,W,H);
 // rays turning slowly behind the watch
 g.save();g.translate(CX,CY);g.rotate(t*.12);g.fillStyle='rgba(255,255,255,.13)';for(let k=0;k<12;k++){g.rotate(TAU/12);g.beginPath();g.moveTo(0,0);g.lineTo(-150,-1500);g.lineTo(150,-1500);g.fill()}g.restore();
 const sl=b-a,u=i===0?(t/3.3*.9+.05):i===9?0:cl((w-.15)/(sl-1)),e=b-.05;
 const wob=i===0?Math.sin(t*9)*.012:0;g.save();g.translate(CX,CY);g.rotate(wob);g.translate(-CX,-CY);watch(u);
 if(i===0){inside(()=>{g.fillStyle='#ff9d8a';g.save();g.scale(.95,.95);g.fill(BODY);at(0,-88,.16,0,()=>heart(1,beat(t*1.6)));at(0,0,1,0,()=>{g.strokeStyle='#f0455a';g.lineWidth=7;for(let k=0;k<3;k++){const q=(t*.9+k/3)%1;g.globalAlpha=1-q;g.beginPath();g.arc(0,-88,40+q*210,0,TAU);g.stroke()}g.globalAlpha=1});g.restore();
   const h=u*TAU;g.strokeStyle=INK;g.lineWidth=12;g.beginPath();g.moveTo(-Math.sin(h)*50,Math.cos(h)*50);g.lineTo(Math.sin(h)*290,-Math.cos(h)*290);g.stroke();disc(0,0,20,INK);disc(0,0,8,'#ffe14d')})}
 if(i===1)inside(()=>at(-4,24,1.12,-.06,()=>heart(1,beat(w*2))));
 if(i===2)inside(()=>{for(let k=0;k<5;k++)bottle((k-2)*112,io((u*5-k)/1))});
 if(i===3)inside(()=>{at(-150,-110,.95,0,()=>kidney(1,t*.9));at(150,-110,.95,0,()=>kidney(-1,t*.9));at(-16,150,.95,0,()=>cup(u))});
 if(i===4)inside(()=>{const q=.5-.5*Math.cos(w/3.3*3*TAU);at(0,62,.98,0,()=>lungs(q));const inn=Math.sin(w/3.3*3*TAU)>0;for(let k=0;k<7;k++){const z=(w*1.1+k/7)%1;g.globalAlpha=Math.sin(z*Math.PI);disc((k%3-1)*16,inn?lerp(-300,-90,z):lerp(-90,-300,z),8,'#4a78d6')}g.globalAlpha=1});
 if(i===5)inside(()=>{const n=u*15;for(let k=0;k<15;k++){const d=n-k;at((k%5-2)*112*(Math.floor(k/5)===1?1:.94),(Math.floor(k/5)-1)*132,.29,0,()=>eye(1,d<=0?1:d<1?1-io(d):.02))}});
 if(i===6)inside(()=>at(0,10,1.55,0,()=>eye(1,1.08*lid(w-2.35),Math.sin(w*1.3)*10,1)));
 if(i===7)inside(()=>at(0,6,.96,0,()=>person(1.9,0,t,a+.1)));
 if(i===8)inside(()=>{const k=io((w-.5)/.9);at(-136*k,6,.84,0,()=>{g.globalAlpha=1-.72*k;person(0,1);g.globalAlpha=1});at(136*k,6+Math.sin(w*6)*6*k,.84,0,()=>{const r=rng(5);person(0,1);if(k>.9)for(let j=0;j<9;j++){const A=r()*TAU,S=.5+.5*Math.sin(t*7+j*2);at(Math.cos(A)*150,Math.sin(A)*290,S,t,()=>path('M0 -22 L5 -5 L22 0 L5 5 L0 22 L-5 5 L-22 0 L-5 -5Z','#ffb03b'))}})});
 if(i===9)inside(()=>{const p=w-.9;const o=Math.min(lid(p),lid(p-1.25));at(0,10,1.55,0,()=>eye(1,1.02*o,Math.sin(w*2)*16,0))});
 g.restore();if(i>0&&i<8)secs(u);
 pop(t+.4,0,3.55,CX,310,()=>T('WHAT DOES YOUR BODY DO IN',0,0,84));pop(t+.4,0,3.55,CX,470,()=>pill('60 SECONDS?',0,128));
 if(i===0)pop(t,1.3,3.25,CX,1400,()=>T('Just sitting there, doing nothing',0,0,50,INK,{f:'Inter',w:800}));
 if(i===1){num(t,a,e,cnt(u*75,' BEAT'));cap(t,a,e,'YOUR HEART BEATS','ABOUT 75 TIMES','A typical resting heart')}
 if(i===2){num(t,a,e,(u*5).toFixed(1)+' L');cap(t,a,e,'IT PUMPS ABOUT','5 LITERS OF BLOOD',"That's roughly all the blood you have")}
 if(i===3){num(t,a,e,'1/2 CUP');cap(t,a,e,'YOUR KIDNEYS FILTER','HALF A CUP OF BLOOD','Every single minute')}
 if(i===4){num(t,a,e,cnt(u*15,' BREATH'));cap(t,a,e,'YOU BREATHE','12 TO 18 TIMES','About half a liter of air each time')}
 if(i===5){num(t,a,e,cnt(Math.floor(u*15+.01),' BLINK'));cap(t,a,e,'YOU BLINK','ABOUT 15 TIMES')}
 if(i===6){num(t,a,e,'WAIT...','#fff');cap(t,a,e,'STARING AT A SCREEN?','MAYBE ONLY 5','Like you, right now','#fff')}
 if(i===7){num(t,a,e,Math.round(io(u*.98+.02)*230).toLocaleString('en-US')+' MILLION',INK,140);cap(t,a,e,'YOUR BODY REPLACES','230 MILLION CELLS','In one minute')}
 if(i===8){num(t,a,e,'30 TRILLION',INK,140);cap(t,a,e,'IN 80 TO 100 DAYS',"THAT'S A WHOLE NEW YOU",'In number of cells, not every single one')}
 if(i===9){pop(t,a+.1,99,CX,350,()=>T('BE HONEST...',0,0,120));pop(t,a+.45,99,CX,1366,()=>T('HOW MANY TIMES DID',0,0,84));pop(t,a+.45,99,CX,1484,()=>pill('YOU JUST BLINK?',0,92))}}
