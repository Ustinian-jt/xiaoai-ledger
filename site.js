(() => {
  const el = id => document.getElementById(id)
  const message = el('channel')
  const userAgent = navigator.userAgent
  const appleMobile = /iPhone|iPad|iPod/i.test(userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  if (appleMobile) {
    message.textContent = '当前只开放安卓体验版，iPhone 和 iPad 无法安装。可复制链接发到安卓手机。'
    message.hidden = false
    el('download').hidden = true
    document.querySelector('.actions').classList.add('apple')
  } else if (/MicroMessenger|\bQQ\//i.test(userAgent)) {
    message.textContent = '请点右上角菜单，选择「在浏览器打开」后下载。也可以复制链接到手机浏览器。'
    message.hidden = false
  }
  const copy = el('copy')
  copy.hidden = false
  copy.addEventListener('click', async () => {
    const field = el('url')
    const url = el('apk').href
    try {
      await navigator.clipboard.writeText(url)
      field.hidden = true
      el('notice').textContent = '下载链接已复制'
    } catch {
      field.value = url
      field.hidden = false
      field.focus()
      field.select()
      field.setSelectionRange(0, url.length)
      el('notice').textContent = '请长按下方链接复制'
    }
  })
  const tabs = document.querySelector('.tabs')
  const buttons = [...tabs.querySelectorAll('button')]
  const screen = el('screen')
  let current = 0
  function preview(index) {
    current = (index + buttons.length) % buttons.length
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === current)))
    const b = buttons[current]
    screen.alt = '小爱账本' + b.textContent + '界面，演示账目'
    screen.src = b.dataset.view + '.png'
  }
  buttons.forEach((button, i) => button.addEventListener('click', () => preview(i)))
  tabs.addEventListener('keydown', event => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    event.preventDefault()
    preview(current + (event.key === 'ArrowRight' ? 1 : -1))
    buttons[current].focus()
  })
  let origin
  screen.addEventListener('touchstart', e => { origin = e.touches[0] }, { passive: true })
  screen.addEventListener('touchend', e => {
    if (!origin) return
    const dx = e.changedTouches[0].clientX - origin.clientX
    const dy = e.changedTouches[0].clientY - origin.clientY
    origin = undefined
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) preview(current + (dx < 0 ? 1 : -1))
  }, { passive: true })
  tabs.hidden = false
})()
