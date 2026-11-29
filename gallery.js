const viewer = document.querySelector('.viewer');
const image = viewer.querySelector('img');
const caption = viewer.querySelector('#image-caption');
const close = viewer.querySelector('.close');

document.querySelectorAll('[data-lightbox]').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (!viewer.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const project = link.closest('article').querySelector('h3').textContent;
    const stage = link.closest('figure').querySelector('.stage').textContent;
    image.src = link.href;
    image.alt = link.querySelector('img').alt;
    caption.textContent = link.dataset.caption || project + ' · ' + stage;
    viewer.showModal();
    close.focus();
  });
});

close.addEventListener('click', () => viewer.close());
viewer.addEventListener('click', (event) => {
  if (event.target === viewer) viewer.close();
});
viewer.addEventListener('close', () => image.removeAttribute('src'));
