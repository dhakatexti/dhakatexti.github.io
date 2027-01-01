document.getElementById('year').textContent = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Dhaka', year: 'numeric' }).format(new Date());
// Mobile 3 dot menu
const siteHeader = document.querySelector('header');
const menuBtn = document.getElementById('menuBtn');
function setMenu(open) {
  siteHeader.classList.toggle('menu-open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
}
menuBtn.addEventListener('click', () => setMenu(!siteHeader.classList.contains('menu-open')));
siteHeader.querySelectorAll('nav a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('click', (e) => { if (!siteHeader.contains(e.target)) setMenu(false); });

