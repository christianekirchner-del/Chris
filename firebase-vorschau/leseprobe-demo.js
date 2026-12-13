const form = document.querySelector('form');
const status = document.querySelector('[role=status]');
const pdfLink = document.querySelector('#pdf-fallback');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const pdfTab = window.open('about:blank', '_blank');
  if (pdfTab) {
    pdfTab.opener = null;
    pdfTab.location.replace(new URL('../Leseprobe.pdf', location.href).href);
    form.reset();
    status.textContent = 'Die Leseprobe ist in einem neuen Tab geöffnet.';
  } else {
    pdfLink.hidden = false;
    status.textContent = 'Öffne die Leseprobe über den Link unten.';
  }
});
form.querySelector('button').disabled = false;
