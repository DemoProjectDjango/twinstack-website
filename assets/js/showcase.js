(() => {
  const figures = [...document.querySelectorAll('.ts-quotes figure')];
  const controls = document.querySelector('[data-quote-controls]');
  if (controls && figures.length > 1) {
    let current = 0;
    function show(index) {
      current = (index + figures.length) % figures.length;
      figures.forEach((figure, i) => { figure.hidden = i !== current; });
    }
    show(0);
    controls.hidden = false;
    controls.querySelectorAll('button').forEach((button, i) => {
      button.addEventListener('click', () => show(current + (i ? 1 : -1)));
    });
  }

  // Keep the normal contact link as a fallback without native dialog support.
  const dialog = document.querySelector('.ts-home dialog');
  if (!dialog || !dialog.showModal) return;
  const form = dialog.querySelector('form');
  let opened;
  document.querySelector('[data-enquire]').addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opened = Date.now();
    form.querySelector('[role=status]').textContent = '';
    dialog.showModal();
  });
  dialog.querySelector('[data-dismiss]').addEventListener('click', () => dialog.close());
  form.addEventListener('submit', event => {
    const fields = form.elements;
    if (fields.website.value || !opened) {
      event.preventDefault();
      return;
    }
    if (Date.now() - opened < 5000) {
      event.preventDefault();
      form.querySelector('[role=status]').textContent = 'Please wait a few seconds and send again.';
      return;
    }
    const returnTo = new URL(location.pathname, location.origin);
    returnTo.searchParams.set('submitted', 'true');
    fields.retURL.value = returnTo.href;
    form.action = 'https://webto.salesforce.com/servlet/servlet.WebToLead?encoding=UTF-8&orgId=' + encodeURIComponent(fields.oid.value);
  });
  const url = new URL(location.href);
  if (url.searchParams.get('submitted') === 'true') {
    const success = document.querySelector('.ts-success');
    success.hidden = false;
    setTimeout(() => { success.hidden = true; }, 6000);
    url.searchParams.delete('submitted');
    history.replaceState(history.state, '', url);
  }
})();
