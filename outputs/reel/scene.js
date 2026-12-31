import * as T from './three.module.js'
const scene=new T.Scene(),cam=new T.PerspectiveCamera(30,9/16,.1,80)
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true})
renderer.setSize(720,1280)
const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1920
const ctx=canvas.getContext('2d')
const {sin,cos,PI}=Math, clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>.5-.5*cos(PI*clamp(x))
const group=(p,x=0,y=0,z=0)=>{let a=new T.Group();p.add(a);a.position.set(x,y,z);return a}
let mats={},sphere=new T.SphereGeometry(1,28,18),cube=new T.BoxGeometry()
function mesh(p,g,c,x,y,z,a=1,b=1,d=1){
 const material=mats[c]??=new T.MeshStandardMaterial({color:c,roughness:c===gold?.24:.65,metalness:c===gold?.32:0})
 const m=new T.Mesh(g,material);p.add(m);m.position.set(x,y,z);m.scale.set(a,b,d);return m
}
const ball=(p,c,x,y,z,a,b=a,d=a)=>mesh(p,sphere,c,x,y,z,a,b,d)
const box=(p,c,x,y,z,a,b,d)=>mesh(p,cube,c,x,y,z,a,b,d)
function curve(p,c,r,points){return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a))),18,r,8),c,0,0,0)}
function ring(p,c,x,y,z,r,t){return mesh(p,new T.TorusGeometry(r,t,10,36),c,x,y,z)}
const gold=0xffae19,ink=0x181225,white=0xfff4df,skin=0xc55b31,hide=0x28253a,muzzle=0x925664,rose=0xff7460,red=0xe02628
scene.background=new T.Color(0x77dbe8)
scene.add(new T.HemisphereLight(0xfff8ed,0xffbf9a,1.53))
for(let [x,y,z,c,k] of [[-4,7,5,0xffe9c7,2.05],[4,5,-4,0xffd679,3.3],[4,1,3,0x93caff,.78]]){
 let l=new T.DirectionalLight(c,k);l.position.set(x,y,z);scene.add(l)
}
let key=77
function rand(){key=key*16807%2147483647;return key/2147483647}
box(scene,0xe8944b,0,-.1,0,60,.2,60)
box(scene,0x7abc54,0,1,-10,44,2,1)
for(let j=0;j<25;j++)ball(scene,j%2?0x74aa44:0x4c993d,rand()*24-12,2+rand()*2,-10-rand(),1.45,1.25,1)
for(let j=0;j<16;j++)ball(scene,0xfff6df,rand()*30-15,5+rand()*3,-14,1.8,.5,1)
for(let x of [-5,-2.9,0,3,5]){
 box(scene,0x84381f,x,2.6,-3,.24,5.4,.25)
 for(let y of [.35,3.92,4.08])box(scene,0xffb038,x,y,-3,.28,.09,.29)
}
for(let y of [.53,1.25,4.55])box(scene,0x9c4a24,0,y,-3,18,.18,.2)
for(let i=-32;i<=32;i++)box(scene,i%2?0xb25223:0xa4411d,i*.22,5.32,-2.7,.23,.32,4).rotation.x=-.32
for(let i=-20;i<=20;i++){
 let x=i*.31,y=4.28-.43*cos(x*2.1)
 ball(scene,i%2?0xff9c02:0xff4d08,x,y,-2.8,.18,.16,.16)
 if(i%3===0)mesh(scene,new T.ConeGeometry(.2,.4,3),[0x08aa99,red,0xffbe13][Math.abs(i/3)%3],x,y-.31,-2.8).rotation.z=PI
}
for(let x of [-4,4]){
 box(scene,0xffb561,x,2,-4,2.8,4,.3)
 box(scene,0x067f84,x,1.27,-3.8,1.1,2.6,.15)
 for(let y of [.22,.45,3.66])box(scene,0xfc6142,x,y,-3.8,2.8,.1,.1)
}
function shadow(x,z,a,b){
 for(let i=0;i<5;i++){
 const sh=ball(scene,0x71351d,x,.008+i*.003,z,a*(1-i*.12),.005,b*(1-i*.12))
 sh.material=sh.material.clone();sh.material.transparent=true;sh.material.opacity=.13
 }}
shadow(-1.38,0,1.4,.84);shadow(1.15,0,1,.64)
for(let [x,y,z] of [[-3,.5,-1.8],[2.42,.36,.12],[2.98,.45,-1],[2.87,1.04,-1]]){
 ball(scene,0xe5961a,x,y,z,1.03,.58,.64)
 for(let i=0;i<74;i++){
 const h=rand()*PI,a=rand()*PI*2
 box(scene,[0xf9be29,0xffdf61,0xe68c15][i%3],x+cos(h)*cos(a),y+sin(h)*.55,z+sin(a)*.6*cos(h),.043,.43,.034).rotation.z=rand()*2-1
 }}
function glasses(p,rim){
 const g=group(p,0,.09,.585)
 for(let d of [-1,1]){
   ball(g,rim,d*.307,0,0,.326,.262,.072)
   ball(g,0x101329,d*.307,0,.039,.29,.226,.066)
   for(let a of [0,.08])ball(g,0x768eaa,d*.307-.105+a,.049,.101,.016,.106-a*.4,.007).rotation.z=-.56
 }
 box(g,rim,0,.04,0,1.26,.066,.065);return g
}
function mouth(p,y,z){
 const g=group(p,0,y,z)
 ball(g,0x340f23,0,0,0,.187,.114,.036)
 ball(g,0xff6674,0,-.053,.022,.111,.044,.017)
 ball(g,white,0,.061,.023,.142,.035,.016)
 return g
}
function animal(goat){
 const root=group(scene,goat?0:-1.37,0,goat?1.13:0),c=goat?0xffe3af:hide
 const torso=group(root,0,1.38,0)
 ball(torso,c,0,0,-.15,.84,.99,.76)
 for(let d of [-1,1]){
   ball(root,c,d*.42,.54,0,.245,.57,.24)
   ball(root,ink,d*.42,.17,.063,.26,.18,.32)
   ball(torso,c,d*.77,-.1,0,.21,.55,.28).rotation.z=d*.28
   ball(torso,ink,d*.9,-.47,.09,.22,.22,.26)
 }
 const head=group(torso,0,1.19,.12)
 ball(head,c,0,0,0,.8,.765,.64)
 for(let d of [-1,1]){
   ball(head,c,d*.81,-.014,0,.36,.16,.143).rotation.z=d*(goat?-.84:.19)
   ball(head,rose,d*.86,-.023,.08,.236,.084,.086).rotation.z=d*(goat?-.84:.19)
   if(goat)mesh(head,new T.ConeGeometry(.13,.56,16),0xae7042,d*.39,.775,0).rotation.z=-d*.29
   else {
     curve(head,0x534252,.13,[[d*.52,.35,0],[d*.85,.52,0],[d*.98,.78,0],[d*.88,.98,0]])
     mesh(head,new T.ConeGeometry(.134,.32,18),0xffcc84,d*.8,1.08,0).rotation.z=d*.71
   }
   ball(head,white,d*.29,.09,.53,.187,.205,.106)
   ball(head,ink,d*.29,.09,.628,.11,.137,.042)
   ball(head,white,d*.29-.026,.145,.67,.038)
   ball(head,c,d*.13,.65,.31,.22,.19,.16)
 }
 const shades=glasses(head,goat?red:gold)
 const snout=goat?0xffb582:muzzle
 ball(head,snout,0,-.293,.56,.582,.36,.327)
 for(let d of [-1,1])ball(head,0x451f2d,d*.194,-.226,.859,.071,.052,.024).rotation.z=-d*.4
 let lips=mouth(head,-.422,.869)
 if(!goat)ring(head,gold,0,-.274,.903,.064,.017)
 for(let i=0;i<21;i++){
 const x=(i-10)/15
 ring(torso,gold,x,.12+x*x*1.17,.65-.56*x*x,.064,.026).rotation.y=i%2?.85:0
 }
 ball(torso,gold,0,.005,.665,.148,.17,.048)
 ring(torso,0xffdb52,0,.01,.709,.11,.014)
 return {root,head,torso,lips,shades}
}
const b=animal(false),g=animal(true)
g.root.scale.setScalar(.585)
const phone=group(b.torso,-.85,.33,.88)
ball(phone,hide,0,-.29,-.14,.19,.38,.19)
box(phone,0x352745,0,.15,0,.397,.724,.105)
box(phone,0x107b83,0,.15,.053,.365,.69,.046)
for(let y of [.32,.428])ball(phone,ink,-.1,y,.086,.048,.048,.022)
ball(phone,gold,.02,.15,.079,.061,.062,.009)
ball(phone,hide,-.155,-.076,.08,.106,.122,.09)
const hand=group(b.torso,.83,.46,.85)
ball(hand,hide,0,0,0,.18,.39,.16)
ball(hand,ink,0,.29,0,.202,.185,.16)
const man=group(scene,1.05,0,0)
const body=group(man,0,1.6,0)
for(let d of [-1,1]){
 ball(man,white,d*.2,.66,0,.24,.61,.26)
 ball(man,0x673524,d*.2,.14,.09,.186,.135,.31)
}
mesh(body,new T.CylinderGeometry(.38,.52,1.28,26),white,0,-.03,0)
ball(body,white,0,.51,0,.49,.224,.39)
const arms=[]
for(let d of [-1,1]){
 const arm=group(body,d*.408,.48,0);arms.push(arm)
 ball(arm,white,0,-.35,0,.165,.45,.19)
 ball(arm,skin,0,-.83,0,.113,.278,.125)
 ball(arm,skin,0,-1.02,.035,.145,.176,.127)
 ball(arm,skin,-d*.11,-.98,.07,.07,.105,.079)
}
box(body,red,-.305,.024,.412,.21,1.23,.072)
for(let y of [.55,-.43,-.5])box(body,gold,-.305,y,.455,.212,.031,.018)
for(let y of [.37,.21,.05])ball(body,0xbd7c3b,0,y,.446,.035)
const face=group(body,0,1.2,.01)
ball(face,skin,0,0,0,.622,.71,.55)
const eyes=[],brows=[]
for(let d of [-1,1]){
 ball(face,skin,d*.612,-.052,0,.148,.195,.12)
 ball(face,0x91391d,d*.63,-.052,.086,.076,.11,.053)
 const eye=group(face,d*.228,.049,.501);eyes.push(eye)
 ball(eye,white,0,0,0,.172,.205,.093)
 ball(eye,0x4f2116,-.036,0,.079,.098,.128,.045)
 ball(eye,ink,-.036,0,.114,.066,.084,.024)
 ball(eye,white,-.066,.043,.14,.032)
 brows.push(ball(face,ink,d*.245,.292,.495,.182,.046,.05))
 curve(face,ink,.068,[[0,-.174,.641],[d*.155,-.219,.627],[d*.302,-.241,.56],[d*.416,-.147,.439]])
}
ball(face,0xe47343,0,-.113,.613,.152,.14,.129)
const lips=mouth(face,-.365,.494)
ball(face,red,0,.264,.531,.033,.074,.014)
ball(face,white,0,.6,-.04,.742,.418,.62)
for(let j=0;j<4;j++){
 const band=ring(face,j%2?0xffe7bc:white,0,.475+j*.084,0,.636-j*.022,.111)
 band.rotation.x=PI/2;band.rotation.y=(j%2?-.2:.18)
}
ball(face,white,.55,.796,.211,.156,.376,.162).rotation.z=-.55
ball(face,white,.643,.059,-.209,.14,.584,.144)
const captions=[['मालिक!','आईफ़ोन दिला दे!'],['पहले दूध','तो दे!'],['दूध नहीं,','कंटेंट देती हूँ!'],['मालिक,','मेरा लैपटॉप?'],['हे भगवान!','']]
window.draw=i=>{
 const t=i/24,k=Math.floor(t/2),u=t%2,amp=window.env[i],fall=ease((t-8.55)/.68)
 const laugh=t>9.1?Math.abs(sin(t*22)):0
 b.root.rotation.y=.18
 b.torso.position.y=1.38+.032*sin(7*t)+.084*laugh
 b.head.rotation.set(.035*sin(t*10)+.065*amp,.24*sin(t*3)+.2*(k===1),-.09+.09*sin(t*6)+laugh*.14)
 phone.rotation.z=.14+(k===0?.31*sin(29*t):.06*sin(t*4))
 phone.position.y=.45+(k===0?.138*sin(t*28):.03*sin(t*6))
 const adjust=ease((t-4)/.37)-ease((t-4.7)/.45)
 hand.position.set(.886-adjust*.31,.08+adjust*.94,.631+.21*adjust)
 hand.rotation.z=-.24+.6*adjust
 b.shades.position.y=.09+.218*adjust
 b.shades.rotation.z=-.08*adjust
 b.lips.scale.y=.15+((k===0||k===2)?amp*1.33:0)+laugh
 g.root.position.x=3.5*(1-ease((t-5.88)/.55))-.07
 g.root.position.y=Math.abs(sin(t*13))*(t<6.55?.21:.018)+laugh*.113
 g.head.rotation.set(.11*sin(t*7),.27+.15*sin(t*8),.1*sin(t*5))
 g.lips.scale.y=.18+(k===3?amp*1.36:0)+laugh
 const shocked=k===1||k===4||t>6.7
 man.rotation.z=-1.21*fall
 man.position.set(1.05-1.66*fall,.19*fall,1.56*fall)
 body.rotation.y=-.29+.17*sin(t*3)
 face.rotation.z=.09+.107*sin(t*5)+.14*amp
 face.rotation.x=(k===3?.33:0)-.15*amp
 face.position.y=1.2+.038*sin(t*9)+.055*amp
 eyes.forEach((eye,j)=>{
 eye.scale.y=fall>.6?.085:(shocked?1.18:.81)
 brows[j].position.y=shocked?.348:.268
 brows[j].rotation.z=(j?1:-1)*(shocked?-.24:.32)
 arms[j].rotation.z=(j?1:-1)*(.27+(k===1?ease(u*4)*1.36:k===4?2.02:.13)+.16*sin(t*9))
 arms[j].rotation.x=-.28
 })
 lips.scale.y=.12+(shocked?.48:0)+((k===1||k===4)?1.2*amp:0)
 const shot=[[-1.29,2.24,4.62],[1,2.4,4.29],[-1.34,2.38,4.27],[.04,1.58,3.31],[1,2.36,4.92]][k]
 let wide=ease((t-8.37)/.74),z=shot[2]+.54*(1-ease(u*3))+.075*sin(5*t)
 let x=shot[0]*(1-wide)+.29*wide,y=shot[1]*(1-wide)+1.25*wide
 cam.position.set(x,y+.12,(z*(1-wide)+10.23*wide)/.536+(k===3?1.18:0))
 cam.lookAt(x,y,0)
 renderer.render(scene,cam)
 ctx.drawImage(renderer.domElement,0,0,1080,1920)
 const grad=ctx.createLinearGradient(0,1220,0,1920)
 grad.addColorStop(0,'#180b2700');grad.addColorStop(1,'#180b27b5')
 ctx.fillStyle=grad;ctx.fillRect(0,1220,1080,700)
 ctx.textAlign='center';ctx.lineJoin='round';ctx.lineWidth=21;ctx.font='bold 104px "Nirmala UI"'
 let words=t>9.15?['हा हा हा!','']:captions[k]
 words.forEach((line,j)=>{
 const yy=1460+j*148+25*(1-ease(u*8))
 ctx.strokeStyle='#20132d';ctx.fillStyle=j||k===4?'#ffdc35':'#fff9ec'
 ctx.strokeText(line,540,yy,960);ctx.fillText(line,540,yy,960)
 })
 return canvas.toDataURL('image/jpeg',.94)
}
