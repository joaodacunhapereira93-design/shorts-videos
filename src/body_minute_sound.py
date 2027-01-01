import sys;sys.path.insert(0,'kit')
from sfx import Sound
import numpy as np
s=Sound(32,seed=11)
S=[0,3.3,6.6,9.9,13.2,16.5,19.7,22.9,26.2,28.7]
# bright major plucks over a ticking clock
s.chords(list(zip(S,S[1:]+[32],[48,53,55,48,57,53,52,53,55,48])),minor=False,g=.55)
s.pulse(0,19.7,bt=.206,pat=(0,4,7,12,16,12,7,4),g=1.5);s.pulse(20.9,31.6,bt=.206,pat=(0,7,12,16,19,16,12,7),g=1.5)
def tick(t,f=2400,g=.1):k=s.k(.05);s.add(np.sin(2*np.pi*f*k)*np.exp(-k*110),t,g)
t=0
while t<31.5:
    if not 19.7<t<20.9:tick(t,2400 if round(t/.4125)%2 else 1900)
    t+=.4125
for x in S[1:]:s.whoosh(x-.18,x+.3,.4);s.ping(x+.45,1320,.07)
for i in range(6):
    for d,v in((0,.55),(.14,.35)):k=s.k(.3);s.add(np.sin(2*np.pi*(52*k+1.5*(1-np.exp(-k*30))))*np.exp(-k*15),3.3+i*.5+d,v)
for i in range(5):k=s.k(.25);s.add(np.sin(2*np.pi*(260+i*50)*k*(1+1.2*k))*np.exp(-k*9),7.1+i*.46,.14)
for i in range(3):s.wind(13.2+i*1.1,13.75+i*1.1+.5,.22,400,1600)
for i in range(15):tick(16.65+i*.147,900+i*45,.16)
s.boom(19.8,.5);s.boom(22.05,.3)
s.riser(23,25.2,.05);s.boom(25.15,.7);s.boom(26.6,.5);s.ping(27.1,1568,.13);s.ping(29.2,1046,.12)
for x in(29.6,30.85):tick(x,700,.3)
s.save('build/body_minute.wav')
