// 1 January 2027, 00:00 in Tunisia (UTC+1).
const targetTime = Date.now() + 5000;
const intro = document.getElementById('intro');
const surprise = document.getElementById('surprise');

function unlockSurprise() {
  intro.classList.add('hidden');
  surprise.classList.remove('hidden');
}
function updateCountdown() {
  const remaining = targetTime - Date.now();
  if (remaining <= 0) { unlockSurprise(); return; }
  const values = {
    days: Math.floor(remaining / 86400000),
    hours: Math.floor((remaining % 86400000) / 3600000),
    minutes: Math.floor((remaining % 3600000) / 60000),
    seconds: Math.floor((remaining % 60000) / 1000)
  };
  for (const [id, value] of Object.entries(values)) {
    document.getElementById(id).textContent = String(value).padStart(2, '0');
  }
}
updateCountdown();
setInterval(updateCountdown, 1000);
document.getElementById('openLetter').addEventListener('click', () => {
  document.getElementById('letter').classList.remove('hidden');
  document.getElementById('openLetter').classList.add('hidden');
});
