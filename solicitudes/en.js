// Versión en inglés de la página de Solicitudes. Se carga después de data.js y antes de los scripts que pintan.
// El idioma se elige como en la portada (botón ES/EN, ?lang=en o lo guardado); al cambiar se recarga la página.
(() => {
  let lang = 'es'
  try { lang = localStorage.getItem('lang') || 'es' } catch {}
  const q = new URLSearchParams(location.search).get('lang')
  if (q === 'en' || q === 'es') lang = q
  const en = lang === 'en'
  const PAGE = {
 "Cuando confirmes, baja: aquí debajo verás lo que hace n8n.": "Once you confirm, scroll down: you’ll see what n8n does right below.",
 "En vivo": "Live",
 "Pruebas": "Tests",
 "Resultados": "Results",
 "Cómo está hecho": "How it’s built",
 "Código": "Code",
 "Proyecto · agentes de IA + automatización": "Project · AI agents + automation",
 "Solicitudes sin duplicados": "Duplicate-free requests",
 "Un agente de IA atiende a los clientes de una empresa de climatización y, cuando confirman, manda la solicitud a n8n. n8n la guarda en Google Sheets y avisa al equipo por Telegram.": "An AI agent serves the customers of an air-conditioning company and, once they confirm, sends the request to n8n. n8n saves it to Google Sheets and notifies the team on Telegram.",
 "Lo difícil no era conectarlo, sino que no se duplique ni se pierda nada aunque el cliente reintente, falle Google, falle Telegram o lleguen dos envíos a la vez. Lo probé rompiendo cada pieza a propósito.": "The hard part wasn’t connecting it, but making sure nothing gets duplicated or lost when the customer retries, Google fails, Telegram fails or two submissions arrive at once. I tested it by breaking each piece on purpose.",
 "<span class=\"dot-live\" aria-hidden=\"true\"></span> En vivo": "<span class=\"dot-live\" aria-hidden=\"true\"></span> Live",
 "Habla con el agente y mira cómo trabaja n8n por dentro": "Talk to the agent and watch n8n work behind the scenes",
 "Esto no es una grabación. Pide una visita como si fueras un cliente: el agente te pedirá los datos, los confirmará contigo y los mandará a n8n. A la derecha verás cada nodo que se ejecuta, con su tiempo real, la fila que se escribe en Google Sheets y el aviso que llega a Telegram. <b>Usa datos inventados</b>: lo que escribas se ve en esta página.": "This is not a recording. Book a visit as if you were a customer: the agent will ask for your details, confirm them with you and send them to n8n. On the right you’ll see every node that runs, with its real timing, the row written to Google Sheets and the alert that reaches Telegram. <b>Use made-up details</b>: whatever you type is shown on this page.",
 "<b>Brisa Clima</b><small>Asistente · Agentplace (GPT-6 Luna)</small>": "<b>Brisa Clima</b><small>Assistant · Agentplace (GPT-6 Luna)</small>",
 "Asistente · Agentplace (GPT-6 Luna)": "Assistant · Agentplace (GPT-6 Luna)",
 "<i aria-hidden=\"true\"></i><span id=\"srv-t\">Conectando con n8n…</span>": "<i aria-hidden=\"true\"></i><span id=\"srv-t\">Connecting to n8n…</span>",
 "Conectando con n8n…": "Connecting to n8n…",
 "Últimas solicitudes": "Latest requests",
 "Aún no hay solicitudes. Escribe al agente y aparecerá aquí.": "No requests yet. Write to the agent and it will show up here.",
 "Ejecución <b id=\"ex-id\">—</b>": "Run <b id=\"ex-id\">—</b>",
 "Petición del agente <span class=\"c-tag\">POST /webhook</span>": "Agent request <span class=\"c-tag\">POST /webhook</span>",
 "Respuesta de n8n <span class=\"c-tag\" id=\"c-http\"></span>": "n8n response <span class=\"c-tag\" id=\"c-http\"></span>",
 "Cosas que puedes probar": "Things you can try",
 "<b>Una visita normal:</b> «se me ha roto el aire en Sevilla». Fíjate en que la fila y el aviso salen con el mismo ID que te da el agente.": "<b>A normal visit:</b> “my air conditioning broke down in Seville”. Notice that the row and the alert carry the same ID the agent gives you.",
 "<b>Colar una fórmula:</b> pon <code>=1+1</code> en la descripción. En la hoja queda como texto, nunca se calcula.": "<b>Sneak in a formula:</b> put <code>=1+1</code> in the description. The sheet stores it as text; it is never calculated.",
 "<b>Otro idioma o cambiar de idea:</b> escríbele en inglés, o corrige un dato antes de confirmar. Solo se envía lo que confirmas.": "<b>Another language or a change of mind:</b> write in English, or correct a detail before confirming. Only what you confirm is sent.",
 "<b>Lo que no puedes romper desde aquí</b> (Google caído, Telegram bloqueado, dos envíos a la vez) está grabado justo debajo, con sus ejecuciones reales.": "<b>What you can’t break from here</b> (Google down, Telegram blocked, two submissions at once) is recorded just below, with its real runs.",
 "Pruebas grabadas: lo que no se puede provocar desde la web": "Recorded tests: what you can’t trigger from the web",
 "Son ejecuciones reales de las pruebas del 8 de diciembre de 2026, contra Google Sheets y Telegram de verdad, con clientes inventados. La web las reproduce; no llama a nada.": "These are real runs from the tests on 8 December 2026, against the real Google Sheets and Telegram, with made-up customers. The page replays them; it doesn’t call anything.",
 "<span class=\"dot\"></span><b>Entra</b><small>webhook + secreto</small>": "<span class=\"dot\"></span><b>Receive</b><small>webhook + secret</small>",
 "<span class=\"dot\"></span><b>Valida</b><small>campos</small>": "<span class=\"dot\"></span><b>Validate</b><small>fields</small>",
 "<span class=\"dot\"></span><b>Busca ID</b><small>Sheets</small>": "<span class=\"dot\"></span><b>Find ID</b><small>Sheets</small>",
 "<span class=\"dot\"></span><b>Guarda</b><small>fila</small>": "<span class=\"dot\"></span><b>Save</b><small>row</small>",
 "<span class=\"dot\"></span><b>Avisa</b><small>Telegram</small>": "<span class=\"dot\"></span><b>Notify</b><small>Telegram</small>",
 "<span class=\"dot\"></span><b>Responde</b><small>al agente</small>": "<span class=\"dot\"></span><b>Reply</b><small>to the agent</small>",
 "Línea de tiempo real": "Real timeline",
 "Lo que envía la herramienta del agente": "What the agent’s tool sends",
 "Respuesta de n8n": "n8n response",
 "Hoja de Google: filas con este ID": "Google Sheet: rows with this ID",
 "Telegram del equipo": "Team Telegram",
 "Lo que ve el cliente": "What the customer sees",
 "escenarios probados contra servicios reales": "scenarios tested against live services",
 "duplicados con la cola de n8n activa": "duplicates with the n8n queue on",
 "filas sin la cola: la prueba de control lo demuestra": "rows without the queue: the control test proves it",
 "por solicitud de principio a fin (mediana)": "per request, end to end (median)",
 "Los nueve escenarios: solicitud nueva, repetición exacta, fallo de Google Sheets y recuperación, fallo de Telegram y reintento del aviso, dos envíos a la vez con y sin cola, y una conversación completa con el agente publicado. Cada resultado está en el informe del repositorio con el número de ejecución de n8n.": "The nine scenarios: new request, exact repeat, Google Sheets failure and recovery, Telegram failure and alert retry, two simultaneous submissions with and without the queue, and a full conversation with the published agent. Every result is in the repository report with its n8n execution number.",
 "Lo que encontré probando, y cómo lo arreglé": "What I found while testing, and how I fixed it",
 "Lo que sigue teniendo límites": "What still has limits",
 "La protección contra dos envíos a la vez viene de la cola de n8n, que es de toda la instancia. Con varios trabajadores haría falta una clave única de verdad, por ejemplo <code>INSERT … ON CONFLICT</code> en Postgres.": "Protection against two simultaneous submissions comes from the n8n queue, which applies to the whole instance. With several workers you’d need a real unique key, for example <code>INSERT … ON CONFLICT</code> in Postgres.",
 "Que el reintento use el mismo ID depende de que el modelo se lo devuelva a la herramienta. En las pruebas lo hizo, pero es comportamiento del modelo, no una garantía.": "Whether a retry reuses the same ID depends on the model passing it back to the tool. It did in the tests, but that is model behaviour, not a guarantee.",
 "El agente publicado recuerda al visitante anterior del mismo navegador. En un dispositivo compartido, eso es un problema de privacidad que habría que revisar.": "The published agent remembers the previous visitor in the same browser. On a shared device that is a privacy issue that would need reviewing.",
 "Por eso el sistema nunca dice «registrada» sin que n8n lo confirme: si algo falla, el cliente lo sabe y tiene un ID para reclamar.": "That’s why the system never says “registered” unless n8n confirms it: if something fails, the customer knows and has an ID to follow up with.",
 "El agente confirma con el cliente y envía la solicitud con un ID; n8n valida, busca el ID en la hoja, crea la fila solo si no existe, avisa por Telegram solo si falta el aviso y responde al agente; los fallos van a una tabla local.": "The agent confirms with the customer and sends the request with an ID; n8n validates, looks the ID up in the sheet, creates the row only if it doesn’t exist, notifies on Telegram only if the alert is missing and replies to the agent; failures go to a local table.",
 "Agente": "Agent",
 "confirma + ID": "confirms + ID",
 "cabecera secreta": "secret header",
 "Validar": "Validate",
 "campos y ID": "fields and ID",
 "Buscar ID": "Find ID",
 "¿Qué falta?": "What’s missing?",
 "nada / aviso / todo": "nothing / alert / all",
 "Crear fila": "Create row",
 "solo si no existe": "only if new",
 "solo si falta": "only if missing",
 "Responder": "Reply",
 "JSON con estado": "JSON with status",
 "tabla de fallos": "failure table",
 "si falla": "on failure",
 "n8n · una ejecución cada vez (N8N_CONCURRENCY_PRODUCTION_LIMIT=1)": "n8n · one run at a time (N8N_CONCURRENCY_PRODUCTION_LIMIT=1)",
 "Un ID que no cambia": "An ID that never changes",
 "Lo genera la herramienta del servidor con un aleatorio criptográfico, no el modelo, en formato <code>SR-AAAAMMDD-XXXXXXXX</code>. En un reintento se reutiliza; una solicitud nueva de la misma persona lleva otro.": "It’s generated by the server-side tool with a cryptographic random value, not by the model, in the format <code>SR-YYYYMMDD-XXXXXXXX</code>. A retry reuses it; a new request from the same person gets a new one.",
 "La hoja manda": "The sheet is the source of truth",
 "Cada fila guarda también el estado de su aviso: pendiente, enviado o fallido. Así un reintento sabe exactamente qué falta y no repite lo que ya está hecho.": "Each row also stores the state of its alert: pending, sent or failed. So a retry knows exactly what’s missing and doesn’t repeat what’s already done.",
 "Nunca un «sí» sin confirmar": "Never a “yes” without confirmation",
 "n8n responde siempre un JSON con el estado. El agente solo dice «registrada» si n8n lo confirma; si no, dice que no está confirmada y da el ID para reintentar.": "n8n always replies with a JSON status. The agent only says “registered” if n8n confirms it; otherwise it says it isn’t confirmed and gives the ID to retry.",
 "<a href=\"https://github.com/juangadi7/agentplace-n8n-solicitudes\">Ver el código, el flujo de n8n y el informe</a><a href=\"../\">Volver al portfolio</a>": "<a href=\"https://github.com/juangadi7/agentplace-n8n-solicitudes\">See the code, the n8n workflow and the report</a><a href=\"../\">Back to the portfolio</a>",
 "Brisa Clima es una empresa inventada y todos los clientes de las pruebas son ficticios. Juan Gavira, Sevilla.": "Brisa Clima is a made-up company and every customer in the tests is fictional. Juan Gavira, Seville.",
 "Telegram <a class=\"c-tag link\" id=\"c-tg-link\" href=\"#\" target=\"_blank\" rel=\"noopener\" hidden=\"\">abrir el canal</a>": "Telegram <a class=\"c-tag link\" id=\"c-tg-link\" href=\"#\" target=\"_blank\" rel=\"noopener\" hidden=\"\">open the group</a>",
 "El cliente podía colar fórmulas en la hoja": "Customers could sneak formulas into the sheet",
 "Un teléfono como «+34 600…» se guardaba como fórmula y salía <code>#ERROR!</code>. Por el mismo camino, alguien podía escribir <code>=…</code> en el chat y ejecutarlo en la hoja de la empresa. Ahora todo se escribe en modo <code>RAW</code>: texto, nunca fórmulas.": "A phone number like “+34 600…” was stored as a formula and showed <code>#ERROR!</code>. The same way, someone could type <code>=…</code> in the chat and run it in the company’s sheet. Now everything is written in <code>RAW</code> mode: text, never formulas.",
 "El agente y n8n no hablaban el mismo idioma": "The agent and n8n didn’t speak the same language",
 "La herramienta del agente mandaba <code>\"repair\"</code> y n8n esperaba «reparación», así que lo rechazaba. El agente se portó bien: dijo «no confirmada» y dio el ID. n8n acepta ahora los dos vocabularios y guarda uno solo.": "The agent’s tool sent <code>\"repair\"</code> while n8n expected “reparación”, so it rejected it. The agent behaved well: it said “not confirmed” and gave the ID. n8n now accepts both vocabularies and stores just one.",
 "Un fallo de lectura se tomaba como «no existe»": "A read failure was treated as “doesn’t exist”",
 "Con <code>alwaysOutputData</code>, cuando fallaba la búsqueda, n8n mandaba un elemento por la salida de error y otro vacío por la normal. El flujo registraba el fallo e intentaba crear la fila a la vez: con un fallo a medias habría duplicado. Ahora el error se desvía antes de decidir nada.": "With <code>alwaysOutputData</code>, when the lookup failed n8n sent one item down the error output and an empty one down the normal output. The workflow logged the failure and tried to create the row at the same time: a partial failure would have produced a duplicate. Now the error is diverted before anything is decided.",
 "Tiempo de espera, idioma e ID": "Timeout, language and ID",
 "El agente esperaba solo 10 s y cada solicitud tarda unos 5; lo subí a 25. Contestaba en español a mensajes en inglés y no enseñaba el ID al registrar. Corregido y comprobado en el agente publicado.": "The agent waited only 10 s and each request takes about 5; I raised it to 25. It answered English messages in Spanish and didn’t show the ID when registering. Fixed and checked on the published agent.",
 "En la nube, gratis y como código": "In the cloud, free and as code",
 "mensajes reales clasificados bien en la variante con IA": "real messages classified correctly in the AI variant",
 "en marcha sin pagar nada (Render, Supabase y GitHub Actions)": "running at zero cost (Render, Supabase and GitHub Actions)",
 "Si nadie la ha usado en un rato, la primera respuesta puede tardar hasta un minuto: el plan gratuito de Render duerme el servidor y despierta con la primera visita.": "If nobody has used it for a while, the first reply can take up to a minute: Render's free plan puts the server to sleep and wakes it on the first visit.",
 "n8n corre en Render y guarda su estado en Postgres (Supabase), con la conexión cifrada y verificada. Todo el despliegue está en <code>render.yaml</code> en el repositorio, y una tarea de GitHub Actions lo mantiene despierto. Sin tarjeta y sin depender de mi ordenador.": "n8n runs on Render and keeps its state in Postgres (Supabase), over an encrypted, verified connection. The whole deployment lives in <code>render.yaml</code> in the repository, and a GitHub Actions job keeps it awake. No credit card and no dependency on my computer."
}
  const STR = {
 "Solicitud nueva": "New request",
 "Llega por primera vez": "Arrives for the first time",
 "El camino normal: se busca el ID, no está, se crea la fila con el aviso pendiente, sale el mensaje y la fila pasa a «enviado».": "The normal path: the ID is looked up, it isn’t there, the row is created with the alert pending, the message goes out and the row changes to “sent”.",
 "Tu solicitud ha quedado registrada. ID: SR-20261208-PVE3AAWB.": "Your request has been registered. ID: SR-20261208-PVE3AAWB.",
 "secreto correcto": "correct secret",
 "campos completos": "all fields present",
 "el ID no existe": "ID not found",
 "fila nueva": "new row",
 "mensaje enviado": "message sent",
 "registrada": "registered",
 "La misma, otra vez": "The same one, again",
 "Mismo ID y mismos datos": "Same ID, same data",
 "Un reintento, un doble clic o un fallo de red que reenvía: el flujo ve que todo está hecho y no repite nada. Ni fila nueva ni segundo aviso.": "A retry, a double click or a network glitch that resends: the workflow sees everything is done and repeats nothing. No new row, no second alert.",
 "Tu solicitud ya estaba registrada. ID: SR-20261208-PVE3AAWB.": "Your request was already registered. ID: SR-20261208-PVE3AAWB.",
 "ya existe y el aviso salió": "exists, alert already sent",
 "no hace falta": "not needed",
 "repetida": "repeat",
 "Falla Google Sheets": "Google Sheets fails",
 "Y se reintenta sin éxito": "And the retry fails too",
 "Hice que n8n apuntara a una hoja que no existe. Los dos intentos se cortan en la búsqueda, el fallo queda en una tabla local de n8n con la solicitud completa y el agente no dice «registrada». La primera vez lo probé quitando permisos (ejecución 73), y así encontré el fallo de la ruta de error que cuento más abajo.": "I pointed n8n at a sheet that doesn’t exist. Both attempts stop at the lookup, the failure is stored in a local n8n table with the full request and the agent doesn’t say “registered”. The first time I tested it by removing permissions (run 73), which is how I found the error-path bug described below.",
 "Tu solicitud NO está confirmada todavía. ID: SR-20261208-U6XYEGPD. ¿Quieres que lo reintente con el mismo ID?": "Your request is NOT confirmed yet. ID: SR-20261208-U6XYEGPD. Do you want me to retry with the same ID?",
 "paso: google_sheets_buscar · error: Requested entity was not found": "step: google_sheets_buscar · error: Requested entity was not found",
 "Intento 1": "Attempt 1",
 "no se intenta": "not attempted",
 "no registrada": "not registered",
 "Intento 2 (aún caído)": "Attempt 2 (still down)",
 "sigue sin encontrarla": "still not found",
 "Sheets vuelve": "Sheets is back",
 "Tercer intento, mismo ID": "Third attempt, same ID",
 "Con la hoja de vuelta, el mismo ID se registra una sola vez después de dos intentos fallidos. Como los fallidos no llegaron a escribir nada, no hay restos que limpiar.": "With the sheet back, the same ID is registered exactly once after two failed attempts. Since the failed ones never wrote anything, there’s nothing to clean up.",
 "Ahora sí: tu solicitud ha quedado registrada. ID: SR-20261208-U6XYEGPD.": "Done: your request has been registered. ID: SR-20261208-U6XYEGPD.",
 "Falla Telegram": "Telegram fails",
 "El bot está bloqueado": "The bot is blocked",
 "La solicitud está a salvo en la hoja, así que el cliente recibe un «registrada» honesto. La fila queda marcada como aviso fallido, con el error, para reintentarlo.": "The request is safe in the sheet, so the customer gets an honest “registered”. The row is marked as alert failed, with the error, so it can be retried.",
 "Tu solicitud ha quedado registrada. ID: SR-20261208-PQTRVMXE.": "Your request has been registered. ID: SR-20261208-PQTRVMXE.",
 "registrada, sin aviso": "registered, no alert",
 "Reintento del aviso": "Alert retry",
 "Bot desbloqueado, mismo ID": "Bot unblocked, same ID",
 "Solo se hace lo que faltaba: sale el aviso, la fila pasa a «enviado» y se borra el error. No se crea otra fila.": "Only what was missing is done: the alert goes out, the row changes to “sent” and the error is cleared. No new row is created.",
 "Tu solicitud ya estaba registrada. ID: SR-20261208-PQTRVMXE.": "Your request was already registered. ID: SR-20261208-PQTRVMXE.",
 "existe, aviso fallido": "exists, alert failed",
 "ya está guardada": "already saved",
 "Dos a la vez, con cola": "Two at once, with queue",
 "Mismo ID en paralelo": "Same ID in parallel",
 "n8n corre con N8N_CONCURRENCY_PRODUCTION_LIMIT=1: las ejecuciones de producción hacen cola. B empezó 7 ms después de que A terminara y ya encontró la fila.": "n8n runs with N8N_CONCURRENCY_PRODUCTION_LIMIT=1: production runs are queued. B started 7 ms after A finished and found the row already there.",
 "Tu solicitud ha quedado registrada. ID: SR-20261208-8C3XA9BB.": "Your request has been registered. ID: SR-20261208-8C3XA9BB.",
 "Envío A": "Submission A",
 "Envío B": "Submission B",
 "ya existe (la creó A)": "exists (A created it)",
 "Dos a la vez, sin cola": "Two at once, no queue",
 "Prueba de control": "Control test",
 "Quité el límite para ver qué pasaba. Las dos ejecuciones buscaron a la vez, ninguna vio la fila de la otra y salieron dos filas y dos avisos. Es la prueba de que la seguridad depende de la cola, y así lo dice el informe.": "I removed the limit to see what would happen. Both runs searched at the same time, neither saw the other’s row, and two rows and two alerts came out. It proves the safety depends on the queue, and the report says so.",
 "Tu solicitud ha quedado registrada. ID: SR-20261208-MCS6U87W.": "Your request has been registered. ID: SR-20261208-MCS6U87W.",
 "tampoco lo ve: A aún no ha escrito": "doesn’t see it either: A hasn’t written yet",
 "segunda fila": "second row",
 "segundo mensaje": "second message",
 "Desde el agente": "From the agent",
 "Error real y reintento": "Real error and retry",
 "La herramienta del agente mandaba el tipo de servicio en inglés y n8n solo lo aceptaba en español. El agente no mintió: dijo «no confirmada» y dio el ID. Corregí el mapeo, pedí reintentar y reutilizó el mismo ID.": "The agent’s tool sent the service type in English and n8n only accepted it in Spanish. The agent didn’t lie: it said “not confirmed” and gave the ID. I fixed the mapping, asked it to retry and it reused the same ID.",
 "service_type «repair» no reconocido": "service_type “repair” not recognised",
 "inválida": "invalid",
 "Intento 2 (mismo ID)": "Attempt 2 (same ID)",
 "ya acepta «repair»": "now accepts “repair”",
 "ejecución n.º": "run no.",
 "Este escenario tiene {n} ejecuciones: pulsa cada una para ver su recorrido.": "This scenario has {n} runs: click each one to see its path.",
 "Envío": "Submission",
 "nombre": "name",
 "aviso": "alert",
 "enviado": "sent",
 "fallido": "failed",
 "pendiente": "pending",
 "Dos filas con el mismo ID: el duplicado que la cola evita.": "Two rows with the same ID: the duplicate the queue prevents.",
 "Ninguna fila.": "No rows.",
 "No se ha escrito nada.": "Nothing was written.",
 "Tabla de fallos de n8n": "n8n failure table",
 "No sale ningún aviso nuevo.": "No new alert goes out.",
 "Ya se envió la primera vez.": "It was already sent the first time.",
 "Telegram lo rechazó; queda marcado para reintentar.": "Telegram rejected it; it’s flagged for retry.",
 "No hay nada que avisar.": "Nothing to notify.",
 "Registrada": "Registered",
 "No registrada": "Not registered",
 "Rechazada": "Rejected",
 "Límite": "Limit",
 "En curso": "Running",
 "Error": "Error",
 "Repetida": "Repeat",
 "Sin aviso": "No alert",
 "Aún no hay solicitudes. Escribe al agente y aparecerá aquí.": "No requests yet. Write to the agent and it will show up here.",
 "petición": "request",
 "hace {n} s": "{n} s ago",
 "hace {n} min": "{n} min ago",
 "hace {n} h": "{n} h ago",
 "append · fila nueva": "append · new row",
 "ya existía · no se duplica": "already existed · not duplicated",
 "Google Sheets falló: ": "Google Sheets failed: ",
 "No se escribió nada en la hoja.": "Nothing was written to the sheet.",
 "Fila tal como la devuelve la API de Google Sheets. El contacto se oculta en esta página; la hoja privada lo guarda completo.": "The row exactly as the Google Sheets API returns it. The contact is masked on this page; the private sheet stores it in full.",
 "El aviso ya se había enviado antes: n8n no lo repite.": "The alert had already been sent: n8n doesn’t repeat it.",
 "No se envió aviso.": "No alert was sent.",
 "Telegram falló: {e}. La fila queda como «fallido» y un reintento con el mismo ID solo reenvía el aviso.": "Telegram failed: {e}. The row stays as “failed” and a retry with the same ID only resends the alert.",
 "Brisa Clima · avisos": "Brisa Clima · alerts",
 "total": "total",
 "Ejecución en curso…": "Run in progress…",
 "n8n está procesando una solicitud…": "n8n is processing a request…",
 "Despertando el servidor (puede tardar hasta 1 min)…": "Waking up the server (can take up to 1 min)…",
 "Render, plan gratuito": "Render, free plan",
 "n8n en línea": "n8n online",
 "Sin conexión con n8n": "No connection to n8n",
 "reintentando…": "retrying…"
}

  // Traducción de textos sueltos para los scripts: T('hace {n} s', {n: 5})
  window.T = (s, v) => {
    let t = en && Object.prototype.hasOwnProperty.call(STR, s) ? STR[s] : s
    if (v) for (const k in v) t = t.replace('{' + k + '}', v[k])
    return t
  }
  window.LANG = lang

  // Botones ES/EN
  const botones = [...document.querySelectorAll('.lang button')]
  botones.forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.lang === lang))
    b.addEventListener('click', () => {
      if (b.dataset.lang === lang) return
      try { localStorage.setItem('lang', b.dataset.lang) } catch {}
      const u = new URL(location.href); u.searchParams.delete('lang'); location.replace(u)
    })
  })
  if (!en) return

  document.documentElement.lang = 'en'
  document.title = 'Duplicate-free requests · Juan Gavira'
  const desc = document.querySelector('meta[name="description"]')
  if (desc) desc.content = 'An AI agent on Agentplace collects service requests and n8n records them in Google Sheets and alerts on Telegram, without duplicates even on retries, failures or simultaneous submissions. Try it live.'
  const norm = (h) => h.replace(/\s+/g, ' ').trim()
  document.querySelectorAll('header a, main h1, main h2, main h3, main p, main li, main a, main small, main b, main span, main text, main title, main th, footer p').forEach((e) => {
    const k = norm(e.innerHTML)
    if (Object.prototype.hasOwnProperty.call(PAGE, k)) e.innerHTML = PAGE[k]
  })
  const ag = document.getElementById('agente-vivo'); if (ag) ag.title = 'Brisa Clima agent'

  // Datos de las pruebas grabadas
  for (const e of window.SOLICITUDES || []) {
    for (const k of ['titulo', 'sub', 'nota', 'agente', 'log']) if (e[k]) e[k] = window.T(e[k])
    for (const it of e.intentos || []) {
      if (it.etiqueta) it.etiqueta = window.T(it.etiqueta)
      for (const p of Object.values(it.pasos || {})) if (p[1]) p[1] = window.T(p[1])
    }
  }
})()
