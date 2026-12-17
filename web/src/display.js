export function installDisplay(app, resize) {
  const root = document.documentElement
  const current = () => document.fullscreenElement || document.webkitFullscreenElement
  const enter = root.requestFullscreen || root.webkitRequestFullscreen
  const leave = document.exitFullscreen || document.webkitExitFullscreen
  const supported = enter && leave && (document.fullscreenEnabled ?? document.webkitFullscreenEnabled ?? true)
  const buttons = [...document.querySelectorAll('[data-fullscreen]')]
  const mobile = matchMedia('(pointer: coarse)')
  let pending = false, locked = false, auto = true
  function refresh() {
    for (const button of buttons) {
      button.disabled = !supported
      button.hidden = !supported
      button.textContent = !supported ? '当前浏览器不支持全屏' : current() ? '退出全屏' : '进入全屏'
      button.setAttribute('aria-pressed',String(!!current()))
    }
    if (!current() && locked) {
      try { screen.orientation.unlock() } catch {}
      locked = false
    }
    requestAnimationFrame(resize)
  }
  async function toggle() {
    if (!supported || pending) return
    pending = true
    try {
      if (current()) {
        auto = false
        await leave.call(document)
      } else {
        await enter.call(root)
        if (current() && mobile.matches && screen.orientation?.lock) {
          try { await screen.orientation.lock('landscape'); locked = true } catch {}
        }
      }
    } catch {
      const hint = document.getElementById('display-note')
      hint.textContent = '浏览器未允许全屏，可继续窗口驾驶或点击全屏按钮重试'
      hint.hidden = false
      setTimeout(()=>{hint.hidden=true},3200)
    } finally { pending = false; refresh() }
  }
  buttons.forEach(b=>b.addEventListener('click',toggle))
  document.addEventListener('fullscreenchange',refresh)
  document.addEventListener('webkitfullscreenchange',refresh)
  window.addEventListener('keydown',e=>{
    if (e.code !== 'KeyF' || e.repeat || e.altKey || e.ctrlKey || e.metaKey ||
        e.target.closest('input,textarea,select,[contenteditable]')) return
    e.preventDefault()
    toggle()
  })
  document.getElementById('btn-start').addEventListener('click',e=>{
    if (auto && mobile.matches && e.isTrusted && !current() && app.state==='start') toggle()
  },true)
  // 只拦截驾驶中的页面手势，让 Pointer Events 继续分发给各根手指。
  for (const type of ['contextmenu','selectstart','dblclick','gesturestart','gesturechange','touchmove']) {
    document.addEventListener(type,e=>{
      if (app.state==='drive' && e.cancelable && e.target.closest?.('#app')) e.preventDefault()
    },{capture:true,passive:false})
  }
  refresh()
}
