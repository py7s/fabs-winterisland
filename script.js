const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (menuButton && nav) menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
});
const copyButton = document.querySelector('[data-copy-code]');
if (copyButton) copyButton.addEventListener('click', async () => {
  const code = document.querySelector('#island-code').textContent.trim();
  const status = document.querySelector('[data-copy-status]');
  try { await navigator.clipboard.writeText(code); status.textContent = 'Code kopiert — wir sehen uns auf der Insel!'; }
  catch { status.textContent = `Dein Inselcode: ${code}`; }
});
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const layer = document.createElement('div');
  layer.className = 'snow-layer';
  layer.setAttribute('aria-hidden', 'true');
  const flakes = ['❄', '❅', '❆', '·'];
  for (let i = 0; i < 72; i++) {
    const flake = document.createElement('i');
    flake.className = 'snowflake';
    flake.textContent = flakes[Math.floor(Math.random() * flakes.length)];
    flake.style.setProperty('--x', `${Math.random() * 100}vw`);
    flake.style.setProperty('--size', `${5 + Math.random() * 11}px`);
    flake.style.setProperty('--opacity', `${0.3 + Math.random() * 0.6}`);
    flake.style.setProperty('--duration', `${9 + Math.random() * 15}s`);
    flake.style.setProperty('--delay', `${-Math.random() * 24}s`);
    flake.style.setProperty('--drift', `${-65 + Math.random() * 130}px`);
    layer.appendChild(flake);
  }
  document.body.appendChild(layer);
}
