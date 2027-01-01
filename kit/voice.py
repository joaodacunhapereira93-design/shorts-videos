"""Free AI narration (Kokoro-82M, Apache-2.0, commercial use allowed).
python3 kit/voice.py <slug> [voice]
Needs build/<slug>.wav (music, from src/<slug>_sound.py) and src/<slug>_voice.json: [[start_s, "text"], ...].
Makes build/<slug>_voiced.wav, which kit/render.py uses by itself. The music dips while the voice speaks.
Any failure: exit code 1, "VOICE FAILED: why", and no voiced file, so the film comes out with music only."""
import sys,os,json,subprocess,hashlib,time
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));B=R+'/build'
VOICE='af_heart';HOME=os.path.expanduser('~/.cache/kokoro-shorts');PY=HOME+'/venv/bin/python'
PKG=['kokoro-onnx==0.7.0','soundfile==0.14.0','onnxruntime==1.32.0']
URL='https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/'
FILES={'kokoro-v1.0.onnx':'7d5df8ecf7d4b1878015a32686053fd0eebe2bc377234608764cc0ef3636a6c5','voices-v1.0.bin':'bca610b8308e8d99f32e6fe4197e7ec01679264efed0cac9140fe9c29f1fbf7d'}
DUCK=-13;MAXSPEED=1.3
def sha(p):
    h=hashlib.sha256()
    with open(p,'rb') as f:
        for c in iter(lambda:f.read(1<<20),b''):h.update(c)
    return h.hexdigest()
def setup():
    os.makedirs(HOME,exist_ok=True)
    if subprocess.run([PY,'-c','import kokoro_onnx,soundfile'],capture_output=True).returncode if os.path.exists(PY) else 1:
        subprocess.run([sys.executable,'-m','venv','--clear',HOME+'/venv'],check=True)
        for i in range(3):
            if subprocess.run([PY,'-m','pip','install','-q','--disable-pip-version-check',*PKG]).returncode==0:break
            time.sleep(10)
        else:raise RuntimeError('pip install failed')
    for f,h in FILES.items():
        p=f'{HOME}/{f}'
        if os.path.exists(p) and sha(p)==h:continue
        subprocess.run(['curl','-sSfL','--retry','4','--retry-all-errors','--max-time','400','-o',p,URL+f],check=True)
        if sha(p)!=h:os.remove(p);raise RuntimeError('wrong checksum: '+f)
def ff(*a):return subprocess.run(['ffmpeg','-y','-hide_banner',*a],check=True,capture_output=True,text=True).stderr
def lufs(p):return float(ff('-nostats','-i',p,'-af','ebur128','-f','null','-').rsplit('I:',1)[1].split()[0])
def make(slug,voice):
    import numpy as np,soundfile as sf
    from kokoro_onnx import Kokoro
    lines=json.load(open(f'{R}/src/{slug}_voice.json'));music,sr=sf.read(f'{B}/{slug}.wav',always_2d=True);n=len(music);D=n/sr
    tts=Kokoro(HOME+'/kokoro-v1.0.onnx',HOME+'/voices-v1.0.bin');lang='en-gb' if voice[0]=='b' else 'en-us'
    def say(s,v):
        x,r=tts.create(s,voice=voice,speed=v,lang=lang);x=np.asarray(x).squeeze();on=np.flatnonzero(np.abs(x)>.012*np.abs(x).max())
        if not len(on) or not np.isfinite(x).all():raise RuntimeError('silent line: '+s)
        return x[max(0,on[0]-int(.02*r)):on[-1]+int(.06*r)],r
    talk=np.zeros(n);env=np.zeros(n);t=np.arange(n)/sr
    for i,(a,s) in enumerate(lines):
        room=(lines[i+1][0] if i+1<len(lines) else D-.25)-a-.08;v=1.0;x,r=say(s,v)
        while len(x)/r>room:
            v=round(max(v+.05,v*len(x)/r/room),2)
            if v>MAXSPEED:raise RuntimeError(f'line {i+1} is too long for its {room:.1f} s, shorten it: {s}')
            x,r=say(s,v)
        m=round(len(x)*sr/r);x=np.interp(np.arange(m)*r/sr,np.arange(len(x)),x);e=x[np.abs(x)>.05*np.abs(x).max()];x*=.13/np.sqrt((e**2).mean())
        j=int(a*sr);x=x[:n-j];talk[j:j+len(x)]+=x;b=a+m/sr
        env=np.maximum(env,np.clip((t-a+.15)/.15,0,1)*np.clip((b+.4-t)/.4,0,1))  # down just before, up softly after
        print(f'  {a:5.2f}-{b:5.2f} s  x{v:.2f}  {s}')
    sf.write(f'{B}/_m.wav',music,sr);music*=10**((-17-lufs(f'{B}/_m.wav'))/20)
    low=music*(10**(DUCK*env/20))[:,None];on=env>.99;db=lambda x:10*np.log10((x**2).mean()+1e-12)
    print(f'  voice is {db(talk[on])-db(low[on].mean(1)):.1f} dB above the music (want 9 or more)')
    sf.write(f'{B}/_x.wav',low+talk[:,None],sr,subtype='FLOAT');g=-14-lufs(f'{B}/_x.wav');tmp=f'{B}/_out.wav'
    ff('-i',f'{B}/_x.wav','-af',f'volume={g}dB,aresample=176400,alimiter=limit=0.8:level=false:attack=3:release=60,aresample=48000','-c:a','pcm_s16le',tmp)
    os.replace(tmp,f'{B}/{slug}_voiced.wav');print(f'VOICE OK: {voice}, {lufs(f"{B}/{slug}_voiced.wav")} LUFS')
if __name__=='__main__':
    slug=sys.argv[1];voice=sys.argv[2] if len(sys.argv)>2 else VOICE;out=f'{B}/{slug}_voiced.wav'
    try:
        if os.environ.get('KOKORO_READY')!='1':
            if os.path.exists(out):os.remove(out)
            setup();sys.exit(subprocess.run([PY,os.path.abspath(__file__),slug,voice],env={**os.environ,'KOKORO_READY':'1'},timeout=900).returncode)
        make(slug,voice)
    except Exception as e:print('VOICE FAILED:',e);sys.exit(1)
