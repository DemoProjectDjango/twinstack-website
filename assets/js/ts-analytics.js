/* One consent choice and measurement stream for imported and native pages. */
(function () {
  var GA_ID = 'G-TRGBC4HYEY';
  var KEY = 'ts_consent';
  var w = window, d = document;

  // A cost estimate posts into a hidden iframe. Its parent handles the return.
  if (w !== w.top) return;
  var params = new URLSearchParams(w.location.search);
  var campaignKey = 'ts_campaign';
  var pendingKey = 'ts_pending_lead';
  var choice = getChoice();
  var stopped = navigator.globalPrivacyControl || navigator.doNotTrack === '1' || w.doNotTrack === '1';
  try {
    if (params.get('twinstack-analytics') === 'on') w.localStorage.removeItem('twinstack-analytics');
    stopped = stopped || w.localStorage.getItem('twinstack-analytics') === 'off';
  } catch (e) {}
  if (stopped || params.get('twinstack-analytics') === 'off') {
    store(campaignKey, null);
    store(pendingKey, null);
    return;
  }

  w.dataLayer = w.dataLayer || [];
  if (typeof w.gtag !== 'function') { w.gtag = function () { w.dataLayer.push(arguments); }; }
  var gtag = w.gtag;

  function getChoice() { try { return w.localStorage.getItem(KEY); } catch (e) { return null; } }
  function saveChoice(v) { try { w.localStorage.setItem(KEY, v); } catch (e) {} }

  function store(key, value) {
    try {
      if (value) w.sessionStorage.setItem(key, JSON.stringify(value));
      else w.sessionStorage.removeItem(key);
    } catch (e) {}
  }
  function read(key) {
    try { return JSON.parse(w.sessionStorage.getItem(key)); } catch (e) { return null; }
  }

  // Never copy arbitrary query strings, contact details or referrers into a lead.
  var campaigns = {
    contact_access: 'shared_contact', partner_import: 'second_run',
    workshop_signup: 'attendance_status', volunteer_intake: 'shared_inbox'
  };
  function campaign() {
    var name = params.get('utm_campaign');
    if (!name && !params.has('utm_source')) return read(campaignKey);
    if (!Object.prototype.hasOwnProperty.call(campaigns, name)) return null;
    var source = params.get('utm_source'), medium = params.get('utm_medium');
    if (!(source === 'linkedin' && medium === 'organic_social') &&
        !(source === 'checklist' && medium === 'pdf')) return null;
    var result = { source: source, medium: medium, name: name };
    if (params.get('utm_content') === campaigns[name]) result.content = campaigns[name];
    return result;
  }

  var loaded = false;
  function start() {
    var tags = campaign();
    store(campaignKey, tags);
    gtag('consent', 'update', { analytics_storage: 'granted' });
    if (loaded) return;
    loaded = true;
    gtag('js', new Date());
    var config = { page_location: w.location.origin + w.location.pathname,
      page_referrer: d.referrer ? new URL(d.referrer).origin : '' };
    if (tags) {
      config.campaign_source = tags.source;
      config.campaign_medium = tags.medium;
      config.campaign_name = tags.name;
      if (tags.content) config.campaign_content = tags.content;
    }
    gtag('config', GA_ID, config);
    var s = d.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    d.head.appendChild(s);
  }
  gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied',
    ad_personalization: 'denied', analytics_storage: 'denied' });
  function applyChoice(value) {
    choice = value;
    if (choice === 'granted') start();
    else {
      store(campaignKey, null);
      store(pendingKey, null);
      if (loaded) gtag('consent', 'update', { analytics_storage: 'denied' });
    }
  }
  applyChoice(choice);
  w.addEventListener('storage', function (event) {
    if (event.key === KEY || event.key === null) applyChoice(getChoice());
  });

  /* ---------- cookie banner ---------- */
  var CSS = '.tscc{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:2147483000;width:calc(100% - 32px);max-width:660px;' +
    'background:#0f172a;color:#e2e8f0;border-radius:16px;box-shadow:0 18px 50px -12px rgba(15,23,42,.55);border:1px solid rgba(148,163,184,.4);padding:16px 18px;' +
    'display:flex;align-items:center;gap:16px;font:400 14px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;box-sizing:border-box}' +
    '.tscc p{margin:0;flex:1}.tscc a{color:#7dd3fc;text-decoration:underline}' +
    '.tscc-b{display:flex;gap:8px;flex-shrink:0}' +
    '.tscc button{font:600 14px/1 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;border-radius:10px;padding:11px 18px;cursor:pointer;border:1px solid #475569;background:transparent;color:#f1f5f9}' +
    '.tscc button:hover{border-color:#94a3b8}.tscc button.tscc-ok{background:#0369a1;border-color:#0369a1;color:#fff}.tscc button.tscc-ok:hover{background:#075985}' +
    '.tscc button:focus-visible{outline:2px solid #7dd3fc;outline-offset:2px}' +
    '@media(max-width:560px){.tscc{flex-direction:column;align-items:stretch;gap:12px;bottom:12px}.tscc-b button{flex:1}}';

  function showBanner() {
    if (d.getElementById('tscc')) return;
    if (!d.getElementById('tscc-css')) {
      var st = d.createElement('style'); st.id = 'tscc-css'; st.textContent = CSS; d.head.appendChild(st);
    }
    var b = d.createElement('div');
    b.id = 'tscc'; b.className = 'tscc';
    b.setAttribute('role', 'region'); b.setAttribute('aria-label', 'Cookie consent');
    b.innerHTML = '<p>We use Google Analytics cookies to understand how visitors use our site, so we can improve it. They are only set if you accept. ' +
      '<a href="/privacy-policy.html#cookies">Privacy Policy</a></p>' +
      '<div class="tscc-b"><button type="button" data-c="denied">Decline</button><button type="button" class="tscc-ok" data-c="granted">Accept</button></div>';
    b.addEventListener('click', function (e) {
      var btn = e.target.closest && e.target.closest('button[data-c]');
      if (!btn) return;
      var v = btn.getAttribute('data-c');
      saveChoice(v);
      applyChoice(v);
      b.parentNode.removeChild(b);
    });
    d.body.appendChild(b);
  }
  /* lets the Privacy Policy offer a "Change cookie settings" button */
  w.tsCookieSettings = function () {
    var old = d.getElementById('tscc'); if (old) old.parentNode.removeChild(old);
    showBanner();
  };
  function initBanner() { if (!getChoice()) showBanner(); }
  if (d.readyState === 'loading') { d.addEventListener('DOMContentLoaded', initBanner); } else { initBanner(); }

  /* ---------- events ---------- */
  var APPS = {
    '852a8a41-e28c-4dac-a90a-9c8a16a1054d': 'Smart Forms & Surveys',
    'b493b297-f6c4-41ad-b1b3-6ca48a2585bb': 'Google Form Auto Sync',
    'f020d7cb-6467-4dcc-adda-c1ce6c620257': 'Smart Lookup Data Loader',
    'dc0aa216-dbed-49e5-86e0-542869f8dc26': 'Who Sees What'
  };
  function send(name, params) {
    if (choice !== 'granted') return;
    params = params || {};
    params.page_path = w.location.pathname;
    gtag('event', name, params);
  }
  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var h = a.getAttribute('href') || '';
    var label = (a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 80);
    if (a.hasAttribute('download') && a.origin === w.location.origin) {
      send('resource_download', { file_name: a.pathname.split('/').pop() });
    }
    else if (/wa\.me\//i.test(h)) { send('whatsapp_click', { link_text: label }); }
    else if (/^tel:/i.test(h)) { send('phone_click'); }
    else if (/^mailto:/i.test(h)) { send('email_click'); }
    else if (/calendar\.app\.google|calendar\.google\.com/i.test(h)) { send('book_call_click', { link_text: label }); }
    else if (/appexchange\.salesforce\.com\/appxListingDetail/i.test(h)) {
      var m = h.match(/listingId=([0-9a-f-]+)/i);
      send('get_app_click', { app_name: (m && APPS[m[1]]) || 'Unknown app', link_text: label });
    }
    else if (/appexchange\.salesforce\.com\/appxConsultingListingDetail/i.test(h)) { send('partner_listing_click', { link_text: label }); }
  }, true);

  /* the WhatsApp button inside the website chat assistant is a <button>, not a link */
  d.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('#tc-wa');
    if (t) send('whatsapp_click', { link_text: 'Chat assistant' });
  }, true);

  // Count a return once, separately from a valid submit. A return does not
  // prove that a Lead was saved, assigned or converted inside Salesforce.
  function returned(url) {
    var pending = read(pendingKey);
    if (!pending || pending.path !== url.pathname || !pending.flag ||
        pending.flag !== url.searchParams.get('submitted')) return;
    store(pendingKey, null);
    if (Date.now() - pending.time < 15 * 60 * 1000) {
      send('generate_lead', { form_id: pending.form, method: 'web_to_lead_return' });
    }
  }
  returned(new URL(w.location.href));
  var frame = d.querySelector('iframe[name="w2l"]');
  if (frame) frame.addEventListener('load', function () {
    try {
      var url = new URL(frame.contentWindow.location.href);
      if (url.origin === w.location.origin) returned(url);
    } catch (e) { /* Still on Salesforce. */ }
  });

  // Listen after the page's validation and honeypot handlers. Only modify
  // the outgoing form data, preserving the visible message and lead source.
  d.addEventListener('submit', function (event) {
    var form = event.target;
    if (event.defaultPrevented || choice !== 'granted' || !form.elements.oid ||
        !form.elements.retURL || !form.elements.retURL.value) return;
    var action = new URL(form.action);
    if (action.origin !== 'https://webto.salesforce.com' || action.pathname !== '/servlet/servlet.WebToLead') return;
    var url = new URL(form.elements.retURL.value, w.location.href);
    var tags = read(campaignKey);
    form.addEventListener('formdata', function (e) {
      if (choice !== 'granted') return;
      if (tags && e.formData.has('description')) {
        var label = [tags.source, tags.medium, tags.name, tags.content].filter(Boolean).join(' / ');
        var message = e.formData.get('description');
        e.formData.set('description', (message ? message + '\n' : '') + 'Campaign: ' + label);
      }
      store(pendingKey, { form: form.id, path: url.pathname, flag: url.searchParams.get('submitted'), time: Date.now() });
      send('lead_form_submit', { form_id: form.id });
    }, { once: true });
  });
})();
