// 四轮采样。几何坡度来自碰撞网格，细碎路感和路肩纹理是按行驶距离生成的近似。
import {CONFIG,clamp} from './config.js'
export function resetRoad(k){
  k.tireLoad=k.kerb=k.bump=k.slip=k.travel=k.kerbLoad=0
  k.frontGrip=k.rearGrip=1
  k.wheelHits=[]
}
export function contact(k,s,c,dt){
  const hits=k.wheelHits
  const speed=Math.abs(k.speed)
  let count=0
  for(let i=0;i<4;i++){
    const x=i%2?-.52:.52,z=i<2?.48:-.48
    hits[i]=k.world.groundAt(k.pos.x+c*x+s*z,k.pos.z-s*x+c*z,k.pos.y+.8)
    if(CONFIG.surfaces[hits[i]?.surface]?.rumble)count++
  }
  k.travel+=speed*dt
  const scale=Math.min(1,speed/16)
  k.kerbLoad=count/4
  k.kerb=Math.sqrt(k.kerbLoad)*scale
  function grip(h){
    const sf=CONFIG.surfaces[h?.surface]
    if(!sf?.drivable)return .25
    return sf.friction/.99*(sf.rumble? .81-.22*scale:1)
  }
  k.frontGrip=(grip(hits[0])+grip(hits[1]))/2
  k.rearGrip=(grip(hits[2])+grip(hits[3]))/2
  const t=k.travel
  const texture=scale*(.0025*Math.sin(t*2.7)+.0015*Math.sin(t*5.1))
  const target=texture+k.kerb*(.017*Math.sin(t*6.8)+.009)
  k.bump+=(target-k.bump)*Math.min(1,dt*85)
}
export function roadPlane(k,hit,s,c){
  const [a,b,d,e]=k.wheelHits
  if(!a||!b||!d||!e)return hit
  const y=(a.y+b.y+d.y+e.y)/4
  if(Math.abs(y-hit.y)>.18)return hit
  const side=clamp((a.y+d.y-b.y-e.y)/2.08,-.25,.25)
  const slope=clamp((a.y+b.y-d.y-e.y)/1.92,-.25,.25)
  const ny=1/Math.hypot(side,1,slope)
  return {y,nx:-(side*c+slope*s)*ny,ny,nz:(side*s-slope*c)*ny,surface:hit.surface}
}

// 简化双轴模型。按纵向加速度转移载荷，前后轴各自限制侧向加速度。
// 低速/倒车保留运动学转向，避免接近静止时的侧偏抖动。
export function steerAxles(k,v,lateral,accel,brake,dt){
  const K=CONFIG.kart, speed=Math.abs(v), half=K.wheelbase/2
  // 限制制动时的后轴卸载，以两轴中较小的余量约束转向请求。
  const transfer=clamp(accel*.006,-.06,.09)
  const front=K.latGripAccel*k.frontGrip*(1-transfer)*(1-.15*brake**2)
  const rear=K.latGripAccel*k.rearGrip*(1+transfer)*(1-.045*brake**2-.1*Math.max(0,accel/11)**2)
  const braking=clamp(brake*3,0,1)
  const budget=K.latGripAccel+braking*(Math.min(front,rear,K.latGripAccel)*.96-K.latGripAccel)
  const angle=-k.steer*Math.min(K.maxSteer,Math.atan(K.wheelbase*budget*K.steerAssist/Math.max(v*v,2.25)))
  const target=speed>.12?v*Math.tan(angle)/K.wheelbase:0
  const blend=clamp((v-2)/3,0,1)
  const fSlip=v*Math.tan(angle)-lateral-half*k.yawRate
  const rSlip=half*k.yawRate-lateral
  const f=clamp(48*fSlip,-front,front),r=clamp(48*rSlip,-rear,rear)
  // 前轮侧向力沿车身纵轴的分量，防止转弯凭空增速。
  k.cornerDrag=blend*Math.max(0,f*Math.tan(angle))*.5
  k.tireLoad=blend*Math.max(Math.abs(f)/Math.max(front,.01),Math.abs(r)/Math.max(rear,.01))
  const yawAccel=(f-r)*half/(2*.31)+braking*9*(target-k.yawRate)
  const yawLimit=1.26*K.latGripAccel/Math.max(speed,4)
  k.yawRate=clamp(k.yawRate+dt*(blend*yawAccel+(1-blend)*30*(target-k.yawRate)),-yawLimit,yawLimit)
  k.slip=blend*clamp((Math.max(Math.abs(fSlip),Math.abs(rSlip))-.32)*1.3,0,1)
  const slow=clamp(-lateral/dt,-rear,rear)
  return lateral+dt*(blend*(f+r)/2+(1-blend)*slow)
}

