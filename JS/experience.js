/* Explore Sri Lanka: "View Experiences" shows or hides the list for each place */
function showExperience(id, button) {
  const panel = document.getElementById(id);
  if (!panel) return;
  const open = panel.hidden;               // hidden now means it is about to open
  panel.hidden = !open;
  if (button) {
    button.setAttribute('aria-expanded', String(open));
    button.textContent = open ? 'Hide Experiences' : 'View Experiences';
  }
}

document.addEventListener('click', (event) => {
  const button = event.target.closest('[data-experience]');
  if (button) showExperience('exp-' + button.dataset.experience, button);
});
