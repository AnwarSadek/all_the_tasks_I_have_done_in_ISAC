// script.js — live date/time and small helpers

function updateLiveTime(){
  const el = document.getElementById('liveTime');
  const yearEl = document.getElementById('year');
  if(!el) return;
  const now = new Date();
  // Format: Weekday, YYYY-MM-DD HH:MM:SS
  const opts = { weekday: 'short' };
  const weekday = new Intl.DateTimeFormat(undefined, opts).format(now);
  const date = now.toLocaleDateString();
  const time = now.toLocaleTimeString();
  el.textContent = `${weekday}, ${date} ${time}`;
  if(yearEl) yearEl.textContent = now.getFullYear();
}

// Initialize
document.addEventListener('DOMContentLoaded', function(){
  updateLiveTime();
  setInterval(updateLiveTime, 1000);
});
