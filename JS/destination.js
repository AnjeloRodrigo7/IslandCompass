/* Destinations page: instant search, type filter and season (month) highlight.
   Works on the tiles already in the page, so it needs no server. */
(() => {
  'use strict';
  const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const grid = document.getElementById('destGrid');
  const tiles = [...grid.querySelectorAll('.tile')];
  const state = { q: '', category: '', month: '' };

  const chips = [...document.querySelectorAll('#categoryChips .chip')];
  const pills = [...document.querySelectorAll('#monthPills .month')];
  const input = document.getElementById('q');

  function apply() {
    const month = state.month ? Number(state.month) : null;
    const q = state.q.toLowerCase();
    let shown = 0, inSeason = 0;

    tiles.forEach((t) => {
      const match = (!q || t.dataset.search.includes(q)) && (!state.category || t.dataset.category === state.category);
      t.hidden = !match;
      const seasonal = month !== null && t.dataset.months.split(',').map(Number).includes(month);
      t.classList.toggle('is-out', month !== null && !seasonal);
      t.dataset.seasonal = seasonal ? '1' : '0';

      let flag = t.querySelector('.season-flag');
      if (seasonal && !flag) {
        flag = document.createElement('span');
        flag.className = 'season-flag';
        t.querySelector('.tile-body').prepend(flag);
      }
      if (flag) { if (seasonal) flag.textContent = 'In season in ' + MONTH_NAMES[month - 1]; else flag.remove(); }
      if (match) { shown++; if (seasonal) inSeason++; }
    });

    // In-season places first when a month is chosen, otherwise the original order
    tiles
      .slice()
      .sort((a, b) => (month !== null ? Number(b.dataset.seasonal) - Number(a.dataset.seasonal) : 0) || a.dataset.order - b.dataset.order)
      .forEach((t) => grid.append(t));

    chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.value === state.category)));
    pills.forEach((p) => p.setAttribute('aria-pressed', String(p.dataset.month === state.month)));

    const line = document.getElementById('resultLine');
    const word = shown === 1 ? 'destination' : 'destinations';
    line.textContent = !shown ? '' : month !== null
      ? `${inSeason} of ${shown} ${word} in season in ${MONTH_NAMES[month - 1]}. The rest are shown dimmed.`
      : `${shown} ${word}`;
    document.getElementById('destEmpty').hidden = shown > 0;
    grid.hidden = shown === 0;
  }

  input.addEventListener('input', () => { state.q = input.value.trim(); apply(); });
  document.getElementById('finder').addEventListener('submit', (e) => e.preventDefault());
  chips.forEach((c) => c.addEventListener('click', () => { state.category = c.dataset.value; apply(); }));
  pills.forEach((p) => p.addEventListener('click', () => { state.month = state.month === p.dataset.month ? '' : p.dataset.month; apply(); }));
  document.getElementById('clearFilters').addEventListener('click', () => {
    state.q = ''; state.category = ''; state.month = ''; input.value = ''; apply();
  });

  // Accept ?category= and ?search= links
  const params = new URLSearchParams(location.search);
  const cat = (params.get('category') || '').toLowerCase();
  const found = chips.find((c) => c.dataset.value && c.dataset.value.toLowerCase() === cat);
  if (found) state.category = found.dataset.value;
  if (params.get('search')) { state.q = params.get('search').slice(0, 60); input.value = state.q; }
  apply();
})();
