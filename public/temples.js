(() => {
  const section = document.getElementById('temples');
  const temples = window.TEMPLE_DATA;
  if (!section || !Array.isArray(temples)) return;

  const PAGE_SIZE = 12;

  const deities = [
    { id: 'shiva', label: 'Shiva', icon: 'bi-moon-stars' },
    { id: 'vishnu', label: 'Vishnu', icon: 'bi-flower2' },
    { id: 'devi', label: 'Devi', icon: 'bi-flower3' },
    { id: 'ganesha', label: 'Ganesha', icon: 'bi-stars' },
    { id: 'hanuman', label: 'Hanuman', icon: 'bi-lightning' },
    { id: 'surya', label: 'Surya', icon: 'bi-brightness-high' },
    { id: 'kartikeya', label: 'Kartikeya', icon: 'bi-triangle' },
    { id: 'jagannath', label: 'Jagannath', icon: 'bi-circle-half' },
    { id: 'other', label: 'Other Deities', icon: 'bi-three-dots' },
  ];

  const regions = [
    { id: 'north', label: 'North India', icon: 'bi-triangle' },
    { id: 'south', label: 'South India', icon: 'bi-bank' },
    { id: 'east', label: 'East India', icon: 'bi-brightness-alt-high' },
    { id: 'west', label: 'West India', icon: 'bi-building' },
    { id: 'central', label: 'Central India', icon: 'bi-tree' },
    { id: 'northeast', label: 'Northeast India', icon: 'bi-tsunami' },
    { id: 'overseas', label: 'Outside India', icon: 'bi-globe-asia-australia' },
  ];

  // General traditional associations by deity; remedies vary by lineage, so consult a qualified teacher.
  const astroByDeity = {
    shiva: 'Shiva worship is traditionally associated with Saturn, the Moon and the removal of karmic obstacles.',
    vishnu: 'Vishnu and his avatars are traditionally associated with Jupiter and Mercury, and with prosperity and protection.',
    devi: 'Devi worship is traditionally associated with Venus and the Moon, and with Shakti-based remedies.',
    ganesha: 'Ganesha is invoked at the start of ventures and is traditionally linked with Ketu and obstacle removal.',
    hanuman: 'Hanuman worship is traditionally associated with Mars and Saturn remedies.',
    surya: 'Surya worship is traditionally associated with the Sun, vitality and authority.',
    kartikeya: 'Murugan or Kartikeya worship is traditionally associated with Mars.',
    jagannath: 'Jagannath traditions are devotional and Vaishnava; Rath Yatra falls in Ashadha.',
    other: 'Remedies differ by lineage; consult a qualified teacher.',
  };

  const insights = [
    'Sunday is traditionally associated with the Sun. A visit to a Surya temple or a quiet morning prayer is considered auspicious.',
    'Monday is traditionally dedicated to Shiva. Auspicious to visit a Shiva temple for peace, clarity and removal of obstacles.',
    'Tuesday is traditionally associated with Hanuman and Mars. Auspicious for courage and perseverance.',
    'Wednesday is traditionally associated with Vishnu and Ganesha. Good for beginning learning and new tasks.',
    'Thursday is traditionally dedicated to Jupiter, Vishnu and teachers. Auspicious for gratitude and study.',
    'Friday is traditionally dedicated to the Goddess. Auspicious to visit a Devi temple for harmony and abundance.',
    'Saturday is traditionally associated with Shani and Hanuman. Auspicious for discipline and service.',
  ];

  const els = {
    search: document.getElementById('templeSearch'),
    state: document.getElementById('templeState'),
    country: document.getElementById('templeCountry'),
    city: document.getElementById('templeCity'),
    deity: document.getElementById('templeDeity'),
    submit: document.getElementById('templeSearchButton'),
    chips: document.getElementById('templeDeityChips'),
    grid: document.getElementById('templeGrid'),
    count: document.getElementById('templeCount'),
    empty: document.getElementById('templeEmpty'),
    regions: document.getElementById('templeRegions'),
    detail: document.getElementById('templeDetail'),
    insight: document.getElementById('templeInsight'),
    insightDate: document.getElementById('templeInsightDate'),
    reset: document.getElementById('templeReset'),
    pager: document.getElementById('templePager'),
  };

  const state = { q: '', country: 'all', state: 'all', city: 'all', deity: 'all', region: 'all', page: 1 };
  const unique = (values) => [...new Set(values)].sort((a, b) => a.localeCompare(b));
  const deityLabel = (id) => deities.find((d) => d.id === id)?.label || id;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function fillSelect(select, placeholder, values, labelOf = (v) => v) {
    select.replaceChildren(new Option(placeholder, 'all'));
    values.forEach((value) => select.append(new Option(labelOf(value), value)));
  }

  function matches(temple) {
    const q = state.q.trim().toLowerCase();
    if (q && ![temple.name, temple.city, temple.state, temple.country, temple.deityName].some((v) => v.toLowerCase().includes(q))) return false;
    if (state.country !== 'all' && temple.country !== state.country) return false;
    if (state.state !== 'all' && temple.state !== state.state) return false;
    if (state.city !== 'all' && temple.city !== state.city) return false;
    if (state.deity !== 'all' && temple.deity !== state.deity) return false;
    if (state.region !== 'all' && temple.region !== state.region) return false;
    return true;
  }

  function wikiUrl(temple) {
    return `https://en.wikipedia.org/wiki/${encodeURIComponent(temple.wiki).replace(/%2C/g, ',')}`;
  }

  function renderChips() {
    els.chips.replaceChildren();
    [{ id: 'all', label: 'All Temples', icon: 'bi-bank2' }, ...deities].forEach((deity) => {
      const button = el('button', 'temple-chip');
      button.type = 'button';
      button.dataset.deity = deity.id;
      const active = state.deity === deity.id;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
      const icon = el('span', 'temple-chip-icon');
      icon.setAttribute('aria-hidden', 'true');
      icon.append(el('i', `bi ${deity.icon}`));
      button.append(icon, el('span', '', deity.label));
      els.chips.append(button);
    });
  }

  function renderRegions() {
    els.regions.replaceChildren();
    regions.forEach((region) => {
      const count = temples.filter((t) => t.region === region.id).length;
      const button = el('button', 'temple-region');
      button.type = 'button';
      button.dataset.region = region.id;
      const active = state.region === region.id;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
      const icon = el('i', `bi ${region.icon}`);
      icon.setAttribute('aria-hidden', 'true');
      button.append(icon, el('span', '', region.label), el('small', '', String(count)));
      els.regions.append(button);
    });
  }

  function renderDetail(temple) {
    els.detail.replaceChildren();
    if (!temple) { els.detail.classList.add('d-none'); return; }
    els.detail.classList.remove('d-none');
    if (temple.image) {
      const photo = el('img', 'temple-detail-photo');
      photo.src = temple.image;
      photo.alt = `${temple.name}, ${temple.city}`;
      photo.referrerPolicy = 'no-referrer';
      photo.addEventListener('error', () => photo.remove());
      els.detail.append(photo);
    }
    const head = el('div', 'temple-detail-head');
    head.append(el('h2', '', temple.name), el('p', 'temple-detail-place', `${temple.city}, ${temple.state}`));
    const close = el('button', 'temple-detail-close', 'Close');
    close.type = 'button';
    close.addEventListener('click', () => renderDetail(null));
    head.append(close);
    const body = el('dl', 'temple-detail-body');
    [['About', temple.about], ['Presiding deity', temple.deityName], ['Location', `${temple.city}, ${temple.state}, ${temple.country} (${(regions.find((r) => r.id === temple.region) || {}).label || ''})`], ['Category', temple.tag], ['Spiritual significance', temple.significance], ['Astrological relevance', astroByDeity[temple.deity] || astroByDeity.other], ['Best time to visit', temple.best]].forEach(([label, value]) => {
      const wrap = el('div');
      wrap.append(el('dt', '', label), el('dd', '', value));
      body.append(wrap);
    });
    const links = el('div', 'temple-detail-links');
    if (temple.wiki) {
      const source = el('a', 'temple-detail-source', 'Read more and photo credits on Wikipedia');
      source.href = wikiUrl(temple);
      source.target = '_blank';
      source.rel = 'noopener noreferrer';
      links.append(source);
    }
    const map = el('a', 'temple-detail-source', 'View on Google Maps');
    map.href = temple.lat != null
      ? `https://www.google.com/maps?q=${temple.lat},${temple.lng}`
      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${temple.name} ${temple.city}`)}`;
    map.target = '_blank';
    map.rel = 'noopener noreferrer';
    links.append(map);
    els.detail.append(head, body, links, el('p', 'temple-detail-note', 'Traditional information for general reference. Confirm timings, dress code and festival dates with the temple before you travel.'));
    els.detail.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function renderCard(temple) {
    const card = el('article', 'temple-card');
    const art = el('div', 'temple-card-art temple-tone-dusk');
    art.append(el('i', 'bi bi-bank2'));
    if (temple.image) {
      const img = el('img', 'temple-card-photo');
      img.loading = 'lazy';
      img.decoding = 'async';
      img.referrerPolicy = 'no-referrer';
      img.alt = `${temple.name}, ${temple.city}`;
      img.addEventListener('error', () => img.remove());
      img.src = temple.image;
      art.append(img);
    }
    art.append(el('span', 'temple-card-tag', temple.tag));
    const body = el('div', 'temple-card-body');
    const place = el('p', 'temple-card-meta');
    place.append(el('i', 'bi bi-geo-alt'), ` ${temple.city}, ${temple.country === 'India' ? temple.state : temple.country}`);
    const deity = el('p', 'temple-card-meta');
    deity.append(el('i', 'bi bi-flower1'), ' ', el('strong', '', 'Deity: '), temple.deityName);
    const button = el('button', 'temple-card-go');
    button.type = 'button';
    button.setAttribute('aria-label', `View details for ${temple.name}`);
    button.append(el('i', 'bi bi-chevron-right'));
    button.addEventListener('click', () => renderDetail(temple));
    body.append(el('h3', '', temple.name), place, deity, button);
    card.append(art, body);
    return card;
  }

  function pageButton(label, page, { disabled = false, current = false, aria } = {}) {
    const button = el('button', 'temple-page-btn', label);
    button.type = 'button';
    button.disabled = disabled;
    if (aria) button.setAttribute('aria-label', aria);
    if (current) { button.classList.add('is-active'); button.setAttribute('aria-current', 'page'); }
    button.addEventListener('click', () => { state.page = page; renderGrid(); els.grid.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
    return button;
  }

  function renderPager(totalPages) {
    els.pager.replaceChildren();
    els.pager.classList.toggle('d-none', totalPages <= 1);
    if (totalPages <= 1) return;
    els.pager.append(pageButton('‹', state.page - 1, { disabled: state.page === 1, aria: 'Previous page' }));
    const pages = new Set([1, totalPages, state.page - 1, state.page, state.page + 1]);
    let previous = 0;
    [...pages].filter((p) => p >= 1 && p <= totalPages).sort((a, b) => a - b).forEach((p) => {
      if (p - previous > 1) els.pager.append(el('span', 'temple-page-gap', '…'));
      els.pager.append(pageButton(String(p), p, { current: p === state.page, aria: `Page ${p}` }));
      previous = p;
    });
    els.pager.append(pageButton('›', state.page + 1, { disabled: state.page === totalPages, aria: 'Next page' }));
  }

  function renderGrid() {
    const list = temples.filter(matches);
    const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
    state.page = Math.min(Math.max(1, state.page), totalPages);
    const start = (state.page - 1) * PAGE_SIZE;
    els.grid.replaceChildren(...list.slice(start, start + PAGE_SIZE).map(renderCard));
    els.count.textContent = list.length
      ? `Showing ${start + 1}–${Math.min(start + PAGE_SIZE, list.length)} of ${list.length} temples`
      : '0 temples';
    els.empty.classList.toggle('d-none', list.length > 0);
    renderPager(totalPages);
  }

  function filtersChanged(full = false) {
    state.page = 1;
    if (full) { renderChips(); renderRegions(); }
    renderGrid();
  }

  function refreshStates() {
    const source = state.country === 'all' ? temples : temples.filter((t) => t.country === state.country);
    fillSelect(els.state, 'Select State / Province', unique(source.map((t) => t.state)));
    if (!source.some((t) => t.state === state.state)) state.state = 'all';
    els.state.value = state.state;
  }

  function refreshCities() {
    const source = temples.filter((t) => (state.country === 'all' || t.country === state.country) && (state.state === 'all' || t.state === state.state));
    fillSelect(els.city, 'Select City', unique(source.map((t) => t.city)));
    if (!source.some((t) => t.city === state.city)) state.city = 'all';
    els.city.value = state.city;
  }

  fillSelect(els.country, 'Select Country', ['India', ...unique(temples.map((t) => t.country).filter((c) => c !== 'India'))]);
  refreshStates();
  fillSelect(els.deity, 'Select Deity', deities.map((d) => d.id), deityLabel);
  refreshCities();

  els.search.addEventListener('input', () => { state.q = els.search.value; filtersChanged(); });
  els.country.addEventListener('change', () => { state.country = els.country.value; refreshStates(); refreshCities(); filtersChanged(); });
  els.state.addEventListener('change', () => { state.state = els.state.value; refreshCities(); filtersChanged(); });
  els.city.addEventListener('change', () => { state.city = els.city.value; filtersChanged(); });
  els.deity.addEventListener('change', () => { state.deity = els.deity.value; filtersChanged(true); });
  els.submit.addEventListener('click', () => { state.q = els.search.value; filtersChanged(); els.grid.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  els.search.addEventListener('keydown', (event) => { if (event.key === 'Enter') els.submit.click(); });
  els.chips.addEventListener('click', (event) => {
    const button = event.target.closest('[data-deity]');
    if (!button) return;
    state.deity = button.dataset.deity;
    els.deity.value = state.deity;
    filtersChanged(true);
  });
  els.regions.addEventListener('click', (event) => {
    const button = event.target.closest('[data-region]');
    if (!button) return;
    state.region = state.region === button.dataset.region ? 'all' : button.dataset.region;
    filtersChanged(true);
  });
  els.reset.addEventListener('click', () => {
    Object.assign(state, { q: '', country: 'all', state: 'all', city: 'all', deity: 'all', region: 'all', page: 1 });
    els.search.value = '';
    els.country.value = 'all';
    refreshStates();
    els.deity.value = 'all';
    refreshCities();
    renderDetail(null);
    filtersChanged(true);
  });

  const now = new Date();
  els.insightDate.textContent = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' }).format(now);
  const weekday = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })).getDay();
  els.insight.querySelector('p').textContent = insights[weekday];

  filtersChanged(true);
})();
