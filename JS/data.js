/* IslandCompass site data and trip builder (runs in the browser, no server needed). */
window.IC = (() => {
  'use strict';

  const DESTINATIONS = [
  {
    "slug": "sigiriya",
    "name": "Sigiriya",
    "category": "Historical",
    "region": "Cultural Triangle",
    "tagline": "A fifth-century palace on top of a granite rock.",
    "description": "King Kashyapa built his fortress on a massive rock in the 5th century. Climb past the mirror wall and the frescoes to a summit with views across the jungle.",
    "best_months": [
      12,
      1,
      2,
      3,
      4
    ],
    "best_time": "December to April",
    "from_lkr": 16500,
    "cost_factor": 1.1,
    "image": "assets/images/destinations/Sigiriya.jpg",
    "details_url": "details-Sigiriya.html",
    "how_to_reach": "From Colombo, about 3 hours by bus",
    "activities": [
      "Climb Sigiriya Rock at sunrise",
      "See the Sigiriya frescoes",
      "Walk the Water Gardens",
      "Visit nearby Pidurangala Rock for a view of Sigiriya itself"
    ]
  },
  {
    "slug": "ella",
    "name": "Ella",
    "category": "Mountain",
    "region": "Hill Country",
    "tagline": "Tea hills, waterfalls and the famous train ride.",
    "description": "A small hill town known for mountain views, waterfalls and one of the most scenic railway journeys in Asia.",
    "best_months": [
      1,
      2,
      3
    ],
    "best_time": "January to March",
    "from_lkr": 14400,
    "cost_factor": 0.95,
    "image": "assets/images/destinations/Ella.jpg",
    "details_url": "details-Ella.html",
    "how_to_reach": "From Colombo, about 9 hours by train to Ella Station",
    "activities": [
      "Photograph the Nine Arch Bridge",
      "Explore Ravana Falls",
      "Take the scenic train ride",
      "Walk through the tea plantations",
      "Climb Little Adam's Peak"
    ]
  },
  {
    "slug": "galle",
    "name": "Galle Fort",
    "category": "Historical",
    "region": "South Coast",
    "tagline": "Dutch ramparts, a lighthouse and sunsets over the sea.",
    "description": "A living fort on the southern coast, famous for colonial architecture, its lighthouse and the walk along the sea-facing walls.",
    "best_months": [
      11,
      12,
      1,
      2,
      3,
      4
    ],
    "best_time": "November to April",
    "from_lkr": 18000,
    "cost_factor": 1.1,
    "image": "assets/images/destinations/Galle_Fort.jpg",
    "details_url": "details-Galle.html",
    "how_to_reach": "From Colombo, about 2 hours by train to Galle Station",
    "activities": [
      "Visit Galle Lighthouse",
      "Walk the Fort walls",
      "Watch sunset from the ramparts",
      "Visit the Dutch Museum and churches"
    ]
  },
  {
    "slug": "mirissa",
    "name": "Mirissa",
    "category": "Beach",
    "region": "South Coast",
    "tagline": "Whale watching, surf and a long curve of beach.",
    "description": "A laid-back coastal town with beautiful beaches and ocean views, and one of the best places on the island to go out looking for whales.",
    "best_months": [
      11,
      12,
      1,
      2,
      3,
      4
    ],
    "best_time": "November to April",
    "from_lkr": 15600,
    "cost_factor": 1.05,
    "image": "assets/images/destinations/mirissa.jpg",
    "details_url": "details-mirissa.html",
    "how_to_reach": "From Colombo, about 2 hours via the Southern Expressway",
    "activities": [
      "Go whale watching",
      "Visit Parrot Rock",
      "Try a surf lesson",
      "Relax on Mirissa Beach"
    ]
  },
  {
    "slug": "nuwara-eliya",
    "name": "Nuwara Eliya",
    "category": "Mountain",
    "region": "Hill Country",
    "tagline": "Cool air, tea estates and a taste of Little England.",
    "description": "Nicknamed Little England for its cool climate, colonial buildings and rolling green tea hills.",
    "best_months": [
      2,
      3,
      4
    ],
    "best_time": "February to April",
    "from_lkr": 16500,
    "cost_factor": 1.05,
    "image": "assets/images/destinations/Nuwara elliya.jpg",
    "details_url": "details-Nuwara-Eliya.html",
    "how_to_reach": "From Colombo, about 4 hours by train",
    "activities": [
      "Tour a tea plantation",
      "Stroll around Gregory Lake",
      "Hike Horton Plains",
      "Visit Hakgala Botanical Garden"
    ]
  },
  {
    "slug": "yala",
    "name": "Yala National Park",
    "category": "Wildlife",
    "region": "South-East",
    "tagline": "One of the highest leopard densities in the world.",
    "description": "A wildlife park of scrub, lagoons and rocky outcrops with leopards, elephants and a long bird list.",
    "best_months": [
      2,
      3,
      4,
      5,
      6,
      7
    ],
    "best_time": "February to July",
    "from_lkr": 19500,
    "cost_factor": 1.2,
    "image": "assets/images/destinations/Yala_National_Park_web.jpg",
    "details_url": "details-Yala.html",
    "how_to_reach": "From Colombo, about 5 hours by bus",
    "activities": [
      "Go on a leopard safari",
      "Watch elephants at the waterholes",
      "Spot birds on the lagoons",
      "Visit Yala beach"
    ]
  },
  {
    "slug": "anuradhapura",
    "name": "Anuradhapura",
    "category": "Religious",
    "region": "North Central",
    "tagline": "Sri Lanka's first capital, and still a place of pilgrimage.",
    "description": "An ancient city of monasteries, dagobas and sacred sites that served as the island's first capital.",
    "best_months": [
      5,
      6,
      7,
      8,
      9
    ],
    "best_time": "May to September",
    "from_lkr": 13500,
    "cost_factor": 0.9,
    "image": "assets/images/destinations/Anuradapura.jpg",
    "details_url": "details-Anuradhapura.html",
    "how_to_reach": "From Colombo, about 4 hours by bus",
    "activities": [
      "Visit Sri Maha Bodhi",
      "See the Ruwanwelisaya stupa",
      "Explore Jetavanaramaya",
      "Visit Thuparamaya"
    ]
  },
  {
    "slug": "kandy",
    "name": "Kandy",
    "category": "Cultural",
    "region": "Hill Country",
    "tagline": "Home of the Temple of the Sacred Tooth Relic.",
    "description": "A cultural city around a lake in the hills, known for its traditions, dance and the Temple of the Tooth.",
    "best_months": [
      12,
      1,
      2,
      3,
      4
    ],
    "best_time": "December to April",
    "from_lkr": 15000,
    "cost_factor": 1,
    "image": "assets/images/destinations/Kandy.jpg",
    "details_url": "details-Kandy.html",
    "how_to_reach": "From Colombo, about 3 hours by train",
    "activities": [
      "Visit the Temple of the Tooth",
      "Walk around Kandy Lake",
      "Watch a cultural show",
      "Visit the Royal Botanic Gardens"
    ]
  }
];

  const EXPERIENCES = [
  {
    "slug": "adventure",
    "title": "Adventure",
    "blurb": "Hill-country hikes, mountain trains and waterfalls you walk to.",
    "image": "assets/images/experiences/adventure.jpg",
    "link": "gallery1.html",
    "destinations": [
      "ella",
      "nuwara-eliya"
    ]
  },
  {
    "slug": "wildlife",
    "title": "Wildlife",
    "blurb": "Leopards, elephants and birds, seen from a jeep at first light.",
    "image": "assets/images/experiences/wildlife.jpg",
    "link": "gallery1.html",
    "destinations": [
      "yala"
    ]
  },
  {
    "slug": "coast",
    "title": "Coast",
    "blurb": "Whale-watching boats, surf breaks and a fort with a sea view.",
    "image": "assets/images/experiences/images (1).jpg",
    "link": "explore.html",
    "destinations": [
      "mirissa",
      "galle"
    ]
  },
  {
    "slug": "culture",
    "title": "Culture",
    "blurb": "Ancient capitals, sacred relics and traditions still practised today.",
    "image": "assets/images/experiences/culture.jpg",
    "link": "gallery1.html",
    "destinations": [
      "sigiriya",
      "kandy",
      "anuradhapura"
    ]
  }
];

  /* ---------- lookups ---------- */
  const bySlug = (slug) => DESTINATIONS.find((d) => d.slug === slug) || null;
  const categories = () => [...new Set(DESTINATIONS.map((d) => d.category))].sort();

  /** Search by text and category; when a month is given, in-season places come first. */
  function search({ q = '', category = '', month = '' } = {}) {
    const text = q.trim().toLowerCase();
    const m = month ? Number(month) : null;
    let list = DESTINATIONS.filter((d) =>
      (!text || [d.name, d.tagline, d.region, d.category, d.description].join(' ').toLowerCase().includes(text)) &&
      (!category || d.category === category));
    list = list.map((d) => ({ ...d, in_season: m ? d.best_months.includes(m) : undefined }));
    if (m) list = list.map((d, i) => [d, i]).sort((a, b) => (Number(b[0].in_season) - Number(a[0].in_season)) || a[1] - b[1]).map((x) => x[0]);
    return list;
  }

  const experiences = () => EXPERIENCES.map((x) => ({
    ...x,
    destinations: x.destinations.map(bySlug).filter(Boolean).map((d) => ({ slug: d.slug, name: d.name, details_url: d.details_url }))
  }));

  /* ---------- trip builder ---------- */
  const TIERS = { 'Budget': [15000, 24000], 'Mid-Range': [30000, 54000], 'Luxury': [75000, 120000] };   // LKR per person per day
  const MAX_DAYS = 21;
  const groupFactor = (n) => (n === 1 ? 1.25 : n === 2 ? 1 : 0.92);                   // rooms and vehicles are shared
  const round1000 = (v) => Math.round(v / 1000) * 1000;
  const pad = (n) => String(n).padStart(2, '0');
  const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const label = (d) => d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });

  function parseDate(s) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || '');
    if (!m) return null;
    const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    return iso(d) === s ? d : null;
  }

  function itinerary(dest, start, days) {
    const acts = [...dest.activities];
    const day = (i, title, items) => ({ day: i + 1, date: label(addDays(start, i)), title, items });
    if (days === 1) return [day(0, 'A day in ' + dest.name, [dest.how_to_reach, ...acts.slice(0, 4)])];

    const take = (n) => acts.splice(0, Math.max(0, n));
    const plan = [];
    const first = [dest.how_to_reach, 'Check in and take an easy first walk'];
    if (days <= 3 && acts.length) first.push(...take(1));
    plan.push(day(0, 'Arrive in ' + dest.name, first));

    const middle = days - 2;
    for (let i = 1; i <= middle; i++) {
      const left = middle - i + 1;
      const items = take(Math.min(3, Math.ceil(acts.length / left)));
      plan.push(items.length
        ? day(i, 'Explore', items)
        : day(i, 'Flexible day', ['Return to a favourite spot, or simply rest', 'Try a local restaurant you have not been to']));
    }
    plan.push(day(days - 1, 'Head home', [...take(1), 'Slow morning, then travel back towards Colombo for onward plans']));
    return plan;
  }

  /** Returns { trip } or { errors } for { destination, start_date, days, travellers, budget }. */
  function buildTrip(input) {
    const errors = {};
    const dest = bySlug(String(input.destination || '').toLowerCase()) ||
      DESTINATIONS.find((d) => d.name.toLowerCase() === String(input.destination || '').toLowerCase());
    if (!dest) errors.destination = 'Choose a destination from the list.';

    const start = parseDate(input.start_date);
    const today = new Date(); today.setHours(0, 0, 0, 0);
    if (!start) errors.start_date = 'Pick a start date.';
    else if (start < today) errors.start_date = 'The start date cannot be in the past.';

    const days = Number(input.days);
    if (!Number.isInteger(days) || days < 1 || days > MAX_DAYS) errors.days = `Trips can be 1 to ${MAX_DAYS} days.`;

    const travellers = Number(input.travellers);
    if (!Number.isInteger(travellers) || travellers < 1 || travellers > 20) errors.travellers = 'Enter between 1 and 20 travellers.';

    if (!TIERS[input.budget]) errors.budget = 'Choose a budget level.';
    if (Object.keys(errors).length) return { errors };

    let inSeason = 0;
    for (let i = 0; i < days; i++) if (dest.best_months.includes(addDays(start, i).getMonth() + 1)) inSeason++;
    const status = inSeason === days ? 'in' : inSeason === 0 ? 'out' : 'part';
    const note = {
      in: `Good timing. These dates fall within the best time to visit (${dest.best_time}).`,
      part: `Part of this trip falls outside the best time to visit (${dest.best_time}).`,
      out: `These dates fall outside the best time to visit (${dest.best_time}). The trip still works, but expect more rain or fewer sightings.`
    }[status];

    const [lo, hi] = TIERS[input.budget];
    const mult = dest.cost_factor * groupFactor(travellers) * days * travellers;
    const low = round1000(lo * mult), high = round1000(hi * mult);

    return {
      trip: {
        destination: { slug: dest.slug, name: dest.name, image: dest.image, details_url: dest.details_url },
        start_date: iso(start), end_date: iso(addDays(start, days - 1)),
        days, travellers, budget: input.budget,
        cost: {
          currency: 'LKR', low, high,
          per_person: [round1000(low / travellers), round1000(high / travellers)],
          note: 'Covers stays, meals and local transport at typical rates. Flights, entrance fees and safari jeeps can add to this. Rough estimate in Sri Lankan rupees.'
        },
        season: { status, note },
        itinerary: itinerary(dest, start, days)
      }
    };
  }

  /* A plan is described by its inputs, so a shareable link needs no database. */
  const shareParams = (t) => new URLSearchParams({ trip: [t.destination.slug, t.start_date, t.days, t.travellers, t.budget].join('|') }).toString();
  function fromShare(value) {
    const [destination, start_date, days, travellers, budget] = String(value || '').split('|');
    return { destination, start_date, days: Number(days), travellers: Number(travellers), budget };
  }

  return { destinations: () => DESTINATIONS, categories, search, experiences, buildTrip, shareParams, fromShare, MAX_DAYS };
})();
