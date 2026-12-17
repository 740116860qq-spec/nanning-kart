// 离线烘焙。无需 GPU，输出可随静态站点分发。
import fs from 'node:fs'
const folder=new URL('./public/assets/track/',import.meta.url)
const save=(name,data)=>fs.writeFileSync(new URL(name+'.bin',folder),data)
let seed=6824
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const N=512, byte=x=>Math.min(255,Math.max(0,Math.round(x)))
const field=new Float32Array(N*N)
function octave(size,amp){
  const noise=Float32Array.from({length:size*size},()=>rand()-.5)
  const at=(x,y)=>noise[(x%size)+(y%size)*size]
  for(let i=0;i<N*N;i++){
    const u=i%N*size/N,v=Math.floor(i/N)*size/N
    const x=Math.floor(u),y=Math.floor(v),a=u-x,b=v-y
    field[i]+=amp*((1-b)*((1-a)*at(x,y)+a*at(x+1,y))+b*((1-a)*at(x,y+1)+a*at(x+1,y+1)))
  }
}
for(const [n,a] of [[512,.84],[256,.7],[128,.46],[64,.23],[32,.18],[16,.13],[8,.12]])octave(n,a)
const tile=new Uint8Array(N*N*4)
const height=(x,y)=>field[(x&511)+(y&511)*N]
for(let i=0;i<N*N;i++){
  const x=i%N,y=Math.floor(i/N)
  tile[i*4]=byte(128+135*(height(x+1,y)-height(x-1,y)))
  tile[i*4+1]=byte(128+135*(height(x,y+1)-height(x,y-1)))
  tile[i*4+2]=byte(128+155*field[i])
  tile[i*4+3]=128
}
// 不同方向的草叶短线，用独立通道避免增加采样器。
for(let i=0;i<66000;i++){
  let x=rand()*N,y=rand()*N,dx=rand()*1.6-.8,n=3+rand()*10,tone=rand()-.5
  for(let j=0;j<n;j++,x+=dx,y++)tile[4*((Math.floor(x)&511)+(Math.floor(y)&511)*N)+3]=byte(126+tone*192+j*2)
}
save('grain',tile)
const lane=JSON.parse(fs.readFileSync(new URL('track.json',folder))).routes.fast_lane
const point=i=>lane[(i+lane.length)%lane.length]
function curvature(i){
  const a=point(i-6),b=point(i),c=point(i+6)
  const angle=Math.atan2(c[2]-b[2],c[0]-b[0])-Math.atan2(b[2]-a[2],b[0]-a[0])
  return Math.atan2(Math.sin(angle),Math.cos(angle))
}
// 从局部曲率峰值向入弯方向回溯，绘制断续的成对刹车痕迹。
const bends=[]
for(let i=0;i<lane.length;i++){
  const k=Math.abs(curvature(i))
  if(k<.32 || Array.from({length:29},(_,n)=>Math.abs(curvature(i+n-14))).some(x=>x>k))continue
  bends.push({s:point(i)[3],length:10+rand()*15,shift:rand()-.5,sign:Math.sign(curvature(i))})
}
const W=2048,H=4096,mask=new Uint8Array(W*H)
const bell=x=>Math.exp(-x*x)
for(let i=0;i<lane.length;i++){
  const [x,,z,s]=point(i),b=point(i+1),dx=b[0]-x,dz=b[2]-z,len=Math.hypot(dx,dz)
  const strength=Math.min(1,Math.abs(curvature(i))*2.7)
  const marks=bends.filter(m=>m.s-s>1&&m.s-s<m.length+12)
  for(let v=Math.floor((z+288)*8)-47;v<=(z+288)*8+47;v++)
  for(let u=Math.floor((x+144)*8)-47;u<=(x+144)*8+47;u++){
    const X=(u+.5)/8-144-x,Z=(v+.5)/8-288-z
    const along=(dx*X+dz*Z)/len
    if(along<-.8||along>len+.8)continue
    const d=(dx*Z-dz*X)/len,t=s+along
    const fade=bell(Math.max(0,-along,along-len)*2.2)
    const center=d-.23*Math.sin(t*.16)
    let rubber=(.14+.20*strength)*bell(center/2.05)+(.058+.09*strength)*bell((Math.abs(center)-.55)/.33)
    for(const m of marks){
      const h=(m.s-t-5)/m.length
      if(h<=0||h>=1)continue
      const offset=m.shift-m.sign*h*.91+.14*Math.sin(t*.37)
      const band=Math.abs(d-offset)-.54
      rubber+=.52*bell(band/.115)*Math.min(1,h*6,(1-h)*3)*(.72+rand()*.28)
    }
    const index=v*W+u
    mask[index]=Math.max(mask[index],byte(255*rubber*fade))
  }
}
// RLE 空白区域，每个零字节后存储 16 位游程长度。
const packed=[]
for(let i=0;i<mask.length;){
  if(mask[i])packed.push(mask[i++])
  else {const start=i;while(i<mask.length&&!mask[i]&&i-start<65535)i++;packed.push(0,(i-start)&255,(i-start)>>8)}
}
save('rubber',Uint8Array.from(packed))
console.log('braking zones',bends.length,'packed bytes',packed.length)
