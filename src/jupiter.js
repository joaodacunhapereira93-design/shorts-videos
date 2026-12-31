const DUR=30.5;
const BANDS=[['#c9a27c',0],['#efe0c4',.09],['#b9774b',.2],['#f3e6cd',.31],['#d9a878',.4],['#f7ecd6',.46],['#a85f3a',.55],['#e9cfa6',.67],['#c08a60',.76],['#efdcbc',.85],['#a98363',.93]];
function jupiter(x,y,R,t,rot=-.12){g.save();glow(x,y,R*1.35,'255,190,120',.35);g.translate(x,y);g.rotate(rot);g.beginPath();g.arc(0,0,R,0,TAU);g.clip();
 BANDS.forEach((b,i)=>{g.fillStyle=b[0];g.beginPath();const y0=-R+b[1]*2*R;g.moveTo(-R,R);g.lineTo(-R,y0);for(let k=0;k<=40;k++){const u=-R+k/40*2*R;g.lineTo(u,y0+(i?R*.016*(Math.sin(u/R*11+t*(i%2?.9:-.7)+i*2)+.6*Math.sin(u/R*23-t+i)):0))}g.lineTo(R,R);g.fill()});
 for(let i=0;i<9;i++){const yy=-R*.8+i*R*.2,u=((t*.05*(i%2?1:-1)+i*.37)%1+1)%1;g.strokeStyle=i%2?'rgba(255,245,225,.5)':'rgba(120,60,30,.35)';g.lineWidth=R*.014;g.beginPath();for(let k=0;k<=12;k++){const xx=-R+u*2*R+k*R*.05-R*.3;g.lineTo(xx,yy+Math.sin(k*.9)*R*.012)}g.stroke()}
 const sx=R*.28-t*R*.03;for(const [k,f] of[[1,'#f4dcb8'],[.8,'#c4552f'],[.55,'#dc7444'],[.28,'#b8432a']]){g.fillStyle=f;g.beginPath();g.ellipse(sx,R*.3,R*.25*k,R*.14*k,0,0,TAU);g.fill()}
 let q=g.createRadialGradient(-R*.4,-R*.45,R*.2,0,0,R*1.08);q.addColorStop(0,'rgba(255,245,220,.18)');q.addColorStop(.55,'rgba(40,10,10,.12)');q.addColorStop(1,'rgba(10,2,16,.88)');g.fillStyle=q;g.fillRect(-R,-R,2*R,2*R);g.restore()}
function astro(t,vis='#ffb648'){const k=Math.sin(t*3)*.18;
 const limb=(x,y,r,l,w,boot)=>at(x,y,1,r,()=>{g.fillStyle='#e8edf4';g.beginPath();g.roundRect(-w/2,-w/4,w,l,w/2);g.fill();g.fillStyle='#b9c4d3';g.beginPath();g.roundRect(0,-w/4,w/2,l,w/2);g.fill();path(`M${-w/2} ${l*.52} h${w}`,'','#8d9bb0',6);g.fillStyle=boot;g.beginPath();g.roundRect(-w*.6,l-w*.95,w*1.2,w*.85,w*.3);g.fill()});
 g.fillStyle='#9aa8bc';g.beginPath();g.roundRect(-92,-70,184,170,34);g.fill();
 limb(-62,-30,2.2+k,128,46,'#e2562f');limb(62,-30,-2.25-k,128,46,'#e2562f');limb(-34,92,.35-k,136,54,'#4a5a72');limb(34,92,-.4+k,136,54,'#4a5a72');
 g.fillStyle='#f4f7fb';g.beginPath();g.roundRect(-72,-56,144,168,44);g.fill();g.fillStyle='#cbd5e2';g.beginPath();g.roundRect(18,-56,54,168,40);g.fill();
 g.fillStyle='#3a4a63';g.beginPath();g.roundRect(-38,4,76,48,10);g.fill();disc(-18,28,8,'#ff5a3c');disc(4,28,8,'#ffd23f');disc(24,28,8,'#5fe08a');
 disc(0,-110,78,'#f4f7fb');disc(10,-106,70,'#dbe3ec');g.fillStyle='#1b2538';g.beginPath();g.ellipse(0,-108,60,50,0,0,TAU);g.fill();const q=g.createLinearGradient(-50,-150,50,-60);q.addColorStop(0,vis);q.addColorStop(1,'#5a2a1c');g.fillStyle=q;g.beginPath();g.ellipse(0,-108,53,43,0,0,TAU);g.fill();g.fillStyle='rgba(255,255,255,.75)';g.beginPath();g.ellipse(-24,-126,13,7,-.6,0,TAU);g.fill()}
// soft cloud puffs, repeated while falling
const PUFF=(()=>{const r=rng(9);return Array.from({length:26},()=>({x:r()*W,y:r(),z:.5+r()*1.1,s:150+r()*230,n:Array.from({length:6},()=>[r()*2-1,(r()-.5)*.5,.45+r()*.5]),k:r()}))})();
function clouds(y,a,c1,c2,front){for(const p of PUFF){if((p.z>1.15)!==front)continue;const yy=((p.y*2900-y*p.z)%2900+2900)%2900-480;g.globalAlpha=a*(front?.55:.85);const col=p.k>.5?c1:c2;for(const b of p.n){const x=p.x+b[0]*p.s,yb=yy+b[1]*p.s,R=b[2]*p.s*.75,q=g.createRadialGradient(x,yb-R*.3,R*.1,x,yb,R);q.addColorStop(0,`rgba(${col},.95)`);q.addColorStop(.6,`rgba(${col},.55)`);q.addColorStop(1,`rgba(${col},0)`);g.fillStyle=q;g.fillRect(x-R,yb-R,2*R,2*R)}}g.globalAlpha=1}
function streaks(t,v,rgb,a){const r=rng(5);g.strokeStyle=`rgba(${rgb},${a})`;for(let i=0;i<60;i++){const x=r()*W,z=.5+r(),l=v*z,y=((r()*2400-t*v*9*z)%2400+2400)%2400-240;g.lineWidth=2+z*3;g.beginPath();g.moveTo(x,y);g.lineTo(x,y+l);g.stroke()}}
function probe(t){path('M-230 -330 C-220 -520 220 -520 230 -330 C190 -365 150 -365 115 -330 C75 -365 35 -365 0 -330 C-35 -365 -75 -365 -115 -330 C-150 -365 -190 -365 -230 -330Z','#f3efe6');path('M-115 -330 C-75 -365 -35 -365 0 -330 C35 -365 75 -365 115 -330 C120 -420 60 -473 0 -473 C-60 -473 -120 -420 -115 -330Z','#e2562f');
 path('M-230 -330 L-30 -90 M-115 -330 L-15 -90 M0 -330 V-90 M115 -330 L15 -90 M230 -330 L30 -90','','rgba(255,250,235,.75)',4);
 path('M-100 -60 C-90 -100 90 -100 100 -60 L78 40 C40 74 -40 74 -78 40Z','#c9a24a');path('M20 -88 C60 -88 96 -80 100 -60 L78 40 C62 56 40 62 20 65Z','#94722c');path('M-108 -58 H108','','#f0d58a',14);disc(-36,0,17,'#2b2d38');disc(-36,0,9,'#79d2f0');path('M4 -18 h48 M4 4 h48 M4 26 h36','','#5c4519',7)}
const D=[[7,0],[9.6,0],[10.6,150],[13.6,150],[14.7,20000],[17.4,20000],[20.2,69000],[26,69000]];
function depth(t){if(t<=D[0][0])return 0;for(let i=0;i<D.length-1;i++)if(t<D[i+1][0])return lerp(D[i][1],D[i+1][1],io((t-D[i][0])/(D[i+1][0]-D[i][0])));return 69000}
function fall(t){let y=t*260;for(const[a,b]of[[9.6,10.6],[13.6,14.7],[17.4,20.2]])y+=io((t-a)/(b-a))*(b-a)*3200;return y}
function mix(a,b,k){return'rgb('+a.map((v,i)=>Math.round(lerp(v,b[i],k)))+')'}
function draw(t){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;
 if(t<6.6){ // approach
  vgrad('#05030f','#1a0b22');stars(t,-t*3,-t*4);const z=t<3.1?1+t*.03:1.09+Math.pow((t-3.1)/3.5,3)*7;
  jupiter(620-(z-1)*30,1420+(z-1)*60,560*z,t);
  const u=cl((t-3.1)/3.4);if(t>3.1){g.save();g.translate(CX,900);for(let i=0;i<3;i++)glow(0,40,330+i*60,'255,150,60',.35*u);g.restore();streaks(t,120*u+20,'255,225,190',.3*u)}
  at(lerp(270,CX,io((t-2.6)/1)),lerp(900,860,io((t-2.6)/1))+Math.sin(t*2)*14,lerp(.72,1.05,io((t-2.6)/1)),lerp(-.5+t*.12,.1,io((t-2.6)/1)),()=>astro(t));
  pop(t+.3,0,3.05,CX,390,()=>{txt('WHAT IF YOU FELL INTO',0,0,98,{max:860});txt('JUPITER?',0,210,225,{c:YEL,max:860})});
  if(t>3.1){g.globalAlpha=cl((t-3.1)/.2)*cl((6.6-t)/.15);counter(t,Math.round(171000*io((t-3.1)/1.1)).toLocaleString('en-US')+' km/h',Math.round(106000*io((t-3.1)/1.1)).toLocaleString('en-US')+' mph',4.2);g.globalAlpha=1}
  label(t,3.7,6.5,'YOU HIT THE CLOUDS','FASTER THAN A BULLET',"(Let's say your suit is indestructible)");
  if(t>6.2){g.fillStyle=`rgba(255,240,215,${cl((t-6.2)/.4)})`;g.fillRect(0,0,W,H)}return}
 const d=depth(t),y=fall(t);
 if(t<23.4){const k1=io((t-9.6)/1),k2=io((t-13.8)/.8),k3=io((t-17.4)/2.6);
  let top=[232,178,124],bot=[196,112,66];const L=(b,c,k)=>b.map((v,i)=>lerp(v,c[i],k));
  top=L(L(L(top,[92,44,38],k1),[58,66,88],k2),[255,150,40],k3);bot=L(L(L(bot,[38,16,22],k1),[16,20,36],k2),[255,238,170],k3);
  vgrad(mix(top,top,0),mix(bot,bot,0));
  const ca=1-k2;if(ca>.01)clouds(y,ca,k1>.5?'130,66,50':'255,238,212',k1>.5?'86,40,40':'222,150,98',false);
  // lightning at the probe's level
  if(t>10.4&&t<13.8){const f=Math.max(0,1-Math.abs(((t*1.0)%1.3)-.2)/.12);if(f>0){glow(870,760,700,'200,215,255',.5*f);path('M900 420 L840 600 L900 610 L800 820 L860 826 L760 1040','',`rgba(235,240,255,${f})`,9)}}
  if(k2>0&&k3<1){const a=k2*(1-k3);g.globalAlpha=a; // liquid metal
   for(let l=0;l<9;l++){const yy=((l*260-y*.8)%2340+2340)%2340-200;const q=g.createLinearGradient(0,yy-40,0,yy+240);q.addColorStop(0,'rgba(225,235,250,.75)');q.addColorStop(.12,'rgba(120,138,170,.5)');q.addColorStop(1,'rgba(20,26,46,0)');g.fillStyle=q;g.beginPath();g.moveTo(0,yy+240);for(let x=0;x<=W;x+=24)g.lineTo(x,yy+Math.sin(x*.006+t*1.6+l*1.7)*46+Math.sin(x*.015-t*2+l)*16);g.lineTo(W,yy+240);g.fill()}g.globalAlpha=1}
  if(k3>0){glow(540,1900,1500,'255,255,225',.9*k3);const r=rng(3);for(let i=0;i<46;i++){const x=r()*W,z=.5+r(),yy=((r()*2200-t*420*z)%2200+2200)%2200-100;g.globalAlpha=k3*.8;disc(x+Math.sin(t*3+i)*20,yy,3+z*5,'#fff6cf')}g.globalAlpha=1}
  const v=Math.abs(fall(t+.02)-fall(t-.02))/.04;if(v>500)streaks(t,Math.min(300,v*.07),k3>.5?'255,250,220':'255,235,215',.35);
  if(t>9.9&&t<14.6){const oy=lerp(1500,0,io((t-9.8)/.9))-lerp(0,1900,io((t-13.6)/.9));at(735,960+oy+Math.sin(t*1.4)*14,.86,Math.sin(t*1.1)*.06,()=>probe(t))}
  const side=io((t-9.7)/.8)*(1-io((t-13.7)/.8)),burn=k3;
  if(burn>0)glow(CX,860,520,'255,255,235',.8*burn);
  at(lerp(CX,250,side)+Math.sin(t*1.3)*16,lerp(860,920,side)+Math.sin(t*2.1)*14,lerp(1.05,.72,side),.12*Math.sin(t*1.1)+lerp(0,-.25,side)+(t>17.4?(io((t-17.4)/2.8))*TAU:0),()=>astro(t,burn>.4?'#fff3b0':'#ffb648'));
  if(ca>.01)clouds(y*1.1+700,ca*.7,k1>.5?'120,60,46':'255,244,226',k1>.5?'70,32,34':'236,176,124',true);
  g.globalAlpha=cl((t-6.8)/.25)*cl((23.4-t)/.2);const hit=[6.9,10.6,14.7,20.2].filter(h=>t>=h).pop()||99;counter(t,Math.round(d).toLocaleString('en-US')+' km','deep  •  '+Math.round(d*.621371).toLocaleString('en-US')+' mi',hit);g.globalAlpha=1;
  label(t,7,9.75,'YOU LOOK FOR GROUND',"THERE ISN'T ANY",'Jupiter has no solid surface');
  label(t,10.5,13.75,'A NASA PROBE FELL HERE','IT LASTED 58 MINUTES','Then its signal went silent');
  label(t,14.6,17.5,'HYDROGEN TURNS INTO','LIQUID METAL','The pressure: millions of Earth atmospheres');
  pop(t,17.9,19.9,CX,1370,()=>{txt('STILL',0,0,150);txt('FALLING...',0,165,165,{c:YEL})});
  label(t,20.1,23.3,'HOTTER THAN','THE SURFACE OF THE SUN','Near the center: 16,000°C or more');
  if(t<6.95){g.fillStyle=`rgba(255,240,215,${1-(t-6.6)/.35})`;g.fillRect(0,0,W,H)}
  if(t>23.1){g.fillStyle=`rgba(255,253,240,${cl((t-23.1)/.3)})`;g.fillRect(0,0,W,H)}return}
 // finale: pick the next fall
 const u=t-23.4;vgrad('#05030f','#170a26');stars(t,t*2,0);
 pop(t,23.6,31,CX,400,()=>txt('WHERE DO WE',0,0,140));pop(t,23.8,31,CX,560,()=>txt('FALL NEXT?',0,0,160,{c:YEL}));
 const row=[[24.5,790,'SATURN',()=>{const R=92;g.save();g.rotate(-.35);g.strokeStyle='#cdb083';g.lineWidth=22;g.beginPath();g.ellipse(0,0,R*1.85,R*.5,0,Math.PI,TAU);g.stroke();const q=g.createLinearGradient(0,-R,0,R);['#f0dcae','#d9b679','#f3e3bd','#c99f62','#e6cc97'].forEach((c,i)=>q.addColorStop(i/4,c));disc(0,0,R,q);const s=g.createRadialGradient(-35,-40,10,0,0,R*1.05);s.addColorStop(0,'rgba(0,0,0,0)');s.addColorStop(1,'rgba(20,5,20,.75)');disc(0,0,R,s);g.strokeStyle='#e8d0a4';g.beginPath();g.ellipse(0,0,R*1.85,R*.5,0,0,Math.PI);g.stroke();g.strokeStyle='rgba(90,60,40,.6)';g.lineWidth=4;g.beginPath();g.ellipse(0,0,R*1.85,R*.5,0,0,Math.PI);g.stroke();g.restore()}],
 [25.1,1070,'THE SUN',()=>{glow(0,0,260,'255,160,40',.9);const q=g.createRadialGradient(-20,-20,10,0,0,105);q.addColorStop(0,'#fffbd6');q.addColorStop(.6,'#ffc53a');q.addColorStop(1,'#ff7a1c');disc(0,0,105,q)}],
 [25.7,1350,'A BLACK HOLE',()=>{glow(0,0,250,'255,130,50',.55);g.save();g.rotate(-.2);g.strokeStyle='#ff9a3c';g.lineWidth=26;g.beginPath();g.ellipse(0,0,165,42,0,0,TAU);g.stroke();disc(0,0,92,'#ffd9a0');disc(0,0,82,'#000');g.strokeStyle='#fff0cf';g.lineWidth=15;g.beginPath();g.ellipse(0,6,165,40,0,.1,Math.PI-.1);g.stroke();g.restore()}]];
 for(const[a,yy,n,f]of row)pop(t,a,31,CX,yy,()=>{g.save();g.translate(-240,-10);f();g.restore();txt(n,-20,35,104,{al:'left',max:460})});
 pop(t,26.5,31,CX,1530,()=>txt('Tell me in the comments',0,0,54,{f:'Inter',w:800}));
 if(u<.35){g.fillStyle=`rgba(255,253,240,${1-u/.35})`;g.fillRect(0,0,W,H)}}
