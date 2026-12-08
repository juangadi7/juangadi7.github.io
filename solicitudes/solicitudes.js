// Reproduce las ejecuciones reales grabadas en data.js (window.SOLICITUDES).
(function () {
  const T = window.T || ((s, v) => { if (v) for (const k in v) s = s.replace('{' + k + '}', v[k]); return s })
  const D = window.SOLICITUDES || []
  const $ = (id) => document.getElementById(id)
  const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  const ORDEN = ['entra', 'valida', 'busca', 'guarda', 'avisa', 'responde']
  const byId = Object.fromEntries(D.map((e) => [e.id, e]))
  const reqDe = (e) => (typeof e.req === 'string' ? byId[e.req].req : e.req)
  const seg = (ms) => (window.LANG === 'en' ? (ms / 1000).toFixed(1) : (ms / 1000).toFixed(1).replace('.', ',')) + ' s'

  const lista = $('lista')
  const pasos = [...document.querySelectorAll('#pipe li')]
  const cards = [...document.querySelectorAll('.s-out .card')]
  let timers = []
  let actual = 0

  D.forEach((e, i) => {
    const b = document.createElement('button')
    b.type = 'button'
    b.setAttribute('role', 'option')
    b.innerHTML = `<span class="n${e.malo ? ' malo' : ''}" aria-hidden="true">${i + 1}</span><span><span class="t">${esc(e.titulo)}</span><span class="s">${esc(e.sub)}</span></span>`
    b.addEventListener('click', () => {
      mostrar(i)
      if (matchMedia('(max-width: 960px)').matches) $('pipe').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    })
    lista.appendChild(b)
  })

  // JSON coloreado, con el request_id resaltado
  function json(o) {
    const lineas = Object.entries(o).map(([k, v]) => {
      let val = JSON.stringify(v)
      let cls = 'v'
      if (k === 'request_id') cls = 'id'
      else if (k === 'duplicate') cls = 'v' // ni bueno ni malo: solo informa
      else if (v === true) cls = 't'
      else if (v === false || v === 'not_registered' || v === 'invalid') cls = 'f'
      return `  <span class="k">"${esc(k)}"</span>: <span class="${cls}">${esc(val)}</span>`
    })
    return '{\n' + lineas.join(',\n') + '\n}'
  }

  function aviso(r) {
    return `<b>Nueva solicitud de servicio</b> (demo, datos ficticios)\n<b>ID:</b> ${esc(r.request_id)}\n<b>Servicio:</b> ${esc(r.service_type === 'repair' ? 'reparación' : r.service_type)} · ${esc(r.town)}\n<b>Cliente:</b> ${esc(r.name)} · ${esc(r.contact)}\n<b>Descripción:</b> ${esc(r.description)}`
  }

  function pintarIntento(e, k, animar) {
    const it = e.intentos[k]
    ;[...$('intentos').children].forEach((b, j) => b.setAttribute('aria-selected', String(j === k)))
    $('http').innerHTML = `<b class="c${String(it.http)[0]}">HTTP ${it.http}</b>${seg(it.ms)} · ${T('ejecución n.º')} ${it.exec} ${window.LANG === 'en' ? 'in' : 'en'} n8n`
    $('resp').innerHTML = json(it.resp)
    timers.forEach(clearTimeout); timers = []
    pasos.forEach((p) => { p.className = ''; p.querySelector('em')?.remove() })
    const pinta = (i) => {
      const [estado, txt] = it.pasos[ORDEN[i]]
      const li = pasos[i]
      li.classList.add('on', estado)
      if (txt) { const em = document.createElement('em'); em.textContent = txt; li.appendChild(em) }
    }
    if (!animar || reduce) { ORDEN.forEach((_, i) => pinta(i)); return }
    ORDEN.forEach((_, i) => timers.push(setTimeout(() => pinta(i), 100 + i * 260)))
  }

  function mostrar(i) {
    actual = i
    const e = D[i]
    const r = reqDe(e)
    ;[...lista.children].forEach((b, j) => b.setAttribute('aria-selected', String(j === i)))

    $('req').innerHTML = json(r)

    // pestañas de intentos / envíos
    const tabs = $('intentos'); tabs.innerHTML = ''
    if (e.intentos.length > 1) {
      e.intentos.forEach((it, k) => {
        const b = document.createElement('button')
        b.type = 'button'; b.setAttribute('role', 'tab'); b.textContent = it.etiqueta
        b.addEventListener('click', () => pintarIntento(e, k, true))
        tabs.appendChild(b)
      })
      $('pnota').textContent = T('Este escenario tiene {n} ejecuciones: pulsa cada una para ver su recorrido.', { n: e.intentos.length })
    } else $('pnota').textContent = ''

    // línea de tiempo (solo envíos simultáneos)
    const lin = $('linea')
    if (e.linea) {
      const t = e.linea.map((x) => ({ ...x, a: parseFloat(x.ini), b: parseFloat(x.fin) }))
      const min = Math.min(...t.map((x) => x.a)), max = Math.max(...t.map((x) => x.b)), span = max - min
      $('barras').innerHTML = t.map((x) =>
        `<div class="barra ${x.e.toLowerCase()}"><span>${T('Envío')} ${x.e}</span><span class="pista"><span class="seg" style="left:${((x.a - min) / span) * 100}%;width:${Math.max(((x.b - x.a) / span) * 100, 3)}%">${e.base}${x.ini} → ${x.fin}</span></span></div>`).join('') +
        `<div class="eje"><span>${e.base}${t[0].ini}</span><span>${(span).toFixed(1).replace('.', ',')} s</span></div>`
      lin.hidden = false
      lin.classList.toggle('malo', !!e.malo)
    } else lin.hidden = true

    // hoja
    $('hoja').innerHTML = e.filas.length
      ? `<table class="hoja"><thead><tr><th>request_id</th><th>${T('nombre')}</th><th>${T('aviso')}</th></tr></thead><tbody>${e.filas.map((f) =>
          `<tr class="${f.dup ? 'dup' : ''}"><td class="id">${esc(r.request_id)}</td><td>${esc(r.name)}</td><td><span class="st ${f.aviso}">${T(f.aviso)}</span>${f.error ? `<div class="err">${esc(f.error)}</div>` : ''}</td></tr>`).join('')}</tbody></table>` +
        (e.filas.length > 1 ? '<p class="dupnota">' + T('Dos filas con el mismo ID: el duplicado que la cola evita.') + '</p>' : '')
      : `<p class="vacio"><b>${T('Ninguna fila.')}</b> ${T('No se ha escrito nada.')}</p>${e.log ? `<p class="log">${T('Tabla de fallos de n8n')} → ${esc(e.log)}</p>` : ''}`

    // telegram
    $('tg').innerHTML = e.avisos
      ? `<div class="tgs">${Array.from({ length: e.avisos }, () => `<div class="bubble">${aviso(r)}</div>`).join('')}</div>`
      : `<p class="vacio"><b>${T('No sale ningún aviso nuevo.')}</b> ${T(e.id === 'repetida' ? 'Ya se envió la primera vez.' : e.id === 'falla-telegram' ? 'Telegram lo rechazó; queda marcado para reintentar.' : 'No hay nada que avisar.')}</p>`

    // agente
    $('agente').innerHTML = e.chat
      ? `<div class="chat">${e.chat.map(([q, t, c]) => `<p class="${q}${c ? ' ' + c : ''}">${esc(t)}</p>`).join('')}</div>`
      : `<div class="chat"><p class="a${e.intentos.at(-1).http >= 300 ? ' err' : ' ok'}">${esc(e.agente)}</p></div>`

    const exp = $('exp'); exp.textContent = e.nota; exp.classList.toggle('malo', !!e.malo)

    cards.forEach((c) => c.classList.remove('on'))
    if (reduce) cards.forEach((c) => c.classList.add('on'))
    else cards.forEach((c) => timers.push(setTimeout(() => c.classList.add('on'), 200 + (+c.dataset.show) * 240)))
    const k = e.intentos.length - 1
    pintarIntento(e, k, true)
    cards.forEach((c) => timers.push(setTimeout(() => c.classList.add('on'), 200 + (+c.dataset.show) * 240)))
  }

  // mediana real de las ejecuciones completas (las que llegan a guardar o avisar)
  const ms = D.flatMap((e) => e.intentos).filter((it) => it.pasos.guarda[0] === 'ok' || it.pasos.avisa[0] === 'ok').map((it) => it.ms).sort((a, b) => a - b)
  if (ms.length) $('n-ms').textContent = seg(ms[Math.floor(ms.length / 2)]).replace(',0 s', ' s')

  if (D.length) mostrar(0)
})()
