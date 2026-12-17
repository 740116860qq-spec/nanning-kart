import {KartSim} from './src/kart.js'
import {buildCollisionWorld} from './src/collision.js'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { gunzipSync } from 'node:zlib'
const dir=new URL('./public/assets/track/',import.meta.url)
const track=JSON.parse(fs.readFileSync(new URL('track.json',dir)))
const packageInfo=JSON.parse(fs.readFileSync(new URL('./src/asset-manifest.json',import.meta.url))).track
const packed=Buffer.concat(packageInfo.blocks.map((hash,i)=>fs.readFileSync(new URL('part-'+i+'-'+hash+'.bin',dir))))
const directoryLength=packed.readUInt32LE(0)
const directory=JSON.parse(packed.subarray(4,4+directoryLength).toString())
const [offset,length,codec]=directory['collision.bin']
assert.equal(codec,1)
const unpacked=gunzipSync(packed.subarray(4+directoryLength+offset,4+directoryLength+offset+length))
const world=buildCollisionWorld(unpacked.buffer.slice(unpacked.byteOffset,unpacked.byteOffset+unpacked.byteLength),track)
let kerbs=0,maxSlope=0
const kart=new KartSim(world)
for(const [x,y,z] of track.routes.fast_lane){
 kart.placeAt(x,z,0,y)
 kart.step(1/240,{steer:0,throttle:0,brake:0})
 maxSlope=Math.max(maxSlope,Math.hypot(kart.normal.x,kart.normal.z))
 for(let offset=-7;offset<=7;offset+=.25)if(world.groundAt(x+offset,z,y+.8)?.surface==='KERB')kerbs++
}
console.log({kerbs,maxSlope})
assert(kerbs>0)
function run(mode,steer=0){
 const k=new KartSim({resolveCircle:()=>null,groundAt:(x,z)=>({y:0,nx:0,ny:1,nz:0,surface:mode(x,z)?'KERB':'ROAD'})})
 k.vz=20
 for(let i=0;i<240;i++)k.step(1/240,{steer,throttle:0,brake:0})
 return [k.speedKmh,k.frontGrip,k.rearGrip,k.yawRate,k.slip]
}
const road=run(()=>false),side=run(x=>x>0),all=run(()=>true)
console.log({road,side,all,turn:run(()=>false,1),kerbTurn:run(()=>true,1)})
assert(road[0]>side[0]&&side[0]>all[0])
assert(run(()=>false,1)[3]<0)
assert(side[1]<1&&side[1]>all[1])
assert(run(()=>false,1)[0]<road[0])
for(const [front,rear] of [[true,false],[false,true]]){
 const sim=new KartSim({resolveCircle:()=>null,groundAt:(x,z)=>({y:0,nx:0,ny:1,nz:0,surface:(z>0?front:rear)?'KERB':'ROAD'})})
 sim.vz=20
 sim.step(1/240,{steer:.2,throttle:.5,brake:0})
 assert.equal(sim.frontGrip<1,front)
 assert.equal(sim.rearGrip<1,rear)
}
