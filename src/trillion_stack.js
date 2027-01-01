// One stack of $100 bills beside real things. The camera pulls out, then the stack catches up: 1 cm to 1,092 km.
const DUR=33,G0=1225,BT=.0043*.0254,INK='#10233a',LIME='#c8ff5a',HOT='#ff6b4a',F='Montserrat';
const M=(s,x,y,z,o={})=>txt(s,x,y,z,{f:F,w:900,sh:0,max:850,...o});
const SX=330; // stack centre
// keys: time of the move, metres of stack, pixels per metre
const KEY=[[3,.010922,4300],[6.2,1.0922,350],[9.6,109.22,5.7],[13,1092.2,.6],[16.4,1092200,5.9e-4]];
function state(t){let h=KEY[0][1],S=KEY[0][2];for(let i=1;i<KEY.length;i++){const[a,h1,s1]=KEY[i],[,h0,s0]=KEY[i-1];if(t<a)break;const big=i==4,ks=io((t-a)/(big?2.3:.95)),kh=io((t-a-(big?.9:.45))/(big?2.9:1.05));S=s0*Math.pow(s1/s0,ks);h=h0*Math.pow(h1/h0,kh)}return{h,S}}
const hexm=(a,b,k)=>{const p=s=>[1,3,5].map(i=>parseInt(s.substr(i,2),16)),A=p(a),B=p(b);return'rgb('+A.map((v,i)=>Math.round(lerp(v,B[i],k)))+')'};
function ramp(list,x){for(let i=0;i<list.length-1;i++)if(x<list[i+1][0]){const k=cl((x-list[i][0])/(list[i+1][0]-list[i][0]));return hexm(list[i][1],list[i+1][1],k)}return list[list.length-1][1]}
function bill(x,y,s,r,sq=1){g.save();g.translate(x,y);g.rotate(r);g.scale(s,s*sq);g.fillStyle='#2f9e6b';g.fillRect(-62,-28,124,56);g.fillStyle='#d9f7d0';g.fillRect(-55,-21,110,42);disc(0,0,16,'#2f9e6b');g.fillStyle='#fff';g.font='900 26px Montserrat';g.textAlign='center';g.fillText('$',0,9);g.fillStyle='#2f9e6b';g.fillRect(-47,-4,20,8);g.fillRect(27,-4,20,8);g.restore()}
function rain(t,n,a,x0=0,x1=W,y1=H,seed=21,s0=.7){const r=rng(seed);g.globalAlpha=a;for(let i=0;i<n;i++){const x=lerp(x0,x1,r()),z=.5+r()*.8,y=((r()*2300+t*430*z)%2300)-180,ph=r()*9;if(y<y1)bill(x+Math.sin(t*2+ph)*40,y,s0*z*1.3,Math.sin(t*1.7+ph)*.7,.35+.65*Math.abs(Math.sin(t*2.3+ph)))}g.globalAlpha=1}
// prism of bundles; w = front width
function stack(x,y,w,h,step=30){const d=w*.3,k=w*.16;h=Math.max(h,1.5);const top=y-h;
 g.fillStyle='#1d7a55';g.beginPath();g.moveTo(x+w/2,y);g.lineTo(x+w/2+d,y-k);g.lineTo(x+w/2+d,top-k);g.lineTo(x+w/2,top);g.fill();
 const q=g.createLinearGradient(x-w/2,0,x+w/2,0);q.addColorStop(0,'#63d491');q.addColorStop(1,'#39b077');g.fillStyle=q;g.fillRect(x-w/2,top,w,h);
 g.save();g.beginPath();g.moveTo(x-w/2,y);g.lineTo(x+w/2,y);g.lineTo(x+w/2+d,y-k);g.lineTo(x+w/2+d,top-k);g.lineTo(x+w/2,top);g.lineTo(x-w/2,top);g.clip();
 for(let yy=y;yy>Math.max(top-k,-60);yy-=step){g.strokeStyle='rgba(8,70,50,.55)';g.lineWidth=step*.1;g.beginPath();g.moveTo(x-w/2,yy);g.lineTo(x+w/2,yy);g.lineTo(x+w/2+d,yy-k);g.stroke();
  if(step>14)for(let j=1;j<4;j++){g.strokeStyle='rgba(8,70,50,.2)';g.lineWidth=1.5;g.beginPath();g.moveTo(x-w/2,yy-j*step/4);g.lineTo(x+w/2,yy-j*step/4);g.lineTo(x+w/2+d,yy-j*step/4-k);g.stroke()}}
 g.fillStyle='rgba(255,247,214,.95)';g.fillRect(x-w*.13,top-k,w*.26,h+k);g.fillStyle='rgba(8,70,50,.14)';for(let yy=y;yy>Math.max(top-k,-60);yy-=step)g.fillRect(x-w*.13,yy-step*.1,w*.26,step*.1);
 g.restore();
 path(`M${x-w/2} ${top} L${x-w/2+d} ${top-k} H${x+w/2+d} L${x+w/2} ${top}Z`,'#b9f5c6');path(`M${x-w*.13} ${top} L${x-w*.13+d} ${top-k} h${w*.26} L${x+w*.13} ${top}Z`,'#fff7d6')}
// comparison objects: unit drawings, bottom at 0
const obj=(x,y,px,unit,f,a=1)=>{if(px<5||px>9000||a<=0)return;g.save();g.globalAlpha=cl((px-5)/30)*cl(a)*cl((2300-px)/800);g.translate(x,y);g.scale(px/unit,px/unit);f();g.restore();g.globalAlpha=1};
function mug(){path('M52 -78 C96 -82 96 -22 50 -26','',INK,15);path('M52 -78 C96 -82 96 -22 50 -26','','#ff8d6b',9);path('M-54 -100 H54 L48 -6 Q47 0 40 0 H-40 Q-47 0 -48 -6Z','#ff6b4a');path('M20 -100 H54 L48 -6 Q47 0 40 0 H14Z','#d94a30');g.fillStyle='#ffd9c9';g.beginPath();g.ellipse(0,-100,54,10,0,0,TAU);g.fill();g.fillStyle='#4a2418';g.beginPath();g.ellipse(0,-98,47,7,0,0,TAU);g.fill();disc(-16,-50,17,'#ffe9b0')}
function man(t){const a=Math.sin(t*2.4)*3; // 175 tall
 path('M-15 -84 L-17 -6 M13 -84 L16 -6','','#2b3a67',22);path('M-20 -5 h-12 M18 -5 h14','',INK,11);
 path('M-30 -134 L-41 -98 L-36 -70','','#e8a33a',15);disc(-36,-66,8,'#b97850');
 path('M-30 -142 Q0 -154 30 -142 L26 -74 H-26Z','#ffc247');path('M8 -148 Q22 -147 30 -142 L26 -74 H10Z','#e8a33a');
 path(`M28 -136 L56 ${-142+a} L30 ${-166+a}`,'','#ffc247',15);disc(28,-168+a,8,'#b97850');
 g.fillStyle='#b97850';g.fillRect(-7,-154,14,12);g.save();g.translate(0,-154);g.rotate(-.16);g.fillStyle='#c98a60';g.beginPath();g.ellipse(0,-5,13.5,16,0,0,TAU);g.fill();path('M-14 -6 C-16 -26 14 -28 15 -8 C8 -16 -4 -17 -14 -6Z','#2a1a16');g.restore()}
function liberty(){ // 930 tall
 path('M-190 0 L-150 -60 H150 L190 0Z','#b9a58a');path('M-120 -60 L-100 -130 H100 L120 -60Z','#cdbb9e');path('M-92 -130 L-74 -430 H74 L92 -130Z','#e0d0b2');path('M24 -130 L20 -430 H74 L92 -130Z','#bfa983');path('M-44 -230 h88 v-120 h-88Z','#a8926d');for(let i=-1;i<2;i++)path(`M${i*28} -232 V-348`,'','#e0d0b2',8);path('M-86 -430 H86 V-462 H-86Z','#d6c5a5');
 const c='#6fc3a8',d='#4a9c86';
 path('M38 -708 L74 -800 L82 -850','',c,34); // raised arm
 path('M-62 -462 C-70 -560 -66 -650 -50 -716 C-30 -742 30 -742 50 -712 C62 -640 64 -560 66 -462Z',c);path('M14 -730 C34 -734 46 -722 50 -712 C62 -640 64 -560 66 -462 H24 C30 -560 26 -650 14 -730Z',d);
 path('M-34 -690 C-10 -640 -14 -560 -30 -466 M-4 -660 C10 -600 8 -540 2 -466','','rgba(20,80,70,.45)',6);
 path('M-46 -690 L-78 -630 L-40 -596','',d,28);path('M-88 -660 L-44 -672 L-30 -590 L-74 -578Z','#8fdcc2');
 path('M-12 -760 h24 v30 h-24Z',d);g.fillStyle=c;g.beginPath();g.ellipse(0,-778,25,31,0,0,TAU);g.fill();
 for(let i=0;i<7;i++){const a=-Math.PI+.25+i*(Math.PI-.5)/6;path(`M${Math.cos(a)*26} ${-792+Math.sin(a)*18} L${Math.cos(a)*56} ${-796+Math.sin(a)*50}`,'',c,7)}path('M-28 -792 Q0 -812 28 -792','',d,11);
 path('M66 -852 h34 l-6 -18 h-22Z',d);path('M83 -930 C104 -900 100 -872 83 -870 C64 -872 64 -898 83 -930Z','#ffc53a')}
function burj(){ // 828 tall
 const r=[[120,0,120],[104,120,110],[88,230,100],[72,330,90],[56,420,80],[42,500,70],[28,570,60],[16,630,50]];for(const[w,y,h]of r){g.fillStyle='#dbe7f2';g.beginPath();g.roundRect(-w/2,-y-h,w,h+12,[w*.2,w*.1,0,0]);g.fill();g.fillStyle='#8fa9c4';g.fillRect(w*.12,-y-h+6,w*.38,h+6)}
 path('M0 -670 V-828','','#dbe7f2',6);for(let y=20;y<640;y+=16){const w=r.filter(a=>a[1]<=y).pop()[0];g.fillStyle='rgba(30,60,95,.35)';g.fillRect(-w/2+2,-y,w-4,4)}}
function town(){const q=rng(8);for(let i=0;i<9;i++){const x=-250+i*62,w=46,h=50+q()*120;if(Math.abs(x)<80)continue;g.fillStyle=i%2?'#7f95b5':'#94a8c4';g.fillRect(x-w/2,-h,w,h);g.fillStyle='rgba(255,236,170,.8)';for(let yy=14;yy<h-8;yy+=18)for(let xx=-14;xx<16;xx+=14)if(q()>.4)g.fillRect(x+xx-3,-yy-6,6,8)}}
function station(s){g.save();g.scale(s,s);g.fillStyle='#d5dde8';g.fillRect(-150,-5,300,10);for(const x of[-140,-92,92,140])for(const m of[-1,1]){g.fillStyle='#e8a83c';g.fillRect(x-19,m>0?10:-92,38,82);g.strokeStyle='#8a5a12';g.lineWidth=2;for(let k=1;k<5;k++){const y=(m>0?10:-92)+k*16.4;g.beginPath();g.moveTo(x-19,y);g.lineTo(x+19,y);g.stroke()}path(`M${x} ${m>0?10:-92} v82`,'','#8a5a12',2)}
 g.fillStyle='#f4f7fb';for(const a of[[-52,-15,104,30],[-15,-58,30,116],[-44,24,88,22]]){g.beginPath();g.roundRect(...a,10);g.fill()}g.fillStyle='#a9b6c8';g.fillRect(-52,6,104,7);g.fillRect(5,-50,7,100);g.restore()}
function tag(x,y,a,b,al){if(al<=0)return;g.save();g.globalAlpha=cl(al);g.font='900 36px Montserrat';const w=Math.max(g.measureText(a).width,150)+44;g.translate(Math.min(x,930-w/2),y);g.fillStyle='rgba(12,28,48,.9)';g.beginPath();g.roundRect(-w/2,-50,w,100,20);g.fill();M(a,0,-8,36,{c:'#fff'});M(b,0,34,34,{c:'#9fe8ff',w:800});g.restore()}
function cloud(x,y,s,a){g.globalAlpha=a;g.fillStyle='#fff';for(const[u,v,r]of[[-90,0,46],[-40,-34,60],[30,-26,68],[92,4,44]]){g.beginPath();g.arc(x+u*s,y+v*s,r*s,0,TAU);g.fill()}g.beginPath();g.roundRect(x-136*s,y-6*s,272*s,54*s,27*s);g.fill();g.globalAlpha=1}
function cap(t,a,b,l1,l2,l3,dark){pop(t,a,b,CX,1345,()=>M(l1,0,0,80,{c:'#fff',sh:1,sc:'rgba(10,25,45,.9)',lw:.16}));pop(t,a+.28,b,CX,1452,()=>{g.font='900 82px Montserrat';let w=g.measureText(l2).width,z=82;if(w>790){z*=790/w;w=790}g.fillStyle=LIME;g.beginPath();g.roundRect(-w/2-30,-z*.92,w+60,z*1.2,18);g.fill();M(l2,0,0,z,{c:INK})});if(l3)pop(t,a+.7,b,CX,1534,()=>M(l3,0,0,40,{w:800,c:'#fff',sh:1,sc:'rgba(10,25,45,.9)',lw:.2}))}
const num=(v,d=0)=>v.toLocaleString('en-US',{maximumFractionDigits:d,minimumFractionDigits:0});
function tall(h){const f=h/.3048;if(h<.1)return num(h*100,1)+' cm  •  '+num(h/.0254,1)+' in';if(h<20)return num(h,1)+' m  •  '+num(f,1)+' ft';if(h<10000)return num(h)+' m  •  '+num(f)+' ft';return num(h/1000)+' km  •  '+num(h/1609.344)+' mi'}
function money(h){const v=h/BT*100,p=Math.pow(10,Math.max(0,Math.floor(Math.log10(v))-3));let r=Math.round(v/p)*p;return'$'+num(r)}
function world(t){const{h,S}=state(t),z=-Math.log10(S); // z: -3.6 mug .. 3.2 orbit
 const sky1=ramp([[-3.6,'#ffd98a'],[-2.5,'#7fd8ff'],[-.75,'#4fb4f5'],[.25,'#5a6fe0'],[1.2,'#2a2a80'],[2.2,'#0b0d33'],[3.2,'#05061c']],z),sky2=ramp([[-3.6,'#fff1cf'],[-2.5,'#e6fbff'],[-.75,'#d6f3ff'],[.25,'#ffb49a'],[1.2,'#8a6fd0'],[2.2,'#26327a'],[3.2,'#101845']],z);g.fillStyle=sky2;g.fillRect(0,G0-2,W,H);vgrad(sky1,sky2,0,G0);
 const sp=cl((z-1.1)/1);if(sp>0){g.save();g.globalAlpha=sp;const r=rng(31);for(let i=0;i<150;i++){const x=r()*W,y=r()*G0,s=r()*2.6+.8;g.globalAlpha=sp*(.35+.6*Math.abs(Math.sin(t*1.5+i)));disc(x,y,s,'#fff')}g.restore();g.globalAlpha=1}
 if(z<1.4&&z>-3){const a=cl(1.4-z)*cl(z+3);g.globalAlpha=a;disc(830,640+z*40,70,'#fff3b8');g.globalAlpha=1}
 // ground
 const gc=ramp([[-3.6,'#c98756'],[-3.1,'#c98756'],[-2.4,'#5cc06a'],[-.9,'#3f9fd0'],[-.5,'#3f9fd0'],[.2,'#dcb27c'],[1.2,'#4b9a72'],[2.4,'#2f7fc4'],[3.2,'#2a74bd']],z),R=6.371e6*S;
 if(R<90000){const q=cl((z-1.2)/1.2);if(q>0)for(let i=0;i<7;i++){g.strokeStyle=`rgba(120,210,255,${.17*q})`;g.lineWidth=14+i*16;g.beginPath();g.arc(SX,G0+R,R,-Math.PI/2-.4,-Math.PI/2+.4);g.stroke()}
  disc(SX,G0+R,R,gc);if(R<9000){g.save();g.globalAlpha=cl((9000-R)/3000);g.beginPath();g.arc(SX,G0+R,R,0,TAU);g.clip();for(const[x,y,a,b,c]of[[90,1400,210,60,'#55b36e'],[420,1290,190,34,'#55b36e'],[880,1470,230,70,'#55b36e'],[560,1640,260,80,'#4a9f63'],[120,1790,240,70,'#4a9f63'],[800,1605,160,16,'#e8f4ff'],[200,1630,200,18,'#e8f4ff'],[820,1700,220,22,'#e8f4ff']]){g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,.08,0,TAU);g.fill()}g.restore()}}
 else{g.fillStyle=gc;g.fillRect(0,G0,W,H-G0);g.fillStyle='rgba(255,255,255,.16)';g.fillRect(0,G0,W,10);g.fillStyle='rgba(10,30,50,.10)';g.fillRect(0,G0+130,W,H)}
 // clouds anchored in the world
 const r=rng(17);for(let i=0;i<14;i++){const alt=1250*Math.pow(1.32,i),x=(r()*1300+t*14)%1300-110,y=G0-alt*S,s=Math.min(2.4,alt*S/520);if(y>-200&&s>.05&&y<G0-15)cloud(x,y,s,.85*cl((s-.05)/.2)*cl((-.1+z)*3+.9))}
 obj(700,G0,.1*S,110,mug);obj(690,G0,1.75*S,184,()=>man(t),(t-6.25)/.2);obj(700,G0,93*S,930,liberty,(t-9.75)/.3);obj(720,G0,828*S,828,()=>{town();burj()},(t-13.15)/.3);
 // space station, 400 km up
 const sy=G0-400000*S,sa=cl((z-2.2)/.5);if(sa>0){const x=780-(t-18)*16;g.globalAlpha=sa;g.setLineDash([10,16]);g.strokeStyle='rgba(159,232,255,.7)';g.lineWidth=4;g.beginPath();g.arc(SX,G0+R,R+400000*S,-Math.PI/2-.3,-Math.PI/2+.3);g.stroke();g.setLineDash([]);at(x,sy+14,.62,.1,()=>station(1));g.globalAlpha=1}
 // stack
 const w=t<6.2?.066*S:Math.max(.066*S,lerp(150,118,cl((z+2.5)/5))),px=h*S;stack(SX,G0+6,w,px,t<6.2?47:Math.max(18,Math.min(30,px/9)));
 return{h,S,z,px,w}}
function draw(t){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;
 if(t<3){ // hook: the stack shoots through the title
  vgrad('#ff7a59','#ffd36e');g.save();g.translate(CX,1230);for(let i=0;i<16;i++){g.rotate(TAU/16);g.fillStyle='rgba(255,255,255,.13)';g.beginPath();g.moveTo(0,0);g.lineTo(-190,-1900);g.lineTo(190,-1900);g.fill()}g.restore();
  const G=1500;g.fillStyle='#7a2f4f';g.fillRect(0,G,W,H-G);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(0,G,W,10);
  rain(t+2,16,1,0,W,H,5,.75);const hh=420+Math.pow(t/3,2.4)*2400;stack(470,G+8,270,hh,44);at(820,G+6,2.1,0,()=>man(t));
  const p=(s,y,z,bg,c,r)=>{g.save();g.translate(CX,y);g.rotate(r);g.font=`900 ${z}px Montserrat`;let w=g.measureText(s).width;if(w>800){z*=800/w;w=800}g.fillStyle='rgba(20,10,30,.25)';g.beginPath();g.roundRect(-w/2-26,-z*.95+12,w+52,z*1.26,20);g.fill();g.fillStyle=bg;g.beginPath();g.roundRect(-w/2-30,-z*.97,w+60,z*1.26,20);g.fill();M(s,0,0,z,{c});g.restore()};
  const k=1+.02*Math.sin(t*6);g.save();g.translate(CX,520);g.scale(k,k);g.translate(-CX,-520);p('HOW TALL IS',390,104,INK,'#fff',-.03);p('$1 TRILLION',560,150,LIME,INK,-.03);p('IN CASH?',716,104,INK,'#fff',-.03);g.restore();
 }else if(t<23.2){const s=world(t);
  const mv=KEY.slice(1).some(([a],i)=>t>a+.5&&t<a+(i==3?3.7:1.5));if(mv){const r=rng(3+(t*12|0));for(let i=0;i<5;i++)bill(SX+(r()-.5)*360,G0-s.px-40-r()*130,.45+r()*.3,r()*3)}
  const hit=[3.15,7.7,11.1,14.5,20.2].filter(h=>t>=h).pop()||-9,k=t<hit+.35?1+.1*(1-(t-hit)/.35):1;
  g.save();g.translate(CX,345);g.scale(k,k);M(money(s.h),0,0,140,{c:LIME,sh:1,sc:'rgba(10,25,45,.95)',lw:.16});M(tall(s.h),0,76,54,{w:800,sh:1,sc:'rgba(10,25,45,.9)',lw:.2});g.restore();
  const fa=(a,b)=>Math.min(cl((t-a)/.25),cl((b-t)/.2));
  tag(700,G0-520,'COFFEE MUG','10 cm',fa(3.7,6.2));tag(700,G0-690,'ADULT','1.75 m',fa(7.2,9.6));tag(740,G0-620,'STATUE OF LIBERTY','93 m',fa(10.6,13));tag(745,G0-580,'BURJ KHALIFA','828 m',fa(14,16.4));tag(770,G0-400000*s.S-125,'SPACE STATION','400 km',fa(18.9,23.2));
  cap(t,3.25,6.15,'100 BILLS:','THINNER THAN A FINGER','All in $100 bills');
  cap(t,6.7,9.55,'A MILLION DOLLARS?',"IT'S SHORTER THAN YOU",'Stack drawn wider from here on');
  cap(t,10.1,12.95,'$100 MILLION BEATS','THE STATUE OF LIBERTY');
  cap(t,13.5,16.35,'$1 BILLION TOPS',"EARTH'S TALLEST TOWER");
  cap(t,16.9,19.7,'NOW MAKE IT','1,000 TIMES TALLER');
  cap(t,19.95,23.15,'$1 TRILLION ENDS','FAR OUT IN SPACE','2.7 times as high as the Space Station');
  if(t<3.25){g.fillStyle=`rgba(255,255,255,${1-(t-3)/.25})`;g.fillRect(0,0,W,H)}
 }else if(t<27.2){ // balance
  const u=t-23.2;vgrad('#17b3a6','#bff3d2');g.fillStyle='rgba(255,255,255,.14)';for(let i=0;i<9;i++)disc(CX,900,150+i*130+(u*40)%130,'rgba(255,255,255,.07)');
  g.fillStyle='#0d6f72';g.fillRect(0,1225,W,H);
  const an=-.2*Math.exp(-u*1.5)*Math.cos(u*4.6)-.0;path(`M${CX-120} 1228 L${CX-26} 1180 L${CX-14} 720 H${CX+14} L${CX+26} 1180 L${CX+120} 1228Z`,INK);
  const L=270,ex=Math.cos(an)*L,ey=Math.sin(an)*L;path(`M${CX-ex} ${720-ey} L${CX+ex} ${720+ey}`,'',INK,26);disc(CX,720,32,LIME);disc(CX,720,14,INK);
  for(const m of[-1,1]){const x=CX+m*ex,y=720+m*ey;path(`M${x-150} ${y+380} L${x} ${y} L${x+150} ${y+380}`,'',INK,6);
   if(m<0){for(const[i,j]of[[-1,0],[0,0],[1,0],[-.5,1],[.5,1],[0,2]])stack(x-10+i*84,y+380-j*92,74,82,16)}
   else{g.save();g.translate(x,y+382);g.scale(.98,.98);const c='#7a4a2c',d='#a8683c';path('M-92 0 C-46 -70 -24 -170 -7 -318 H7 C24 -170 46 -70 92 0 H56 C40 -44 -40 -44 -56 0Z',d);path('M4 -318 H7 C24 -170 46 -70 92 0 H56 C44 -34 20 -36 12 -40Z',c);for(let i=0;i<12;i++){const a=i/12,y0=-60-a*235,w0=lerp(44,7,Math.pow(a,.62));path(`M${-w0} ${y0} L${w0} ${y0-20} M${w0} ${y0} L${-w0} ${y0-20}`,'','rgba(255,225,180,.55)',2.4)}g.fillStyle=c;g.fillRect(-60,-92,120,13);g.fillRect(-34,-172,68,11);g.fillRect(-12,-322,24,9);path('M0 -322 V-352','',c,5);g.restore()}
   path(`M${x-168} ${y+380} H${x+168} Q${x+130} ${y+428} ${x} ${y+428} Q${x-130} ${y+428} ${x-168} ${y+380}Z`,'#f6c945');path(`M${x-168} ${y+381} H${x+168}`,'','#fff0b0',8)}
  pop(t,23.35,27.2,CX,345,()=>{M(num(10000*io(u/1.2))+' TONNES',0,0,128,{c:LIME,sh:1,sc:'rgba(10,25,45,.95)',lw:.16});M('10 billion bills, 1 gram each',0,76,50,{w:800,sh:1,sc:'rgba(10,25,45,.9)',lw:.2})});
  tag(CX-270,660,'$1 TRILLION','in $100 bills',cl((u-.7)/.3));tag(CX+290,660,'EIFFEL TOWER','10,100 tonnes',cl((u-.9)/.3));
  cap(t,24,27.15,'IT WEIGHS ABOUT THE','SAME AS THIS TOWER');
 }else if(t<30.2){ // a million a day: calendar spins through the years
  const u=t-27.2,y=Math.round(2738*io(u/1.9));vgrad('#ff5f7e','#ffb36b');
  for(let i=0;i<14;i++){const a=((u*1.3+i/14)%1);bill(lerp(CX,CX+Math.cos(i*2.4)*900,a),lerp(930,930+Math.sin(i*2.4)*1000,a),.4+a*1.3,i+u*2)}
  const fl=Math.abs(Math.sin(u*14))*(u<1.9?1:0);g.fillStyle='rgba(60,10,40,.25)';g.beginPath();g.roundRect(CX-292,612,620,600,44);g.fill();g.fillStyle='#fffaf0';g.beginPath();g.roundRect(CX-310,590,620,600,44);g.fill();g.fillStyle=INK;g.beginPath();g.roundRect(CX-310,590,620,150,[44,44,0,0]);g.fill();for(const x of[-180,180]){g.fillStyle='#ffd23f';g.beginPath();g.roundRect(CX+x-16,550,32,90,16);g.fill()}
  M('YEAR',CX,700,90,{c:'#fff'});M(num(y),CX,1020,230,{c:HOT,max:540});if(fl>.05){g.fillStyle='rgba(16,35,58,.10)';g.fillRect(CX-310,740,620,450*fl)}M('and still not broke',CX,1130,46,{c:INK,w:800});
  pop(t,27.3,30.2,CX,345,()=>{M('SPEND $1 MILLION',0,0,96,{sh:1,sc:'rgba(10,25,45,.95)',lw:.16});M('EVERY SINGLE DAY',0,104,96,{c:LIME,sh:1,sc:'rgba(10,25,45,.95)',lw:.16})});
  cap(t,28.3,30.15,'YOUR TRILLION LASTS','OVER 2,700 YEARS');
 }else{const u=t-30.2;vgrad('#123a5c','#1fae7c');rain(t,30,1,0,W,H,77,.95);g.fillStyle='rgba(10,30,50,.35)';g.fillRect(0,0,W,H);
  const k=1+.025*Math.sin(u*7);g.save();g.translate(CX,800);g.scale(k,k);pop(t,30.1,40,0,-90,()=>M('WHAT WOULD',0,0,120,{sh:1,sc:INK,lw:.16}));pop(t,30.3,40,0,60,()=>M('YOU BUY',0,0,150,{sh:1,sc:INK,lw:.16}));pop(t,30.5,40,0,230,()=>M('FIRST?',0,0,200,{c:LIME,sh:1,sc:INK,lw:.16}));g.restore();
  pop(t,31,40,CX,1230,()=>M('Tell me below',0,0,62,{w:800,sh:1,sc:INK,lw:.2}))}
 for(const a of[23.2,27.2,30.2])if(Math.abs(t-a)<.16){g.fillStyle=`rgba(255,255,255,${1-Math.abs(t-a)/.16})`;g.fillRect(0,0,W,H)}}
