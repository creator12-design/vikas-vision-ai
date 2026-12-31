import fs from "node:fs"
import path from "node:path"
import {chromium} from "playwright-core"
const config=JSON.parse(fs.readFileSync(process.argv[2],"utf8"))
const browser=await chromium.launch({channel:process.env.BROWSER_CHANNEL||'msedge',headless:true,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
const page=await browser.newPage()
const assets={'three.module.js':'node_modules/three/build/three.module.js','three.core.js':'node_modules/three/build/three.core.js','RoundedBoxGeometry.js':'node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js','stage.js':'cartoon/stage.js','rig.js':'cartoon/rig.js'}
await page.route('**/*',route=>{
 const uri=new URL(route.request().url())
 if(uri.origin!=='http://stage.local')return route.abort()
 if(uri.pathname==='/')return route.fulfill({contentType:'text/html',body:'<script type="importmap">{"imports":{"three":"/three.module.js"}}</script>'})
 const name=uri.pathname.slice(1)
 if(!Object.hasOwn(assets,name))return route.abort()
 return route.fulfill({contentType:'application/javascript',path:path.resolve(assets[name])})
})
await page.goto('http://stage.local/')
await page.evaluate(async data=>{window.config=data;await import('/stage.js')},{...config,shots:undefined})
for(let shot of config.shots){
 await page.evaluate(s=>window.begin(s),shot)
 for(let i=0;i<shot.seconds*config.fps;i++){
   const data=await page.evaluate(i=>window.draw(i),i)
   const jpg=Buffer.from(data.split(',')[1],'base64')
   const length=Buffer.alloc(4);length.writeUInt32LE(jpg.length)
   process.stdout.write(length)
   if(!process.stdout.write(jpg))await new Promise(resolve=>process.stdout.once('drain',resolve))
 }
}
}finally{await browser.close()}
