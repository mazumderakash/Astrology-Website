(() => {
  const section = document.getElementById('gemsCrystals');
  if (!section) return;

  const V = '\uFE0E';
  const GLYPH = { Sun: '☉', Moon: '☽', Mars: '♂' + V, Mercury: '☿' + V, Jupiter: '♃', Venus: '♀' + V, Saturn: '♄', Rahu: '☊', Ketu: '☋' };
  const PLANETS = ['Sun', 'Moon', 'Mars', 'Mercury', 'Jupiter', 'Venus', 'Saturn', 'Rahu', 'Ketu'];

  const gems = [
    {
      id: 'ruby', name: 'Ruby', skt: 'Manikya', planet: 'Sun', pskt: 'Surya', kind: 'oval', c1: '#ff5a5a', c2: '#a50f1f',
      summary: 'The gem of the Sun, Ruby represents vitality, confidence, leadership, fame and inner strength. It is traditionally recommended for a weak or afflicted Sun in the birth chart.',
      best: 'Confidence, authority, recognition', weight: '3 – 5 Ratti (as per chart)', metal: 'Gold / Copper', finger: 'Ring finger (right hand)', day: 'Sunday, morning', mantra: 'Om Suryaya Namah',
      substitute: 'Red spinel, garnet',
      benefits: ['Traditionally linked with self-confidence and willpower', 'Said to support career growth and leadership', 'Associated with vitality and overall energy', 'Believed to bring recognition and social respect'],
      cautions: ['Wear only after proper chart analysis', 'May increase ego, heat or restlessness if unsuitable', 'Avoid if the Sun is a functional malefic for you', 'Follow the correct weight and purification process'],
    },
    {
      id: 'pearl', name: 'Pearl', skt: 'Moti', planet: 'Moon', pskt: 'Chandra', kind: 'round', c1: '#ffffff', c2: '#cfc6b6',
      summary: 'The gem of the Moon, Pearl is associated with the mind, emotional balance, calm and nurturing qualities. It is traditionally suggested for a weak Moon.',
      best: 'Calmness, emotional balance, sleep', weight: '4 – 6 Ratti (as per chart)', metal: 'Silver', finger: 'Little finger (right hand)', day: 'Monday, evening', mantra: 'Om Chandraya Namah',
      substitute: 'Moonstone',
      benefits: ['Traditionally associated with a calm and steady mind', 'Said to ease emotional turbulence', 'Linked with motherly care and comfort', 'Believed to support restful sleep'],
      cautions: ['Keep away from perfumes, acids and harsh cleaners', 'Choose natural or cultured pearl, not glass beads', 'Avoid if the Moon is a functional malefic', 'Best worn after consulting a qualified astrologer'],
    },
    {
      id: 'coral', name: 'Red Coral', skt: 'Moonga', planet: 'Mars', pskt: 'Mangala', kind: 'capsule', c1: '#ff6a4d', c2: '#b3200f',
      summary: 'The gem of Mars, Red Coral represents courage, energy, drive and protection. It is traditionally recommended for a weak Mars.',
      best: 'Courage, energy, initiative', weight: '6 – 9 Ratti (as per chart)', metal: 'Gold / Copper', finger: 'Ring finger (right hand)', day: 'Tuesday, morning', mantra: 'Om Angarakaya Namah',
      substitute: 'Red carnelian',
      benefits: ['Traditionally associated with courage and stamina', 'Said to support decisiveness and drive', 'Linked with protection and physical energy', 'Believed to help with competitive situations'],
      cautions: ['May add anger or impulsiveness if unsuitable', 'Avoid if Mars is a functional malefic', 'Coral is porous; keep away from chemicals', 'Be careful with dyed or imitation coral'],
    },
    {
      id: 'emerald', name: 'Emerald', skt: 'Panna', planet: 'Mercury', pskt: 'Budha', kind: 'oval', c1: '#3ddc84', c2: '#0b6b3a',
      summary: 'The gem of Mercury, Emerald is associated with intellect, communication, learning and business skills. It is traditionally suggested for a weak Mercury.',
      best: 'Intellect, speech, business', weight: '3 – 6 Ratti (as per chart)', metal: 'Gold / Silver', finger: 'Little finger (right hand)', day: 'Wednesday, morning', mantra: 'Om Budhaya Namah',
      substitute: 'Green onyx, peridot',
      benefits: ['Traditionally linked with sharp thinking and memory', 'Said to support communication and learning', 'Associated with business and trade', 'Believed to bring a balanced, youthful mind'],
      cautions: ['Natural emeralds often have inclusions; buy with a certificate', 'Avoid if Mercury is a functional malefic', 'Oiled or treated stones need honest disclosure', 'Handle with care; the stone can chip'],
    },
    {
      id: 'yellow-sapphire', name: 'Yellow Sapphire', skt: 'Pukhraj', planet: 'Jupiter', pskt: 'Guru', kind: 'oval', c1: '#ffd84d', c2: '#c98a00',
      summary: 'The gem of Jupiter, Yellow Sapphire represents wisdom, growth, fortune, teachers and dharma. It is traditionally recommended for a weak Jupiter.',
      best: 'Wisdom, fortune, education, marriage', weight: '4 – 7 Ratti (as per chart)', metal: 'Gold', finger: 'Index finger (right hand)', day: 'Thursday, morning', mantra: 'Om Gurave Namah',
      substitute: 'Citrine, yellow topaz',
      benefits: ['Traditionally associated with wisdom and good judgement', 'Said to support learning and teaching', 'Linked with prosperity and optimism', 'Believed to help with marriage and children'],
      cautions: ['Avoid if Jupiter rules a difficult house for your Ascendant', 'Check for heat treatment and disclosure', 'Do not wear a substitute and the main stone together without advice', 'Confirm with a full chart reading'],
    },
    {
      id: 'diamond', name: 'Diamond', skt: 'Heera', planet: 'Venus', pskt: 'Shukra', kind: 'brilliant', c1: '#ffffff', c2: '#9fd0e6',
      summary: 'The gem of Venus, Diamond represents love, beauty, comfort, art and luxury. It is traditionally suggested for a weak Venus.',
      best: 'Relationships, comfort, creativity', weight: '0.5 – 1 carat (as per budget and chart)', metal: 'Platinum / Silver', finger: 'Middle or ring finger (right hand)', day: 'Friday, morning', mantra: 'Om Shukraya Namah',
      substitute: 'White sapphire, white zircon, opal',
      benefits: ['Traditionally linked with harmony in relationships', 'Said to support artistic and creative talent', 'Associated with comfort and refinement', 'Believed to enhance charm and attraction'],
      cautions: ['Can increase desire for luxury if unsuitable', 'Insist on a grading report for natural diamonds', 'Avoid if Venus is a functional malefic', 'Lab-grown and natural stones differ greatly in price'],
    },
    {
      id: 'blue-sapphire', name: 'Blue Sapphire', skt: 'Neelam', planet: 'Saturn', pskt: 'Shani', kind: 'oval', c1: '#4a74ff', c2: '#0a1f8f',
      summary: 'The gem of Saturn, Blue Sapphire is associated with discipline, focus, hard work and sustained effort. Traditional texts advise a careful trial before wearing.',
      best: 'Discipline, focus, long-term effort', weight: '4 – 6 Ratti (as per chart)', metal: 'Silver / Panchdhatu', finger: 'Middle finger (right hand)', day: 'Saturday, evening', mantra: 'Om Shanaishcharaya Namah',
      substitute: 'Amethyst, lapis lazuli',
      benefits: ['Traditionally associated with discipline and focus', 'Said to support patience and perseverance', 'Linked with structure and professional stability', 'Believed to bring results to steady effort'],
      cautions: ['Traditionally tested for a few days before regular wear', 'Remove it if you feel persistent unease or have bad dreams', 'Avoid if Saturn is a functional malefic', 'Never wear without a full chart review'],
    },
    {
      id: 'hessonite', name: 'Hessonite', skt: 'Gomed', planet: 'Rahu', pskt: 'Rahu', kind: 'oval', c1: '#ff9a4d', c2: '#8a3a0a',
      summary: 'The gem of Rahu, Hessonite is associated with ambition, worldly gains and breaking through confusion. It is traditionally suggested in certain Rahu conditions.',
      best: 'Ambition, clarity, worldly progress', weight: '5 – 8 Ratti (as per chart)', metal: 'Silver / Panchdhatu', finger: 'Middle finger (right hand)', day: 'Saturday, evening', mantra: 'Om Rahave Namah',
      substitute: 'Orange zircon',
      benefits: ['Traditionally linked with ambition and drive', 'Said to help with mental clarity', 'Associated with foreign and worldly matters', 'Believed to support steadiness in uncertain phases'],
      cautions: ['Rahu results vary widely by sign, house and dasha', 'Seek an experienced astrologer before wearing', 'Avoid if Rahu sits in a difficult placement for you', 'Check for glass imitations'],
    },
    {
      id: 'cats-eye', name: "Cat's Eye", skt: 'Lehsunia', planet: 'Ketu', pskt: 'Ketu', kind: 'cabochon', c1: '#d9b44a', c2: '#6b5a14',
      summary: "The gem of Ketu, Cat's Eye is associated with detachment, intuition and protection. It is traditionally suggested in specific Ketu conditions.",
      best: 'Intuition, detachment, protection', weight: '5 – 7 Ratti (as per chart)', metal: 'Silver / Panchdhatu', finger: 'Middle or ring finger (right hand)', day: 'Tuesday or Saturday, evening', mantra: 'Om Ketave Namah',
      substitute: "Tiger's eye",
      benefits: ['Traditionally associated with intuition and insight', 'Said to support spiritual practice', 'Linked with protection from unseen worries', 'Believed to help release attachments'],
      cautions: ['Ketu is an intense, detaching influence; take advice first', 'Look for a sharp, centred eye line in a genuine stone', 'Avoid if Ketu is a functional malefic', 'Do not combine with other gems without guidance'],
    },
  ];
  const gemOf = (planet) => gems.find((gem) => gem.planet === planet);

  const signs = [
    ['Aries', 'Mars'], ['Taurus', 'Venus'], ['Gemini', 'Mercury'], ['Cancer', 'Moon'], ['Leo', 'Sun'], ['Virgo', 'Mercury'],
    ['Libra', 'Venus'], ['Scorpio', 'Mars'], ['Sagittarius', 'Jupiter'], ['Capricorn', 'Saturn'], ['Aquarius', 'Saturn'], ['Pisces', 'Jupiter'],
  ];
  const SIGN_SYMBOLS = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'].map((s) => s + V);

  const crystals = [
    { name: 'Amethyst', kind: 'cluster', c1: '#b48cff', c2: '#5b2a9e', tags: ['calm', 'spiritual'], planet: 'Saturn (traditional substitute for Blue Sapphire)', chakra: 'Third eye, Crown', use: 'Meditation, calm and restful sleep. Keep out of strong sunlight, which can fade it.' },
    { name: 'Rose Quartz', kind: 'point', c1: '#ffd0dc', c2: '#e58aa5', tags: ['love', 'calm'], planet: 'Venus', chakra: 'Heart', use: 'Self-love, gentle relationships and emotional comfort.' },
    { name: 'Clear Quartz', kind: 'point', c1: '#ffffff', c2: '#bfd9e6', tags: ['focus', 'spiritual'], planet: 'Sun (general amplifier)', chakra: 'Crown', use: 'Focus and intention setting; often paired with other stones in practice.' },
    { name: 'Citrine', kind: 'cluster', c1: '#ffe27a', c2: '#d38a00', tags: ['abundance', 'focus'], planet: 'Jupiter (traditional substitute for Yellow Sapphire)', chakra: 'Solar plexus', use: 'Motivation, optimism and a prosperity mindset.' },
    { name: 'Black Tourmaline', kind: 'point', c1: '#5a5a66', c2: '#111118', tags: ['protection'], planet: 'Saturn / Rahu (popular association)', chakra: 'Root', use: 'Grounding and a sense of protection in busy spaces.' },
    { name: "Tiger's Eye", kind: 'cabochon', c1: '#d9a441', c2: '#6b3f0e', tags: ['focus', 'protection', 'abundance'], planet: "Ketu (traditional substitute for Cat's Eye)", chakra: 'Solar plexus, Sacral', use: 'Confidence, courage and steady decision-making.' },
    { name: 'Lapis Lazuli', kind: 'oval', c1: '#3f6bd6', c2: '#122a78', tags: ['focus', 'spiritual'], planet: 'Saturn (substitute)', chakra: 'Third eye, Throat', use: 'Clear expression, study and reflection.' },
    { name: 'Selenite', kind: 'point', c1: '#ffffff', c2: '#d8d8e0', tags: ['calm', 'spiritual'], planet: 'Moon', chakra: 'Crown', use: 'Used to cleanse other stones and calm a space. Never soak it; it dissolves in water.' },
    { name: 'Green Aventurine', kind: 'oval', c1: '#69d49a', c2: '#1b7a4a', tags: ['abundance', 'love'], planet: 'Mercury', chakra: 'Heart', use: 'Optimism and a fresh start; popular for new ventures.' },
    { name: 'Moonstone', kind: 'round', c1: '#f3f6ff', c2: '#a9b6dd', tags: ['calm', 'love'], planet: 'Moon (traditional substitute for Pearl)', chakra: 'Sacral, Crown', use: 'Emotional balance, intuition and gentle new beginnings.' },
    { name: 'Carnelian', kind: 'oval', c1: '#ff9a5a', c2: '#c2410c', tags: ['focus', 'abundance'], planet: 'Mars (substitute for Red Coral)', chakra: 'Sacral', use: 'Motivation, creativity and courage to start.' },
    { name: 'Labradorite', kind: 'oval', c1: '#7aa4b8', c2: '#2a3f55', tags: ['protection', 'spiritual'], planet: 'Not traditionally assigned', chakra: 'Third eye', use: 'Intuition and transformation; popular in modern crystal practice.' },
  ];
  const crystalTags = [['all', 'All'], ['calm', 'Calm'], ['focus', 'Focus'], ['protection', 'Protection'], ['love', 'Love'], ['abundance', 'Abundance'], ['spiritual', 'Spiritual']];

  const tabs = [
    { id: 'navaratna', label: 'Navaratna', sub: '(9 Gemstones)', icon: 'bi-gem' },
    { id: 'rashi', label: 'Rashi Wise', sub: 'Gems', icon: 'bi-brightness-high' },
    { id: 'graha', label: 'Graha Wise', sub: 'Gems', icon: 'bi-globe2' },
    { id: 'crystals', label: 'Crystals', sub: 'Guide', icon: 'bi-stars' },
    { id: 'select', label: 'How to Select', sub: '', icon: 'bi-sliders' },
    { id: 'wear', label: 'How to Wear', sub: '', icon: 'bi-circle' },
    { id: 'purify', label: 'Purification', sub: '& Energizing', icon: 'bi-droplet-half' },
    { id: 'precautions', label: 'Precautions', sub: '& Myths', icon: 'bi-exclamation-triangle' },
  ];

  const state = { tab: 'navaratna', gem: 'ruby', sign: 0, tag: 'all' };
  const els = {
    tabs: document.getElementById('gemTabs'),
    panel: document.getElementById('gemPanel'),
    quick: document.getElementById('gemQuickPanel'),
    crystalBanner: document.getElementById('gemCrystalBanner'),
  };

  let uid = 0;
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function icon(name) {
    const i = el('i', `bi ${name}`);
    i.setAttribute('aria-hidden', 'true');
    return i;
  }

  function gemSvg(kind, c1, c2) {
    const id = `gm${uid += 1}`;
    const defs = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient><radialGradient id="${id}r" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></radialGradient></defs>`;
    const w = (op) => `fill="#fff" fill-opacity="${op}"`;
    const k = (op) => `fill="#000" fill-opacity="${op}"`;
    const shapes = {
      oval: `<ellipse cx="50" cy="54" rx="40" ry="30" fill="url(#${id})"/><polygon points="50,26 72,38 50,54 28,38" ${w('.22')}/><polygon points="50,54 72,38 88,54 70,72" ${k('.1')}/><polygon points="50,54 28,38 12,54 30,72" ${k('.18')}/><ellipse cx="36" cy="42" rx="10" ry="4.5" transform="rotate(-25 36 42)" ${w('.5')}/>`,
      round: `<circle cx="50" cy="52" r="33" fill="url(#${id}r)"/><ellipse cx="40" cy="40" rx="9" ry="6" transform="rotate(-30 40 40)" ${w('.7')}/>`,
      capsule: `<rect x="12" y="38" width="76" height="26" rx="13" transform="rotate(-22 50 51)" fill="url(#${id})"/><ellipse cx="38" cy="40" rx="14" ry="3.5" transform="rotate(-22 38 40)" ${w('.4')}/>`,
      brilliant: `<polygon points="30,24 70,24 90,46 50,86 10,46" fill="url(#${id})"/><polygon points="30,24 50,46 10,46" ${w('.35')}/><polygon points="70,24 90,46 50,46" ${k('.08')}/><polygon points="50,46 90,46 50,86" ${k('.14')}/><polygon points="30,24 70,24 50,46" ${w('.5')}/>`,
      cabochon: `<ellipse cx="50" cy="54" rx="40" ry="28" fill="url(#${id})"/><line x1="50" y1="32" x2="50" y2="76" stroke="#fff" stroke-opacity=".8" stroke-width="3" stroke-linecap="round"/><ellipse cx="36" cy="42" rx="9" ry="4" transform="rotate(-25 36 42)" ${w('.4')}/>`,
      point: `<polygon points="50,8 68,28 68,90 32,90 32,28" fill="url(#${id})"/><polygon points="50,8 68,28 50,28 32,28" ${w('.4')}/><polygon points="50,28 68,28 68,90 50,90" ${k('.14')}/><line x1="50" y1="28" x2="50" y2="90" stroke="#fff" stroke-opacity=".25"/>`,
      cluster: `<polygon points="22,92 30,36 40,18 50,36 52,92" fill="url(#${id})"/><polygon points="40,18 50,36 40,36 30,36" ${w('.35')}/><polygon points="46,92 52,26 64,8 76,26 80,92" fill="url(#${id}r)"/><polygon points="64,8 76,26 64,26 52,26" ${w('.35')}/><polygon points="70,92 76,48 84,36 92,48 92,92" fill="url(#${id})" fill-opacity=".9"/>`,
    };
    return `<svg viewBox="0 0 100 100" role="img" aria-hidden="true" focusable="false">${defs}${shapes[kind] || shapes.oval}</svg>`;
  }

  function gemArt(item, className) {
    const wrap = el('span', className || 'gem-art');
    wrap.innerHTML = gemSvg(item.kind, item.c1, item.c2);
    return wrap;
  }

  function planetOrb(planet) {
    const orb = el('span', 'gem-planet-orb', GLYPH[planet] || '');
    orb.setAttribute('aria-hidden', 'true');
    return orb;
  }

  function fact(label, value, iconName) {
    const box = el('div', 'gem-fact');
    box.append(icon(iconName), el('small', '', label), el('strong', '', value));
    return box;
  }

  function bulletBox(title, items, cls, iconName) {
    const box = el('section', `gem-box ${cls}`);
    const h = el('h3');
    h.append(icon(iconName), ` ${title}`);
    const ul = el('ul');
    items.forEach((item) => ul.append(el('li', '', item)));
    box.append(h, ul);
    return box;
  }

  function renderGemDetail(gem) {
    const art = el('article', 'gem-detail');
    art.setAttribute('aria-live', 'polite');
    const top = el('div', 'gem-detail-top');
    const stone = el('div', 'gem-detail-stone');
    stone.append(gemArt(gem, 'gem-art gem-art-lg'));
    const info = el('div', 'gem-detail-info');
    info.append(el('h2', '', `${gem.name} (${gem.skt})`));
    const planetLine = el('p', 'gem-detail-planet');
    planetLine.append(el('span', 'gem-glyph', GLYPH[gem.planet]), ` ${gem.planet} (${gem.pskt})`);
    info.append(planetLine, el('p', '', gem.summary));
    top.append(stone, info, planetOrb(gem.planet));
    const facts = el('div', 'gem-facts');
    facts.append(
      fact('Ruling Planet', gem.planet, 'bi-sun'),
      fact('Best For', gem.best, 'bi-bullseye'),
      fact('Ideal Weight', gem.weight, 'bi-speedometer2'),
      fact('Metal', gem.metal, 'bi-circle-square'),
      fact('Finger', gem.finger, 'bi-hand-index'),
      fact('Day', gem.day, 'bi-calendar-event'),
    );
    const boxes = el('div', 'gem-boxes');
    boxes.append(
      bulletBox('Key Benefits (traditional)', gem.benefits, 'gem-box-good', 'bi-check-circle-fill'),
      bulletBox('Precautions', gem.cautions, 'gem-box-warn', 'bi-exclamation-triangle-fill'),
    );
    const extra = el('p', 'gem-extra');
    const m = el('span');
    m.append(el('strong', '', 'Mantra: '), gem.mantra);
    const s = el('span');
    s.append(el('strong', '', 'Lighter alternative: '), gem.substitute);
    extra.append(m, s);
    art.append(top, facts, boxes, extra, el('p', 'gem-note', 'Traditional beliefs for general learning, not medical, legal or financial advice. Results are not guaranteed.'));
    return art;
  }

  function renderNavaratna() {
    const layout = el('div', 'gem-layout');
    const list = el('aside', 'gem-list');
    list.setAttribute('aria-label', 'Navaratna gemstones');
    const head = el('div', 'gem-list-head', 'Navaratna (9 Gemstones)');
    const ul = el('div', 'gem-list-items');
    gems.forEach((gem) => {
      const button = el('button', 'gem-list-item');
      button.type = 'button';
      button.dataset.gem = gem.id;
      const active = gem.id === state.gem;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
      const dot = gemArt(gem, 'gem-dot');
      button.append(dot, el('span', '', `${gem.name} (${gem.planet})`), icon('bi-chevron-right'));
      ul.append(button);
    });
    list.append(head, ul);
    layout.append(list, renderGemDetail(gems.find((g) => g.id === state.gem)));
    return layout;
  }

  function openGem(id) {
    state.gem = id;
    setTab('navaratna', true);
  }

  function renderRashi() {
    const wrap = el('div', 'gem-wide');
    wrap.append(el('h2', '', 'Rashi Wise Gems'), el('p', 'gem-lead', 'Choose a zodiac sign to see the gem of its ruling planet. For a precise suggestion, the Ascendant (Lagna), not only the Moon or Sun sign, is usually considered.'));
    const grid = el('div', 'gem-sign-grid');
    signs.forEach(([name], index) => {
      const button = el('button', 'gem-sign');
      button.type = 'button';
      button.dataset.sign = String(index);
      button.classList.toggle('is-active', index === state.sign);
      button.setAttribute('aria-pressed', String(index === state.sign));
      button.append(el('span', 'gem-sign-symbol', SIGN_SYMBOLS[index]), el('span', '', name));
      grid.append(button);
    });
    const [name, lord] = signs[state.sign];
    const gem = gemOf(lord);
    const result = el('div', 'gem-sign-result');
    result.setAttribute('aria-live', 'polite');
    result.append(gemArt(gem, 'gem-art gem-art-md'));
    const text = el('div');
    text.append(el('h3', '', `${name} · ruled by ${lord}`));
    const p = el('p');
    p.append('Traditional gem for the sign lord: ', el('strong', '', `${gem.name} (${gem.skt})`), `. Lighter alternative: ${gem.substitute}.`);
    const more = el('button', 'gem-link-btn', `View ${gem.name} details`);
    more.type = 'button';
    more.addEventListener('click', () => openGem(gem.id));
    text.append(p, el('p', 'gem-note', 'This is the general sign-lord gem. Whether it suits you depends on your complete chart, house lordships, dasha and the planet\'s strength.'), more);
    result.append(text);
    wrap.append(grid, result);
    return wrap;
  }

  function renderGraha() {
    const wrap = el('div', 'gem-wide');
    wrap.append(el('h2', '', 'Graha Wise Gems'), el('p', 'gem-lead', 'Each of the nine grahas has a traditional gem. Select a card to open the full guide.'));
    const grid = el('div', 'gem-graha-grid');
    gems.forEach((gem) => {
      const card = el('button', 'gem-graha-card');
      card.type = 'button';
      card.dataset.open = gem.id;
      card.append(planetOrb(gem.planet), gemArt(gem, 'gem-art gem-art-md'), el('strong', '', gem.planet), el('span', '', `${gem.name} (${gem.skt})`), el('small', '', gem.day));
      grid.append(card);
    });
    wrap.append(grid);
    return wrap;
  }

  function renderCrystals() {
    const wrap = el('div', 'gem-wide');
    wrap.append(el('h2', '', 'Crystals for Mind, Health & Spiritual Growth'), el('p', 'gem-lead', 'Crystals are popular in meditation and wellbeing practice. These uses are traditional or modern-practice beliefs; there is no scientific evidence that crystals treat illness.'));
    const chips = el('div', 'gem-chips');
    chips.setAttribute('role', 'group');
    chips.setAttribute('aria-label', 'Filter crystals by purpose');
    crystalTags.forEach(([id, label]) => {
      const chip = el('button', 'gem-chip', label);
      chip.type = 'button';
      chip.dataset.tag = id;
      chip.classList.toggle('is-active', state.tag === id);
      chip.setAttribute('aria-pressed', String(state.tag === id));
      chips.append(chip);
    });
    const grid = el('div', 'gem-crystal-grid');
    crystals.filter((c) => state.tag === 'all' || c.tags.includes(state.tag)).forEach((c) => {
      const card = el('article', 'gem-crystal-card');
      card.append(gemArt(c, 'gem-art gem-art-md'), el('h3', '', c.name));
      const meta = el('p', 'gem-crystal-meta');
      meta.append(el('strong', '', 'Planet: '), c.planet);
      const chakra = el('p', 'gem-crystal-meta');
      chakra.append(el('strong', '', 'Chakra: '), c.chakra);
      const tagRow = el('p', 'gem-crystal-tags');
      c.tags.forEach((t) => tagRow.append(el('span', '', t)));
      card.append(meta, chakra, el('p', '', c.use), tagRow);
      grid.append(card);
    });
    wrap.append(chips, grid);
    return wrap;
  }

  function renderSteps(title, lead, steps) {
    const wrap = el('div', 'gem-wide');
    wrap.append(el('h2', '', title), el('p', 'gem-lead', lead));
    const ol = el('ol', 'gem-steps');
    steps.forEach(([head, body]) => {
      const li = el('li');
      li.append(el('strong', '', head), el('span', '', body));
      ol.append(li);
    });
    wrap.append(ol);
    return wrap;
  }

  function renderSelect() {
    const wrap = renderSteps('How to Select a Gem', 'A good gem choice combines chart analysis with careful buying.', [
      ['Start with the chart', 'Identify the Ascendant lord, the planets that act as functional benefics, and the running dasha. A chart-based suggestion is more reliable than choosing by Sun sign alone.'],
      ['Prefer natural, untreated stones', 'Ask whether the stone is natural, heated, dyed, filled or lab-created. Traditional practice favours natural stones; treatments should be disclosed.'],
      ['Check colour, clarity and cut', 'Look for even colour, good lustre and no deep cracks or dull patches. Some inclusions are normal in natural stones.'],
      ['Ask for a lab certificate', 'Reputable labs such as GIA, IGI or GII issue identification reports. Keep the report with the stone.'],
      ['Choose weight sensibly', 'The Ratti ranges on this page are common guidance. A qualified astrologer can advise a weight that suits you and your budget.'],
      ['Consider a trial period', 'Some traditions suggest keeping the stone near you for a few days to observe how you feel before wearing it regularly.'],
      ['Know the lighter alternatives', 'Upratna (substitutes) such as moonstone or citrine are often chosen on a smaller budget. They are traditionally considered milder.'],
    ]);
    const scrollCta = el('button', 'gem-link-btn', 'Get a suggestion from my chart');
    scrollCta.type = 'button';
    scrollCta.addEventListener('click', () => openQuick('recommend'));
    wrap.append(scrollCta);
    return wrap;
  }

  function renderWear() {
    const wrap = el('div', 'gem-wide');
    wrap.append(el('h2', '', 'How to Wear a Gem'), el('p', 'gem-lead', 'Traditional practice follows these steps. Details differ between lineages, so confirm with your own teacher or astrologer.'));
    const ol = el('ol', 'gem-steps');
    [
      ['Choose an auspicious day', 'Begin on the planet\'s weekday, in the morning or in the hora of that planet, preferably during the waxing Moon (Shukla Paksha).'],
      ['Set the stone in the right metal', 'Use the metal listed for the planet, and make sure the stone touches the skin.'],
      ['Purify and energize', 'Cleanse the ring as described under Purification & Energizing.'],
      ['Wear it on the correct finger', 'Most traditions use the right hand. Choose the finger listed below.'],
      ['Chant the mantra', 'Repeat the planet\'s mantra with a calm mind while putting the ring on.'],
    ].forEach(([head, body]) => {
      const li = el('li');
      li.append(el('strong', '', head), el('span', '', body));
      ol.append(li);
    });
    const tableWrap = el('div', 'gem-table-wrap');
    const table = el('table', 'gem-table');
    table.innerHTML = '<thead><tr><th scope="col">Gem</th><th scope="col">Planet</th><th scope="col">Day</th><th scope="col">Metal</th><th scope="col">Finger</th><th scope="col">Mantra</th></tr></thead>';
    const body = el('tbody');
    gems.forEach((gem) => {
      const row = el('tr');
      [`${gem.name} (${gem.skt})`, gem.planet, gem.day, gem.metal, gem.finger, gem.mantra].forEach((value, index) => {
        const cell = el(index === 0 ? 'th' : 'td', '', value);
        if (index === 0) cell.scope = 'row';
        row.append(cell);
      });
      body.append(row);
    });
    table.append(body);
    tableWrap.append(table);
    wrap.append(ol, tableWrap);
    return wrap;
  }

  function renderPurify() {
    return renderSteps('Purification & Energizing', 'Cleansing is a traditional ritual to prepare a stone for use. Choose methods that are safe for the stone.', [
      ['Cleanse', 'Rinse hard stones such as ruby, sapphire and diamond in clean water. Traditional practice also uses raw cow milk, Gangajal or water with tulsi leaves.'],
      ['Be gentle with soft or porous stones', 'Pearl, coral, opal, emerald and selenite can be damaged by soaking, salt, soap or acids. Wipe them with a soft, slightly damp cloth.'],
      ['Place before the deity', 'Keep the stone or ring on a clean cloth before the relevant deity or in your puja space the night before.'],
      ['Energize with the mantra', 'Chant the planet\'s mantra, offer incense and a lamp, and set an intention before wearing.'],
      ['For crystals', 'Common cleansing methods are moonlight, incense or dhoop smoke, sound (bell or bowl) and placing on a selenite plate. Avoid strong sunlight for amethyst and rose quartz.'],
      ['Repeat periodically', 'Re-cleanse on the planet\'s weekday or during an auspicious day such as Purnima, and after illness or heavy use.'],
    ]);
  }

  function renderPrecautions() {
    const wrap = el('div', 'gem-wide');
    wrap.append(el('h2', '', 'Precautions & Myths'), el('p', 'gem-lead', 'Gems are a traditional practice. Wear them thoughtfully and keep expectations realistic.'));
    const boxes = el('div', 'gem-boxes');
    boxes.append(
      bulletBox('Precautions', [
        'Get your chart analysed before wearing a gem, especially Blue Sapphire, Hessonite and Cat\'s Eye.',
        'Do not wear the gem of a planet that is a functional malefic for your Ascendant without advice.',
        'Avoid combining gems of planets that are traditional enemies unless a qualified astrologer advises it.',
        'Buy only from reputable sellers who offer certificates and a return policy.',
        'Stop wearing a gem and seek advice if you feel persistent discomfort. Do not use gems to replace medical care.',
      ], 'gem-box-warn', 'bi-exclamation-triangle-fill'),
      bulletBox('Common Myths', [
        'Myth: Every gem suits everyone. Tradition says suitability depends on the individual chart.',
        'Myth: Bigger and more expensive means more effective. Quality, suitability and fit matter more than size.',
        'Myth: A gem alone guarantees success. Effort, timing and circumstances always matter.',
        'Myth: Crystals or gems can cure diseases. There is no scientific evidence for this.',
        'Myth: Blue Sapphire is always unlucky. Traditional advice is simply to test it carefully.',
      ], 'gem-box-good', 'bi-lightbulb-fill'),
    );
    wrap.append(boxes);
    return wrap;
  }

  const renderers = { navaratna: renderNavaratna, rashi: renderRashi, graha: renderGraha, crystals: renderCrystals, select: renderSelect, wear: renderWear, purify: renderPurify, precautions: renderPrecautions };

  function renderTabs() {
    els.tabs.replaceChildren();
    tabs.forEach((tab) => {
      const button = el('button', 'gem-tab');
      button.type = 'button';
      button.id = `gemTab-${tab.id}`;
      button.dataset.tab = tab.id;
      button.setAttribute('role', 'tab');
      button.setAttribute('aria-selected', String(tab.id === state.tab));
      button.setAttribute('aria-controls', 'gemPanel');
      button.tabIndex = tab.id === state.tab ? 0 : -1;
      button.classList.toggle('is-active', tab.id === state.tab);
      const label = el('span');
      label.append(el('strong', '', tab.label));
      if (tab.sub) label.append(el('small', '', tab.sub));
      button.append(icon(tab.icon), label);
      els.tabs.append(button);
    });
  }

  function renderPanel() {
    els.panel.setAttribute('aria-labelledby', `gemTab-${state.tab}`);
    els.panel.replaceChildren(renderers[state.tab]());
  }

  function setTab(id, scroll) {
    state.tab = id;
    renderTabs();
    renderPanel();
    if (scroll) els.panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  els.tabs.addEventListener('click', (event) => {
    const button = event.target.closest('[data-tab]');
    if (button) setTab(button.dataset.tab);
  });
  els.tabs.addEventListener('keydown', (event) => {
    const keys = { ArrowRight: 1, ArrowLeft: -1 };
    if (!(event.key in keys) && event.key !== 'Home' && event.key !== 'End') return;
    event.preventDefault();
    const index = tabs.findIndex((t) => t.id === state.tab);
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (index + keys[event.key] + tabs.length) % tabs.length;
    setTab(tabs[next].id);
    els.tabs.querySelector(`[data-tab="${tabs[next].id}"]`).focus();
  });

  els.panel.addEventListener('click', (event) => {
    const gemButton = event.target.closest('[data-gem]');
    if (gemButton) { state.gem = gemButton.dataset.gem; renderPanel(); return; }
    const sign = event.target.closest('[data-sign]');
    if (sign) { state.sign = Number(sign.dataset.sign); renderPanel(); return; }
    const open = event.target.closest('[data-open]');
    if (open) { openGem(open.dataset.open); return; }
    const chip = event.target.closest('[data-tag]');
    if (chip) { state.tag = chip.dataset.tag; renderPanel(); }
  });

  // Reads the last prepared chart from the same storage the chart page uses.
  function readChart() {
    try {
      const raw = localStorage.getItem('jyotishlab_chart_state') || localStorage.getItem('jyotishx_chart_state');
      const saved = raw ? JSON.parse(raw) : null;
      const data = saved && saved.chartData;
      if (!data || !Array.isArray(data.planets)) return null;
      const asc = data.chartStructure?.ascendant || data.chart?.ascendant || null;
      const ascName = asc && typeof asc === 'object' ? asc.zodiac_sign_name || asc.sign || asc.current_sign : asc;
      const index = signs.findIndex(([name]) => name.toLowerCase() === String(ascName || '').trim().toLowerCase());
      if (index < 0) return null;
      return { name: saved.name || 'your chart', asc: index, planets: data.planets };
    } catch (error) {
      return null;
    }
  }

  function recommendation(chart) {
    const lordOfHouse = (house) => signs[(chart.asc + house - 1) % 12][1];
    const lagnaLord = lordOfHouse(1);
    const supportive = [...new Set([5, 9].map(lordOfHouse))].filter((p) => p !== lagnaLord);
    const dusthana = [...new Set([6, 8, 12].map(lordOfHouse))].filter((p) => p !== lagnaLord && !supportive.includes(p));
    let yogakaraka = [];
    try {
      const result = window.JyotishYogas?.detect(chart.planets, signs[chart.asc][0]);
      yogakaraka = (result?.found || []).filter((y) => y.name === 'Yogakaraka Planet').map((y) => y.planets[0]).map((k) => k.charAt(0).toUpperCase() + k.slice(1));
    } catch (error) { /* optional enhancement */ }
    return { lagnaLord, supportive, dusthana, yogakaraka: yogakaraka.filter((p) => p !== lagnaLord) };
  }

  function gemRow(planet, note, cls) {
    const gem = gemOf(planet);
    const row = el('button', `gem-rec-row ${cls}`);
    row.type = 'button';
    row.append(gemArt(gem, 'gem-dot gem-dot-lg'));
    const text = el('span');
    text.append(el('strong', '', `${gem.name} (${gem.planet})`), el('small', '', note));
    row.append(text, icon('bi-chevron-right'));
    row.addEventListener('click', () => openGem(gem.id));
    return row;
  }

  function renderRecommend(container) {
    container.replaceChildren();
    container.append(el('h2', '', 'Gem Recommendation from Your Kundli'));
    const chart = readChart();
    if (!chart) {
      container.append(el('p', 'gem-lead', 'Prepare your birth chart first and a personalised suggestion will appear here, based on your Ascendant and house lords.'));
      const link = el('a', 'gem-link-btn', 'Prepare my chart');
      link.href = '#chart';
      container.append(link);
      return;
    }
    const rec = recommendation(chart);
    container.append(el('p', 'gem-lead', `Based on ${chart.name} with ${signs[chart.asc][0]} Ascendant. This uses classical house-lord rules only and does not replace a full reading.`));
    const list = el('div', 'gem-rec-list');
    list.append(el('h3', '', 'Primary (Ascendant lord)'), gemRow(rec.lagnaLord, `Lord of the ${signs[chart.asc][0]} Ascendant`, 'is-primary'));
    const extra = [...new Set([...rec.yogakaraka, ...rec.supportive])];
    if (extra.length) {
      list.append(el('h3', '', 'Supportive (trikona lords and yogakaraka)'));
      extra.forEach((p) => list.append(gemRow(p, rec.yogakaraka.includes(p) ? 'Yogakaraka for this Ascendant' : 'Rules the 5th or 9th house', 'is-support')));
    }
    if (rec.dusthana.length) {
      list.append(el('h3', '', 'Use caution (rule the 6th, 8th or 12th)'));
      rec.dusthana.forEach((p) => list.append(gemRow(p, 'Generally not advised without expert guidance', 'is-caution')));
    }
    container.append(list, el('p', 'gem-note', 'Planet strength, aspects, dasha and your life situation can change this advice. Please consult a qualified astrologer before buying or wearing any gemstone.'));
  }

  function renderReferences(container) {
    container.replaceChildren(el('h2', '', 'Classical References'));
    container.append(el('p', 'gem-lead', 'Gem lore in the Indian tradition is found in several classical works. The planet-to-gem pairing used on this page is the widely followed Navaratna scheme; details differ between texts and lineages.'));
    const ul = el('ul', 'gem-ref-list');
    [
      ['Brihat Samhita (Varahamihira)', 'Includes sections on the examination of gems (ratna pariksha) and their qualities.'],
      ['Ratna Pariksha (Buddhabhatta)', 'A work dedicated to evaluating gems.'],
      ['Garuda Purana and Agni Purana', 'Contain passages on the origin and qualities of gems.'],
      ['Brihat Parashara Hora Shastra', 'The Parashari system of grahas, houses and lordships that underlies the planet-gem associations used by astrologers.'],
    ].forEach(([title, text]) => {
      const li = el('li');
      li.append(el('strong', '', title), el('span', '', text));
      ul.append(li);
    });
    container.append(ul, el('p', 'gem-note', 'This page summarises traditional ideas and does not quote verses. Please consult the original texts or a teacher for authoritative detail.'));
  }

  function renderIdentify(container) {
    container.replaceChildren(el('h2', '', 'How to Identify Authentic Gems'));
    container.append(el('p', 'gem-lead', 'No single home test is reliable. Use these as basic checks and rely on a lab report for important purchases.'));
    const ul = el('ul', 'gem-ref-list');
    [
      ['Get a certificate', 'A report from a recognised laboratory identifies the stone, its origin where known, and any treatments.'],
      ['Look at it under magnification', 'Natural stones usually show tiny inclusions. Round air bubbles often indicate glass.'],
      ['Ask about treatments', 'Heating, dyeing, oiling and filling are common. A seller should disclose them.'],
      ['Compare weight and feel', 'Glass and plastic imitations often feel lighter or warm up quickly in the hand.'],
      ['Be careful with pearls and coral', 'Genuine pearls feel slightly gritty against a tooth edge. Coral is often replaced by dyed bamboo coral or glass.'],
      ['Do not scratch-test valuable stones', 'Scratching can damage a genuine stone. Have it tested by a gemologist instead.'],
    ].forEach(([title, text]) => {
      const li = el('li');
      li.append(el('strong', '', title), el('span', '', text));
      ul.append(li);
    });
    container.append(ul);
  }

  function renderVideos(container) {
    container.replaceChildren(el('h2', '', 'Videos & Learning'));
    container.append(el('p', 'gem-lead', 'These links open a YouTube search in a new tab so you can find current explanations. Videos are third-party content and views differ.'));
    const ul = el('ul', 'gem-ref-list');
    [
      ['Navaratna gemstones in Vedic astrology', 'navaratna gemstones vedic astrology'],
      ['How to identify genuine gemstones', 'how to identify genuine gemstones'],
      ['Crystals and their uses', 'healing crystals guide beginners'],
      ['Gemstone purification methods', 'how to cleanse and energize gemstones'],
    ].forEach(([title, query]) => {
      const li = el('li');
      const a = el('a', '', title);
      a.href = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      li.append(a);
      ul.append(li);
    });
    container.append(ul);
  }

  const quickRenderers = { references: renderReferences, recommend: renderRecommend, identify: renderIdentify, videos: renderVideos };
  let quickOpen = null;

  function paintQuick(id) {
    quickRenderers[id](els.quick);
    const close = el('button', 'gem-quick-close', 'Close');
    close.type = 'button';
    close.addEventListener('click', closeQuick);
    els.quick.append(close);
  }

  function openQuick(id) {
    if (quickOpen === id) { closeQuick(); return; }
    quickOpen = id;
    els.quick.classList.remove('d-none');
    paintQuick(id);
    section.querySelectorAll('[data-quick]').forEach((card) => card.setAttribute('aria-expanded', String(card.dataset.quick === id)));
    els.quick.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function closeQuick() {
    quickOpen = null;
    els.quick.classList.add('d-none');
    els.quick.replaceChildren();
    section.querySelectorAll('[data-quick]').forEach((card) => card.setAttribute('aria-expanded', 'false'));
  }

  section.querySelectorAll('[data-quick]').forEach((card) => card.addEventListener('click', () => openQuick(card.dataset.quick)));
  section.querySelectorAll('[data-open-tab]').forEach((button) => button.addEventListener('click', () => {
    setTab(button.dataset.openTab, true);
  }));

  // Hero gems and crystal banner artwork.
  const heroGems = document.getElementById('gemHeroGems');
  if (heroGems) {
    [['ruby', 'lg'], ['emerald', ''], ['diamond', ''], ['pearl', 'sm'], ['coral', 'sm'], ['yellow-sapphire', ''], ['blue-sapphire', '']].forEach(([id, size]) => {
      const gem = gems.find((g) => g.id === id);
      heroGems.append(gemArt(gem, `gem-art gem-hero-gem ${size}`));
    });
  }
  if (els.crystalBanner) {
    ['Amethyst', 'Clear Quartz', 'Rose Quartz'].forEach((name) => {
      els.crystalBanner.append(gemArt(crystals.find((c) => c.name === name), 'gem-art gem-banner-gem'));
    });
  }

  // Keep the recommendation fresh if a new chart is prepared while this page is open.
  new MutationObserver(() => {
    if (section.classList.contains('show') && quickOpen === 'recommend') paintQuick('recommend');
  }).observe(section, { attributes: true, attributeFilter: ['class'] });
  window.addEventListener('storage', () => { if (quickOpen === 'recommend') paintQuick('recommend'); });

  renderTabs();
  renderPanel();
})();
