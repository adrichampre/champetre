const links = [...document.querySelectorAll('.gallery a')];
if (links.length) {
  const box = document.createElement('dialog');
  box.innerHTML = '<img alt=""><p></p><button data-step="-1" aria-label="Précédente / Previous">‹</button>' +
    '<button data-step="0" aria-label="Fermer / Close">✕</button><button data-step="1" aria-label="Suivante / Next">›</button>';
  document.body.append(box);
  let current = 0;
  const show = (i) => {
    current = (i + links.length) % links.length;
    const { href, dataset: { caption } } = links[current];
    Object.assign(box.querySelector('img'), { src: href, alt: caption });
    box.querySelector('p').textContent = caption;
  };
  links.forEach((a, i) => a.addEventListener('click', (e) => {
    e.preventDefault();
    show(i);
    box.showModal();
  }));
  box.addEventListener('click', (e) => {
    const step = e.target.dataset.step;
    if (step === '0' || e.target === box) box.close();
    else if (step) show(current + Number(step));
  });
  box.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
}

const form = document.getElementById('booking');
if (form) {
  const { logement, arrivee, depart, adultes, enfants } = form.elements;
  const status = document.getElementById('status');
  const iso = (d) => new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

  const wanted = new URLSearchParams(location.search).get('logement');
  if (wanted === 'gite' || wanted === 'ferme') logement.value = wanted;
  arrivee.min = iso(new Date());

  const validate = () => {
    const next = arrivee.value ? new Date(arrivee.value + 'T12:00') : new Date();
    next.setDate(next.getDate() + 1);
    depart.min = iso(next);
    const max = Number(logement.selectedOptions[0].dataset.max);
    const tooMany = Number(adultes.value) + Number(enfants.value) > max;
    adultes.setCustomValidity(tooMany ? form.dataset.capacity.replace('{n}', max) : '');
  };
  form.addEventListener('input', validate);
  validate();

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const button = form.querySelector('button');
    button.disabled = true;
    status.textContent = form.dataset.sending;
    try {
      const response = await fetch(form.dataset.ajax, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });
      // FormSubmit answers 200 with success "false" while the address is not activated.
      const result = await response.json();
      if (!response.ok || String(result.success) !== 'true') throw new Error(result.message);
      form.reset();
      validate();
      status.textContent = form.dataset.ok;
    } catch {
      status.textContent = form.dataset.error;
    }
    button.disabled = false;
  });
}
