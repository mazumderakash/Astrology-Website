(() => {
  const SIGNS = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
  const LORD = ['mars', 'venus', 'mercury', 'moon', 'sun', 'mercury', 'venus', 'mars', 'jupiter', 'saturn', 'saturn', 'jupiter'];
  const EXALT = { sun: 0, moon: 1, mars: 9, mercury: 5, jupiter: 3, venus: 11, saturn: 6 };
  const OWN = { sun: [4], moon: [3], mars: [0, 7], mercury: [2, 5], jupiter: [8, 11], venus: [1, 6], saturn: [9, 10] };
  const NAMES = { sun: 'Sun', moon: 'Moon', mars: 'Mars', mercury: 'Mercury', jupiter: 'Jupiter', venus: 'Venus', saturn: 'Saturn', rahu: 'Rahu', ketu: 'Ketu' };
  const CLASSICAL = ['sun', 'moon', 'mars', 'mercury', 'jupiter', 'venus', 'saturn'];
  const KENDRA = [1, 4, 7, 10];
  const TRIKONA = [1, 5, 9];
  const DUSTHANA = [6, 8, 12];

  const FRIENDS = { sun: ['moon', 'mars', 'jupiter'], moon: ['sun', 'mercury'], mars: ['sun', 'moon', 'jupiter'], mercury: ['sun', 'venus'], jupiter: ['sun', 'moon', 'mars'], venus: ['mercury', 'saturn'], saturn: ['mercury', 'venus'] };
  const ENEMIES = { sun: ['venus', 'saturn'], moon: [], mars: ['mercury'], mercury: ['moon'], jupiter: ['mercury', 'venus'], venus: ['sun', 'moon'], saturn: ['sun', 'moon', 'mars'] };
  const MOOLA = { sun: [4, 0, 20], moon: [1, 3, 30], mars: [0, 0, 12], mercury: [5, 16, 20], jupiter: [8, 0, 10], venus: [6, 0, 15], saturn: [10, 0, 20] };
  const DIG_HOUSE = { sun: 10, mars: 10, jupiter: 1, mercury: 1, moon: 4, venus: 4, saturn: 7 };
  const SPECIAL_ASPECTS = { mars: [4, 7, 8], jupiter: [5, 7, 9], saturn: [3, 7, 10] };
  const WAR_PLANETS = ['mars', 'mercury', 'jupiter', 'venus', 'saturn'];
  const BENEFIC_WEIGHT = { jupiter: 1.5, venus: 1, mercury: 0.75 };
  const MALEFIC_WEIGHT = { saturn: 1, mars: 1, rahu: 1, ketu: 1, sun: 0.5 };
  const NAV_START = [0, 9, 6, 3, 0, 9, 6, 3, 0, 9, 6, 3];
  const CAREER_YOGAS = ['Amala Yoga', 'Dharma-Karmadhipati Yoga'];
  const CLASSES = {
    potent: { label: 'Potent', rank: 0, blurb: 'Strongly formed and fully capable of delivering results.' },
    dormant: { label: 'Dormant', rank: 1, blurb: 'Present, but dormant until its relevant Mahadasha or Antardasha.' },
    weakened: { label: 'Weakened', rank: 2, blurb: 'Formed, but weakened by planetary conditions.' },
    constrained: { label: 'Constrained', rank: 3, blurb: 'Technically present, but unable to deliver its full potential.' },
    obstructed: { label: 'Obstructed', rank: 4, blurb: 'Formed, with substantial cancellation or obstruction.' },
  };
  const clamp = (value, low = -1, high = 1) => Math.min(high, Math.max(low, value));
  const mean = (values) => (values.length ? values.reduce((a, b) => a + b, 0) / values.length : null);
  const bucket = (score) => (score >= 0.3 ? 'support' : score <= -0.3 ? 'weaken' : 'neutral');
  const navamsaSign = (lon) => (NAV_START[Math.floor(lon / 30) % 12] + Math.floor((lon % 30) / (30 / 9))) % 12;
  const dashamsaSign = (lon) => {
    const s = Math.floor(lon / 30) % 12;
    return ((s % 2 === 0 ? s : s + 8) + Math.floor((lon % 30) / 3)) % 12;
  };
  const monthYear = (date) => date.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' });
  const lower = (value) => String(value || '').trim().toLowerCase();

  function signDignity(key, signIdx, deg) {
    if (EXALT[key] === signIdx) return { score: 1, label: 'exalted' };
    if ((EXALT[key] + 6) % 12 === signIdx) return { score: -1, label: 'debilitated' };
    const moola = MOOLA[key];
    if (moola && moola[0] === signIdx && deg != null && deg >= moola[1] && deg < moola[2]) return { score: 1, label: 'in its Moolatrikona sign' };
    if ((OWN[key] || []).includes(signIdx)) return { score: 0.9, label: 'in its own sign' };
    const lord = LORD[signIdx];
    if ((FRIENDS[key] || []).includes(lord)) return { score: 0.5, label: "in a friend's sign" };
    if ((ENEMIES[key] || []).includes(lord)) return { score: -0.5, label: "in an enemy's sign" };
    return { score: 0, label: "in a neutral sign" };
  }

  function dashaActivation(members, dasha) {
    const periods = dasha && Array.isArray(dasha.periods) ? dasha.periods : [];
    if (!periods.length) return null;
    const set = new Set(members);
    const now = new Date();
    const md = lower(dasha.current?.mahadasha?.lord);
    const ad = lower(dasha.current?.antardasha?.lord);
    const currentPeriod = periods.find((p) => lower(p.period || p.planet) === md);
    const currentAntar = (currentPeriod?.antardasha || []).find((a) => lower(a.planet || a.period) === ad);
    if (set.has(md)) {
      return { score: ad && set.has(ad) ? 1 : 0.8, active: true, text: `Active now: ${NAMES[md]} Mahadasha${currentPeriod?.end_date ? ` (until ${monthYear(new Date(currentPeriod.end_date))})` : ''}${ad && set.has(ad) ? `, with a supporting ${NAMES[ad]} Antardasha` : ''}` };
    }
    if (set.has(ad)) {
      return { score: 0.5, active: true, text: `Active now through the ${NAMES[md] || 'current'}-${NAMES[ad]} Antardasha${currentAntar?.end_date ? ` (until ${monthYear(new Date(currentAntar.end_date))})` : ''}` };
    }
    let next = null;
    const consider = (start, end, label) => {
      const from = new Date(start);
      if (Number.isNaN(from.getTime()) || from <= now) return;
      if (!next || from < next.from) next = { from, end: new Date(end), label };
    };
    periods.forEach((p) => {
      const lord = lower(p.period || p.planet);
      if (set.has(lord)) consider(p.start_date, p.end_date, `${NAMES[lord]} Mahadasha`);
      (p.antardasha || []).forEach((a) => {
        const sub = lower(a.planet || a.period);
        if (set.has(sub)) consider(a.start_date, a.end_date, `${NAMES[lord] || ''}-${NAMES[sub]} Antardasha`);
      });
    });
    if (next) return { score: 0, active: false, text: `Not running now. Next activation: ${next.label} from ${monthYear(next.from)}` };
    return { score: -0.3, active: false, text: 'Its Mahadasha and Antardasha periods fall earlier in life' };
  }

  const signIndex = (value) => {
    const text = String(value || '').trim().toLowerCase();
    return SIGNS.findIndex((sign) => sign.toLowerCase() === text);
  };
  const ordinal = (n) => `${n}${[, 'st', 'nd', 'rd'][n % 10 > 3 || Math.floor(n / 10) === 1 ? 0 : n % 10] || 'th'}`;
  const list = (keys) => keys.map((key) => NAMES[key]).join(', ');

  function analyse(planets, ascendantSign) {
    const sign = {};
    const longitude = {};
    let asc = signIndex(ascendantSign && typeof ascendantSign === 'object'
      ? ascendantSign.zodiac_sign_name || ascendantSign.sign || ascendantSign.current_sign
      : ascendantSign);
    (planets || []).forEach((planet) => {
      const key = String(planet.planet_key || planet.planet || '').trim().toLowerCase();
      const index = signIndex(planet.sign);
      if (key === 'ascendant' || key === 'asc' || key === 'lagna') {
        if (asc < 0) asc = index;
        return;
      }
      if (index >= 0 && NAMES[key]) {
        sign[key] = index;
        const lon = parseFloat(planet.sidereal_longitude);
        if (Number.isFinite(lon)) longitude[key] = lon;
      }
    });
    if (asc < 0 || !CLASSICAL.every((key) => key in sign)) return null;
    return { sign, longitude, asc, planets };
  }

  let lastDasha = null;
  let lastInput = null;

  function detect(planets, ascendantSign, dasha) {
    const ctx = analyse(planets, ascendantSign);
    if (!ctx) return null;
    const { sign, longitude, asc } = ctx;
    const retro = {};
    const combust = {};
    (planets || []).forEach((planet) => {
      const key = String(planet.planet_key || planet.planet || '').trim().toLowerCase();
      retro[key] = Boolean(planet.retrograde);
      combust[key] = Boolean(planet.combust);
    });

    const house = (key) => ((sign[key] - asc + 12) % 12) + 1;
    const fromMoon = (key) => ((sign[key] - sign.moon + 12) % 12) + 1;
    const houseSign = (n) => (asc + n - 1) % 12;
    const lordOf = (n) => LORD[houseSign(n)];
    const isOwn = (key) => (OWN[key] || []).includes(sign[key]);
    const isExalted = (key) => EXALT[key] === sign[key];
    const isDebilitated = (key) => EXALT[key] !== undefined && (EXALT[key] + 6) % 12 === sign[key];
    const together = (a, b) => a !== b && sign[a] === sign[b];
    const exchanged = (a, b) => a !== b && LORD[sign[a]] === b && LORD[sign[b]] === a;
    const conjoinedOrSwapped = (a, b) => together(a, b) || exchanged(a, b);
    const found = [];
    const add = (entry) => found.push(entry);
    const dignity = (key) => (isExalted(key) ? 'exalted' : 'in its own sign');

    // Pancha Mahapurusha
    [
      ['mars', 'Ruchaka Yoga', 'Courage, leadership, physical stamina and a commanding presence.'],
      ['mercury', 'Bhadra Yoga', 'Sharp intellect, communication skill, business sense and learning.'],
      ['jupiter', 'Hamsa Yoga', 'Wisdom, ethics, good fortune and respect from others.'],
      ['venus', 'Malavya Yoga', 'Comfort, refinement, artistic taste and relationship harmony.'],
      ['saturn', 'Sasa Yoga', 'Discipline, authority, endurance and success through sustained effort.'],
    ].forEach(([key, name, effect]) => {
      if ((isOwn(key) || isExalted(key)) && KENDRA.includes(house(key))) {
        add({ name, group: 'Pancha Mahapurusha', kind: 'good', planets: [key], why: `${NAMES[key]} is ${dignity(key)} (${SIGNS[sign[key]]}) in the ${ordinal(house(key))} house, a kendra from the Ascendant.`, effect });
      }
    });

    // Moon-based yogas
    if (KENDRA.includes(fromMoon('jupiter'))) {
      add({ name: 'Gajakesari Yoga', group: 'Moon-based', kind: 'good', planets: ['jupiter', 'moon'], why: `Jupiter is in the ${ordinal(fromMoon('jupiter'))} house from the Moon (a kendra).`, effect: 'Reputation, wisdom, lasting respect and the ability to overcome obstacles.' });
    }
    const aroundMoon = (offset) => CLASSICAL.filter((key) => !['sun', 'moon'].includes(key) && fromMoon(key) === offset);
    const second = aroundMoon(2);
    const twelfth = aroundMoon(12);
    if (second.length && twelfth.length) {
      add({ name: 'Durudhara Yoga', group: 'Moon-based', kind: 'good', planets: [...second, ...twelfth], why: `${list(second)} in the 2nd and ${list(twelfth)} in the 12th from the Moon.`, effect: 'Comfort, wealth, generosity and a well-supported life.' });
    } else if (second.length) {
      add({ name: 'Sunapha Yoga', group: 'Moon-based', kind: 'good', planets: second, why: `${list(second)} in the 2nd house from the Moon.`, effect: 'Self-earned wealth, intelligence and a good reputation.' });
    } else if (twelfth.length) {
      add({ name: 'Anapha Yoga', group: 'Moon-based', kind: 'good', planets: twelfth, why: `${list(twelfth)} in the 12th house from the Moon.`, effect: 'Good health, personal charm, contentment and a pleasant nature.' });
    } else {
      const withMoon = CLASSICAL.some((key) => !['sun', 'moon'].includes(key) && fromMoon(key) === 1);
      const kendraSupport = CLASSICAL.some((key) => !['sun', 'moon'].includes(key) && (KENDRA.includes(fromMoon(key)) || KENDRA.includes(house(key))));
      if (!withMoon && !kendraSupport) {
        add({ name: 'Kemadruma Yoga', group: 'Moon-based', kind: 'challenge', planets: ['moon'], why: 'No planet (other than the Sun and nodes) is with the Moon, beside it, or in a kendra from the Moon or Ascendant.', effect: 'Periods of emotional isolation or insecurity that tend to ease through steady support systems and spiritual practice.' });
      }
    }
    const benefics = ['jupiter', 'venus', 'mercury'].filter((key) => [6, 7, 8].includes(fromMoon(key)));
    if (benefics.length >= 2) {
      add({ name: 'Adhi Yoga', group: 'Moon-based', kind: 'good', planets: benefics.concat('moon'), why: `${list(benefics)} occupy the 6th, 7th or 8th house from the Moon.`, effect: 'Leadership, a protected position, and the ability to rise above rivals.' });
    }
    if ([6, 8, 12].includes(fromMoon('jupiter')) && !KENDRA.includes(house('jupiter'))) {
      add({ name: 'Shakata Yoga', group: 'Moon-based', kind: 'challenge', planets: ['jupiter', 'moon'], why: `Jupiter is in the ${ordinal(fromMoon('jupiter'))} house from the Moon and not in a kendra from the Ascendant.`, effect: 'Fluctuating fortune: gains come in cycles. Steady effort and patience help.' });
    }
    if (together('moon', 'mars')) {
      add({ name: 'Chandra-Mangala Yoga', group: 'Conjunction', kind: 'good', planets: ['moon', 'mars'], why: `Moon and Mars share ${SIGNS[sign.moon]}.`, effect: 'Drive for earning, business instinct and resourcefulness.' });
    }

    // Sun / Mercury
    if (together('sun', 'mercury')) {
      const note = combust.mercury ? ' Mercury is combust, which can soften the result.' : '';
      add({ name: 'Budhaditya Yoga', group: 'Conjunction', kind: 'good', planets: ['sun', 'mercury'], why: `Sun and Mercury share ${SIGNS[sign.sun]}.${note}`, effect: 'Intelligence, analytical skill, eloquence and success in learning.' });
    }

    // Lordship-based combinations
    const kendraLords = [...new Set([1, 4, 7, 10].map(lordOf))];
    const trikonaLords = [...new Set([1, 5, 9].map(lordOf))];
    const yogakarakas = [...new Set([4, 7, 10].map(lordOf))].filter((key) => [5, 9].some((h) => lordOf(h) === key));
    yogakarakas.forEach((key) => {
      add({ name: 'Yogakaraka Planet', group: 'Raja Yoga', kind: 'good', planets: [key], why: `${NAMES[key]} rules both a kendra and a trikona for this Ascendant (${SIGNS[asc]}).`, effect: `${NAMES[key]} acts as a very beneficial planet for you, and its periods tend to support status and progress.` });
    });
    const rajaPairs = [];
    kendraLords.forEach((k) => trikonaLords.forEach((t) => {
      if (k === t || yogakarakas.includes(k) || yogakarakas.includes(t)) return;
      if (!conjoinedOrSwapped(k, t)) return;
      const id = [k, t].sort().join('-');
      if (!rajaPairs.includes(id)) rajaPairs.push(id);
    }));
    rajaPairs.forEach((id) => {
      const [a, b] = id.split('-');
      const how = together(a, b) ? `together in ${SIGNS[sign[a]]}` : 'in mutual exchange of signs';
      add({ name: 'Raja Yoga', group: 'Raja Yoga', kind: 'good', planets: [a, b], why: `${NAMES[a]} and ${NAMES[b]}, lords of a kendra and a trikona, are ${how}.`, effect: 'Rise in status, recognition and authority, especially during their periods.' });
    });
    if (conjoinedOrSwapped(lordOf(9), lordOf(10)) && lordOf(9) !== lordOf(10)) {
      add({ name: 'Dharma-Karmadhipati Yoga', group: 'Raja Yoga', kind: 'good', planets: [lordOf(9), lordOf(10)], why: `The 9th lord (${NAMES[lordOf(9)]}) and 10th lord (${NAMES[lordOf(10)]}) are connected by conjunction or exchange.`, effect: 'Career aligned with purpose, with fortune supporting professional achievement.' });
    }
    const wealthHouses = [2, 5, 9, 11];
    const wealthPairs = [];
    wealthHouses.forEach((h1, i) => wealthHouses.slice(i + 1).forEach((h2) => {
      const a = lordOf(h1);
      const b = lordOf(h2);
      if (a !== b && conjoinedOrSwapped(a, b)) wealthPairs.push({ a, b, h1, h2 });
    }));
    wealthPairs.slice(0, 3).forEach(({ a, b, h1, h2 }) => {
      add({ name: 'Dhana Yoga', group: 'Wealth', kind: 'good', planets: [a, b], why: `Lords of the ${ordinal(h1)} (${NAMES[a]}) and ${ordinal(h2)} (${NAMES[b]}) houses are connected by conjunction or exchange.`, effect: 'Support for earning, savings and material growth.' });
    });

    const dusthanaLord = (n) => lordOf(n);
    [[6, 'Harsha Yoga', 'Resilience, good health and victory over opponents.'], [8, 'Sarala Yoga', 'Longevity, fearlessness and gains after setbacks.'], [12, 'Vimala Yoga', 'Frugality, independence and a clean reputation.']].forEach(([n, name, effect]) => {
      const lord = dusthanaLord(n);
      const placed = house(lord);
      if (placed !== n && DUSTHANA.includes(placed)) {
        add({ name: `${name} (Viparita Raja Yoga)`, group: 'Viparita Raja', kind: 'good', planets: [lord], why: `The ${ordinal(n)} lord ${NAMES[lord]} sits in the ${ordinal(placed)} house, another dusthana.`, effect });
      }
    });

    // Lakshmi Yoga
    const ninth = lordOf(9);
    const ascLord = lordOf(1);
    if ((isOwn(ninth) || isExalted(ninth)) && (KENDRA.includes(house(ninth)) || TRIKONA.includes(house(ninth))) && (isOwn(ascLord) || isExalted(ascLord) || KENDRA.includes(house(ascLord)) || TRIKONA.includes(house(ascLord)))) {
      add({ name: 'Lakshmi Yoga', group: 'Wealth', kind: 'good', planets: [ninth, ascLord], why: `The 9th lord ${NAMES[ninth]} is ${dignity(ninth)} in a kendra or trikona, with a well-placed Ascendant lord (${NAMES[ascLord]}).`, effect: 'Prosperity, comfort, refinement and good fortune.' });
    }

    // Saraswati Yoga
    const sarHouses = [1, 2, 4, 5, 7, 9, 10];
    if (['jupiter', 'venus', 'mercury'].every((key) => sarHouses.includes(house(key))) && (isOwn('jupiter') || isExalted('jupiter') || [8, 11, 3].includes(sign.jupiter))) {
      add({ name: 'Saraswati Yoga', group: 'Wisdom', kind: 'good', planets: ['jupiter', 'venus', 'mercury'], why: 'Jupiter, Venus and Mercury occupy kendra, trikona or 2nd houses, with Jupiter strong.', effect: 'Learning, creativity, eloquence and artistic or scholarly ability.' });
    }

    // Amala Yoga
    const tenthFromAsc = CLASSICAL.filter((key) => house(key) === 10);
    const tenthFromMoon = CLASSICAL.filter((key) => fromMoon(key) === 10);
    [[tenthFromAsc, 'Ascendant'], [tenthFromMoon, 'Moon']].forEach(([occupants, ref]) => {
      const good = occupants.filter((key) => ['jupiter', 'venus', 'mercury'].includes(key));
      const bad = occupants.filter((key) => ['sun', 'mars', 'saturn'].includes(key));
      if (good.length && !bad.length && !found.some((y) => y.name === 'Amala Yoga')) {
        add({ name: 'Amala Yoga', group: 'Reputation', kind: 'good', planets: good, why: `${list(good)} in the 10th house from the ${ref}, with no malefic there.`, effect: 'A spotless reputation, ethical conduct and lasting recognition.' });
      }
    });

    // Neecha Bhanga
    CLASSICAL.filter(isDebilitated).forEach((key) => {
      const debSign = sign[key];
      const cancel = [LORD[debSign], CLASSICAL.find((p) => EXALT[p] === debSign)].filter(Boolean);
      const helper = cancel.find((p) => p !== key && (KENDRA.includes(house(p)) || KENDRA.includes(fromMoon(p))));
      if (helper) {
        add({ name: 'Neecha Bhanga Raja Yoga', group: 'Raja Yoga', kind: 'good', planets: [key, helper], why: `${NAMES[key]} is debilitated in ${SIGNS[debSign]}, but ${NAMES[helper]} (the sign lord or exaltation lord) is in a kendra from the Ascendant or Moon.`, effect: 'Initial struggles linked to this planet turn into strength and achievement over time.' });
      }
    });

    // Parivartana
    const seenSwap = new Set();
    CLASSICAL.forEach((a) => CLASSICAL.forEach((b) => {
      if (a >= b || !exchanged(a, b)) return;
      const id = `${a}-${b}`;
      if (seenSwap.has(id)) return;
      seenSwap.add(id);
      const hasDusthana = [a, b].some((p) => DUSTHANA.some((n) => lordOf(n) === p));
      add({ name: 'Parivartana Yoga', group: 'Exchange', kind: hasDusthana ? 'mixed' : 'good', planets: [a, b], why: `${NAMES[a]} is in ${SIGNS[sign[a]]} (ruled by ${NAMES[b]}) and ${NAMES[b]} is in ${SIGNS[sign[b]]} (ruled by ${NAMES[a]}).`, effect: hasDusthana ? 'Links the affairs of the houses involved, with mixed results that need effort.' : 'Strong mutual support between the houses these planets rule.' });
    }));

    // Nodal combinations and afflictions
    ['sun', 'moon'].forEach((key) => {
      ['rahu', 'ketu'].forEach((node) => {
        if (node in sign && together(key, node)) {
          add({ name: 'Grahan Yoga', group: 'Nodal', kind: 'challenge', planets: [key, node], why: `${NAMES[key]} is with ${NAMES[node]} in ${SIGNS[sign[key]]}.`, effect: `Eclipse-like influence on the ${key === 'sun' ? 'sense of self and vitality' : 'mind and emotions'}; awareness, discipline and remedies help.` });
        }
      });
    });
    if ('rahu' in sign && together('jupiter', 'rahu')) {
      add({ name: 'Guru Chandala Yoga', group: 'Nodal', kind: 'challenge', planets: ['jupiter', 'rahu'], why: `Jupiter is with Rahu in ${SIGNS[sign.jupiter]}.`, effect: 'Unconventional beliefs and ambitions; wisdom grows through questioning and sound guidance.' });
    }
    if ('rahu' in longitude && CLASSICAL.every((key) => key in longitude)) {
      const rahu = longitude.rahu;
      const side = (key) => (((longitude[key] - rahu) % 360) + 360) % 360;
      const ketuPos = 180;
      const all = CLASSICAL.map(side);
      if (all.every((value) => value < ketuPos) || all.every((value) => value > ketuPos)) {
        add({ name: 'Kala Sarpa Yoga', group: 'Nodal', kind: 'challenge', planets: ['rahu', 'ketu'], why: 'All seven classical planets lie on one side of the Rahu-Ketu axis.', effect: 'Karmic intensity and delayed breakthroughs; many natives still achieve a great deal. Traditions differ on the strength of this yoga.' });
      }
    }
    if ([1, 2, 4, 7, 8, 12].includes(house('mars'))) {
      add({ name: 'Mangal Dosha (Kuja Dosha)', group: 'Affliction', kind: 'challenge', planets: ['mars'], why: `Mars is in the ${ordinal(house('mars'))} house from the Ascendant.`, effect: 'Considered mainly for marriage compatibility; it is often reduced by the partner chart, Mars sign strength or aspects.' });
    }

    const moonFraction = longitude.sun != null && longitude.moon != null
      ? (() => { const e = (((longitude.moon - longitude.sun) % 360) + 360) % 360; return (e <= 180 ? e : 360 - e) / 180; })()
      : null;
    const degOf = (key) => (longitude[key] != null ? longitude[key] % 30 : null);
    const influences = (target, exclude) => {
      const out = { good: [], bad: [], score: 0 };
      Object.keys(sign).forEach((q) => {
        if (q === target || exclude.includes(q) || !(q in sign)) return;
        const joined = sign[q] === sign[target];
        const offset = ((sign[target] - sign[q] + 12) % 12) + 1;
        const aspects = joined || (!['rahu', 'ketu'].includes(q) && (SPECIAL_ASPECTS[q] || [7]).includes(offset));
        if (!aspects) return;
        const how = joined ? 'with' : 'aspected by';
        if (BENEFIC_WEIGHT[q]) { out.good.push(`${how} ${NAMES[q]}`); out.score += BENEFIC_WEIGHT[q]; }
        else if (q === 'moon' && moonFraction != null && moonFraction > 0.5) { out.good.push(`${how} the bright Moon`); out.score += 0.75; }
        else if (MALEFIC_WEIGHT[q]) { out.bad.push(`${how} ${NAMES[q]}`); out.score -= MALEFIC_WEIGHT[q]; }
      });
      return out;
    };

    function assess(yoga) {
      const members = [...new Set(yoga.planets)].filter((key) => key in sign);
      const classical = members.filter((key) => CLASSICAL.includes(key));
      const challenge = yoga.kind === 'challenge';
      const isNeecha = yoga.name === 'Neecha Bhanga Raja Yoga';
      const isViparita = /Viparita/.test(yoga.name);
      const isMangal = /^Mangal Dosha/.test(yoga.name);
      const dims = [];
      const push = (id, label, score, text, scored = true) => dims.push({ id, label, score, text, scored });

      const loose = /Kala Sarpa|Kemadruma|Mangal Dosha|Shakata/.test(yoga.name);
      push('formation', 'Yoga formation', loose ? 0 : 1, loose ? 'Formed by the commonly used rule, though classical texts differ on its exact conditions' : 'All the classical conditions used for this yoga are satisfied', false);

      const houseScore = (h) => ([1, 4, 5, 7, 9, 10].includes(h) ? 1 : [2, 11].includes(h) ? 0.5 : h === 3 ? 0 : -1);
      const placed = members.map((key) => ({ key, h: house(key) }));
      const houseText = placed.map(({ key, h }) => `${NAMES[key]} in the ${ordinal(h)}`).join(', ');
      let houseValue = mean(placed.map(({ h }) => (challenge ? ([1, 4, 7, 10, 6, 8, 12].includes(h) ? 0.5 : 0) : houseScore(h))));
      if (isViparita) houseValue = 0;
      push('house', 'House placement', houseValue, `${houseText}${isViparita ? ' (a dusthana placement is what forms this yoga)' : ''}`);

      const dignities = classical.filter((key) => !(isNeecha && key === yoga.planets[0])).map((key) => ({ key, ...signDignity(key, sign[key], degOf(key)) }));
      let dignityValue = mean(dignities.map((d) => (isMangal && d.score >= 0.9 ? -1 : d.score)));
      let dignityText = dignities.map((d) => `${NAMES[d.key]} ${d.label}`).join(', ');
      if (isNeecha) dignityText = `${NAMES[yoga.planets[0]]}'s debilitation is cancelled; ${dignityText}`;
      if (isMangal && dignities.some((d) => d.score >= 0.9)) dignityText += ' (this cancels the Mangal Dosha)';
      push('dignity', 'Planetary dignity', dignityValue, dignityText || 'Nodes have no fixed dignity');

      const strengthParts = [];
      const strengthScores = classical.map((key) => {
        let s = 0;
        const h = house(key);
        if (h === DIG_HOUSE[key]) { s += 1; strengthParts.push(`${NAMES[key]} has directional strength`); }
        else if (h === ((DIG_HOUSE[key] + 5) % 12) + 1) { s -= 1; strengthParts.push(`${NAMES[key]} is in its weakest direction`); }
        if (key === 'moon' && moonFraction != null) {
          s += (moonFraction - 0.5) * 2;
          strengthParts.push(`Moon is ${moonFraction > 0.5 ? 'bright (strong lunar phase)' : 'dim (weak lunar phase)'}`);
        }
        if (retro[key] && !['sun', 'moon'].includes(key)) { s += 0.5; strengthParts.push(`${NAMES[key]} is retrograde (motional strength)`); }
        return clamp(s);
      });
      push('strength', 'Planetary strength', mean(strengthScores), strengthParts.length ? strengthParts.join('; ') : 'No notable directional, lunar-phase or motional strength or weakness');

      const proximity = [];
      const proxScores = classical.map((key) => {
        let s = 0;
        if (combust[key]) { s -= 1; proximity.push(`${NAMES[key]} is combust`); }
        const mine = longitude[key];
        if (WAR_PLANETS.includes(key) && mine != null) {
          const rival = WAR_PLANETS.find((other) => other !== key && longitude[other] != null && Math.abs(longitude[other] - mine) < 1);
          if (rival) { s -= 1; proximity.push(`${NAMES[key]} is in planetary war with ${NAMES[rival]}`); }
        }
        const deg = degOf(key);
        if (deg != null && (deg < 1 || deg > 29)) { s -= 0.5; proximity.push(`${NAMES[key]} is at the edge of its sign (${deg.toFixed(1)}°)`); }
        return s;
      });
      const orbs = [];
      classical.forEach((a, i) => classical.slice(i + 1).forEach((b) => {
        if (!together(a, b) || longitude[a] == null || longitude[b] == null) return;
        const orb = Math.abs(longitude[a] - longitude[b]);
        const value = orb <= 8 ? 1 : orb <= 15 ? 0.3 : -0.3;
        orbs.push(value);
        proximity.push(`${NAMES[a]}-${NAMES[b]} conjunction is ${orb.toFixed(1)}° wide (${orb <= 8 ? 'close' : orb <= 15 ? 'moderate' : 'wide'})`);
      }));
      const proxValue = classical.length ? clamp((mean(proxScores) || 0) + (mean(orbs) || 0) * 0.5) : null;
      push('proximity', 'Degree & proximity', proxValue, proximity.length ? proximity.join('; ') : 'No combustion, planetary war or sign-edge problem');

      const influenceNotes = [];
      const influenceScores = members.map((key) => {
        const inf = influences(key, members);
        inf.good.concat(inf.bad).forEach((note) => influenceNotes.push(`${NAMES[key]} ${note}`));
        return inf.score;
      });
      const rawInfluence = mean(influenceScores);
      const influenceValue = rawInfluence == null ? null : clamp((challenge ? -rawInfluence : rawInfluence) / 2);
      push('affliction', 'Affliction & cancellation', influenceValue, influenceNotes.length ? `${influenceNotes.join('; ')}${challenge ? ' (benefic influence softens this yoga)' : ''}` : 'No outside planet strongly supports or afflicts these planets');

      const vargaScores = [];
      const vargaNotes = [];
      classical.forEach((key) => {
        if (longitude[key] == null) return;
        const d9 = navamsaSign(longitude[key]);
        const dig = signDignity(key, d9, null);
        let s = dig.score;
        if (d9 === sign[key]) { s = clamp(s + 0.3); vargaNotes.push(`${NAMES[key]} is Vargottama`); }
        if (dig.score !== 0) vargaNotes.push(`${NAMES[key]} is ${dig.label} in D9 (${SIGNS[d9]})`);
        if (isMangal && dig.score >= 0.9) s = -1;
        vargaScores.push(s);
        if (CAREER_YOGAS.includes(yoga.name)) {
          const d10 = dashamsaSign(longitude[key]);
          const d10dig = signDignity(key, d10, null);
          vargaScores.push(d10dig.score);
          if (d10dig.score !== 0) vargaNotes.push(`${NAMES[key]} is ${d10dig.label} in D10 (${SIGNS[d10]})`);
        }
      });
      push('varga', CAREER_YOGAS.includes(yoga.name) ? 'Divisional charts (D9, D10)' : 'Divisional chart (D9)', mean(vargaScores), vargaNotes.length ? vargaNotes.join('; ') : 'Navamsa placement is ordinary, with no special confirmation or weakness');

      const activation = dashaActivation(members, dasha || lastDasha);
      push('dasha', 'Dasha activation', activation ? activation.score : null, activation ? activation.text : 'Dasha timing is not available for this chart yet', false);

      const flags = [];
      if (!challenge) {
        classical.forEach((key) => {
          const cancelled = found.some((y) => y.name === 'Neecha Bhanga Raja Yoga' && y.planets[0] === key);
          if (isDebilitated(key) && !cancelled) flags.push(`${NAMES[key]} is debilitated`);
          if (combust[key]) flags.push(`${NAMES[key]} is combust`);
          if (DUSTHANA.includes(house(key)) && !isViparita) flags.push(`${NAMES[key]} sits in a dusthana`);
        });
        proximity.filter((p) => /planetary war/.test(p)).forEach((p) => flags.push(p));
      }

      const scored = dims.filter((d) => d.scored && d.score != null);
      const total = mean(scored.map((d) => d.score)) ?? 0;
      const cancel = dims.find((d) => d.id === 'affliction').score ?? 0;
      let cls;
      if ((cancel <= -0.6 && total < 0.3) || (isMangal && dignities.some((d) => d.score >= 0.9))) cls = 'obstructed';
      else if (flags.length >= 2 || (flags.length === 1 && total < 0)) cls = 'constrained';
      else if (total < 0.15) cls = 'weakened';
      else if (total >= 0.45) cls = 'potent';
      else if (activation) cls = activation.active ? 'potent' : 'dormant';
      else cls = total >= 0.3 ? 'potent' : 'weakened';

      const wantPositive = cls === 'potent';
      const key = scored.filter((d) => (wantPositive ? d.score >= 0.3 : d.score <= -0.3)).sort((a, b) => Math.abs(b.score) - Math.abs(a.score)).slice(0, 2);
      let reason = key.map((d) => `${d.label.toLowerCase()}: ${d.text}`).join(' | ');
      if (cls === 'dormant' && activation) reason = activation.text;
      if (cls === 'constrained' && flags.length) reason = [...new Set(flags)].join('; ');
      if (!reason) reason = 'Mixed influences with no single decisive factor';
      const BANDS = { potent: [70, 98], dormant: [45, 69], weakened: [30, 55], constrained: [20, 45], obstructed: [5, 30] };
      const [lo, hi] = BANDS[cls];
      const raw = 50 + total * 50;
      const percent = Math.round(Math.min(hi, Math.max(lo, raw)));
      return { cls, total, percent, dims, reason };
    }
    found.forEach((yoga) => { yoga.assessment = assess(yoga); });

    return { found, asc: SIGNS[asc] };
  }

  const KIND = {
    good: { label: 'Auspicious', cls: 'yoga-good' },
    challenge: { label: 'Challenging', cls: 'yoga-challenge' },
    mixed: { label: 'Mixed', cls: 'yoga-mixed' },
  };

  function render(planets, ascendantSign, dasha) {
    lastInput = { planets, ascendantSign };
    lastDasha = dasha || null;
    paint();
  }

  function setDasha(periods, current) {
    lastDasha = Array.isArray(periods) && periods.length ? { periods, current } : null;
    if (lastInput) paint();
  }

  function paint() {
    const { planets, ascendantSign } = lastInput;
    const content = document.getElementById('chartYogasContent');
    if (!content) return;
    content.replaceChildren();
    const result = detect(planets, ascendantSign);
    const note = document.createElement('p');
    note.className = 'yoga-note';
    if (!result) {
      note.textContent = 'Prepare a chart to see the yogas formed by the planetary positions.';
      content.append(note);
      return;
    }
    const { found } = result;
    note.textContent = found.length
      ? `${found.length} yoga${found.length === 1 ? '' : 's'} found from the planetary combinations in this chart (Ascendant: ${result.asc}).`
      : `No major classical yogas were found in this chart (Ascendant: ${result.asc}).`;
    content.append(note);

    if (found.length) {
      const counts = {};
      found.forEach((y) => { counts[y.assessment.cls] = (counts[y.assessment.cls] || 0) + 1; });
      const summary = document.createElement('div');
      summary.className = 'yoga-summary';
      Object.keys(CLASSES).sort((a, b) => CLASSES[a].rank - CLASSES[b].rank).forEach((id) => {
        const item = document.createElement('div');
        item.className = `yoga-summary-item yoga-class-${id}`;
        const count = document.createElement('strong');
        count.textContent = counts[id] || 0;
        const label = document.createElement('span');
        label.textContent = CLASSES[id].label;
        const blurb = document.createElement('small');
        blurb.textContent = CLASSES[id].blurb;
        item.append(count, label, blurb);
        summary.append(item);
      });
      content.append(summary);
    }

    const grid = document.createElement('div');
    grid.className = 'yoga-grid';
    const order = { good: 0, mixed: 1, challenge: 2 };
    [...found].sort((a, b) => CLASSES[a.assessment.cls].rank - CLASSES[b.assessment.cls].rank || order[a.kind] - order[b.kind]).forEach((yoga) => {
      const kind = KIND[yoga.kind] || KIND.good;
      const verdict = CLASSES[yoga.assessment.cls];
      const card = document.createElement('article');
      card.className = `yoga-card ${kind.cls}`;
      const head = document.createElement('div');
      head.className = 'yoga-card-head';
      const title = document.createElement('h3');
      title.textContent = yoga.name;
      const tag = document.createElement('span');
      tag.className = 'yoga-tag';
      tag.textContent = kind.label;
      const strength = document.createElement('span');
      strength.className = `yoga-strength yoga-class-${yoga.assessment.cls}`;
      strength.textContent = verdict.label;
      head.append(title, strength, tag);
      const group = document.createElement('p');
      group.className = 'yoga-group';
      group.textContent = `${yoga.group} · ${list([...new Set(yoga.planets)])}`;
      const why = document.createElement('p');
      const whyLabel = document.createElement('strong');
      whyLabel.textContent = 'Formation: ';
      why.append(whyLabel, yoga.why);
      const effect = document.createElement('p');
      const effectLabel = document.createElement('strong');
      effectLabel.textContent = 'Result: ';
      effect.append(effectLabel, yoga.effect);
      const status = document.createElement('p');
      status.className = 'yoga-status';
      const statusLabel = document.createElement('strong');
      statusLabel.textContent = `${verdict.label}: `;
      status.append(statusLabel, `${verdict.blurb} ${yoga.assessment.reason}.`);

      const details = document.createElement('details');
      details.className = 'yoga-analysis';
      const toggle = document.createElement('summary');
      toggle.textContent = 'Strength analysis (8 factors)';
      const table = document.createElement('table');
      table.className = 'yoga-analysis-table';
      const body = document.createElement('tbody');
      yoga.assessment.dims.forEach((dim) => {
        const row = document.createElement('tr');
        const name = document.createElement('th');
        name.scope = 'row';
        name.textContent = dim.label;
        const finding = document.createElement('td');
        finding.textContent = dim.text;
        const mark = document.createElement('td');
        const kindOfMark = dim.score == null ? 'neutral' : bucket(dim.score);
        const pill = document.createElement('span');
        pill.className = `yoga-mark yoga-mark-${kindOfMark}`;
        pill.textContent = { support: 'Supports', weaken: 'Weakens', neutral: dim.score == null ? 'Unknown' : 'Neutral' }[kindOfMark];
        mark.append(pill);
        row.append(name, finding, mark);
        body.append(row);
      });
      table.append(body);
      details.append(toggle, table);
      const meter = document.createElement('div');
      meter.className = `yoga-meter yoga-class-${yoga.assessment.cls}`;
      const track = document.createElement('div');
      track.className = 'yoga-meter-track';
      track.setAttribute('role', 'progressbar');
      track.setAttribute('aria-valuemin', '0');
      track.setAttribute('aria-valuemax', '100');
      track.setAttribute('aria-valuenow', String(yoga.assessment.percent));
      track.setAttribute('aria-label', `${yoga.name} result potential`);
      const fill = document.createElement('div');
      fill.className = 'yoga-meter-fill';
      fill.style.width = `${yoga.assessment.percent}%`;
      track.append(fill);
      const meterLabel = document.createElement('span');
      meterLabel.className = 'yoga-meter-label';
      meterLabel.textContent = `${yoga.assessment.percent}% result potential`;
      meter.append(track, meterLabel);
      card.append(head, group, meter, why, effect, status, details);
      grid.append(card);
    });
    content.append(grid);
    const disclaimer = document.createElement('p');
    disclaimer.className = 'yoga-disclaimer';
    disclaimer.textContent = 'The percentage estimates how fully a yoga can deliver its result. It comes from the eight-factor score and is kept within a range for its class, so it is a guide, not a precise measurement. Each yoga is graded on eight factors: formation, house placement, dignity, planetary strength, degree and proximity, affliction and cancellation, divisional charts and dasha activation. Strength is a simplified index (directional, lunar-phase and motional strength); full Shadbala, Ishta/Kashta Phala, other Vargas and transits are not calculated. For challenging yogas, the grade shows how strongly the difficulty is likely to be felt. Yogas use common classical rules (sidereal, whole-sign houses), and traditions differ. Treat these as guidance, not predictions.';
    content.append(disclaimer);
  }

  window.JyotishYogas = { detect, render, setDasha };
})();
