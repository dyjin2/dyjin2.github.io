// Activate each link only when GitHub Pages serves its PDF.
for (const slot of document.querySelectorAll('[data-slides]')) {
  const url = slot.dataset.slides;
  fetch(url, {method: 'HEAD'}).then(response => {
    if (!response.ok || !response.headers.get('content-type')?.startsWith('application/pdf')) return;
    const link = document.createElement('a');
    link.href = url;
    link.textContent = 'Slides';
    slot.replaceWith(link);
  }).catch(() => {}); // Leave the placeholder if the file is unavailable.
}
