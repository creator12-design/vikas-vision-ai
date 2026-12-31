import json,os,re,shutil,subprocess,hashlib
from backend.core import ROOT,OUT,uid
from video_engine.media import FF,dimensions
from cartoon.plan import plan,pick,roles
from cartoon.audio import prepare

def character(name,p):
    hint=next((x for x in re.split(r'[,\n.!।]',p.prompt+" "+p.characters) if name.lower() in x.lower()),name)
    role=pick(roles,name) or pick(roles,hint)
    number=int(hashlib.sha256((str(p.seed)+name).encode()).hexdigest()[:8],16)
    animal=role in ('goat','buffalo','dog','cat','rabbit')
    skin={'buffalo':0x3f344f,'dog':0xc57c39,'goat':0xf6d5ad,'rabbit':0xf4e1dd,'cat':0xef8c41}.get(role,[0xd28452,0x9f5135,0xbb603b,0xe29d64][number%4])
    shirt=pick({0xd33d41:"red|लाल",0x1b79c2:"blue|नीला",0xf9bb3b:"yellow|पीला",0x188566:"green|हरा",0xfdf2df:"white|सफेद"},hint,[0x097f89,0x864bc2,0xea5c35,0x3262bd,0xf69f32][number%5])
    return dict(animal=animal,ears=role,skin=skin,hair=[0x23192d,0x381f26,0x572e1c][number%3],shirt=shirt,
      longHair=bool(re.search("girl|woman|tara|meera|rani|priya|लड़की",name+" "+hint,re.I)),
      hat=0xde432c if role=="farmer" or re.search("turban|पगड़ी",hint,re.I) else 0,
      glasses=bool(re.search("glasses|shades|चश्म",hint,re.I)),chain=bool(re.search("chain|हार",hint,re.I)),
      size=.87 if animal else .93+(number%5)*.026)

def generate(p,tmp,progress):
    cast=plan(p)
    tracks=prepare(p,tmp,cast,progress)
    shots=[]
    start=0
    for i,s in enumerate(p.scenes):
        if not s.source:
            shots.append(dict(index=i,seconds=s.seconds,start=start,primary=cast.index(s.actor),action=s.action,
              emotion=s.emotion,environment=s.environment,camera=s.camera,
              night=bool(re.search(r"\bnight\b|रात|dark",s.prompt+" "+p.light,re.I)),
              rain=bool(re.search(r"rain|बारिश|baarish",s.prompt,re.I)),
              lines=[tracks[i,j] for j in range(len(s.dialogue))]))
        start+=s.seconds
    if not shots:return
    node=shutil.which("node") or str(ROOT/'node-v22.16.0-win-x64/node.exe')
    if not os.path.isfile(node):raise RuntimeError("Install Node 22 and run npm ci for 3D cartoons.")
    w,h=dimensions(p.ratio,p.native)
    data=dict(w=w,h=h,fps=p.fps,styles=[character(x,p) for x in cast],genre=p.genre,shots=shots,seed=p.seed,
              tea=bool(re.search(r"चाय|\btea\b",p.prompt,re.I)))
    path=tmp/'shots.json'
    path.write_text(json.dumps(data),encoding='utf8')
    count=sum(s['seconds']*p.fps for s in shots);done=0
    progress(13,'Starting local 3D renderer')
    with (tmp/'log').open('w+b') as log:
        renderer=subprocess.Popen([node,'cartoon/render.mjs',str(path)],cwd=ROOT,stdout=subprocess.PIPE,stderr=log)
        try:
            for shot in shots:
                name=uid()+'.mp4'
                enc=subprocess.Popen([FF,'-loglevel','error','-f','image2pipe','-framerate',str(p.fps),'-c:v','mjpeg','-i','pipe:0','-c:v','libx264','-preset','veryfast','-pix_fmt','yuv420p','-crf','16',str(OUT/name)],stdin=subprocess.PIPE,stderr=log)
                try:
                    for _ in range(shot['seconds']*p.fps):
                        size=int.from_bytes(renderer.stdout.read(4),'little')
                        if not 0<size<16000000:
                            log.seek(0)
                            raise RuntimeError('3D renderer stopped. '+log.read().decode(errors='replace')[:450])
                        enc.stdin.write(renderer.stdout.read(size))
                        done+=1
                        if done%4==0:progress(14+60*done/count,f'3D frame {done}/{count}')
                    enc.stdin.close()
                    if enc.wait(timeout=60):raise RuntimeError('Cartoon encoding failed')
                    p.scenes[shot['index']].source=name
                finally:
                    if enc.poll() is None:enc.kill();enc.wait()
            if renderer.wait(timeout=35):raise RuntimeError('3D renderer failed to finish')
        finally:
            renderer.stdout.close()
            if renderer.poll() is None:renderer.kill();renderer.wait()
