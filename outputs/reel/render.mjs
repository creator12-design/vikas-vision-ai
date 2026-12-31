import fs from 'node:fs'
import {chromium} from 'playwright-core'
import path from 'node:path'
const folder='outputs/reel/'
const browser=await chromium.launch({channel:'msedge',headless:true,args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
const page=await browser.newPage()
page.on('pageerror',e=>console.log(e.message))
page.on('console',e=>{if(e.type()==='error')console.log(e.text())})
await page.route('http://reel.local/**',route=>{
const name=route.request().url().split('/').pop()
if(name==='')return route.fulfill({contentType:'text/html',body:'<meta charset="utf-8">'})
if(!['three.module.js','three.core.js','scene.js'].includes(name))return route.abort()
return route.fulfill({contentType:'application/javascript',path:path.resolve((name==='scene.js'?folder:'node_modules/three/build/')+name)})
})
await page.goto('http://reel.local/')
await page.evaluate(async env=>{window.env=env;await import('/scene.js')},JSON.parse(fs.readFileSync(folder+'env.json')))
const full=process.argv.includes('full')
for(let i of full?Array.from({length:240},(_,j)=>j):[12,57,111,165,232]){
const data=await page.evaluate(i=>window.draw(i),i)
fs.writeFileSync(folder+'f'+String(i).padStart(3,'0')+'.jpg',Buffer.from(data.split(',')[1],'base64'))
if(i%24===0)console.log(i)
}
}finally{await browser.close()}
