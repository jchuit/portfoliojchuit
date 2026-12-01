(() => {
  const dialog = document.querySelector('.preview-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;

  const title = dialog.querySelector('#preview-dialog-title');
  const image = dialog.querySelector('img');
  const close = dialog.querySelector('.preview-dialog-close');
  let trigger;

  document.querySelectorAll('.preview-link').forEach(link => {
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const preview = link.querySelector('img');
      const heading = link.closest('.case').querySelector('h3');
      if (!preview || !heading) return;
      event.preventDefault();
      trigger = link;
      title.textContent = heading.textContent;
      image.src = preview.src;
      image.alt = preview.alt;
      dialog.showModal();
      close.focus();
    });
  });

  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    image.removeAttribute('src');
    if (trigger) trigger.focus();
  });
})();
