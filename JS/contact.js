/* About page: the contact form opens the visitor's email app with the message filled in */
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('contactSend');
  if (!btn) return;
  const msg = document.getElementById('contactMsg');
  const val = (id) => ((document.getElementById(id) || {}).value || '').trim();
  const TO = 'IslandCompass@gmail.com';

  btn.addEventListener('click', () => {
    const name = val('fullName'), email = val('email'), subject = val('subject'), message = val('message');
    const problems = [];
    if (name.length < 2) problems.push('Enter your name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) problems.push('Enter a valid email address.');
    if (message.length < 10) problems.push('Write a message of at least 10 characters.');
    if (problems.length) { msg.style.color = '#b5392b'; msg.textContent = problems.join(' '); return; }

    const body = `${message}\n\n${name}\n${email}`;
    window.location.href = `mailto:${TO}?subject=${encodeURIComponent(subject || 'Message from the IslandCompass website')}&body=${encodeURIComponent(body)}`;
    msg.style.color = '#1e6b6f';
    msg.textContent = 'Your email app should open with the message ready to send.';
  });
});
