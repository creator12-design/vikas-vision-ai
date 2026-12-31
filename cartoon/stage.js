import * as T from './three.module.js'
import {actor,ball,box,soft,mesh,group,smooth,clamp} from './rig.js'
const {sin,cos,PI,min,max}=Math
const {w,h,fps,styles,seed,genre,tea}=window.config
const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
renderer.setSize(w,h)
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h
const ctx=canvas.getContext('2d')
const layer=document.createElement('canvas');layer.width=w;layer.height=h
const paint=layer.getContext('2d')
const scene=new T.Scene(),cam=new T.PerspectiveCamera(32,w/h,.1,70)
const light=new T.DirectionalLight(0xffe4b3,2.28)
light.position.set(-4,8,5);light.castShadow=true
Object.assign(light.shadow.camera,{left:-6,right:6,top:6,bottom:-6,near:.2,far:21})
light.shadow.mapSize.set(1024,1024);light.shadow.normalBias=.016;light.shadow.bias=-.0003
const rim=new T.DirectionalLight(0xffd585,3.1);rim.position.set(3,4,-4)
const fill=new T.HemisphereLight(0xfff8ef,0xffd5bd,1.73)
scene.add(light,rim,fill)
let randSeed=seed||1
function rnd(){randSeed=(Math.imul(1664525,randSeed)+1013904223)>>>0;return randSeed/4294967296}
const actors=styles.map((s,i)=>actor(scene,s,i))
let stage,far,trees,particles,shot,primary,others,bench,crowd,glow
const sky=document.createElement('canvas');sky.width=8;sky.height=256
const skyTex=new T.CanvasTexture(sky);skyTex.colorSpace=T.SRGBColorSpace
function environment(s){
 if(stage){scene.remove(stage);stage.traverse(o=>{if(o.userData.unique)o.geometry.dispose()})}
 stage=group(scene);far=group(stage);trees=[];crowd=[]
 if(tea){
  const table=group(stage,0,0,.55)
  soft(table,0x934328,0,.92,0,1.31,.13,.72)
  for(const x of [-.51,.51])for(const z of [-.24,.24])box(table,0x723a26,x,.45,z,.105,.9,.105)
  const cup=group(table,-.24,1,0)
  ball(cup,0xffefe3,0,.01,0,.22,.025,.22)
  mesh(cup,new T.CylinderGeometry(.155,.113,.237,32),0x1db4b1,0,.143,0,1)
  mesh(cup,new T.TorusGeometry(.083,.023,10,30),0x1db4b1,-.164,.161,0,1)
  ball(cup,0x94441f,0,.265,0,.143,.009,.143)
  mesh(cup,new T.TorusGeometry(.15,.013,9,32),0xfffaf0,0,.265,0,1).rotation.x=PI/2
  const pot=group(table,.29,1,0)
  mesh(pot,new T.CylinderGeometry(.194,.14,.295,24),0xdd5527,0,.147,0,1)
  mesh(pot,new T.CylinderGeometry(.216,.21,.056,24),0xf68641,0,.28,0,1)
  ball(pot,0x502213,0,.316,0,.182,.019,.182)
  for(let j=-1;j<=1;j++){
    let stem=group(pot,0,.31,0);stem.rotation.z=j*.538
    const y=j===0?.54:.392
    ball(stem,0x428729,0,y/2,0,.019,y/2,.019)
    ball(stem,0x60af32,.057,.172,.015,.056,.14,.027).rotation.z=-.68
    for(let k=0;k<8;k++)ball(stem,0xffbb0c,.078*cos(k*PI/4),y+.078*sin(k*PI/4),0,.05,.05,.031)
    ball(stem,0x803621,0,y,.025,.067)
  }
 }
 randSeed=seed+13
 const forest=s.environment==='forest',village=s.environment==='village',city=s.environment==='city',school=s.environment==='school',beach=s.environment==='beach'
 const night=genre==='horror'||s.night
 const c=sky.getContext('2d'),grad=c.createLinearGradient(0,0,0,256)
 grad.addColorStop(0,night?'#131038':'#48b9ec');grad.addColorStop(.75,night?'#475384':'#ffebc2')
 c.fillStyle=grad;c.fillRect(0,0,8,256);skyTex.needsUpdate=true
 scene.background=skyTex
 scene.fog=new T.FogExp2(night?0x394468:0xffebc9,night?.072:.043)
 light.color.set(night?0x939eff:0xffebcf);light.intensity=night?1.34:2.2
 fill.color.set(night?0x7e9ce8:0xfff9ff);fill.intensity=night?.83:1.62
 rim.color.set(night?0x83e9ff:0xffd495)
 const ground=box(stage,beach?0xf7c277:forest?0x87b851:city?0x8592ab:0xe5ad70,0,-.11,0,50,.21,45);ground.castShadow=false
 if(!beach){
  box(stage,city?0x756f7b:0xe9b97b,0,-.02,0,40,.04,4)
  for(let i=0;i<108;i++){
   let x=rnd()*22-11,z=rnd()*7-3
   ball(stage,i%2?0xd89757:0xffd093,x,.002,z,.01+.078*rnd(),.004,.028).castShadow=false
  }
 }
 for(let i=0;i<14;i++){
   ball(far,beach?0x20aecc:0x58a36d,i*2.7-17,beach?-1:0,-14,4,beach?1.7:2+rnd()*3,3)
   ball(far,0xfff7e4,i*2.4-16,5.47+rnd()*2,-14,1.74,.47,.55)
 }
 if(beach)box(far,0x30b2cb,0,.29,-8,38,.52,9)
 if(!forest&&!beach){
  for(let j=-3;j<=3;j++){
   const house=group(far,j*3.3,0,-6.65+rnd()),y=city?3.8+rnd()*5:school?3.62:2.7+rnd()*.85
   const wall=[0xf6b95d,0x37a9b1,0xff8261,0xffd892,0x87b9ef][(j+5)%5]
   box(house,wall,0,y/2,0,3.1,y,2)
   box(house,0xfff2ce,0,y-.09,0,3.24,.15,2.13)
   if(village){
    for(let d of [-1,1])box(house,0xad422b,d*.78,y+.28,0,1.95,.155,2.56).rotation.z=-d*.455
    for(let x=-8;x<=8;x++)box(house,0xe65f34,x*.207,y+.76-Math.abs(x)*.101,0,.085,.09,2.56)
   }
   soft(house,0x64372b,0,.96,1, .816,1.94,.16)
   ball(house,0xf5b237,.235,.94,1.1,.053)
   for(let d of [-1,1])for(let k=1.44;k<y-.44;k+=1.6){
    box(house,0xfff0c6,d*.967,k,1,.8,1.02,.09)
    box(house,night?0xffb145:0x1d515f,d*.967,k,1.06,.659,.84,.065)
    box(house,0xfde3a6,d*.967,k,1.1,.061,.85,.055)
   }
  }
 }
 if(school){
  box(far,0x753e27,0,2,-3.5,5.04,2.67,.16)
  box(far,0x17584e,0,2,-3.39,4.87,2.49,.14)
  for(let i=0;i<3;i++)box(far,0xeeeace,-1,2.64-.31*i,-3.3,1.5-i*.277,.034,.026)
 }
 for(let j=0;j<(forest?17:7);j++){
   let x=(j%2?1:-1)*(2.2+rnd()*6)
   let tree=group(far,x,0,-2.6-rnd()*5)
   mesh(tree,new T.CylinderGeometry(.096,.203,3.7,9),0x7e472a,0,1.85,0,1)
   let crown=group(tree,0,3,0);trees.push(crown)
   for(let i=0;i<6;i++)ball(crown,[0x3f914a,0x80b541,0x358463][i%3],cos(i*1.2)*.63,rnd(),sin(i*1.2)*.57,.81,.93,.85)
 }
 if(village||forest){
  for(let i=0;i<92;i++){
   const x=rnd()*17-8.5,z=-2-rnd()
   ball(far,i%2?0x658f32:0x92bd45,x,.13,z,.072,.18+rnd()*.25,.074).rotation.z=rnd()-.5
   if(i%4===0)ball(far,0xffba2c,x,.39,z,.097)
  }
 }
 if(city||school||village)for(let j=0;j<3;j++){
   let person=group(far,(j-1)*3+.65,0,-3.95)
   ball(person,0xb86238,0,1.44,0,.242);ball(person,0x351e23,0,1.56,-.061,.26,.19,.25)
   soft(person,[0xe76c35,0x208683,0x825480][j],0,.878,0,.52,.792,.32)
   for(let d of [-1,1])box(person,0x314352,d*.121,.29,0,.16,.57,.2)
   crowd.push(person)
 }
 if(village){
  for(let j=-20;j<=20;j++){
   const flag=mesh(far,new T.ConeGeometry(.164,.38,3),[0xe62a42,0xffa92a,0x119594][Math.abs(j)%3],j*.347,3.38-.27*cos(j*.52),-3.4,1)
   flag.rotation.z=PI
  }
 }
 bench=group(stage)
 soft(bench,0x905336,0,.383,-.138,.98,.13,.67)
 for(let d of [-1,1])box(bench,0x613023,d*.372,.18,-.121,.104,.36,.412)
 const rain=s.rain,geo=new T.BufferGeometry(),positions=[]
 for(let j=0;j<(rain?460:52);j++)positions.push(rnd()*13-6.5,rnd()*7,-rnd()*6+1)
 geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 particles=new T.Points(geo,new T.PointsMaterial({color:rain?0xb2d8fb:0xffe498,size:rain?.042:.027,transparent:true,opacity:.72}))
 particles.userData.unique=true;stage.add(particles)
}
let focus=0,previous=-1
window.begin=s=>{
 shot=s;environment(s)
 primary=s.primary
 others=actors.map((a,j)=>j).filter(j=>j!==primary).slice(0,w<h?1:2)
 focus=primary;previous=-1
}
window.draw=i=>{
 const s=shot,t=i/fps,u=t/s.seconds,global=s.start+t
 let line=s.lines.find(l=>l.start<=t&&t<l.end)
 let active=line?.actor??primary
 let moving=['run','walk'].includes(s.action),fall=s.action==='fall',sit=s.action==='sit'
 let wide=fall||moving||sit||s.action==='dance'||/wide|full/i.test(s.camera)
 let reaction=/reaction|zoom/i.test(s.camera)
 const spacing=w<h?.825:1.28
 let place=j=>tea&&actors.length===2?(j===0?-1.24-(moving?1.14*(1-smooth(1.4*u)):0):1.22):j===primary?(moving?(u-.5)*min(3.4,s.seconds*(s.action==='run'?1.84:1.04)):others.length&& !fall?-spacing:0):spacing*(others.indexOf(j)===1?-1.85:1.1)
 actors.forEach(({root,pose},j)=>{
  root.visible=j===primary||j===active||others.includes(j)
  if(!root.visible)return
  let lead=j===primary,action=lead?s.action:'idle',mood=active===j?line?.emotion||s.emotion:(reaction?'surprised':'calm')
  root.position.set(place(j),0,lead?0:moving||fall?-1.66:-.37)
  root.rotation.y=lead?(moving?1.17:others.length?.227:0):-.319
  if(tea){root.rotation.y=j===0?.31:-.29;root.position.z=0;if(fall&&!lead)mood='laugh'}
  pose(global,u,s.seconds,action,mood,j===line?.actor?line.mouth[Math.floor((t-line.start)*fps)]||[0,0,0]:[0,0,0],1)
 })
 bench.visible=sit
 bench.position.x=place(primary)
 trees.forEach((tree,j)=>tree.rotation.z=.039*sin(global*1.86+j))
 crowd.forEach((a,j)=>{a.rotation.y=.31*sin(global+j);a.position.y=.018*cos(global*3+j)})
 let attr=particles.geometry.attributes.position
 for(let j=0;j<attr.count;j++){
  attr.setY(j,(attr.getY(j)+7-(s.rain?5.8:.145)/fps)%7)
  attr.setX(j,attr.getX(j)+.15*sin(global+j)/fps)
 }
 attr.needsUpdate=true
 const target=wide?primary:active
 if(previous<0)focus=place(target)
 focus+=(place(target)-focus)*(moving?.39:.22)
 previous=i
 const distance=wide?max(tea&&fall?5.44:3.96,fall?4.03/(w/h):2.2/(w/h)):max(2.37,1.82/(w/h))
 const punch=(reaction?.223:.057)*smooth(t*3.6)
 const x=tea&&wide?(fall?1.02*smooth(u*1.52):moving?-.41:0):focus+(fall?1.06*smooth(u*1.52):0)
 const y=(wide?1.53:2.02)*styles[target].size-(fall?.11*smooth(u*1.4):0)
 cam.position.set(x+.265*sin(global*.65),y+.19,distance/.573*(1-punch))
 cam.lookAt(x,y,0)
 // Two depth layers keep the focused cast sharp while scenery softens.
 if(!wide){
   actors.forEach(a=>a.root.layers.set(0))
   stage.visible=true
   const visible=actors.map(a=>a.root.visible)
   actors.forEach(a=>a.root.visible=false)
   renderer.render(scene,cam)
   paint.filter='blur('+max(1.35,h/300)+'px)'
   paint.drawImage(renderer.domElement,-4,-4,w+8,h+8);paint.filter='none'
   actors.forEach((a,j)=>a.root.visible=visible[j])
   const bg=scene.background
   scene.background=null;stage.visible=false
   renderer.setClearColor(0,0)
   renderer.render(scene,cam)
   paint.drawImage(renderer.domElement,0,0);stage.visible=true;scene.background=bg
 }else{
   renderer.render(scene,cam)
   paint.drawImage(renderer.domElement,0,0)
 }
 ctx.globalAlpha=i>0&&(moving||fall)?.87:1;ctx.drawImage(layer,0,0);ctx.globalAlpha=1
 return canvas.toDataURL('image/jpeg',.94)
}
