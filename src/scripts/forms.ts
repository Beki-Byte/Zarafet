// Gemeinsames Verhalten aller Formulare: Absenden ohne Seitenwechsel, klare Rückmeldung.
// Ziel ist SITE.formEndpoint (EU-Formulardienst). Solange dort ein Platzhalter steht,
// zeigt das Formular einen Hinweis statt zu senden.
export function initForms() {
  document.querySelectorAll<HTMLFormElement>('form[data-zform]').forEach((form) => {
    const status = form.querySelector<HTMLElement>('.form-status');
    const say = (state: 'ok' | 'error' | 'info', msg: string) => {
      if (!status) return;
      status.hidden = false;
      status.dataset.state = state;
      status.textContent = msg;
      status.focus();
    };
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const fd = new FormData(form);
      if (fd.get('_gotcha')) return; // Spam-Falle
      if (form.dataset.ready !== 'true') {
        say('info', 'Dieses Formular ist noch nicht verbunden. Bitte schreiben Sie uns vorerst per E-Mail.');
        return;
      }
      const btn = form.querySelector<HTMLButtonElement>('button[type="submit"]');
      btn?.setAttribute('disabled', '');
      try {
        const res = await fetch(form.action, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        say('ok', form.dataset.ok || 'Vielen Dank. Ihre Nachricht ist bei uns angekommen.');
      } catch {
        say('error', 'Das hat leider nicht geklappt. Bitte versuchen Sie es erneut oder schreiben Sie uns per E-Mail.');
      } finally {
        btn?.removeAttribute('disabled');
      }
    });
  });
}
