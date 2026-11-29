// DJ Chat bubble: set questions with set answers (no AI), plus a short "leave a message" form.
const root = document.querySelector<HTMLElement>('[data-chat]');

if (root) {
  const panel = root.querySelector<HTMLElement>('.chat-panel')!;
  const launcher = root.querySelector<HTMLButtonElement>('[data-chat-open]')!;
  const log = root.querySelector<HTMLElement>('.chat-log')!;
  const options = root.querySelector<HTMLElement>('[data-chat-options]')!;
  const form = root.querySelector<HTMLFormElement>('[data-chat-form]')!;
  const status = root.querySelector<HTMLElement>('[data-chat-status]')!;
  const faq: { q: string; a: string }[] = JSON.parse(root.dataset.faq!);
  const t = JSON.parse(root.dataset.i18n!);
  const endpoint = root.dataset.endpoint;
  const email = root.dataset.email;

  const setOpen = (open: boolean) => {
    panel.hidden = !open;
    launcher.setAttribute('aria-expanded', String(open));
    root.classList.toggle('is-open', open);
    if (open) panel.querySelector<HTMLElement>('.chat-chip, input')?.focus();
    else launcher.focus();
  };
  launcher.addEventListener('click', () => setOpen(panel.hidden));
  root.querySelector('[data-chat-close]')!.addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !panel.hidden) setOpen(false);
  });

  // Answers are our own text from src/data/faq.ts, so they may contain links.
  const say = (who: 'bot' | 'user', content: string, html = false) => {
    const p = document.createElement('p');
    p.className = `msg ${who}`;
    if (html) p.innerHTML = content;
    else p.textContent = content;
    log.append(p);
    log.scrollTop = log.scrollHeight;
  };

  options.addEventListener('click', (e) => {
    const chip = (e.target as Element).closest<HTMLButtonElement>('.chat-chip');
    if (!chip) return;
    if (chip.hasAttribute('data-chat-leave')) {
      options.hidden = true;
      form.hidden = false;
      form.querySelector<HTMLInputElement>('input[name="name"]')!.focus();
      return;
    }
    const item = faq[Number(chip.dataset.q)];
    say('user', item.q);
    say('bot', item.a, true);
  });

  const back = () => {
    form.hidden = true;
    options.hidden = false;
    status.textContent = '';
  };
  root.querySelector('[data-chat-back]')!.addEventListener('click', back);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    if (data.get('_gotcha')) return; // spam bot
    const contact = String(data.get('contact') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();
    if (!contact || !message) {
      status.textContent = t.required;
      form.querySelector<HTMLElement>(contact ? 'textarea' : 'input[name="contact"]')!.focus();
      return;
    }
    const name = String(data.get('name') ?? '').trim();

    if (endpoint) {
      const submit = form.querySelector<HTMLButtonElement>('[type="submit"]')!;
      submit.disabled = true;
      try {
        data.set('_subject', t.subject);
        data.set('page', location.pathname);
        if (contact.includes('@')) data.set('_replyto', contact); // so "Reply" in your inbox goes to them
        const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        back();
        say('user', message);
        say('bot', t.sent);
      } catch {
        status.textContent = t.failed; // keep what they typed
      } finally {
        submit.disabled = false;
      }
      return;
    }

    const body = [`${t.nameLabel}: ${name || '-'}`, `${t.contactLabel}: ${contact}`, '', message].join('\n');
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(body)}`;
    status.textContent = t.mailto;
  });
}
