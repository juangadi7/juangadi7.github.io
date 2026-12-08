// Consola en vivo: consulta el endpoint público de n8n y dibuja cada ejecución real.
// Todo lo que viene del servidor lo escribió un visitante: se escapa siempre.
(function () {
  const T = window.T || ((s, v) => { if (v) for (const k in v) s = s.replace('{' + k + '}', v[k]); return s })
  const LOC = window.LANG === 'en' ? 'en-GB' : 'es-ES'
  const N8N = 'https://brisa-n8n-bt8u.onrender.com'
  const ESTADO = N8N + '/webhook/demo/estado'
  const CANAL = 'brisaclima_demo'

  const $ = (id) => document.getElementById(id)
  const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  const msTxt = (ms) => (ms == null ? '' : ms < 1000 ? Math.round(ms) + ' ms' : (window.LANG === 'en' ? (ms / 1000).toFixed(2) : (ms / 1000).toFixed(2).replace('.', ',')) + ' s')
  const hace = (iso) => {
    const s = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1000)
    if (s < 60) return T('hace {n} s', { n: Math.round(s) })
    if (s < 3600) return T('hace {n} min', { n: Math.round(s / 60) })
    if (s < 86400) return T('hace {n} h', { n: Math.round(s / 3600) })
    return new Date(iso).toLocaleDateString(LOC, { day: 'numeric', month: 'short' })
  }
  const hora = (iso) => (iso ? new Date(iso).toLocaleTimeString(LOC, { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '')

  const ESTADOS = {
    registered: ['Registrada', 'ok'], not_registered: ['No registrada', 'bad'], invalid: ['Rechazada', 'bad'], busy: ['Límite', 'warn'],
  }
  const etiqueta = (ex) => {
    if (!ex.finished && ex.status === 'running') return [T('En curso'), 'warn']
    const r = ex.response
    if (!r) return [ex.status === 'error' ? T('Error') : '—', ex.status === 'error' ? 'bad' : '']
    if (r.status === 'registered' && r.duplicate && r.notified) return [T('Repetida'), 'ok']
    if (r.status === 'registered' && r.notified === false) return [T('Sin aviso'), 'warn']
    return ESTADOS[r.status] ? [T(ESTADOS[r.status][0]), ESTADOS[r.status][1]] : [r.status, '']
  }
  const servicio = (nodo) => (nodo.startsWith('Fallo') ? '' : /Sheets|fila|aviso enviado|aviso fallido/i.test(nodo) ? 'svc-sheets' : /Telegram/i.test(nodo) && !/Fallo/.test(nodo) ? 'svc-tg' : /Webhook|Responder/.test(nodo) ? 'svc-web' : '')

  // JSON coloreado
  function json(o) {
    if (!o) return '—'
    const val = (k, v) => {
      if (k === 'request_id' && v) return `<span class="id">${esc(JSON.stringify(v))}</span>`
      if (v === true) return '<span class="t">true</span>'
      if (v === false) return '<span class="f">false</span>'
      if (v === null) return '<span class="n">null</span>'
      if (typeof v === 'number') return `<span class="n">${v}</span>`
      if (Array.isArray(v)) return esc(JSON.stringify(v))
      const bad = ['not_registered', 'invalid', 'busy'].includes(v)
      return `<span class="${bad ? 'f' : 's'}">${esc(JSON.stringify(v))}</span>`
    }
    const l = Object.entries(o).filter(([, v]) => v !== undefined).map(([k, v]) => `  <span class="k">"${esc(k)}"</span>: ${val(k, v)}`)
    return '{\n' + l.join(',\n') + '\n}'
  }

  const srv = $('srv'), srvT = $('srv-t'), srvMeta = $('srv-meta')
  const feed = $('feed'), traza = $('traza')
  let datos = []
  let visto = new Set()
  let primera = true
  let elegido = null
  let animando = null
  let fallos = 0
  let ultimoCambio = Date.now()

  function setSrv(s, t, meta) { srv.dataset.s = s; srvT.textContent = t; srvMeta.textContent = meta || '' }

  function pintarFeed(nuevas) {
    if (!datos.length) { feed.innerHTML = '<li class="feed-empty">' + T('Aún no hay solicitudes. Escribe al agente y aparecerá aquí.') + '</li>'; return }
    feed.innerHTML = datos.map((ex) => {
      const [t, c] = etiqueta(ex)
      const who = ex.input ? `${ex.input.service_type || ''} · ${ex.input.town || ''}` : T('petición')
      return `<li class="${nuevas.has(ex.id) ? 'nueva' : ''}"><button type="button" data-id="${esc(ex.id)}" aria-current="${ex.id === elegido}">
        <span class="f-top"><span class="f-id">${esc(ex.input?.request_id || '#' + ex.id)}</span><span class="f-st ${c}">${esc(t)}</span></span>
        <span class="f-sub">#${esc(ex.id)} · ${esc(hace(ex.startedAt))} · ${esc(who)}</span></button></li>`
    }).join('')
  }
  feed.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-id]')
    if (!b) return
    elegido = b.dataset.id
    pintarFeed(new Set())
    mostrar(datos.find((x) => String(x.id) === elegido), false)
  })

  function pintarHoja(ex, animar) {
    const f = ex.sheet
    const op = $('c-sheet-op')
    const nodos = ex.steps.map((s) => s.node)
    if (nodos.includes('Crear fila')) { op.textContent = T('append · fila nueva'); op.className = 'c-tag ok' }
    else if (ex.decision?.existe) { op.textContent = T('ya existía · no se duplica'); op.className = 'c-tag warn' }
    else { op.textContent = ''; op.className = 'c-tag' }
    if (!f) {
      const s = ex.steps.find((x) => /Sheets|fila/.test(x.node) && !x.ok)
      $('c-sheet').innerHTML = `<p class="c-empty">${s ? T('Google Sheets falló: ') + esc(s.error || 'error') : T('No se escribió nada en la hoja.')}</p>`
      return
    }
    const cols = ['request_id', 'recibida', 'nombre', 'contacto', 'localidad', 'servicio', 'descripcion', 'aviso', 'aviso_enviado']
    const celda = (k) => (k === 'aviso' ? `<span class="st ${esc(f[k])}">${esc(T(f[k]))}</span>` : esc(k === 'recibida' || k === 'aviso_enviado' ? (f[k] ? new Date(f[k]).toLocaleString(LOC) : '') : f[k]))
    $('c-sheet').innerHTML = `<table><thead><tr><th class="rn"></th>${cols.map((c, i) => `<th>${String.fromCharCode(65 + i)} · ${esc(c)}</th>`).join('')}</tr></thead>
      <tbody><tr class="${animar ? 'nueva' : ''}"><td class="rn">…</td>${cols.map((c) => `<td title="${esc(f[c])}">${celda(c)}</td>`).join('')}</tr></tbody></table>
      <p class="c-nota">${T('Fila tal como la devuelve la API de Google Sheets. El contacto se oculta en esta página; la hoja privada lo guarda completo.')}</p>`
  }

  function pintarTg(ex, animar) {
    const t = ex.telegram
    const link = $('c-tg-link')
    if (!t) {
      link.hidden = true
      const repetida = ex.decision?.existe && ex.decision?.aviso_previo === 'enviado'
      $('c-tg').innerHTML = `<p class="c-empty">${repetida ? T('El aviso ya se había enviado antes: n8n no lo repite.') : T('No se envió aviso.')}</p>`
      return
    }
    if (!t.sent) { link.hidden = true; $('c-tg').innerHTML = `<p class="c-empty" style="color:var(--c-bad)">${T('Telegram falló: {e}. La fila queda como «fallido» y un reintento con el mismo ID solo reenvía el aviso.', { e: esc(t.error) })}</p>`; return }
    link.hidden = false
    link.href = `https://t.me/${encodeURIComponent(t.chat || CANAL)}/${encodeURIComponent(t.message_id)}`
    const cuerpo = esc(t.text).replace(/^(ID|Servicio|Cliente|Descripción):/gm, '<b>$1:</b>').replace(/^(Nueva solicitud de servicio)/, '<b>$1</b>')
    $('c-tg').innerHTML = `<div class="tgw${animar ? ' flash' : ''}"><div class="tgb"><div class="who">${T('Brisa Clima · avisos')}</div>${cuerpo}<span class="hora">${esc(hora(t.at))} ✓✓</span></div></div>`
  }

  function pintarCards(ex, animar) {
    $('c-req').innerHTML = json(ex.input)
    const r = ex.response
    const http = $('c-http')
    http.textContent = r ? 'HTTP ' + r.http : ''
    http.className = 'c-tag ' + (!r ? '' : r.http === 200 ? 'ok' : r.http === 429 ? 'warn' : 'bad')
    $('c-resp').innerHTML = r ? json({ received: r.status === 'registered', ...r, http: undefined }) : '—'
    pintarHoja(ex, animar)
    pintarTg(ex, animar)
  }

  function mostrar(ex, animar) {
    if (!ex) return
    if (animando) { animando.forEach(clearTimeout); animando = null }
    $('ex-id').textContent = '#' + ex.id
    const total = ex.ms ?? (ex.steps.length ? Math.max(...ex.steps.map((s) => s.at + s.ms)) : 0)
    const sh = ex.steps.filter((s) => !s.node.startsWith('Fallo') && /Sheets|fila|aviso enviado|aviso fallido/i.test(s.node)).reduce((a, s) => a + s.ms, 0)
    const tg = ex.steps.filter((s) => s.node === 'Avisar por Telegram').reduce((a, s) => a + s.ms, 0)
    $('ex-total').innerHTML = `${T('total')} <b>${msTxt(total)}</b>${sh ? ' · Sheets ' + msTxt(sh) : ''}${tg ? ' · Telegram ' + msTxt(tg) : ''}`
    const escala = Math.max(total, 1)
    traza.innerHTML = ex.steps.length ? ex.steps.map((s) => {
      const cls = servicio(s.node)
      return `<li class="${cls} ${s.ok ? 'ok' : 'bad'}"><span class="ico"></span><span class="nom ${cls}" title="${esc(s.node)}">${esc(s.node)}</span>
        <span class="pista"><span class="seg" style="left:${(s.at / escala) * 100}%;width:${Math.max((s.ms / escala) * 100, 0.6)}%"></span></span>
        <span class="ms">${msTxt(s.ms)}</span>${s.error ? `<span class="err">${esc(s.error)}</span>` : ''}</li>`
    }).join('') : '<li class="traza-vacia">' + T('Ejecución en curso…') + '</li>'

    const filas = [...traza.querySelectorAll('li')]
    const cards = [...document.querySelectorAll('.consola .cc')]
    if (!animar || reduce || !ex.steps.length) {
      filas.forEach((li) => li.classList.add('on'))
      pintarCards(ex, false)
      return
    }
    // Reproduce la ejecución a su velocidad real (mínimo 1,5 s para que se pueda seguir)
    const fact = total < 1500 ? 1500 / escala : 1
    animando = []
    pintarCards({ ...ex, response: null, sheet: null, telegram: null, decision: null, steps: [] }, false)
    $('c-req').innerHTML = json(ex.input)
    cards[0].classList.add('flash'); animando.push(setTimeout(() => cards[0].classList.remove('flash'), 900))
    ex.steps.forEach((s, i) => {
      animando.push(setTimeout(() => filas[i].classList.add('run'), s.at * fact))
      animando.push(setTimeout(() => {
        filas[i].classList.remove('run'); filas[i].classList.add('on')
        if (s.node === 'Crear fila' || s.node === 'Marcar aviso enviado' || s.node === 'Marcar aviso fallido') { pintarHoja(ex, true); cards[2].classList.add('flash') }
        if (s.node === 'Avisar por Telegram') { pintarTg(ex, true); cards[3].classList.add('flash') }
      }, (s.at + s.ms) * fact))
    })
    animando.push(setTimeout(() => {
      pintarCards(ex, false)
      cards[1].classList.add('flash')
      setTimeout(() => cards.forEach((c) => c.classList.remove('flash')), 1200)
    }, total * fact + 120))
  }

  async function consultar() {
    const t0 = performance.now()
    const lento = setTimeout(() => {
      if (fallos === 0 && datos.length) setSrv('ocupado', T('n8n está procesando una solicitud…'), '')
      else setSrv('despertando', T('Despertando el servidor (puede tardar hasta 1 min)…'), T('Render, plan gratuito'))
    }, 2500)
    try {
      const ctl = new AbortController()
      const corte = setTimeout(() => ctl.abort(), 70000)
      const r = await fetch(ESTADO, { cache: 'no-store', signal: ctl.signal })
      clearTimeout(corte)
      if (!r.ok) throw new Error('HTTP ' + r.status)
      const j = await r.json()
      const lat = Math.round(performance.now() - t0)
      fallos = 0
      setSrv('online', T('n8n en línea'), `Render · Frankfurt · ${lat} ms`)
      const lista = Array.isArray(j.executions) ? j.executions : []
      const nuevas = new Set(lista.filter((e) => !visto.has(e.id)).map((e) => e.id))
      const cambio = nuevas.size > 0 || JSON.stringify(lista.map((e) => [e.id, e.status])) !== JSON.stringify(datos.map((e) => [e.id, e.status]))
      datos = lista
      lista.forEach((e) => visto.add(e.id))
      if (primera) {
        primera = false
        elegido = datos[0]?.id ?? null
        pintarFeed(new Set())
        mostrar(datos[0], false)
      } else if (cambio) {
        ultimoCambio = Date.now()
        const nueva = lista.find((e) => nuevas.has(e.id))
        if (nueva) elegido = nueva.id
        pintarFeed(nuevas)
        const ex = datos.find((e) => e.id === elegido)
        if (ex) mostrar(ex, !!nueva)
      } else {
        // refresca los «hace X s»
        pintarFeed(new Set())
      }
    } catch (e) {
      fallos++
      if (fallos >= 2) setSrv('offline', T('Sin conexión con n8n'), T('reintentando…'))
    } finally {
      clearTimeout(lento)
    }
  }

  // Sondeo: cada 2 s si la pestaña está visible y hubo actividad reciente; si no, cada 10 s.
  async function bucle() {
    if (document.visibilityState === 'visible') await consultar()
    const quieto = Date.now() - ultimoCambio > 5 * 60e3
    setTimeout(bucle, fallos ? 5000 : quieto ? 10000 : 2000)
  }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') ultimoCambio = Date.now() })
  // Cuando el visitante escribe en el agente, el foco pasa al iframe: acelera el sondeo
  window.addEventListener('blur', () => { if (document.activeElement?.id === 'agente-vivo') ultimoCambio = Date.now() })
  bucle()
})()
