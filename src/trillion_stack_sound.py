import sys;sys.path.insert(0,'kit')
from sfx import Sound
import numpy as np
s=Sound(33,seed=29)
# bouncy major groove whose root climbs with the stack
s.chords([(0,3,45),(3,6.2,48),(6.2,9.6,50),(9.6,13,52),(13,16.4,53),(16.4,20.1,55),(20.1,23.2,60),(23.2,27.2,53),(27.2,30.2,55),(30.2,33,48)],minor=False,g=.6)
s.pulse(0,16.4,bt=.17,pat=(0,12,7,12,4,12,7,16),g=1.35);s.pulse(16.9,20,bt=.136,pat=(0,4,7,12,16,19,24,19),g=1.5);s.pulse(20.1,32.6,bt=.17,pat=(0,12,7,12,4,16,12,19),g=1.35)
def flick(t,g=.25):k=s.k(.06);s.add(s.r.randn(len(k))*np.exp(-k*70),t,g,s.r.rand()-.5) # a bill being counted
def coin(t,g=.15):
    for f in(1976,2637):k=s.k(.5);s.add(np.sin(2*np.pi*f*k)*np.exp(-k*9),t+(.07 if f>2000 else 0),g)
def count(a,b,r0=.09,r1=.035):
    t=a
    while t<b:flick(t);t+=r0+(r1-r0)*(t-a)/(b-a)
count(0,2.9);s.riser(1.2,3,.05);s.boom(3,.7)
for a in(6.2,9.6,13):s.whoosh(a,a+.9,.5);count(a+.5,a+1.45);s.boom(a+1.45,.55);coin(a+1.5)
coin(3.2);s.whoosh(16.4,18.7,.7);s.riser(16.9,20.1,.07);count(17.3,20.1,.06,.025);s.boom(20.15,1);coin(20.25,.2);s.ping(20.6,1568,.1)
for i in range(4):k=s.k(.5);s.add(np.sin(2*np.pi*(150-i*8)*k+2*np.sin(2*np.pi*9*k))*np.exp(-k*8),23.5+i*.68,.3*.75**i)
s.boom(23.25,.5);coin(25.7)
count(27.3,29.1,.05,.03);s.boom(29.1,.7);coin(29.15);s.whoosh(30,30.6,.5);s.boom(30.5,.6);coin(30.6,.2);coin(31.1)
s.save('build/trillion_stack.wav')
