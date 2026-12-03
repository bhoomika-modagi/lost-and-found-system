(() => {
  const sidebar = document.getElementById('sidebar');
  const toggle = document.getElementById('menuToggle');
  if (toggle && sidebar) {
    toggle.addEventListener('click', () => sidebar.classList.toggle('open'));
    document.addEventListener('click', (event) => {
      if (window.innerWidth <= 800 && sidebar.classList.contains('open') && !sidebar.contains(event.target) && !toggle.contains(event.target)) {
        sidebar.classList.remove('open');
      }
    });
    window.addEventListener('resize', () => { if (window.innerWidth > 800) sidebar.classList.remove('open'); });
  }

  document.querySelectorAll('.flash-close').forEach(button => {
    button.addEventListener('click', () => button.closest('.flash')?.remove());
  });
  document.querySelectorAll('form[data-confirm]').forEach(form => {
    form.addEventListener('submit', event => {
      const submitter = event.submitter;
      const actionText = submitter?.dataset.confirm || form.dataset.confirm;
      if (actionText && !window.confirm(actionText)) event.preventDefault();
    });
  });
  document.querySelectorAll('[data-open-modal]').forEach(button => {
    button.addEventListener('click', () => {
      const modal = document.getElementById(button.dataset.openModal);
      if (modal) { modal.hidden = false; modal.querySelector('textarea, input, button')?.focus(); document.body.style.overflow = 'hidden'; }
    });
  });
  document.querySelectorAll('[data-close-modal]').forEach(button => {
    button.addEventListener('click', () => closeModal(button.closest('.modal-backdrop')));
  });
  document.querySelectorAll('.modal-backdrop').forEach(modal => {
    modal.addEventListener('click', event => { if (event.target === modal) closeModal(modal); });
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') document.querySelectorAll('.modal-backdrop:not([hidden])').forEach(closeModal);
  });
  function closeModal(modal) { if (modal) { modal.hidden = true; document.body.style.overflow = ''; } }

  const imageInput = document.getElementById('imageInput');
  const preview = document.getElementById('imagePreview');
  if (imageInput && preview) {
    let previousUrl = null;
    imageInput.addEventListener('change', () => {
      const file = imageInput.files?.[0];
      if (previousUrl) URL.revokeObjectURL(previousUrl);
      previousUrl = null;
      if (!file) { preview.hidden = true; preview.removeAttribute('src'); return; }
      const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
      if (!allowed.includes(file.type)) { alert('Please choose a PNG, JPG, WEBP, or GIF image.'); imageInput.value = ''; preview.hidden = true; return; }
      if (file.size > 3 * 1024 * 1024) { alert('Image must be 3 MB or smaller.'); imageInput.value = ''; preview.hidden = true; return; }
      previousUrl = URL.createObjectURL(file); preview.src = previousUrl; preview.hidden = false;
    });
  }

  const reportForm = document.getElementById('reportForm');
  if (reportForm) {
    reportForm.addEventListener('submit', event => {
      const chosen = reportForm.querySelector('input[name="item_type"]:checked');
      if (!chosen) { event.preventDefault(); alert('Choose whether the item was lost or found.'); }
    });
  }
})();
