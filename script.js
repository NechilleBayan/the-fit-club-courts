// The Fit Club Courts — small interactions

// Expand / collapse the full house rules list
function toggleRules() {
  var more = document.getElementById('rulesMore');
  var btn = document.getElementById('rulesToggle');
  if (!more) return;
  var open = more.classList.toggle('open');
  btn.innerHTML = open ? '📖 Hide House Rules' : '📖 Read House Rules';
}

// FAQ accordion (homepage + faq page)
function toggleFaq(btn) {
  var item = btn.closest('.faq-item');
  if (item) item.classList.toggle('open');
}

// Lead capture (demo — no backend)
function subscribeLead(e) {
  e.preventDefault();
  var form = e.target;
  form.reset();
  var msg = document.getElementById('leadMsg');
  if (msg) msg.textContent = '✓ You’re on the list! Watch your inbox for this week’s schedule.';
  return false;
}

// Registration form (demo — no backend)
function submitRegister(e) {
  e.preventDefault();
  var btn = e.target.querySelector('button[type=submit]');
  var original = btn.innerHTML;
  btn.innerHTML = 'Account Created ✓';
  btn.disabled = true;
  setTimeout(function () {
    alert('Registration submitted. In the live system you would receive your QR code by e-mail.');
    btn.innerHTML = original;
    btn.disabled = false;
    e.target.reset();
  }, 600);
  return false;
}

// Feedback form (demo — no backend)
function sendFeedback(e) {
  e.preventDefault();
  var form = e.target;
  form.reset();
  var btn = form.querySelector('button');
  var original = btn.innerHTML;
  btn.innerHTML = 'Thanks! Message Sent ✓';
  btn.disabled = true;
  setTimeout(function () {
    btn.innerHTML = original;
    btn.disabled = false;
  }, 2500);
  return false;
}
