const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
menu.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); });
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); }));
const arrival = document.querySelector('#arrival');
const departure = document.querySelector('#departure');
const dateString = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
arrival.min = dateString(new Date());
function updateDeparture() { const d = new Date((arrival.value || arrival.min) + 'T12:00:00'); d.setDate(d.getDate() + 1); departure.min = dateString(d); if (departure.value && departure.value < departure.min) departure.value = ''; }
arrival.addEventListener('change', updateDeparture); updateDeparture();
document.querySelector('#booking').addEventListener('submit', e => { e.preventDefault(); document.querySelector('#booking-message').textContent = `Selected: ${arrival.value} to ${departure.value}, ${document.querySelector('#guests').value}. This is a design demo; live room availability is not connected.`; });
