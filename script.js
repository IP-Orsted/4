document.addEventListener('DOMContentLoaded', () => {
  const block3 = document.getElementById('charactimageMaelle')
  const block4 = document.querySelector('.rightsidebox')
  const block5 = document.getElementById('menu')

  if (!block3 || !block4 || !block5) return

  const initial = {
    1: document.querySelector('header.divider'),
    2: document.querySelector('.leftsidebox'),
    3: block3,
    4: block4,
    5: block5,
    6: document.getElementById('charactername'),
    7: document.querySelector('footer.divider')
  }

  const originalHtml = {}
  Object.keys(initial).forEach(k => {
    const el = initial[k]
    if (el) originalHtml[k] = el.innerHTML
  })

  function ensurePanelInBlock3() {
    let panel = document.getElementById('labPanel')
    if (panel) return panel

    panel = document.createElement('div')
    panel.id = 'labPanel'
    panel.style.background = 'rgba(0,0,0,0.65)'
    panel.style.color = '#ECCFA3'
    panel.style.padding = '12px'
    panel.style.borderRadius = '10px'
    panel.style.maxWidth = '520px'
    panel.style.margin = '12px auto 0 auto'
    panel.style.fontSize = '14px'
    panel.style.lineHeight = '1.4'
    panel.style.userSelect = 'text'

    block3.appendChild(panel)
    return panel
  }

  function getCookie(name) {
    const cookies = document.cookie.split(';').map(x => x.trim())
    for (const c of cookies) {
      const eq = c.indexOf('=')
      if (eq < 0) continue
      const k = c.slice(0, eq)
      const v = c.slice(eq + 1)
      if (k === name) return decodeURIComponent(v)
    }
    return ''
  }

  function setCookie(name, value) {
    document.cookie = `${name}=${encodeURIComponent(value)}`
  }

  function deleteCookie(name) {
    document.cookie = `${name}=`
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT`
  }

  function swapBlocks4and5() {
    const a = block4
    const b = block5
    const aParent = a.parentNode
    const bParent = b.parentNode
    if (!aParent || !bParent) return

    const aPlace = document.createElement('div')
    const bPlace = document.createElement('div')

    aParent.replaceChild(aPlace, a)
    bParent.replaceChild(bPlace, b)

    bParent.replaceChild(a, bPlace)
    aParent.replaceChild(b, aPlace)
  }

  swapBlocks4and5()

  function ellipseAreaToBlock3() {
    const a = 8
    const b = 5
    const area = Math.PI * a * b

    const panel = ensurePanelInBlock3()
    let out = document.getElementById('ellipseOut')
    if (!out) {
      out = document.createElement('div')
      out.id = 'ellipseOut'
      panel.appendChild(out)
    }
    out.textContent = `Площа овала при a=${a} b=${b} дорівнює ${area.toFixed(2)}`
  }

  ellipseAreaToBlock3()

  function renderWordCountForm() {
    const panel = ensurePanelInBlock3()

    let formWrap = document.getElementById('wordFormWrap')
    if (!formWrap) {
      formWrap = document.createElement('div')
      formWrap.id = 'wordFormWrap'
      formWrap.style.marginTop = '10px'
      panel.appendChild(formWrap)
    }

    formWrap.innerHTML = ''

    const title = document.createElement('div')
    title.textContent = 'Підрахунок слів'
    title.style.fontWeight = 'bold'
    title.style.marginBottom = '6px'
    formWrap.appendChild(title)

    const textarea = document.createElement('textarea')
    textarea.id = 'wordText'
    textarea.rows = 3
    textarea.style.width = '100%'
    textarea.style.boxSizing = 'border-box'
    textarea.placeholder = 'Введи текст через пробіли'
    formWrap.appendChild(textarea)

    const btn = document.createElement('button')
    btn.type = 'button'
    btn.textContent = 'Порахувати слова'
    btn.style.marginTop = '8px'
    btn.addEventListener('click', () => {
      const txt = textarea.value || ''
      const count = txt
        .split(' ')
        .map(x => x.trim())
        .filter(x => x.length > 0).length

      alert(`Кількість слів: ${count}`)
      setCookie('wordCountInfo', `Кількість слів: ${count}`)
    })
    formWrap.appendChild(btn)
  }

  function handleCookieFlow() {
    const saved = getCookie('wordCountInfo')

    if (saved) {
      const ok = confirm(`${saved}\nВидалити ці дані з cookies`)
      if (ok) {
        deleteCookie('wordCountInfo')
        location.reload()
        return
      }

      alert('Cookies існують. Перезавантаж сторінку щоб повернутися до форми')
      return
    }

    renderWordCountForm()
  }

  handleCookieFlow()

  function applyAlignFromStorage() {
    const a3 = localStorage.getItem('align3') === '1'
    const a4 = localStorage.getItem('align4') === '1'
    const a5 = localStorage.getItem('align5') === '1'

    block3.style.textAlign = a3 ? 'left' : ''
    block4.style.textAlign = a4 ? 'left' : ''
    block5.style.textAlign = a5 ? 'left' : ''
  }

  function ensureAlignForm() {
    const panel = ensurePanelInBlock3()
    let wrap = document.getElementById('alignWrap')
    if (wrap) return wrap

    wrap = document.createElement('div')
    wrap.id = 'alignWrap'
    wrap.style.marginTop = '12px'
    panel.appendChild(wrap)

    const title = document.createElement('div')
    title.textContent = 'Вирівнювання по лівому краю по dblclick'
    title.style.fontWeight = 'bold'
    title.style.marginBottom = '6px'
    wrap.appendChild(title)

    function makeBox(id, label) {
      const line = document.createElement('label')
      line.style.display = 'block'
      line.style.cursor = 'pointer'

      const cb = document.createElement('input')
      cb.type = 'checkbox'
      cb.id = id
      cb.style.marginRight = '6px'

      line.appendChild(cb)
      line.appendChild(document.createTextNode(label))
      wrap.appendChild(line)

      return cb
    }

    const cb3 = makeBox('alignCb3', 'Блок 3')
    const cb4 = makeBox('alignCb4', 'Блок 4')
    const cb5 = makeBox('alignCb5', 'Блок 5')

    cb3.checked = localStorage.getItem('align3') === '1'
    cb4.checked = localStorage.getItem('align4') === '1'
    cb5.checked = localStorage.getItem('align5') === '1'

    applyAlignFromStorage()

    const btn = document.createElement('button')
    btn.type = 'button'
    btn.textContent = 'Застосувати вирівнювання'
    btn.style.marginTop = '10px'
    btn.style.display = 'block'

    btn.addEventListener('dblclick', () => {
      localStorage.setItem('align3', cb3.checked ? '1' : '0')
      localStorage.setItem('align4', cb4.checked ? '1' : '0')
      localStorage.setItem('align5', cb5.checked ? '1' : '0')
      applyAlignFromStorage()
    })

    wrap.appendChild(btn)
    return wrap
  }

  ensureAlignForm()

  function ensureEditList() {
    const panel = ensurePanelInBlock3()
    let list = document.getElementById('editList')
    if (list) return list

    const title = document.createElement('div')
    title.textContent = 'Редагування блоків 1..7'
    title.style.fontWeight = 'bold'
    title.style.marginTop = '12px'
    title.style.marginBottom = '6px'
    panel.appendChild(title)

    list = document.createElement('ol')
    list.id = 'editList'
    list.style.margin = '0'
    list.style.paddingLeft = '18px'
    list.style.cursor = 'pointer'

    for (let i = 1; i <= 7; i++) {
      const li = document.createElement('li')
      li.textContent = `Блок ${i}`
      li.dataset.block = String(i)
      li.tabIndex = 0
      list.appendChild(li)
    }

    panel.appendChild(list)

    list.addEventListener('click', e => {
      const li = e.target.closest('li')
      if (!li) return
      const n = Number(li.dataset.block)
      if (!initial[n]) return
      showEditorFor(n)
    })

    return list
  }

  function loadEdits() {
    for (let i = 1; i <= 7; i++) {
      const el = initial[i]
      if (!el) continue
      const saved = localStorage.getItem(`edited_block_${i}`)
      if (!saved) continue
      setBlockHtml(i, saved, true)
      addDeleteButton(i)
    }
  }

  function setBlockHtml(n, html, italic) {
    const el = initial[n]
    if (!el) return
    el.innerHTML = html
    el.style.fontStyle = italic ? 'italic' : ''
  }

  function showEditorFor(n) {
    const panel = ensurePanelInBlock3()

    let editor = document.getElementById('editorWrap')
    if (!editor) {
      editor = document.createElement('div')
      editor.id = 'editorWrap'
      editor.style.marginTop = '10px'
      editor.style.paddingTop = '10px'
      editor.style.borderTop = '1px solid rgba(236,207,163,0.35)'
      panel.appendChild(editor)
    }

    editor.innerHTML = ''

    const head = document.createElement('div')
    head.textContent = `Редагування блока ${n}`
    head.style.fontWeight = 'bold'
    head.style.marginBottom = '6px'
    editor.appendChild(head)

    const ta = document.createElement('textarea')
    ta.rows = 6
    ta.style.width = '100%'
    ta.style.boxSizing = 'border-box'

    const current = localStorage.getItem(`edited_block_${n}`)
    ta.value = current ? current : (initial[n] ? initial[n].innerHTML : '')
    editor.appendChild(ta)

    const save = document.createElement('button')
    save.type = 'button'
    save.textContent = 'Зберегти вміст'
    save.style.marginTop = '8px'
    save.addEventListener('click', () => {
      const html = ta.value
      localStorage.setItem(`edited_block_${n}`, html)
      setBlockHtml(n, html, true)
      addDeleteButton(n)
    })
    editor.appendChild(save)
  }

  function addDeleteButton(n) {
    const el = initial[n]
    if (!el) return

    const existing = el.querySelector(`[data_del_btn="1"][data_block="${n}"]`)
    if (existing) existing.remove()

    const btn = document.createElement('button')
    btn.type = 'button'
    btn.textContent = 'Видалити зміни'
    btn.setAttribute('data_del_btn', '1')
    btn.setAttribute('data_block', String(n))
    btn.style.display = 'block'
    btn.style.margin = '10px auto 0 auto'

    btn.addEventListener('click', () => {
      localStorage.removeItem(`edited_block_${n}`)
      el.innerHTML = originalHtml[n] || ''
      el.style.fontStyle = ''
      btn.remove()
    })

    el.appendChild(btn)
  }

  ensureEditList()
  loadEdits()
})
