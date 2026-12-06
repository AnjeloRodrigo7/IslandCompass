/* Trip planner page: builds the itinerary in the browser using data.js */
document.addEventListener('DOMContentLoaded', () => {
  const go = document.getElementById('tripGo');
  if (!go) return;
  const msg = document.getElementById('tripMsg');
  const out = document.getElementById('tripResult');
  const start = document.getElementById('start');
  const end = document.getElementById('end');

  const todayIso = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  start.min = end.min = todayIso;

  // Arrive from a destination page: ?destination=ella (or nuwara-eliya, galle, ...)
  const wanted = (new URLSearchParams(location.search).get('destination') || '').toLowerCase().replace(/[^a-z]/g, '');
  const select = document.getElementById('destination');
  if (wanted) {
    const opt = [...select.options].find((o) => o.value && o.value.toLowerCase().replace(/[^a-z]/g, '') === wanted);
    if (opt) select.value = opt.value;
  }

  const h = (tag, props = {}, ...kids) => {
    const n = document.createElement(tag);
    Object.entries(props).forEach(([k, v]) => (k === 'class' ? (n.className = v) : n.setAttribute(k, v)));
    kids.flat().forEach((k) => n.append(k.nodeType ? k : document.createTextNode(k)));
    return n;
  };
  const money = (n) => n.toLocaleString('en-US');

  go.addEventListener('click', () => {
    msg.textContent = '';
    if (!start.value || !end.value) { msg.textContent = 'Choose both a start and an end date.'; return; }
    const days = Math.round((new Date(end.value) - new Date(start.value)) / 86400000) + 1;
    if (days < 1) { msg.textContent = 'The end date must be on or after the start date.'; return; }

    const result = IC.buildTrip({
      destination: document.getElementById('destination').value, start_date: start.value, days,
      travellers: Number(document.getElementById('Travellers').value), budget: document.getElementById('Budget').value
    });
    if (result.errors) { msg.textContent = Object.values(result.errors).join(' '); return; }
    const t = result.trip;
    out.replaceChildren(
      h('img', { src: encodeURI(t.destination.image), alt: t.destination.name }),
      h('div', { class: 'result_text' },
        h('h2', {}, `${t.days} day${t.days === 1 ? '' : 's'} in ${t.destination.name}`),
        h('p', {}, `Estimated cost: LKR ${money(t.cost.low)} to ${money(t.cost.high)} for ${t.travellers} traveller${t.travellers === 1 ? '' : 's'}.`),
        h('p', {}, t.season.note),
        h('ol', { style: 'text-align:left;margin:1rem auto;max-width:34rem;padding-left:1.2rem' },
          t.itinerary.map((d) => h('li', { style: 'margin-bottom:.7rem' },
            h('strong', {}, `Day ${d.day} (${d.date}): ${d.title}`),
            h('ul', {}, d.items.map((i) => h('li', {}, i)))))),
        h('p', {}, h('a', { href: `index.html?${IC.shareParams(t)}#plan` }, 'Open this plan on the home page'))));
  });
});
