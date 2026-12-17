// 八小节 120 BPM，D 小调。一次合成完整循环，尾音折回第一小节。
export function compose(){
  const rate=24000, data=new Float32Array(rate*16), tau=2*Math.PI
  const hz=n=>440*2**((n-69)/12)
  let seed=51
  const noise=()=>((seed=Math.imul(seed,1664525)+1013904223|0)/2147483648)
  function add(step,duration,voice){
    const start=Math.round(step*rate/8)
    for(let i=0;i<duration*rate;i++){
      const t=i/rate
      data[(start+i)%data.length]+=voice(t)*Math.min(1,(duration-t)*70)
    }
  }
  function note(step,n,dur,level,decay){
    const w=tau*hz(n)
    add(step,dur,t=>{
      const phase=w*t
      return level*Math.min(1,t*180)*Math.exp(-t*decay)*
        (Math.sin(phase)+.34*Math.sin(2.004*phase)+.15*Math.sin(3*phase)*Math.exp(-9*t))
    })
  }
  const chords=[[38,53,57,60,64],[34,53,57,62,65],[41,53,57,60,67],[36,52,55,60,62]]
  const melody=[[69,72,76,74],[69,65,62,69],[72,76,79,76],[74,72,67,64],
                [69,72,77,76],[74,69,65,62],[67,69,72,76],[74,67,64,69]]
  for(let bar=0;bar<8;bar++){
    const base=bar*16,[root,...chord]=chords[bar%4]
    for(const i of [0,4,8,12]){
      add(base+i,.33,t=>.48*Math.exp(-13*t)*Math.sin(tau*(49*t+1.45*(1-Math.exp(-44*t)))))
      if(i===4||i===12)add(base+i,.18,t=>Math.exp(-21*t)*(.24*noise()+.09*Math.sin(tau*184*t)))
    }
    for(let i=0;i<16;i+=2){
      let last=0
      add(base+i,.09,t=>{const n=noise(),v=n-last;last=n;return v*(i%4?.073:.026)*Math.exp(-49*t)})
    }
    for(const i of [0,3,6,8,10,14]) note(base+i,root+(i===10?12:0),i===0?.32:.21,.24,4)
    for(const n of chord){
      note(base+.5,n,1.65,.058,2.4)
      note(base+9,n,.69,.045,4)
    }
    melody[bar].forEach((n,j)=>{
      const at=base+[2,5,8,14][j]
      note(at,n,.63,.135,6)
      note(at+3,n,.52,.042,7)
    })
  }
  return {rate,data}
}

export function installMusic(){
  const btn=document.getElementById('music-switch'),menu=document.getElementById('start')
  const AC=window.AudioContext||window.webkitAudioContext
  if(!AC){btn.hidden=true;return}
  let enabled=true,ctx,gain,stopTimer,track
  try{enabled=localStorage.getItem('nk.garage.music')!=='off'}catch{}
  function render(){
    // 显示可执行的操作，浏览器暂停音频时仍保留用户选择。
    btn.textContent=enabled?'音乐关闭':'音乐开启'
    btn.setAttribute('aria-pressed',String(enabled))
  }
  function update(){
    clearTimeout(stopTimer)
    const audible=enabled && !document.hidden && !menu.classList.contains('hidden')
    if(!audible){
      if(ctx){
        gain.gain.setTargetAtTime(0,ctx.currentTime,.055)
        stopTimer=setTimeout(()=>ctx.suspend().catch(()=>{}),340)
      }
      render()
      return
    }
    if(!ctx){
      ctx=new AC()
      ctx.onstatechange=render
      gain=ctx.createGain()
      gain.gain.value=0
      gain.connect(ctx.destination)
      track=ctx.createBufferSource()
      const {rate,data}=compose()
      track.buffer=ctx.createBuffer(1,data.length,rate)
      track.buffer.getChannelData(0).set(data)
      track.loop=true
      track.connect(gain)
      track.start()
    }
    if(ctx.state!=='running')ctx.resume().catch(render)
    gain.gain.setTargetAtTime(.32,ctx.currentTime,.12)
    render()
  }
  btn.onclick=()=>{
    enabled=!enabled
    try{localStorage.setItem('nk.garage.music',enabled?'on':'off')}catch{}
    update()
  }
  function unlock(e){
    if(enabled && ctx?.state!=='running' && !btn.contains(e.target))update()
  }
  menu.addEventListener('pointerup',unlock,true)
  menu.addEventListener('click',unlock,true)
  document.addEventListener('keydown',e=>{if(!menu.classList.contains('hidden'))unlock(e)},true)
  document.addEventListener('visibilitychange',update)
  new MutationObserver(update).observe(menu,{attributes:true,attributeFilter:['class']})
  update()
  return update
}

