import sys;sys.path.insert(0,'kit')
from sfx import Sound
import numpy as np
s=Sound(31.6,seed=51)
C=[3.3,7.5,11.5,15.6,19.4,23.2,28]
# playful off-beat marimba; each pair of eyes has its own key, half speed for the fly, nearly still for the snake
s.chords([(0,3.3,48),(3.3,7.5,53),(7.5,11.5,57),(11.5,15.6,50),(15.6,19.4,55)],minor=False,g=.5)
late=[(19.4,23.2,45)];s.chords(late,minor=True,g=.6);s.chords([(23.2,28,52),(28,31.6,48)],minor=False,g=.55)
s.secs=[(0,3.3,48),(3.3,7.5,53),(7.5,11.5,57),(11.5,15.6,50),(15.6,19.4,55),(19.4,23.2,45),(23.2,28,52),(28,31.6,48)]
P=(0,7,4,12,9,7,16,12,4,7)
s.pulse(0,11.4,bt=.2,pat=P,g=1.2);s.pulse(11.5,12.4,bt=.1,pat=P,g=1.2);s.pulse(12.5,15.5,bt=.42,pat=P,g=1.4);s.pulse(15.7,19.3,bt=.2,pat=(0,12,7,16,12,19),g=1.2);s.pulse(20.2,23.1,bt=.4,pat=(0,3,7,3),g=.9);s.pulse(23.4,31.2,bt=.2,pat=P,g=1.2)
for c in C:s.whoosh(c-.18,c+.22,.55);s.boom(c+.08,.35)
s.whoosh(4.2,5.4,.4);s.ping(4.9,620,.1)
def buzz(a,b,f,g):
    k=s.k(b-a);s.add(sum(np.sin(2*np.pi*f*j*k+2*np.sin(2*np.pi*5*k))/j for j in(1,2,3))*np.clip(k/.3,0,1)*np.clip((b-a-k)/.3,0,1),a,g,.3)
buzz(7.6,11.3,215,.035);s.riser(8.4,9.5,.04);s.ping(9.3,1320,.12)
s.whoosh(11.8,12.1,.9);s.boom(12.02,.7);s.whoosh(12.5,15.4,.5);buzz(12.6,15.4,90,.03)
s.wind(15.6,19.2,.25);s.whoosh(16.2,17.9,.5);s.ping(17.9,1480,.14)
for i in range(4):s.boom(20.3+i*.7,.3);s.boom(20.5+i*.7,.2)
s.riser(19.9,21,.04)
for i in range(14):k=s.k(.25);s.add(np.sin(2*np.pi*(700+i*60)*k)*np.exp(-k*16),23.95+i*.05,.07,(-1)**i*.6)
s.ping(25.4,1760,.13);s.ping(26.3,2093,.08)
for i in range(6):k=s.k(.3);s.add(np.sin(2*np.pi*(440*2**([0,4,7,12,16,19][i]/12))*k)*np.exp(-k*10),28.35+i*.16,.14)
s.save('build/animal_eyes.wav')
