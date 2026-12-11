// Timekeeper website. No tracking, no network requests.
(() => {
  // Where "Join the test" goes. Empty until the Google Play test has a sign-up link; the page then says so in words.
  const TEST_LINK = '';
  document.querySelectorAll('[data-test-link]').forEach(slot => {
    if (!TEST_LINK) return;
    const a = document.createElement('a');
    a.className = 'button'; a.href = TEST_LINK; a.textContent = 'Join the test';
    slot.replaceChildren(a);
  });

  // The phone in the hero: five opens a day and a five-second pause, counted on this page only.
  const demo = document.querySelector('[data-demo]');
  if (!demo) return;
  const $ = name => demo.querySelector(`[data-${name}]`);
  const screens = demo.querySelectorAll('[data-screen]'), marks = demo.querySelectorAll('.marks i');
  const LIMIT = 5, PAUSE = 5;
  let used = 0, timer = null, left = 0;
  function show(name, focus) {
    clearInterval(timer); timer = null;
    const hadFocus = demo.contains(document.activeElement);
    screens.forEach(s => { s.hidden = s.dataset.screen !== name; });
    $('used').textContent = used;
    marks.forEach((m, i) => m.classList.toggle('used', i < used));
    if (hadFocus) $(focus).focus(); // keep the keyboard inside the phone when a screen goes away
  }
  function home(note) { $('note').textContent = note || `${LIMIT - used} of ${LIMIT} opens left`; show('home', 'tap'); }
  $('tap').addEventListener('click', () => {
    if (used >= LIMIT) { show('paused', 'reset'); return; }
    left = PAUSE; $('count').textContent = left; $('breath').textContent = 'Breathe in'; $('open').disabled = true;
    show('pause', 'leave');
    timer = setInterval(() => {
      left -= 1; $('count').textContent = left;
      $('breath').textContent = left > 2 ? 'Breathe in' : left > 0 ? 'Breathe out' : 'You can open now';
      if (left <= 0) { clearInterval(timer); timer = null; $('open').disabled = false; }
    }, 1000);
  });
  $('leave').addEventListener('click', () => home('You left. No open was used.'));
  $('open').addEventListener('click', () => { used += 1; show('open', 'home'); });
  $('home').addEventListener('click', () => home());
  $('reset').addEventListener('click', () => { used = 0; home('5 opens a day, 5-second pause'); });
})();
