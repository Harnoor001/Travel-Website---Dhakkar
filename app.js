{
const B = window.BUSINESS, $ = id => document.getElementById(id), all = s => document.querySelectorAll(s);
const wa = B.whatsapp || B.phone;

// English lives in index.html; only strings created by script are listed under en.
const TEXT = {
en: {
  title: document.title, other: 'ਪੰਜਾਬੀ', route: 'See route', call: 'Call', sendWa: 'Send on WhatsApp', sendIg: 'Copy and open Instagram',
  copied: 'Message copied. Paste it to us.', copyFail: 'Could not copy. Select the message above and copy it.',
  needTo: 'Please tell us where you are going.', needPast: 'That date has passed. Please choose another.', needPeople: 'Please enter 1 to 60 passengers.',
  kinds: { all: 'Popular', delhi: 'Delhi routes', yatra: 'Gurdwaras and yatra', air: 'Airports', hills: 'Hills', city: 'Cities' },
  trips: { one: 'One way', ret: 'Return, same day', days: 'Several days', month: 'Monthly' },
  cars: { any: 'Either', 5: '5 seater', 7: '7 seater' },
  hello: 'Sat Sri Akal ji, I need a car.', m: { car: 'Car', trip: 'Trip', from: 'From', to: 'To', date: 'Date', time: 'Time', people: 'Passengers', name: 'Name', note: 'Note' }
},
pa: {
  title: 'Khalsa Travel Dhakar | ਟੈਕਸੀ ਅਤੇ ਕਾਰ, ਗੁਰਦਾਸਪੁਰ', other: 'English', route: 'ਰਸਤਾ ਵੇਖੋ', call: 'ਫ਼ੋਨ ਕਰੋ', sendWa: 'WhatsApp ’ਤੇ ਭੇਜੋ', sendIg: 'ਕਾਪੀ ਕਰੋ ਤੇ Instagram ਖੋਲ੍ਹੋ',
  copied: 'ਸੁਨੇਹਾ ਕਾਪੀ ਹੋ ਗਿਆ। ਸਾਨੂੰ ਪੇਸਟ ਕਰਕੇ ਭੇਜੋ।', copyFail: 'ਕਾਪੀ ਨਹੀਂ ਹੋਇਆ। ਉੱਪਰਲਾ ਸੁਨੇਹਾ ਚੁਣ ਕੇ ਕਾਪੀ ਕਰੋ।',
  needTo: 'ਕਿਰਪਾ ਕਰਕੇ ਦੱਸੋ ਕਿੱਥੇ ਜਾਣਾ ਹੈ।', needPast: 'ਇਹ ਤਾਰੀਖ਼ ਲੰਘ ਚੁੱਕੀ ਹੈ। ਕੋਈ ਹੋਰ ਚੁਣੋ।', needPeople: 'ਸਵਾਰੀਆਂ 1 ਤੋਂ 60 ਤੱਕ ਲਿਖੋ।',
  kinds: { all: 'ਮੁੱਖ ਥਾਵਾਂ', delhi: 'ਦਿੱਲੀ ਦੇ ਰੂਟ', yatra: 'ਗੁਰਦੁਆਰੇ ਤੇ ਯਾਤਰਾ', air: 'ਹਵਾਈ ਅੱਡੇ', hills: 'ਪਹਾੜ', city: 'ਸ਼ਹਿਰ' },
  trips: { one: 'ਇੱਕ ਪਾਸਾ', ret: 'ਆਉਣਾ-ਜਾਣਾ, ਉਸੇ ਦਿਨ', days: 'ਕਈ ਦਿਨ', month: 'ਮਹੀਨੇਵਾਰ' },
  cars: { any: 'ਕੋਈ ਵੀ', 5: '5 ਸੀਟਰ', 7: '7 ਸੀਟਰ' },
  hello: 'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਜੀ, ਮੈਨੂੰ ਕਾਰ ਚਾਹੀਦੀ ਹੈ।', m: { car: 'ਕਾਰ', trip: 'ਸਫ਼ਰ', from: 'ਕਿੱਥੋਂ', to: 'ਕਿੱਥੇ', date: 'ਤਾਰੀਖ਼', time: 'ਸਮਾਂ', people: 'ਸਵਾਰੀਆਂ', name: 'ਨਾਮ', note: 'ਨੋਟ' },
  skip: 'ਸਿੱਧਾ ਸਮੱਗਰੀ ’ਤੇ ਜਾਓ', navCars: 'ਕਾਰਾਂ', navPlaces: 'ਥਾਵਾਂ', navBook: 'ਕਾਰ ਬੁੱਕ ਕਰੋ', navFind: 'ਸਾਡਾ ਪਤਾ',
  h1: 'ਗੁਰਦਾਸਪੁਰ ਦੇ ਪਿੰਡ Dhakar ਤੋਂ ਟੈਕਸੀ ਅਤੇ ਕਾਰ',
  lead: 'ਦਿੱਲੀ, ਅੰਮ੍ਰਿਤਸਰ, ਹਵਾਈ ਅੱਡੇ, ਵਿਆਹ ਅਤੇ ਪਹਾੜਾਂ ਲਈ 5 ਸੀਟਰ ਤੇ 7 ਸੀਟਰ ਕਾਰਾਂ। ਬੁਕਿੰਗ ਲਈ ਫ਼ੋਨ ਕਰੋ, ਜਾਂ WhatsApp ’ਤੇ ਸਫ਼ਰ ਦੀ ਜਾਣਕਾਰੀ ਭੇਜੋ।',
  carsH: 'ਦੋ ਤਰ੍ਹਾਂ ਦੀਆਂ ਕਾਰਾਂ', five: '5 ਸੀਟਰ', seven: '7 ਸੀਟਰ', car: 'ਕਾਰ',
  fiveP: 'ਡਰਾਈਵਰ ਤੋਂ ਇਲਾਵਾ 4 ਸਵਾਰੀਆਂ ਤੱਕ। ਹਵਾਈ ਅੱਡੇ, ਹਸਪਤਾਲ ਜਾਂ ਛੋਟੇ ਪਰਿਵਾਰ ਲਈ ਵਧੀਆ।',
  sevenP: 'ਡਰਾਈਵਰ ਤੋਂ ਇਲਾਵਾ 6 ਸਵਾਰੀਆਂ ਤੱਕ। ਵਿਆਹ, ਯਾਤਰਾ ਅਤੇ ਪਰਿਵਾਰ ਨਾਲ ਲੰਮੇ ਸਫ਼ਰ ਲਈ ਵਧੀਆ।',
  askFive: '5 ਸੀਟਰ ਚੁਣੋ', askSeven: '7 ਸੀਟਰ ਚੁਣੋ',
  ask: 'ਸਫ਼ਰ ਦੀ ਜਾਣਕਾਰੀ ਭੇਜੋ', insta: 'Instagram ’ਤੇ ਸੁਨੇਹਾ ਭੇਜੋ',
  placesH: 'ਕਿੱਥੇ ਜਾਣਾ ਹੈ?', placesP: 'ਬੁਕਿੰਗ ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਥਾਂ ਚੁਣੋ, ਜਾਂ ਪਹਿਲਾਂ Dhakar ਤੋਂ ਰਸਤਾ ਵੇਖੋ। ਜੇ ਥਾਂ ਸੂਚੀ ਵਿੱਚ ਨਹੀਂ, ਤਾਂ ਫਾਰਮ ਵਿੱਚ ਲਿਖ ਦਿਓ।',
  mapNote: 'ਥਾਵਾਂ ਆਪਣੀ ਅਸਲ ਸਥਿਤੀ ’ਤੇ ਹਨ। ਲਕੀਰਾਂ ਦਿਸ਼ਾ ਦੱਸਦੀਆਂ ਹਨ, ਸੜਕਾਂ ਨਹੀਂ।',
  bookH: 'ਸਫ਼ਰ ਦੀ ਜਾਣਕਾਰੀ ਭੇਜੋ', trip: 'ਸਫ਼ਰ', from: 'ਕਿੱਥੋਂ ਲੈਣਾ ਹੈ', to: 'ਕਿੱਥੇ ਜਾਣਾ ਹੈ', date: 'ਤਾਰੀਖ਼', time: 'ਚੱਲਣ ਦਾ ਸਮਾਂ', people: 'ਸਵਾਰੀਆਂ', name: 'ਤੁਹਾਡਾ ਨਾਮ',
  note: 'ਹੋਰ ਕੁਝ? (ਸਾਮਾਨ, ਰਾਹ ਵਿੱਚ ਰੁਕਣਾ, ਬਜ਼ੁਰਗ)', msgH: 'ਤੁਹਾਡਾ ਸੁਨੇਹਾ', copy: 'ਸੁਨੇਹਾ ਕਾਪੀ ਕਰੋ', swap: 'ਕਿੱਥੋਂ ਤੇ ਕਿੱਥੇ ਆਪਸ ਵਿੱਚ ਬਦਲੋ',
  noPay: 'ਇਹ ਸਿਰਫ਼ ਪੁੱਛਗਿੱਛ ਹੈ। ਕਾਰ ਤੇ ਕਿਰਾਇਆ ਤੈਅ ਹੋਣ ਤੱਕ ਕੁਝ ਵੀ ਬੁੱਕ ਨਹੀਂ ਹੁੰਦਾ ਅਤੇ ਕੋਈ ਪੈਸਾ ਨਹੀਂ ਲੱਗਦਾ।',
  findH: 'ਸਾਡਾ ਪਤਾ', dir: 'ਰਸਤਾ ਪਤਾ ਕਰੋ', gm: 'ਫੋਟੋਆਂ, ਰਿਵਿਊ ਅਤੇ ਲੋਕੇਸ਼ਨ', jd: 'Khalsa Travels Dhakkar ਦੇ ਨਾਂ ਹੇਠ', foot: 'Dhakar, ਜ਼ਿਲ੍ਹਾ ਗੁਰਦਾਸਪੁਰ, ਪੰਜਾਬ'
}};

// k: the filters a place appears under. more: left out of the Popular list.
// side: where the map label sits (r, l, t, b). Places with side '' are too close to Delhi to label unless picked.
const PLACES = [
  { k: 'yatra', lat: 31.6200, lng: 74.8765, side: 'b', en: 'Sri Harmandir Sahib, Amritsar', pa: 'ਸ੍ਰੀ ਹਰਿਮੰਦਰ ਸਾਹਿਬ, ਅੰਮ੍ਰਿਤਸਰ', sEn: 'Amritsar', sPa: 'ਅੰਮ੍ਰਿਤਸਰ' },
  { k: 'yatra', lat: 32.0350, lng: 75.0300, side: 't', en: 'Dera Baba Nanak', pa: 'ਡੇਰਾ ਬਾਬਾ ਨਾਨਕ' },
  { k: 'yatra', lat: 31.2393, lng: 76.4990, side: 'b', en: 'Sri Anandpur Sahib', pa: 'ਸ੍ਰੀ ਅਨੰਦਪੁਰ ਸਾਹਿਬ', sEn: 'Anandpur Sahib', sPa: 'ਅਨੰਦਪੁਰ ਸਾਹਿਬ' },
  { k: 'yatra', lat: 32.9916, lng: 74.9319, side: 'r', en: 'Katra, for Vaishno Devi', pa: 'ਕਟੜਾ, ਵੈਸ਼ਨੋ ਦੇਵੀ', sEn: 'Katra', sPa: 'ਕਟੜਾ' },
  { k: 'air', lat: 31.7096, lng: 74.7973, side: 't', en: 'Amritsar airport', pa: 'ਅੰਮ੍ਰਿਤਸਰ ਹਵਾਈ ਅੱਡਾ', sEn: 'Airport', sPa: 'ਹਵਾਈ ਅੱਡਾ' },
  { k: 'city delhi', lat: 28.6139, lng: 77.2090, side: 't', en: 'Delhi', pa: 'ਦਿੱਲੀ' },
  { k: 'air delhi', lat: 28.5562, lng: 77.1000, side: '', en: 'Delhi airport', pa: 'ਦਿੱਲੀ ਹਵਾਈ ਅੱਡਾ' },
  { k: 'yatra delhi', lat: 28.6264, lng: 77.2091, side: '', more: 1, en: 'Gurdwara Bangla Sahib, Delhi', pa: 'ਗੁਰਦੁਆਰਾ ਬੰਗਲਾ ਸਾਹਿਬ, ਦਿੱਲੀ' },
  { k: 'delhi', lat: 28.6430, lng: 77.2195, side: '', more: 1, en: 'New Delhi railway station', pa: 'ਨਵੀਂ ਦਿੱਲੀ ਰੇਲਵੇ ਸਟੇਸ਼ਨ' },
  { k: 'delhi', lat: 28.4595, lng: 77.0266, side: 'l', more: 1, en: 'Gurugram', pa: 'ਗੁਰੂਗ੍ਰਾਮ' },
  { k: 'delhi', lat: 28.5355, lng: 77.3910, side: 'r', more: 1, en: 'Noida', pa: 'ਨੋਇਡਾ' },
  { k: 'delhi', lat: 28.6692, lng: 77.4538, side: '', more: 1, en: 'Ghaziabad', pa: 'ਗਾਜ਼ੀਆਬਾਦ' },
  { k: 'delhi', lat: 28.4089, lng: 77.3178, side: '', more: 1, en: 'Faridabad', pa: 'ਫ਼ਰੀਦਾਬਾਦ' },
  { k: 'city delhi', lat: 30.9010, lng: 75.8573, side: 'l', more: 1, en: 'Ludhiana', pa: 'ਲੁਧਿਆਣਾ' },
  { k: 'delhi', lat: 30.3782, lng: 76.7767, side: 'r', more: 1, en: 'Ambala', pa: 'ਅੰਬਾਲਾ' },
  { k: 'delhi', lat: 29.9695, lng: 76.8783, side: 'r', more: 1, en: 'Kurukshetra', pa: 'ਕੁਰੂਕਸ਼ੇਤਰ' },
  { k: 'delhi', lat: 29.6857, lng: 76.9905, side: 'r', more: 1, en: 'Karnal', pa: 'ਕਰਨਾਲ' },
  { k: 'delhi', lat: 29.3909, lng: 76.9635, side: 'l', more: 1, en: 'Panipat', pa: 'ਪਾਣੀਪਤ' },
  { k: 'hills', lat: 32.2190, lng: 76.3234, side: 't', en: 'Dharamshala', pa: 'ਧਰਮਸ਼ਾਲਾ' },
  { k: 'hills', lat: 32.5387, lng: 75.9700, side: 'r', en: 'Dalhousie', pa: 'ਡਲਹੌਜ਼ੀ' },
  { k: 'hills', lat: 32.2432, lng: 77.1892, side: 't', en: 'Manali', pa: 'ਮਨਾਲੀ' },
  { k: 'city', lat: 32.0419, lng: 75.4053, side: 'r', en: 'Gurdaspur', pa: 'ਗੁਰਦਾਸਪੁਰ' },
  { k: 'city', lat: 32.2643, lng: 75.6421, side: 't', en: 'Pathankot', pa: 'ਪਠਾਨਕੋਟ' },
  { k: 'city', lat: 31.3260, lng: 75.5762, side: 'b', en: 'Jalandhar', pa: 'ਜਲੰਧਰ' },
  { k: 'city', lat: 30.7333, lng: 76.7794, side: 't', en: 'Chandigarh', pa: 'ਚੰਡੀਗੜ੍ਹ' }
];

const english = {};
all('[data-t]').forEach(e => english[e.dataset.t] = e.textContent);
let lang = 'en', kind = 'all', trip = 'one', car = 'any', picked = null, follow = false; // follow: the map moves to the picked place
try { if (localStorage.lang === 'pa') lang = 'pa'; } catch {}
const T = () => TEXT[lang];

const href = (sel, url) => all(sel).forEach(a => a.href = url);
href('[data-insta]', `https://www.instagram.com/${B.instagram}/`);
href('[data-jd]', B.justdial);
href('[data-place]', B.mapsPlace);
href('[data-dir]', `https://www.google.com/maps/dir/?api=1&destination=${B.lat},${B.lng}`);
if (B.phone) all('[data-call]').forEach(a => { a.href = `tel:+${B.phone}`; a.hidden = false; });

if (wa) { all('[data-wa]').forEach(a => a.hidden = false); all('[data-spare]').forEach(a => a.hidden = true); }

const showPhone = p => /^91\d{10}$/.test(p) ? `+91 ${p.slice(2, 7)} ${p.slice(7)}` : `+${p}`;
const pad = n => String(n).padStart(2, '0');
const today = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };

const shown = p => kind === 'all' ? !p.more : p.k.split(' ').includes(kind);
const find = v => PLACES.findIndex(p => p[lang] === v.trim());

function drawList() {
  $('kinds').innerHTML = Object.entries(T().kinds).map(([k, v]) => `<button type="button" data-k="${k}" aria-pressed="${k === kind}">${v}</button>`).join('');
  $('list').innerHTML = PLACES.map((p, i) => !shown(p) ? '' :
    `<li class="${i === picked ? 'on' : ''}"><button type="button" data-i="${i}">${p[lang]}</button><a target="_blank" rel="noopener" aria-label="${T().route}: ${p[lang]}" href="https://www.google.com/maps/dir/?api=1&origin=${B.lat},${B.lng}&destination=${p.lat},${p.lng}&travelmode=driving">${T().route}</a></li>`).join('');
  $('towns').innerHTML = PLACES.map(p => `<option value="${p[lang]}">`).join('');
}

function drawMap() {
  const svg = $('map'), w = svg.clientWidth, h = Math.round(w * 1.02);
  if (!w) return;
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  svg.style.height = h + 'px';
  // Two views: Punjab and the hills, or the longer run south to Delhi. Both keep the same shape.
  const south = 30.45, ncr = 29, choice = PLACES[picked], far = kind === 'delhi' || follow && choice?.lat < south;
  const [west, wide, north, tall] = far ? [73.95, 4.72, 32.3, 4.15] : [74.35, 3.15, 33.2, 2.75];
  const X = lng => (lng - west) / wide * w, Y = lat => (north - lat) / tall * h, hx = X(B.lng), hy = Y(B.lat);
  const off = { r: [11, 5, 'start'], l: [-11, 5, 'end'], t: [0, -12, 'middle'], b: [0, 23, 'middle'] };
  // Delhi lies beyond the Punjab view, so its line runs off the bottom edge.
  const toDelhi = () => {
    const i = PLACES.findIndex(p => p.en === 'Delhi'), p = PLACES[i], t = (h - hy) / (Y(p.lat) - hy), x = hx + (X(p.lng) - hx) * t;
    return `<g data-i="${i}" class="${PLACES.some(q => q.lat < ncr && shown(q)) ? '' : 'dim'}"><path d="M${hx} ${hy}L${x} ${h}"/><text x="${x - 10}" y="${h - 14}" text-anchor="end">${p[lang]} ↓</text></g>`;
  };
  svg.innerHTML = PLACES.map((p, i) => {
    const toward = p.k.includes('delhi'), on = i === picked && (far ? toward : p.lat >= south), side = p.side || on && 'l';
    // A picked place in or around Delhi hides its neighbours, which would cover its label.
    const visible = on || side && (far ? toward && !(choice?.lat < ncr && p.lat < ncr) : p.lat >= south && (shown(p) || !p.more));
    if (!visible) return '';
    const x = X(p.lng), y = Y(p.lat), [dx, dy, a] = off[side];
    return `<g data-i="${i}" class="${on ? 'on' : !far && !shown(p) ? 'dim' : ''}"><path d="M${hx} ${hy}Q${(hx + x) / 2 + (hy - y) * .12} ${(hy + y) / 2 + (x - hx) * .12} ${x} ${y}"/><circle cx="${x}" cy="${y}" r="6"/><text x="${x + dx}" y="${y + dy}" text-anchor="${a}">${p[lang === 'en' ? 'sEn' : 'sPa'] || p[lang]}</text></g>`;
  }).join('') + (far ? '' : toDelhi()) + `<circle cx="${hx}" cy="${hy}" r="10" style="fill:var(--yellow);stroke-width:4"/><text class="home" x="${hx + 17}" y="${hy + 6}">Dhakar</text>`;
}

function message() {
  const v = id => $(id).value.trim(), m = T().m, d = v('date');
  const date = d && new Date(d + 'T12:00').toLocaleDateString(lang === 'pa' ? 'pa-IN' : 'en-IN', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });
  const rows = [[m.trip, T().trips[trip]], [m.car, car !== 'any' && T().cars[car]], [m.from, v('from')], [m.to, v('to')], [m.date, date], [m.time, v('time')], [m.people, v('people')], [m.name, v('name')], [m.note, v('note')]];
  return T().hello + '\n' + rows.filter(r => r[1]).map(r => r.join(': ')).join('\n');
}
const preview = () => $('bubble').textContent = message();

function render() {
  document.documentElement.lang = lang;
  document.title = T().title;
  all('[data-t]').forEach(e => e.textContent = (lang === 'en' ? english : T())[e.dataset.t]);
  $('lang').textContent = T().other; $('lang').lang = lang === 'en' ? 'pa' : 'en';
  $('send').textContent = wa ? T().sendWa : T().sendIg;
  if (B.phone) all('[data-call]').forEach(a => a.textContent = a.dataset.call ? T().call : `${T().call} ${showPhone(B.phone)}`);
  href('[data-wa]', `https://wa.me/${wa}?text=${encodeURIComponent(T().hello)}`);
  const hours = lang === 'pa' && B.hoursPunjabi || B.hours;
  $('hours').textContent = hours; $('hours').hidden = !hours;
  const radios = (name, opts, on) => Object.entries(opts).map(([k, v]) => `<label><input type="radio" name="${name}" value="${k}" ${k === on ? 'checked' : ''}>${v}</label>`).join('');
  $('trips').innerHTML = radios('trip', T().trips, trip);
  $('carPick').innerHTML = radios('car', T().cars, car);
  $('err').textContent = $('status').textContent = '';
  drawList(); drawMap(); preview();
}

function pick(i) {
  picked = i; follow = true;
  $('to').value = PLACES[i][lang];
  $('to').removeAttribute('aria-invalid'); $('err').textContent = '';
  drawList(); drawMap(); preview();
  $('book').scrollIntoView();
}

function valid() {
  const n = +$('people').value, d = $('date').value;
  const bad = !$('to').value.trim() ? ['to', 'needTo'] : d && d < today() ? ['date', 'needPast'] : !(Number.isInteger(n) && n >= 1 && n <= 60) ? ['people', 'needPeople'] : null;
  ['to', 'date', 'people'].forEach(id => $(id).removeAttribute('aria-invalid'));
  $('err').textContent = bad ? T()[bad[1]] : '';
  if (bad) { $(bad[0]).setAttribute('aria-invalid', 'true'); $(bad[0]).focus(); }
  return !bad;
}
const copy = () => navigator.clipboard.writeText(message()).then(() => $('status').textContent = T().copied, () => $('status').textContent = T().copyFail);

$('lang').onclick = () => {
  const was = ['from', 'to'].map(id => [id, find($(id).value)]);
  lang = lang === 'en' ? 'pa' : 'en';
  was.forEach(([id, i]) => { if (i >= 0) $(id).value = PLACES[i][lang]; });
  try { localStorage.lang = lang; } catch {}
  render();
};
$('kinds').onclick = e => { const b = e.target.closest('button'); if (b) { kind = b.dataset.k; follow = false; drawList(); drawMap(); $('kinds').querySelector(`[data-k=${kind}]`).focus(); } };
$('list').onclick = e => { const b = e.target.closest('button'); if (b) pick(+b.dataset.i); };
$('map').onclick = e => { const g = e.target.closest('g'); if (g) pick(+g.dataset.i); };
const matchPlace = () => { const i = find($('to').value); picked = i < 0 ? null : i; follow = true; drawList(); drawMap(); };
$('swap').onclick = () => { [$('from').value, $('to').value] = [$('to').value, $('from').value]; matchPlace(); preview(); };
$('form').oninput = e => {
  if (e.target.name === 'trip') trip = e.target.value;
  if (e.target.name === 'car') car = e.target.value;
  if (e.target.id === 'to') matchPlace();
  $('status').textContent = '';
  preview();
};
$('form').onsubmit = e => { e.preventDefault(); $('send').click(); };
all('[data-car]').forEach(a => a.onclick = () => { car = a.dataset.car; document.querySelector(`[name=car][value="${car}"]`).checked = true; preview(); });
$('copy').onclick = () => { if (valid()) copy(); };
$('send').onclick = () => {
  if (!valid()) return;
  if (wa) return void window.open(`https://wa.me/${wa}?text=${encodeURIComponent(message())}`, '_blank', 'noopener');
  copy();
  window.open(`https://ig.me/m/${B.instagram}`, '_blank', 'noopener');
};

$('date').min = today();
render();
new ResizeObserver(drawMap).observe($('map').parentElement);
document.fonts?.ready.then(drawMap);
}
