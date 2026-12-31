import * as T from './three.module.js'
import { RoundedBoxGeometry } from './RoundedBoxGeometry.js'
const {PI,sin,cos,max,min,sqrt}=Math
export const clamp=x=>max(0,min(1,x)),smooth=x=>.5-.5*cos(PI*clamp(x))
export const group=(parent,x=0,y=0,z=0)=>{let g=new T.Group();parent.add(g);g.position.set(x,y,z);return g}
const ballGeo=new T.SphereGeometry(1,22,16),block=new T.BoxGeometry(),round=new RoundedBoxGeometry(1,1,1,3,.18)
const mats=new Map()
export function mesh(p,geo,c,x,y,z,w=1,h=w,d=w){
 if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:c===gold?.25:.72,metalness:c===gold?.52:0}))
 let o=new T.Mesh(geo,mats.get(c));p.add(o);o.position.set(x,y,z);o.scale.set(w,h,d);o.castShadow=true;o.receiveShadow=true;return o
}
export const ball=(p,c,...a)=>mesh(p,ballGeo,c,...a),box=(p,c,...a)=>mesh(p,block,c,...a),soft=(p,c,...a)=>mesh(p,round,c,...a)
export const tube=(p,c,r,pts)=>mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(v=>new T.Vector3(...v))),16,r,8),c,0,0,0,1)
export const ring=(p,c,x,y,z,r,t)=>mesh(p,new T.TorusGeometry(r,t,9,30),c,x,y,z,1)
const white=0xfffaf3,ink=0x24172b,gold=0xffb623,rose=0xe96553,vec=(...a)=>new T.Vector3(...a),up=vec(0,1,0)
function limb(p,c,r){
 let m=mesh(p,new T.CapsuleGeometry(r,1,6,14),c,0,0,0)
 return (start,end)=>{
 let v=end.clone().sub(start)
 m.position.lerpVectors(start,end,.5)
 m.scale.y=v.length()/(1+r)
 m.quaternion.setFromUnitVectors(up,v.normalize())
 }
}
function shade(parent,x,y,z){
 let g=group(parent,x,y,z)
 for(let d of [-1,1]){
  let frame=ring(g,gold,d*.23,0,0,.212,.023)
  frame.scale.y=.86
  ball(g,0x16243e,d*.23,0,.002,.214,.186,.047)
  for(let j of [0,1])ball(g,0x688ca7,d*.23-.09+j*.055,.05,.044,.012,.081-j*.031,.004).rotation.z=-.55
  tube(g,gold,.016,[[d*.43,.02,0],[d*.547,.045,-.12],[d*.58,.04,-.56]])
 }
 tube(g,gold,.018,[[-.065,.06,0],[0,.08,0],[.065,.06,0]])
 return g
}
export function actor(scene,style,index){
 const {animal,ears,skin,hair,shirt,hat,glasses,longHair}=style
 const root=group(scene),rig=group(root),hips=group(rig),body=group(hips),head=group(body,0,1.21,.022)
 const fur=animal?skin:shirt,shadeSkin=new T.Color(skin).multiplyScalar(.65).getHex()
 const pants=animal?skin:0x24365b
 const torso=mesh(body,new T.LatheGeometry([[.04,-.12],[.25,-.105],[.35,-.05],[.366,.07],[.32,.36],[.346,.56],[.307,.64],[.16,.714],[.05,.717]].map(x=>new T.Vector2(...x)),30),fur,0,0,0,1)
 torso.scale.z=.8
 ball(body,skin,0,.727,0,.166,.224,.166)
 if(!animal){
  ring(body,white,0,.69,0,.192,.036).rotation.x=PI/2
  for(let i=0;i<3;i++)ball(body,gold,0,.565-.081*i,.268,.023)
  ball(body,pants,0,-.056,0,.327,.147,.241)
  soft(body,white,.202,.32,.221,.13,.119,.046)
  for(let j of [-1,1])box(body,shirt,.202,.33+j*.022,.248,.097,.009,.009)
 }else{
  ball(body,0xffdeae,0,.255,.205,.24,.321,.101)
  ring(body,0xce3837,0,.62,0,.293,.061).rotation.x=PI/2
  ball(body,gold,0,.51,.297,.089,.092,.048)
 }
 ball(head,skin,0,0,0,.564,.576,.502)
 ball(head,skin,0,-.18,.08,.5,.405,.436)
 let eyes=[],arms=[],legs=[],cheeks=[]
 if(!animal){
  ball(head,hair,0,.26,-.068,.595,.431,.505)
  if(longHair){ball(head,hair,0,.652,-.247,.31);ring(head,gold,0,.57,-.17,.209,.031).rotation.x=PI/2}
  for(let j=-4;j<=4;j++){
   const x=j*.117
   ball(head,hair,x,.476-.34*x*x+.039*cos(j),.28-.42*x*x,.155,.17+.033*sin(j),.178).rotation.z=-.42
  }
  if(hat){
   ball(head,hat,0,.5,-.048,.643,.354,.6)
   for(let j=0;j<3;j++){
    let b=ring(head,hat,0,.427+j*.1,0,.535-j*.021,.092)
    b.rotation.set(1.57,(j%2?.21:-.18),0)
   }
   ball(head,gold,0,.497,.605,.06,.089,.027)
  }
 }
 for(let d of [-1,1]){
  const ear=group(head,d*(animal?.414:.542),animal?.397:-.079,0)
  ear.rotation.z=-d*(animal?.61:.14)
  if(ears==='rabbit')ear.rotation.z=-d*.27
  const height=ears==='rabbit'?.51:animal?.245:.142
  ball(ear,skin,0,animal?height*.48:0,0,.129,height,.118)
  ball(ear,animal?0xe99489:shadeSkin,0,animal?height*.48:0,.074,.084,height*.73,.054)
  if(['buffalo','goat'].includes(ears)){
   tube(head,0x503a32,.085,[[d*.22,.4,0],[d*.37,.627,0],[d*.321,.797,0]])
   mesh(head,new T.ConeGeometry(.087,.22,16),0xfed296,d*.287,.88,0,1).rotation.z=d*.34
  }
  if(!animal && longHair)ball(head,gold,d*.594,-.215,.081,.045,.071,.04)
  const socket=group(head,d*.214,.017,.456)
  ball(socket,shadeSkin,0,0,-.019,.181,.205,.069)
  ball(socket,white,0,0,0,.17,.191,.092)
  const gaze=group(socket,0,-.007,.073)
  ball(gaze,0x462537,0,0,0,.106,.132,.045)
  ball(gaze,0xb9692b,0,-.021,.01,.099,.103,.041)
  ball(gaze,0x141226,0,0,.028,.083,.104,.037)
  ball(gaze,white,-.032,.04,.065,.031)
  ball(gaze,white,.038,-.04,.062,.013)
  const brow=tube(head,hair,.032,[[-.142,0,0],[0,.048,.025],[.142,0,0]])
  brow.position.set(d*.228,.24,.417)
  eyes.push({socket,gaze,brow,d,ear})
  cheeks.push(ball(head,animal?skin:0xee9374,d*.318,-.172,.423,.102,.04,.026))
  let sleeve=limb(body,fur,.111),fore=limb(body,skin,.081),hand=group(body)
  ball(hand,skin,0,-.04,0,.104,.119,.079)
  for(let k=-1;k<=1;k++)ball(hand,skin,k*.047,-.13,0,.033,.066-.008*Math.abs(k),.044)
  ball(hand,skin,-d*.082,-.034,.038,.054,.072,.049)
  ring(hand,gold,0,.037,0,.085,.016).rotation.x=PI/2
  arms.push({d,sleeve,fore,hand})
  let thigh=limb(rig,pants,.139),shin=limb(rig,pants,.114),foot=group(rig)
  soft(foot,white,0,.04,.04,.266,.08,.397)
  soft(foot,animal?shadeSkin:shirt,0,.108,.031,.26,.136,.371)
  for(let j=0;j<2;j++)box(foot,white,0,.178,.046+j*.06,.136,.012,.025)
  legs.push({d,thigh,shin,foot})
 }
 if(animal)ball(head,0xffd2a0,0,-.237,.464,.288,.218,.14)
 ball(head,animal?ink:skin,0,-.123,animal?.602:.539,.092,.07,.072)
 const mouth=group(head,0,-.308,animal?.607:.486)
 ball(mouth,0x481329,0,0,0,.16,.108,.027)
 ball(mouth,0xfc667f,0,-.045,.021,.096,.048,.014)
 soft(mouth,white,0,.05,.021,.21,.043,.017)
 const smile=tube(head,0x541e29,.014,[[-.132,.03,-.012],[0,-.018,.015],[.132,.03,-.012]])
 smile.position.copy(mouth.position)
 if(glasses)shade(head,0,.045,.611)
 if(style.chain)for(let j=-8;j<=8;j++){
  let x=j*.043
  ring(body,gold,x,.23+x*x*3,.309-x*x*1.6,.038,.012).rotation.y=j%2?.62:0
 }
 root.scale.setScalar(style.size)
 function pose(t,u,span,action,mood,talk,side){
  const run=action==='run',walking=run||action==='walk',dance=action==='dance',sit=action==='sit'?smooth(u*3):0
  const fall=action==='fall'?clamp((u-.22)*2):0
  const impact=fall*fall*(1.55-.55*fall)
  const beat=t*PI/(run?.27:dance?.31:.45),stride=run?.41:.275
  const walk=walking?min(smooth(u*6),smooth((1-u)*6)):0
  const phase=t*2.5+index*2.2, laugh=mood==='laugh', angry=mood==='angry', shock=['surprised','scared'].includes(mood)
  const sway=dance?.129*sin(beat):.026*sin(phase)
  const hop=(run?.083:.031)*walk*Math.abs(sin(beat))+(dance?.059:0)*Math.abs(cos(beat))
  const y=.914+hop-.378*sit+.013*sin(phase)
  hips.position.set(sway,y,0)
  rig.rotation.z=-side*1.49*impact
  rig.position.y=impact*.39+.055*sin(clamp((u-.72)*7)*PI)
  body.rotation.set(.14*walk+.02*cos(phase)+.065*sit,.117*sin(beat)*walk,.044*sin(phase)+.117*dance*sin(beat))
  body.scale.y=1+.012*cos(phase)+(laugh?.034*Math.abs(sin(t*21)):0)
  head.rotation.set(.041*cos(phase)+.069*talk[0]+(laugh?-.13:0),.162*sin(phase*.76),.071*sin(phase)+(shock?.082:0))
  const blink=1-.963*Math.pow(max(0,cos(t*2.32+index*3+1.8)),380)
  for(const {socket,brow,gaze,d,ear} of eyes){
    socket.scale.y=(impact>.85?.06:blink)*(angry?.76:shock?1.12:laugh?.6:1)
    gaze.position.x=.029*sin(phase*.69)
    gaze.scale.setScalar(shock?.74:1)
    brow.position.y=.226+(shock?.077:angry?-.065:.01*sin(phase*2))
    brow.rotation.z=d*(angry?.45:shock?-.31:.03)
    ear.rotation.x=.083*sin(phase*2+d)
  }
  cheeks.forEach(c=>c.position.y=-.175+((laugh||mood==='happy')?.042:0))
  const [open,rounded,hiss]=talk
  mouth.visible=open>.075||shock||laugh
  mouth.scale.set(1-.44*rounded+.27*hiss+(laugh?.2:0),.096+open*.97+(shock?.39:0)+(laugh?.65*Math.abs(sin(17*t)):0),1)
  smile.visible=!mouth.visible;smile.scale.y=angry?-.78:mood==='happy'?1.48:.72
  for(const {d,sleeve,fore,hand} of arms){
    const wave=(action==='wave'||open>.08)&&d===1
    const lift=shock||fall>0?1:dance?.65+.28*sin(beat*d):wave?.81+.085*cos(t*9):.076
    const a=vec(.314*d,.551,0),angle=lift*1.97
    const elbow=a.clone().add(vec(d*.35*sin(angle),-.35*cos(angle),-d*.22*walk*sin(beat)))
    const wrist=elbow.clone().add(vec(d*(.09+.095*cos(phase*3)*lift),-.306+.615*lift,.102+d*.057*walk*sin(beat)+.14*sit))
    sleeve(a,elbow);fore(elbow,wrist)
    hand.position.copy(wrist);hand.rotation.z=d*(lift*PI+.1)
  }
  for(const {d,thigh,shin,foot} of legs){
    const ph=beat+(d>0?0:PI),raise=max(0,sin(ph))**2
    const ankle=vec(d*(.185+.099*dance),.135+raise*walk*(run?.29:.127)+dance*.066*raise, -cos(ph)*stride*walk+sit*.36)
    const hip=vec(d*.17+sway,y,0)
    const delta=ankle.clone().sub(hip)
    const forward=vec(0,1,-delta.y/(delta.z||.001))
    forward.set(0,delta.z,-delta.y).normalize()
    const knee=hip.clone().lerp(ankle,.5).addScaledVector(forward,sqrt(max(0,.414**2-delta.lengthSq()*.25)))
    thigh(hip,knee);shin(knee,ankle)
    foot.position.copy(ankle);foot.position.y-=.135;foot.rotation.y=.14*d
  }
 }
 return {root,head,pose}
}
