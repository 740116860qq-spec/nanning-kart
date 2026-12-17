const settings = {dead:12, curve:140, time:420, speed:15, gas:100, brake:100, rumble:65}
const fields = [
  ['dead','摇杆死区',0,40,1,'%'],
  ['curve','转向曲线',100,250,5,''],
  ['speed','高速柔化',0,50,5,'%'],
  ['gas','油门曲线',50,200,5,''],
  ['brake','刹车曲线',50,200,5,''],
  ['rumble','震动强度',0,100,5,'%'],
  ['time','键盘打满',140,800,10,' ms']
]
const key = 'nk.controls.v1'
try {
  const saved = JSON.parse(localStorage.getItem(key))
  for (const [id,,min,max] of fields)
    if (Number.isFinite(saved?.[id]) && saved[id]>=min && saved[id]<=max) settings[id]=saved[id]
} catch {}

const panels = []
function sync() {
  for (const panel of panels) for (const [id,,,,,unit] of fields) {
    const slider = panel.querySelector('.'+id)
    slider.value = settings[id]
    slider.nextElementSibling.textContent = !unit ? (settings[id]/100).toFixed(2) : settings[id]+unit
  }
}
for (const selector of ['#ctl-tabs','#ctl-tabs-pause']) {
  const panel = document.createElement('details')
  const tabs=document.querySelector(selector)
  const root=tabs.closest('.card')
  panel.className='tune'
  panel.innerHTML='<summary><b>操控设置</b><span></span></summary>'+
    '<div class="tune-grid"><section class="adjust"><h2>操控设置</h2><div class="live"></div>'+
    fields.map(([id,title,min,max,step])=>'<label>'+title+'<input type="range" class="'+id+'" min="'+min+'" max="'+max+'" step="'+step+'"><output></output></label>').join('')+
    '<p>左右调节，A 确认，B 撤销或返回。曲线越大，前段越柔和。</p></section>'+
    '<section class="manual"><h3>触屏</h3><p>左侧转向，点按右侧推杆选择开度，顶部满格，上下滑动微调，松开回位。</p><h3>手柄</h3><p>左摇杆转向 · RT 油门 · LT 刹车<br>X 复位 · Y 视角 · Start 暂停</p><h3>键盘</h3><p>W / S 油门和刹车 · A / D 转向<br>R 复位 · C 视角 · M 音效 · Esc 暂停</p><h3>计时规则</h3><p>通过起终点开表，按序过三道计时门。四轮出界超过 0.3 秒、逆行或漏门会使本圈无效。</p></section></div>'
  tabs.after(panel)
  if(selector==='#ctl-tabs'){
    const opener=document.getElementById('open-tune')
    opener.onclick=()=>{panel.open=true;panel.querySelector('summary').focus()}
    panel.addEventListener('toggle',()=>{
      if(!panel.open && opener.getClientRects().length){
        opener.focus({preventScroll:true})
        if(active && panel.contains(active))highlight(opener)
      }
    })
  }
  panel.querySelector('h3').after(tabs)
  if(selector==='#ctl-tabs-pause')panel.querySelector('.manual').append(document.getElementById('btn-clear'))
  panel.addEventListener('toggle',()=>{
    panel.querySelector('summary b').textContent=panel.open?'← 返回':'操控设置'
    root.scrollTop=0
    edit=null
  })
  panels.push(panel)
  panel.oninput = e=>{
    settings[e.target.classList[0]]=e.target.valueAsNumber
    sync()
    try { localStorage.setItem(key,JSON.stringify(settings)) } catch {}
  }
  panel.onkeydown = e=>{if(e.key.startsWith('Arrow')) e.stopPropagation()}
}
sync()
export function closeSettings(){
  for(const panel of panels)panel.open=false
  edit=null
}
window.addEventListener('keydown',e=>{
  const panel=panels.find(p=>p.open)
  if(!panel){
    if(e.code==='Enter' && e.target.matches('summary,button:focus-visible'))e.stopImmediatePropagation()
    return
  }
  if(e.code==='Escape'){closeSettings();e.preventDefault()}
  if(e.code!=='KeyF')e.stopImmediatePropagation()
},true)

let keyboard=0, stick=0, gas=0, brake=0, previous=0, device=null
export function clearKeys(){keyboard=0}
export function poll(input,app,cancelClear,kmh) {
  const state=app.state
  let pad, available=true
  try {
    available=!!navigator.getGamepads
    if (available && document.hasFocus())
      pad=Array.from(navigator.getGamepads()).find(p=>p?.connected && p.mapping==='standard')
  } catch { available=false }
  const raw=Math.max(-1,Math.min(1,pad?.axes[0]||0))
  const dead=settings.dead/100
  stick=Math.sign(raw)*Math.pow(Math.max(0,Math.abs(raw)-dead)/(1-dead),settings.curve/100)
  stick*=1-settings.speed/100*Math.min(1,Math.max(0,(kmh-45)/65))*(1-Math.abs(stick))
  gas=(pad?.buttons[7]?.value||0)**(settings.gas/100)
  brake=(pad?.buttons[6]?.value||0)**(settings.brake/100)

  const buttons=pad?.buttons.reduce((mask,b,i)=>b.pressed?mask|(1<<i):mask,0)||0
  // 浏览器可能在首次按 A 时才公开手柄，仍消费该次输入。
  edges=device===pad?.index ? buttons & ~previous : state==='welcome' ? buttons & 1 : 0
  previous=buttons
  device=pad?.index
  actuator=pad?.vibrationActuator
  if(!pad || (state!=='paused' && state!=='start') || edge(9)){
    if(active)highlight(null)
    lastMenu=null;edit=null;held=0
  }
  if(state==='welcome'){
    if(edge(0))input.emit('welcome')
    return
  }
  if(edge(9))input.emit(state==='start'?'confirm':'pause')
  else if(state==='drive'){
    if(edge(3))input.emit('camera')
    if(edge(2))input.emit('reset')
  }else if(pad && (state==='start'||state==='paused'))menu(pad,state,input,app,cancelClear)
  if(state==='start'||state==='paused'){
    const percent=x=>Math.round(x*100)+'%'
    for(const panel of panels){
      if(!panel.getClientRects().length) continue
      const status=panel.querySelector('summary span')
      const msg=pad?(actuator?.playEffect?'手柄已连接 · 支持震动':'手柄已连接 · 未检测到震动'):available?'按任意键激活标准手柄':'浏览器未提供手柄接口'
      if(status.textContent!==msg)status.textContent=msg
      if(panel.open) panel.querySelector('.live').textContent=!pad?msg:'摇杆 '+percent(raw)+' → 转向 '+percent(stick)+'　油门 '+percent(gas)+'　刹车 '+percent(brake)
    }
  }
}
export function sample(input,dt){
  const keys=input.keys
  const target=Number(keys.has('KeyD')||keys.has('ArrowRight'))-Number(keys.has('KeyA')||keys.has('ArrowLeft'))
  let remaining=dt
  if (keyboard*target<0){
    remaining=Math.max(0,dt-Math.abs(keyboard)*.16)
    keyboard=Math.sign(keyboard)*Math.max(0,Math.abs(keyboard)-dt/.16)
  }
  const step=remaining/(target?settings.time/1000:.16)
  keyboard+=Math.max(-step,Math.min(step,target-keyboard))
  const other=input.wheel.steer+input.tiltSteer
  const steer=target||keyboard ? keyboard : Math.abs(other)>Math.abs(stick)?other:stick
  return {steer:Math.max(-1,Math.min(1,steer)),throttle:Math.max(input.throttle,gas),brake:Math.max(input.brake,brake)}
}
let active, lastMenu, held=0, repeatAt=0, edit
function highlight(el){
  active?.classList.remove('pad-focus')
  active=el
  if(!el)return
  el.classList.add('pad-focus')
  el.scrollIntoView({block:'nearest',inline:'nearest'})
}
function menu(pad,state,input,app,cancelClear){
  const root=document.getElementById(state==='start'?'start':'pause')
  const home=root.querySelector('details[open] summary')||root.querySelector(state==='start'?'#btn-start':'#btn-resume')
  const items=()=>[...root.querySelectorAll('button:enabled,summary,input[type=range]')].filter(e=>e.getClientRects().length && (e.tagName==='SUMMARY'||!e.closest('details:not([open])')))
  if(lastMenu!==state || !active?.isConnected || !active.getClientRects().length || (active.tagName!=='SUMMARY'&&active.closest('details:not([open])'))){
    highlight(home)
    lastMenu=state
  }
  const down=i=>pad.buttons[i]?.pressed
  const x=pad.axes[0]||0,y=pad.axes[1]||0
  const dir=down(12)?-1:down(13)?1:down(14)?-2:down(15)?2:
    Math.max(Math.abs(x),Math.abs(y))<.58?0:Math.abs(x)>Math.abs(y)?2*Math.sign(x):Math.sign(y)
  const now=performance.now()
  const move=dir && (dir!==held||now>=repeatAt)
  if(move)repeatAt=now+(dir===held?110:370)
  held=dir
  if(!active)return
  const slider=active.type==='range'
  const apply=()=>active.dispatchEvent(new Event('input',{bubbles:true}))
  if(edge(1)){
    if(app.clearArmed){cancelClear();return}
    if(edit){active.value=edit.value;apply();edit=null;return}
    const open=root.querySelector('details[open]')
    if(open){open.open=false;highlight(open.querySelector('summary'))}
    else if(state==='paused')input.emit('pause')
    else highlight(home)
  }else if(edge(0)){
    edit=null
    if(slider)highlight(active)
    else{
      const id=active.dataset.vehicle
      active.click()
      if(id)highlight(home)
    }
  }else if(move){
    if(slider && Math.abs(dir)===2){
      edit??={value:active.value}
      dir>0?active.stepUp():active.stepDown()
      apply()
    }else{
      cancelClear()
      edit=null
      const list=items(), i=list.indexOf(active)
      highlight(list[(i+Math.sign(dir)+list.length)%list.length])
    }
  }
}
let edges=0, actuator, nextPulse=0
const edge=i=>edges & (1<<i)
export function vibrate(kart,events){
  const now=performance.now()
  if(!actuator?.playEffect || !settings.rumble)return
  const impact=events.find(e=>e.type==='wall')?.impact||0
  if(!impact && now<nextPulse)return
  const level=settings.rumble/100
  const strong=Math.min(1,impact/9+kart.kerb*.56)*level
  const weak=Math.min(1,kart.kerb+kart.slip*.65+Math.abs(kart.bump)*12)*level
  if(strong+weak<.035)return
  nextPulse=now+55
  try{
    actuator.playEffect('dual-rumble',{duration:impact?135:65,startDelay:0,strongMagnitude:strong,weakMagnitude:weak})?.catch(()=>{})
  }catch{}
}


