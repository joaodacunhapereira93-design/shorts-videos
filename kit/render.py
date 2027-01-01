"""python3 kit/render.py still <slug> 1 4.5 9     -> build/<slug>_sheet.jpg (look at it before filming)
python3 kit/render.py film <slug>            -> <slug>.mp4 (needs build/<slug>.wav, made by src/<slug>_sound.py; uses build/<slug>_voiced.wav from kit/voice.py when there is one)"""
import sys,subprocess,os,json
from concurrent.futures import ProcessPoolExecutor
from playwright.sync_api import sync_playwright
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));B=R+'/build';os.makedirs(B,exist_ok=True)
def page(p,slug):
    h=f'{B}/{slug}.html'
    open(h+str(os.getpid())+'.html','w').write(f"<meta charset=utf-8><body style='margin:0;background:#000'><canvas id=c width=1080 height=1920 style='display:block'></canvas><script src='{R}/kit/kit.js'></script><script src='{R}/src/{slug}.js'></script><script>Promise.all([document.fonts.load('100px Anton'),document.fonts.load('800 50px Inter')]).then(()=>{{draw(0);window.ready=1}})</script>")
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files']);pg=b.new_page(viewport={'width':1080,'height':1920})
    pg.on('pageerror',lambda e:print('PAGE ERROR',e));pg.goto('file://'+h+str(os.getpid())+'.html');pg.wait_for_function('window.ready===1',timeout=15000);return b,pg
def seg(a):
    slug,i,f0,f1=a;out=f'{B}/{slug}_{i}.mp4';tmp=f'{B}/{slug}_{i}.tmp.mp4'
    with sync_playwright() as p:
        b,pg=page(p,slug)
        ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-vf','scale=in_range=pc:out_range=tv,format=yuv420p','-c:v','libx264','-crf','18','-preset','veryfast','-threads','1',tmp],stdin=subprocess.PIPE)
        for k in range(f0,f1): pg.evaluate(f'draw({k/30})');ff.stdin.write(pg.screenshot(type='jpeg',quality=92))
        ff.stdin.close();assert ff.wait()==0;os.rename(tmp,out);b.close()
    return out
if __name__=='__main__':
    mode,slug=sys.argv[1:3]
    if mode=='still':
        ts=sys.argv[3:]
        with sync_playwright() as p:
            b,pg=page(p,slug)
            for i,t in enumerate(ts): pg.evaluate(f'draw({t})');pg.screenshot(path=f'{B}/s{i}.jpg',type='jpeg',quality=90)
            b.close()
        n=len(ts);c=min(n,5);subprocess.run(['ffmpeg','-y','-loglevel','error','-start_number','0','-i',f'{B}/s%d.jpg','-vf',f'scale=400:-1,tile={c}x{-(-n//c)}:nb_frames={n}','-frames:v','1',f'{B}/{slug}_sheet.jpg'],check=True)
    else:
        with sync_playwright() as p: b,pg=page(p,slug);D=pg.evaluate('DUR');b.close()
        N=round(D*30);m=N//2
        with ProcessPoolExecutor(2) as ex: parts=list(ex.map(seg,[(slug,0,0,m),(slug,1,m,N)]))
        open(f'{B}/l.txt','w').write(''.join(f"file '{x}'\n" for x in parts))
        subprocess.run(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',f'{B}/l.txt','-c','copy',f'{B}/v.mp4'],check=True)
        mus,voi=f'{B}/{slug}.wav',f'{B}/{slug}_voiced.wav';v=os.path.exists(voi) and os.path.getmtime(voi)>=os.path.getmtime(mus)
        print('AUDIO:','voice + music' if v else 'MUSIC ONLY, no voice') # the voiced file is already mastered by kit/voice.py
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'{B}/v.mp4','-i',voi if v else mus,'-map','0:v','-map','1:a','-c:v','copy',*([] if v else ['-af','loudnorm=I=-14:TP=-1.5']),'-ar','48000','-c:a','aac','-b:a','192k','-t',str(D),'-movflags','+faststart',f'{R}/{slug}.mp4'],check=True)
        subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'{R}/{slug}.mp4','-vf','fps=1,scale=216:-1,tile=11x4','-frames:v','1',f'{B}/{slug}_film.jpg'],check=True)
        print(subprocess.run(['ffprobe','-v','error','-show_entries','stream=codec_name,width,height,duration','-of','csv',f'{R}/{slug}.mp4'],capture_output=True,text=True).stdout)
