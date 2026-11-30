(function(){
  var burger = document.querySelector('.nav-burger');
  var menu = document.querySelector('.nav-menu');
  if (burger && menu) {
    burger.addEventListener('click', function(){
      var open = menu.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('keydown', function(e){
      if (e.key === 'Escape' && menu.classList.contains('open')) {
        menu.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
        burger.focus();
      }
    });
  }
  var h1 = document.querySelector('h1');
  var pageTopic = h1 ? h1.textContent.trim() : document.title.split('|')[0].trim();
  var waMsg = 'Hola Aurora Filtech, solicito cotización técnica / muestra para: ' + pageTopic + ' (' + window.location.pathname + ')';
  document.querySelectorAll('.cro-btn-wa, .wa-float').forEach(function(el){
    el.href = 'https://wa.me/8615206119266?text=' + encodeURIComponent(waMsg);
  });
  document.querySelectorAll('[data-prefill]').forEach(function(btn){
    btn.addEventListener('click', function(){
      var intent = btn.getAttribute('data-prefill') || 'Cotización Técnica';
      var prodSelect = document.getElementById('f-product');
      if (prodSelect) {
        for (var i = 0; i < prodSelect.options.length; i++) {
          if (prodSelect.options[i].value && pageTopic.toLowerCase().indexOf(prodSelect.options[i].text.toLowerCase()) !== -1) {
            prodSelect.selectedIndex = i;
            break;
          }
        }
      }
      var reqBox = document.getElementById('f-request');
      if (reqBox && !reqBox.value) {
        reqBox.value = '[' + intent + ' — ' + pageTopic + '] ';
      }
      setTimeout(function(){
        var typeSelect = document.getElementById('f-type');
        var firstInput = (typeSelect && !typeSelect.value) ? typeSelect : document.getElementById('f-company');
        if (firstInput) firstInput.focus();
      }, 350);
    });
  });
  var form = document.querySelector('.cro-rfq-form');
  if (form) {
    var btn = form.querySelector('button[type="submit"]');
    var defaultBtnText = btn ? btn.textContent : 'Solicitar Cotización en 24h →';
    form.addEventListener('submit', function(e){
      e.preventDefault();
      if (form.checkValidity && !form.checkValidity()) {
        if (form.reportValidity) form.reportValidity();
        return;
      }
      var fd = new FormData(form);
      var data = {};
      fd.forEach(function(v, k){ data[k] = typeof v === 'string' ? v.trim() : v; });
      if (data._honey) return;
      data.lang = 'es';
      data.page_url = window.location.href;
      data.page_topic = pageTopic;
      if (data.email && !data._replyto) data._replyto = data.email;
      if (btn) { btn.disabled = true; btn.textContent = 'Enviando solicitud...'; }
      var summaryLines = [
        'Empresa: ' + (data.company || '-'),
        'Correo: ' + (data.email || '-'),
        'Contacto: ' + (data.name || '-'),
        data.customer_type ? ('Perfil: ' + data.customer_type) : '',
        data.product ? ('Producto: ' + data.product) : ('Página: ' + pageTopic),
        data.machine ? ('Equipo: ' + data.machine) : '',
        data.size ? ('Dimensiones: ' + data.size) : '',
        data.material ? ('Pulpa/Medio: ' + data.material) : '',
        data.temperature ? ('Temperatura: ' + data.temperature) : '',
        data.ph ? ('pH/Química: ' + data.ph) : '',
        'Detalles: ' + (data.notes || data.request || '-')
      ].filter(Boolean).join('\n');
      var waUrl = 'https://wa.me/8615206119266?text=' + encodeURIComponent('Nueva solicitud RFQ de ' + (data.company || 'Web ES') + ':\n' + summaryLines);
      var mailUrl = 'mailto:johnson@aurora-filtech.com?subject=' + encodeURIComponent('RFQ-ES: ' + pageTopic + ' — ' + (data.company || '')) + '&body=' + encodeURIComponent(summaryLines);
      var statusBox = form.querySelector('.cro-form-status');
      function renderStatus(delivered, reason) {
        if (btn) {
          btn.disabled = false;
          btn.textContent = delivered ? '✓ Solicitud Enviada' : defaultBtnText;
        }
        if (delivered) {
          window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({
            event: 'generate_lead',
            form_id: 'aurora_rfq_form_es',
            page_topic: pageTopic,
            customer_company: data.company || ''
          });
          if (typeof window.gtag === 'function') {
            window.gtag('event', 'generate_lead', { event_category: 'B2B_RFQ_ES', event_label: pageTopic });
          }
        } else if (typeof console !== 'undefined' && console.warn) {
          console.warn('[Aurora RFQ ES] Envío directo no confirmado:', reason);
        }
        if (!statusBox) return;
        statusBox.className = 'cro-form-status ' + (delivered ? 'cro-form-status--ok' : 'cro-form-status--warn');
        statusBox.style.display = 'block';
        statusBox.innerHTML = '';
        var strong = document.createElement('strong');
        strong.textContent = delivered
          ? '✓ ¡Consulta técnica enviada! '
          : '⚠️ El servidor de correo directo no pudo confirmar el envío. ';
        statusBox.appendChild(strong);
        statusBox.appendChild(document.createTextNode(delivered
          ? 'Nuestros ingenieros responderán en menos de 24 horas. ¿Desea atención inmediata o adjuntar planos y fotos?'
          : 'Sus datos están listos aquí abajo — envíelos con un clic por WhatsApp, Correo o Copiar resumen para no perder nada:'));
        var actions = document.createElement('div');
        actions.className = 'cro-status-actions';
        var aWa = document.createElement('a');
        aWa.className = 'cro-st-wa';
        aWa.href = waUrl;
        aWa.target = '_blank';
        aWa.rel = 'noopener';
        aWa.textContent = '💬 Enviar por WhatsApp (+86 152 0611 9266)';
        var aMail = document.createElement('a');
        aMail.className = 'cro-st-mail';
        aMail.href = mailUrl;
        aMail.textContent = '✉️ Abrir Correo Prellenado (johnson@aurora-filtech.com)';
        var bCopy = document.createElement('button');
        bCopy.type = 'button';
        bCopy.className = 'cro-st-copy';
        bCopy.textContent = '📋 Copiar Resumen de Consulta';
        bCopy.addEventListener('click', function(){
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(summaryLines).then(function(){ bCopy.textContent = '✓ ¡Resumen Copiado!'; }).catch(function(){ window.prompt('Copiar resumen:', summaryLines); });
          } else {
            window.prompt('Copiar resumen:', summaryLines);
          }
        });
        actions.appendChild(aWa);
        actions.appendChild(aMail);
        actions.appendChild(bCopy);
        statusBox.appendChild(actions);
        if (!delivered && reason) {
          var note = document.createElement('div');
          note.className = 'cro-status-note';
          note.textContent = 'Detalle técnico: ' + reason;
          statusBox.appendChild(note);
        }
      }
      if (window.location.protocol === 'file:') {
        renderStatus(false, 'La vista previa local file:// no permite envío HTTP directo');
        return;
      }
      var endpoint = form.getAttribute('data-endpoint') || form.getAttribute('action') || '/api/rfq';
      var ac = typeof AbortController === 'function' ? new AbortController() : null;
      var timer = ac ? setTimeout(function(){ ac.abort(); }, 10000) : null;
      fetch(endpoint, {
        method: 'POST',
        signal: ac ? ac.signal : undefined,
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data)
      }).then(function(res){
        if (timer) clearTimeout(timer);
        return res.text().then(function(txt){
          var json = null;
          try { json = JSON.parse(txt); } catch (err) {}
          var ok = res.ok && json && (json.success === true || json.success === 'true' || json.ok === true);
          if (ok) {
            renderStatus(true, '');
          } else {
            var msg = (json && json.message) ? String(json.message) : ((res.status === 404 || res.status === 405 || res.status === 501) ? 'Servidor estático local — /api/rfq opera en vivo sobre Cloudflare Pages' : ('HTTP ' + res.status));
            renderStatus(false, msg);
          }
        });
      }).catch(function(err){
        if (timer) clearTimeout(timer);
        var msg = (err && err.name === 'AbortError') ? 'Tiempo de espera agotado (10 s)' : (err && err.message ? err.message : 'Error de red');
        renderStatus(false, msg);
      });
    });
  }
})();