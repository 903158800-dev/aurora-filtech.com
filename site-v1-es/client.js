(function () {
  'use strict';
  var burger = document.querySelector('.nav-burger');
  var menu = document.querySelector('.nav-menu');
  var header = document.querySelector('.site-header');
  function closeMenu(focus) {
    if (!menu || !burger) return;
    menu.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    if (focus) burger.focus();
  }
  if (burger && menu) {
    burger.addEventListener('click', function () {
      burger.setAttribute('aria-expanded', String(menu.classList.toggle('open')));
    });
    menu.addEventListener('click', function (event) {
      if (event.target.closest('a')) closeMenu(false);
    });
    document.addEventListener('click', function (event) {
      if (header && !header.contains(event.target)) closeMenu(false);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menu.classList.contains('open')) closeMenu(true);
    });
    var mobile = matchMedia('(max-width: 1120px)');
    mobile.addEventListener('change', function () { closeMenu(false); });
    function measureHeader() {
      document.documentElement.style.setProperty('--nav-height', header.getBoundingClientRect().height + 'px');
    }
    measureHeader();
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(measureHeader).observe(header);
  }
  var title = document.querySelector('h1');
  var topic = title ? title.textContent.trim() : document.title.split('|')[0].trim();
  var waMsg = 'Hola Aurora Filtech, solicito cotización técnica / muestra para: ' + topic + ' (' + location.pathname + ')';
  document.querySelectorAll('.cro-btn-wa, .wa-float').forEach(function (link) {
    link.href = 'https://wa.me/8615206119266?text=' + encodeURIComponent(waMsg);
  });
  // Option A: Non-blocking edge smart locale suggestion banner (zero SEO/Ads redirect risk)
  (function initLocaleBanner() {
    var getPref = function () {
      var m = document.cookie.match(/(?:^|;\s*)aurora_lang=(en|es)(?:;|$)/);
      return m ? m[1] : '';
    };
    var setPref = function (lang) {
      document.cookie = 'aurora_lang=' + lang + '; Max-Age=15552000; Path=/; SameSite=Lax';
    };
    document.querySelectorAll('a[hreflang="en"]').forEach(function (a) {
      a.addEventListener('click', function () { setPref('en'); });
    });
    var preview = new URLSearchParams(location.search).get('geo_preview');
    if (preview !== 'en' && (getPref() || location.protocol === 'file:')) return;
    var alt = document.querySelector('link[rel="alternate"][hreflang="en"]');
    var targetHref = '/';
    if (alt && alt.href) {
      try { targetHref = new URL(alt.href).pathname; } catch (_) {}
    }
    var mountBanner = function () {
      if (!header || document.querySelector('.geo-banner')) return;
      var bar = document.createElement('div');
      bar.className = 'geo-banner';
      bar.setAttribute('role', 'region');
      bar.setAttribute('lang', 'en');
      bar.setAttribute('aria-label', 'Language suggestion');
      var inner = document.createElement('div');
      inner.className = 'geo-banner-in';
      var msg = document.createElement('span');
      msg.className = 'geo-banner-msg';
      var strong = document.createElement('strong');
      strong.textContent = '🌐 Prefer viewing Aurora Filtech in English?';
      var sub = document.createElement('span');
      sub.className = 'geo-banner-sub';
      sub.textContent = ' Switch to the matching English technical page.';
      msg.append(strong, sub);
      var actions = document.createElement('div');
      actions.className = 'geo-banner-actions';
      var go = document.createElement('a');
      go.className = 'geo-banner-cta';
      go.href = targetHref;
      go.setAttribute('hreflang', 'en');
      go.textContent = 'Switch to English →';
      go.addEventListener('click', function () { setPref('en'); });
      var stay = document.createElement('button');
      stay.type = 'button';
      stay.className = 'geo-banner-stay';
      stay.textContent = 'Seguir en Español';
      var close = document.createElement('button');
      close.type = 'button';
      close.className = 'geo-banner-close';
      close.setAttribute('aria-label', 'Dismiss language suggestion');
      close.textContent = '×';
      var dismiss = function () { setPref('es'); bar.remove(); };
      stay.addEventListener('click', dismiss);
      close.addEventListener('click', dismiss);
      actions.append(go, stay, close);
      inner.append(msg, actions);
      bar.append(inner);
      header.prepend(bar);
    };
    if (preview === 'en') { mountBanner(); return; }
    var langs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || '']).map(function (l) { return String(l).toLowerCase(); });
    if (langs.some(function (l) { return l === 'es' || l.startsWith('es-'); })) return;
    fetch('/api/geo', { headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(4000) })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (info) { if (info && info.suggestLang === 'en') mountBanner(); })
      .catch(function () {});
  })();
  var form = document.querySelector('.cro-rfq-form');
  if (!form) return;
  var button = form.querySelector('button[type="submit"]');
  var status = form.querySelector('.cro-form-status');
  var storageKey = 'aurora-rfq-draft-es:' + location.pathname;
  var pending = false;
  var acceptedFingerprint = '';
  var submission = null;
  var configPromise;
  var widgetId;
  var verificationFailed = false;
  function collect() {
    var data = {};
    new FormData(form).forEach(function (value, name) { if (typeof value === 'string') data[name] = value.trim(); });
    delete data['cf-turnstile-response'];
    data.lang = 'es';
    data.page_url = location.href.split('#')[0];
    data.page_topic = topic;
    return data;
  }
  function persist() {
    try { sessionStorage.setItem(storageKey, JSON.stringify({data: collect(), submission: submission})); } catch (_) {}
  }
  function uncertainSubmission() {
    return submission && submission.outcome === 'uncertain' && submission.fingerprint === JSON.stringify(collect());
  }
  try {
    var draft = JSON.parse(sessionStorage.getItem(storageKey) || 'null');
    if (draft && draft.data) {
      Object.keys(draft.data).forEach(function (name) {
        var field = form.elements.namedItem(name);
        if (field && name !== '_honey' && typeof draft.data[name] === 'string') field.value = draft.data[name];
      });
      submission = draft.submission;
      var details = form.querySelector('.rfq-details');
      if (details && ['size','material','temperature','ph'].some(function (name) { return draft.data[name]; })) details.open = true;
    }
  } catch (_) {}
  form.addEventListener('input', function () {
    if (!pending) {
      button.disabled = Boolean(uncertainSubmission());
      button.textContent = uncertainSubmission() ? 'Verificar estado de envío' : 'Solicitar Cotización en 24h →';
    }
    persist();
  });
  form.addEventListener('change', persist);
  document.querySelectorAll('[data-prefill]').forEach(function (link) {
    link.addEventListener('click', function () {
      closeMenu(false);
      var product = form.elements.product;
      if (product && !product.value) {
        Array.from(product.options).some(function (option, index) {
          if (option.value && topic.toLowerCase().includes(option.text.toLowerCase())) { product.selectedIndex = index; return true; }
          return false;
        });
      }
      var notes = form.elements.notes;
      if (notes && !notes.value) notes.value = '[' + (link.dataset.prefill || 'Cotización Técnica') + ' — ' + topic + '] ';
      persist();
    });
  });
  var labels = {
    company: 'Empresa / Planta',
    email: 'Correo corporativo',
    name: 'Contacto / WhatsApp',
    customer_type: 'Perfil de empresa',
    product: 'Línea de producto',
    machine: 'Tipo de máquina / filtro',
    size: 'Dimensiones',
    material: 'Pulpa / lodo / material',
    temperature: 'Temperatura',
    ph: 'pH / química',
    notes: 'Especificaciones técnicas',
    page_url: 'Página de origen'
  };
  var codeMessages = {
    CHALLENGE_FAILED: 'Espere a que termine la verificación de seguridad e inténtelo nuevamente. Si persiste, recargue la página.',
    CHALLENGE_UNAVAILABLE: 'La verificación de seguridad no está disponible temporalmente. Intente de nuevo o contáctenos por WhatsApp o correo.',
    INVALID_NOTES: 'Pegue los enlaces como texto plano (URL directa), sin etiquetas HTML en las notas técnicas.',
    INVALID_CONTACT: 'Indique el nombre de su empresa y un correo electrónico válido.',
    RATE_LIMITED: 'Demasiadas consultas en poco tiempo. Espere un minuto e inténtelo de nuevo.',
    MAIL_NOT_CONFIGURED: 'El envío en línea no está disponible temporalmente. Use WhatsApp o Correo abajo; sus datos siguen guardados en el formulario.',
    SMTP_REJECTED: 'El servidor de correo no pudo procesar esta solicitud temporalmente. Use WhatsApp o Correo abajo para enviarla de inmediato.',
    SMTP_RESULT_UNKNOWN: 'La respuesta del servidor se interrumpió y su consulta podría haberse enviado ya. Contáctenos por WhatsApp o Correo con esta referencia antes de reenviar.'
  };
  function show(ok, message, data, reference) {
    status.className = 'cro-form-status ' + (ok ? 'cro-form-status--ok' : 'cro-form-status--warn');
    status.replaceChildren();
    var heading = document.createElement('strong');
    heading.textContent = ok ? '✓ Consulta enviada. ' : '⚠️ Consulta no confirmada. ';
    status.append(heading, document.createTextNode(message));
    if (reference) {
      var note = document.createElement('p');
      note.className = 'cro-status-note';
      note.textContent = 'Referencia: ' + reference;
      status.append(note);
    }
    var summary = Object.keys(labels).filter(function (key) { return data[key]; }).map(function (key) { return labels[key] + ': ' + data[key]; }).join('\n');
    var actions = document.createElement('div');
    actions.className = 'cro-status-actions';
    var email = document.createElement('a');
    email.className = 'cro-st-mail';
    email.textContent = '✉️ Enviar por correo';
    email.href = 'mailto:johnson@aurora-filtech.com?subject=' + encodeURIComponent('RFQ-ES: ' + (data.product || topic)) + '&body=' + encodeURIComponent(summary);
    var wa = document.createElement('a');
    wa.className = 'cro-st-wa';
    wa.textContent = '💬 WhatsApp';
    wa.target = '_blank';
    wa.rel = 'noopener';
    wa.href = 'https://wa.me/8615206119266?text=' + encodeURIComponent('Nueva solicitud RFQ-ES:\n' + summary);
    var copy = document.createElement('button');
    copy.type = 'button';
    copy.className = 'cro-st-copy';
    copy.textContent = '📋 Copiar consulta';
    copy.addEventListener('click', async function () {
      try { await navigator.clipboard.writeText(summary); copy.textContent = '✓ Copiado'; }
      catch (_) { window.prompt('Copie su consulta:', summary); }
    });
    actions.append(email, wa, copy);
    status.append(actions);
    status.style.display = 'block';
    status.focus({preventScroll: true});
    status.scrollIntoView({block: 'nearest', behavior: 'auto'});
  }
  var uncertainMessage = codeMessages.SMTP_RESULT_UNKNOWN;
  if (uncertainSubmission()) {
    button.disabled = true;
    button.textContent = 'Verificar estado de envío';
    show(false, uncertainMessage, collect(), submission.reference);
  }
  async function prepare() {
    if (location.protocol === 'file:') return {configured: false};
    if (!configPromise) configPromise = (async function () {
      var response = await fetch('/api/rfq', {headers: {Accept: 'application/json'}, signal: AbortSignal.timeout(8000)});
      var info = await response.json();
      if (info.service !== 'aurora-rfq') throw new Error('Unavailable');
      if (info.turnstileSiteKey) {
        if (!window.turnstile) await new Promise(function (resolve, reject) {
          var script = document.createElement('script');
          script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
          var timeout = setTimeout(failed, 8000);
          function failed() {
            clearTimeout(timeout);
            script.remove();
            reject(new Error('Verification could not load'));
          }
          script.onload = function () { clearTimeout(timeout); resolve(); };
          script.onerror = failed;
          document.head.append(script);
        });
        widgetId = window.turnstile.render(form.querySelector('.rfq-verification'), {
          sitekey: info.turnstileSiteKey,
          action: 'rfq',
          appearance: 'interaction-only',
          theme: 'light',
          language: 'es',
          size: matchMedia('(max-width: 420px)').matches ? 'compact' : 'normal',
          'response-field': false,
          'refresh-expired': 'auto',
          callback: function () { verificationFailed = false; },
          'error-callback': function () { verificationFailed = true; return true; }
        });
      }
      return info;
    })().catch(function (error) { configPromise = null; throw error; });
    return configPromise;
  }
  form.addEventListener('focusin', function () { prepare().catch(function () {}); }, {once: true});
  form.addEventListener('submit', async function (event) {
    event.preventDefault();
    if (pending || !form.reportValidity()) return;
    var data = collect();
    var fingerprint = JSON.stringify(data);
    if (data._honey) return;
    if (uncertainSubmission()) { show(false, uncertainMessage, data, submission.reference); return; }
    if (fingerprint === acceptedFingerprint) return;
    if (!submission || submission.fingerprint !== fingerprint) submission = {fingerprint: fingerprint, id: crypto.randomUUID()};
    data.submission_id = submission.id;
    persist();
    pending = true;
    button.disabled = true;
    button.textContent = 'Enviando…';
    form.setAttribute('aria-busy', 'true');
    var accepted = false;
    var blockRetry = false;
    try {
      var info = await prepare();
      if (!info.configured) {
        configPromise = null;
        show(false, codeMessages.MAIL_NOT_CONFIGURED, data);
        return;
      }
      if (info.turnstileSiteKey) {
        data['cf-turnstile-response'] = window.turnstile.getResponse(widgetId);
        if (!data['cf-turnstile-response']) {
          if (verificationFailed) {
            verificationFailed = false;
            window.turnstile.reset(widgetId);
            show(false, 'La verificación no pudo completarse. Inténtelo de nuevo o use WhatsApp o Correo abajo.', data);
          } else {
            show(false, 'Espere un momento a que termine la verificación de seguridad y vuelva a pulsar Solicitar Cotización.', data);
          }
          return;
        }
      }
      submission.outcome = 'uncertain';
      persist();
      blockRetry = true;
      var response = await fetch('/api/rfq', {
        method: 'POST',
        headers: {'Content-Type': 'application/json', Accept: 'application/json'},
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(30000)
      });
      var result = await response.json().catch(function () { return null; });
      if (response.ok && result && result.ok === true && result.id) {
        accepted = true;
        acceptedFingerprint = fingerprint;
        blockRetry = false;
        delete submission.outcome;
        try { sessionStorage.removeItem(storageKey); } catch (_) {}
        show(true, 'Su solicitud técnica ha sido aceptada para envío. Nuestros ingenieros responderán normalmente en menos de 24 horas hábiles.', data, result.reference);
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({event: 'generate_lead', form_id: 'aurora_rfq_form_es', page_topic: topic});
        if (typeof window.gtag === 'function') {
          window.gtag('event', 'generate_lead', {event_category: 'B2B_RFQ_ES', event_label: topic});
        }
      } else {
        if (result && result.ok === false && result.code && result.retryable !== false) {
          blockRetry = false;
          delete submission.outcome;
        }
        if (result && result.reference) submission.reference = result.reference;
        persist();
        var msg = (result && result.code && codeMessages[result.code]) || (result && result.message) || uncertainMessage;
        show(false, msg, data, result && result.reference);
      }
    } catch (_) {
      show(false, blockRetry ? uncertainMessage : 'No se pudo conectar con el servicio de consultas. Reintente o use WhatsApp o Correo abajo; sus datos siguen guardados en esta pestaña.', data);
    } finally {
      pending = false;
      button.disabled = accepted || blockRetry;
      button.textContent = accepted ? '✓ Consulta enviada' : (blockRetry ? 'Verificar estado de envío' : 'Solicitar Cotización en 24h →');
      form.removeAttribute('aria-busy');
      if (data['cf-turnstile-response'] && widgetId !== undefined && window.turnstile) window.turnstile.reset(widgetId);
    }
  });
})();
