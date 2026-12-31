"""Synthesised sound: s=Sound(31); s.chords([(start,end,midi),...]); s.pulse(...); s.boom(t); s.ping(t); s.whoosh(a,b); s.riser(a,b); s.rumble(a,b); s.save('build/x.wav')"""
import numpy as np
from scipy.signal import butter,sosfilt
from scipy.io import wavfile
sr=44100
def lp(x,f):return sosfilt(butter(2,f,'low',fs=sr,output='sos'),x)
def bp(x,a,b):return sosfilt(butter(2,[a,b],'band',fs=sr,output='sos'),x)
hz=lambda m:440*2**((m-69)/12)
class Sound:
    def __init__(s,D,seed=3):s.D=D;s.n=int(sr*D);s.b=np.zeros((s.n,2));s.r=np.random.RandomState(seed)
    def add(s,x,t0,g=1,pan=0):
        i=int(max(0,t0)*sr);x=x[:max(0,s.n-i)];s.b[i:i+len(x),0]+=x*g*(1-max(0,pan));s.b[i:i+len(x),1]+=x*g*(1+min(0,pan))
    def k(s,d):return np.arange(int(d*sr))/sr
    def chords(s,secs,minor=True,g=1):
        s.secs=secs
        for a,b,m in secs:
            k=s.k(b-a+1.2);e=np.clip(k/.6,0,1)*np.clip((b-a+1.2-k)/1.2,0,1)
            for iv,v in((0,.5),(7,.3),(12,.28),(15 if minor else 16,.16),(-12,.35)):
                for dt,p in((-.004,-.4),(.004,.4)):
                    ph=2*np.pi*hz(m+iv)*(1+dt)*k;s.add((np.sin(ph)+.4*np.sin(2*ph)+.2*np.sin(3*ph+.6*np.sin(k*1.3)))*e*v*.11*g,a,1,p)
    def pulse(s,a,b,bt=.25,pat=(0,7,12,15,12,7,3,7),kick=True,g=1):
        i=0
        while a+i*bt<b:
            T=a+i*bt;m=[x for x in s.secs if x[0]<=T+.001][-1][2]+24+pat[i%len(pat)];k=s.k(.5)
            s.add(np.sin(2*np.pi*hz(m)*k)*np.exp(-k*11)*np.clip(k/.004,0,1),T,.055*g,.5*(-1)**i)
            if kick and i%2==0:k=s.k(.3);s.add(np.sin(2*np.pi*(48*k+2*(1-np.exp(-k*30))))*np.exp(-k*14),T,.38*g)
            i+=1
    def boom(s,T,g=.6):k=s.k(1.8);s.add(np.sin(2*np.pi*(38*k+3.2*(1-np.exp(-k*18))))*np.exp(-k*2.6),T,g);s.add(lp(s.r.randn(len(k)),500)*np.exp(-k*9),T,g*.9)
    def ping(s,T,f=1150,g=.16):
        for j in range(4):k=s.k(1.1);s.add(np.sin(2*np.pi*f*k)*np.exp(-k*6)*np.clip(k/.005,0,1),T+j*.33,g*.42**j,(-.6,.6)[j%2])
    def whoosh(s,a,b,g=.5):
        m=int((b-a)*sr);k=np.linspace(0,1,m);x=s.r.randn(m);e=np.sin(np.pi*k)**2;s.add(bp(x,250,1100)*e,a,g);s.add(bp(x,1100,3500)*e**3,a,g*.5)
    def wind(s,a,b,g=.2,lo=200,hi=900):k=s.k(b-a);s.add(bp(s.r.randn(len(k)),lo,hi)*(.7+.3*np.sin(2*np.pi*.5*k))*np.clip(k/.5,0,1)*np.clip((b-a-k)/.5,0,1),a,g)
    def riser(s,a,b,g=.06):k=s.k(b-a);r=(k/(b-a))**2.5;s.add(sum(np.sin(2*np.pi*f*k*(1+.03*k)) for f in(233,247,466,494))*r,a,g)
    def rumble(s,a,b,g=.3):k=s.k(b-a);s.add((np.sin(2*np.pi*46*k+5*np.sin(2*np.pi*23*k))+.6*lp(s.r.randn(len(k)),260))*np.sin(np.pi*k/(b-a))**1.5,a,g)
    def save(s,p):
        x=np.tanh(s.b*1.15);t=np.arange(s.n)/sr;x*=np.clip((s.D-t)/.4,0,1)[:,None];x*=.9/np.abs(x).max();wavfile.write(p,sr,(x*32767).astype('int16'))
