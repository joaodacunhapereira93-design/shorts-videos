// Shared drawing helpers. Each video is src/<slug>.js, which defines DUR (seconds) and draw(t).
const c=document.getElementById('c'),g=c.getContext('2d'),W=1080,H=1920,TAU=Math.PI*2,CX=500,YEL='#ffd23f';
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),io=x=>{x=cl(x);return x*x*x*(x*(6*x-15)+10)},lerp=(a,b,k)=>a+(b-a)*k;
const back=x=>{x=cl(x);return 1+2.4*Math.pow(x-1,3)+1.4*Math.pow(x-1,2)};
function rng(s){return()=>{s=(s*16807)%2147483647;return s/2147483647}}
g.lineCap=g.lineJoin='round';
function glow(x,y,r,rgb,a){const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(${rgb},${a})`);q.addColorStop(.35,`rgba(${rgb},${a*.35})`);q.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)}
function vgrad(a,b,y0=0,y1=H){const q=g.createLinearGradient(0,y0,0,y1);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(0,y0,W,y1-y0)}
const path=(d,f,s,lw)=>{const p=new Path2D(d);if(f){g.fillStyle=f;g.fill(p)}if(s){g.strokeStyle=s;g.lineWidth=lw||4;g.stroke(p)}};
const disc=(x,y,r,f)=>{g.fillStyle=f;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()};
const at=(x,y,s,r,f)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);f();g.restore()};
function txt(s,x,y,size,o={}){g.font=`${o.w||400} ${size}px ${o.f||'Anton'}`;g.textAlign=o.al||'center';g.textBaseline='alphabetic';if(o.max){const w=g.measureText(s).width;if(w>o.max){size*=o.max/w;g.font=`${o.w||400} ${size}px ${o.f||'Anton'}`}}if(o.sh!==0){g.strokeStyle=o.sc||'rgba(0,6,16,.82)';g.lineWidth=size*(o.lw||(o.f?.2:.12));g.strokeText(s,x,y)}g.fillStyle=o.c||'#fff';g.fillText(s,x,y)}
function pop(t,t0,t1,x,y,f){const a=cl((t-t0)/.16)*cl((t1-t)/.2);if(a<=0)return;const s=lerp(.8,1,back((t-t0)/.32));g.save();g.globalAlpha=a;g.translate(x,y);g.scale(s,s);f();g.restore()}
// Two big lines plus an optional small one, inside the area that YouTube's buttons leave free.
function label(t,a,b,l1,l2,l3,y=1330){pop(t,a,b,CX,y,()=>{txt(l1,0,0,96,{max:860});txt(l2,0,112,96,{c:YEL,max:860})});if(l3)pop(t,a+.5,b,CX,y+205,()=>txt(l3,0,0,44,{f:'Inter',w:700,c:'#e6f2f8',max:860}))}
function counter(t,big,small,hit){const k=t>=hit&&t<hit+.35?1+.12*(1-(t-hit)/.35):1;g.save();g.translate(CX,360);g.scale(k,k);txt(big,0,0,165,{max:860});if(small)txt(small,0,78,52,{f:'Inter',w:800,c:'#ffe9b8'});g.restore()}
const STARS=(()=>{const r=rng(42);return Array.from({length:190},()=>[r()*W,r()*H,r()*2.4+.6,r()*TAU])})();
function stars(t,dx=0,dy=0){for(const s of STARS){g.globalAlpha=.35+.6*Math.abs(Math.sin(t*1.2+s[3]));disc(((s[0]+dx*s[2])%W+W)%W,((s[1]+dy*s[2])%H+H)%H,s[2],'#fff')}g.globalAlpha=1}
