import {KartSim} from './src/kart.js'
import {CONFIG} from './src/config.js'
import {VEHICLES,buildKartConfig} from './src/vehicles.js'
import assert from 'node:assert/strict'
const world={resolveCircle:()=>null,groundAt:()=>({y:0,nx:0,ny:1,nz:0,surface:'ROAD'})}
function run(speed,turn,brake){
 const k=new KartSim(world)
 k.vz=speed/3.6
 let peak=0,maxYaw=0
 for(let i=0;i<480&&k.speedKmh>18;i++){
   k.step(1/240,{steer:turn,throttle:0,brake})
   peak=Math.max(peak,Math.abs(k.vx*Math.cos(k.yaw)-k.vz*Math.sin(k.yaw)))
   maxYaw=Math.max(maxYaw,Math.abs(k.yawRate*k.speed))
 }
 return {peak,maxYaw,yaw:k.yaw}
}
for(const v of VEHICLES){
 Object.assign(CONFIG.kart,buildKartConfig(v))
 const full=run(61,1,1)
 for(const speed of [45,61,90,120])for(const brake of [.4,.65,1]){
   const left=run(speed,-1,brake),right=run(speed,1,brake)
   assert(Math.abs(left.yaw+right.yaw)<1e-6)
   assert(right.peak<1.35 && right.maxYaw<14.8,JSON.stringify({speed,brake,right}))
 }
 console.log(v.id,full.peak.toFixed(3),full.maxYaw.toFixed(2),full.yaw.toFixed(2),run(90,1,1).peak.toFixed(2),run(61,1,.65).peak.toFixed(2))
}
function stoppingDistance(){
 const k=new KartSim(world)
 k.vz=60/3.6
 for(let i=0;i<960&&k.speedKmh>.5;i++)k.step(1/240,{steer:0,throttle:0,brake:1})
 assert(k.speedKmh<.5)
 return k.pos.z
}
for(const v of VEHICLES){
 Object.assign(CONFIG.kart,buildKartConfig(v))
 console.log(v.id,stoppingDistance().toFixed(2))
}

