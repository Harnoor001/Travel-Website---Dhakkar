{
const B = window.BUSINESS, $ = id => document.getElementById(id), all = s => document.querySelectorAll(s);
const wa = B.whatsapp || B.phone;

// English lives in index.html; only strings created by script are listed under en.
const TEXT = {
en: {
  title: document.title, other: 'ਪੰਜਾਬੀ', route: 'See route', call: 'Call', sendWa: 'Get price on WhatsApp', sendIg: 'Copy and open Instagram',
  copied: 'Message copied. Paste it to us.', copyFail: 'Could not copy. Select the message above and copy it.',
  needFrom: 'Please tell us where to pick you up.', needTo: 'Please tell us where to drop you.', needPast: 'That date has passed. Please choose another.', needPeople: 'Please enter 1 to 60 passengers.',
  kinds: { all: 'Popular', delhi: 'Delhi routes', yatra: 'Gurdwaras and yatra', air: 'Airports', hills: 'Hills' },
  trips: { one: 'One way', ret: 'Return, same day', days: 'Several days', month: 'Monthly' },
  cars: { any: 'Any car', 5: '5 seater', 7: '7 seater' },
  hello: 'Sat Sri Akal ji, I need a car.', m: { car: 'Car', trip: 'Trip', from: 'Pick-up', to: 'Drop', date: 'Date', time: 'Time', people: 'Passengers', name: 'Name', note: 'Note' }
},
pa: {
  title: 'Khalsa Travel Dhakar | ਪੰਜਾਬ, ਦਿੱਲੀ ਅਤੇ ਪਹਾੜਾਂ ਲਈ ਟੈਕਸੀ', other: 'English', route: 'ਰਸਤਾ ਵੇਖੋ', call: 'ਫ਼ੋਨ ਕਰੋ', sendWa: 'WhatsApp ’ਤੇ ਕਿਰਾਇਆ ਪੁੱਛੋ', anyPlace: 'ਕੋਈ ਵੀ ਸ਼ਹਿਰ, ਪਿੰਡ, ਹਵਾਈ ਅੱਡਾ', sendIg: 'ਕਾਪੀ ਕਰੋ ਤੇ Instagram ਖੋਲ੍ਹੋ',
  copied: 'ਸੁਨੇਹਾ ਕਾਪੀ ਹੋ ਗਿਆ। ਸਾਨੂੰ ਪੇਸਟ ਕਰਕੇ ਭੇਜੋ।', copyFail: 'ਕਾਪੀ ਨਹੀਂ ਹੋਇਆ। ਉੱਪਰਲਾ ਸੁਨੇਹਾ ਚੁਣ ਕੇ ਕਾਪੀ ਕਰੋ।',
  needFrom: 'ਕਿਰਪਾ ਕਰਕੇ ਦੱਸੋ ਕਿੱਥੋਂ ਲੈਣਾ ਹੈ।', needTo: 'ਕਿਰਪਾ ਕਰਕੇ ਦੱਸੋ ਕਿੱਥੇ ਛੱਡਣਾ ਹੈ।', needPast: 'ਇਹ ਤਾਰੀਖ਼ ਲੰਘ ਚੁੱਕੀ ਹੈ। ਕੋਈ ਹੋਰ ਚੁਣੋ।', needPeople: 'ਸਵਾਰੀਆਂ 1 ਤੋਂ 60 ਤੱਕ ਲਿਖੋ।',
  kinds: { all: 'ਮੁੱਖ ਥਾਵਾਂ', delhi: 'ਦਿੱਲੀ ਦੇ ਰੂਟ', yatra: 'ਗੁਰਦੁਆਰੇ ਤੇ ਯਾਤਰਾ', air: 'ਹਵਾਈ ਅੱਡੇ', hills: 'ਪਹਾੜ' },
  trips: { one: 'ਇੱਕ ਪਾਸਾ', ret: 'ਆਉਣਾ-ਜਾਣਾ, ਉਸੇ ਦਿਨ', days: 'ਕਈ ਦਿਨ', month: 'ਮਹੀਨੇਵਾਰ' },
  cars: { any: 'ਕੋਈ ਵੀ', 5: '5 ਸੀਟਰ', 7: '7 ਸੀਟਰ' },
  hello: 'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਜੀ, ਮੈਨੂੰ ਕਾਰ ਚਾਹੀਦੀ ਹੈ।', m: { car: 'ਕਾਰ', trip: 'ਸਫ਼ਰ', from: 'ਕਿੱਥੋਂ', to: 'ਕਿੱਥੇ', date: 'ਤਾਰੀਖ਼', time: 'ਸਮਾਂ', people: 'ਸਵਾਰੀਆਂ', name: 'ਨਾਮ', note: 'ਨੋਟ' },
  skip: 'ਸਿੱਧਾ ਸਮੱਗਰੀ ’ਤੇ ਜਾਓ', navCars: 'ਕਾਰਾਂ', navPlaces: 'ਰੂਟ', navServices: 'ਸੇਵਾਵਾਂ', navFind: 'ਸੰਪਰਕ',
  h1: 'ਪੰਜਾਬ, ਦਿੱਲੀ ਅਤੇ ਪਹਾੜਾਂ ਲਈ ਟੈਕਸੀ ਤੇ ਕਾਰ',
  lead: 'ਕਿਸੇ ਵੀ ਸ਼ਹਿਰ ਜਾਂ ਪਿੰਡ ਵਿੱਚ ਤੁਹਾਡੇ ਘਰ, ਹੋਟਲ, ਹਵਾਈ ਅੱਡੇ ਜਾਂ ਸਟੇਸ਼ਨ ਤੋਂ ਲੈ ਕੇ ਜਿੱਥੇ ਕਹੋ ਉੱਥੇ ਛੱਡਾਂਗੇ। 24 ਘੰਟੇ ਖੁੱਲ੍ਹਾ।',
  quickH: 'ਆਪਣੇ ਸਫ਼ਰ ਦਾ ਕਿਰਾਇਆ ਪੁੱਛੋ', moreDetails: 'ਸਮਾਂ, ਸਵਾਰੀਆਂ ਜਾਂ ਵਾਪਸੀ ਵੀ ਦੱਸੋ', way: 'ਇਹ ਰਸਤਾ Google Maps ’ਤੇ ਵੇਖੋ',
  office: 'ਸਾਡਾ ਦਫ਼ਤਰ। ਤੁਹਾਨੂੰ ਇੱਥੇ ਆਉਣ ਦੀ ਲੋੜ ਨਹੀਂ, ਅਸੀਂ ਤੁਹਾਡੇ ਕੋਲ ਆਵਾਂਗੇ।',
  also: 'ਨੋਇਡਾ, ਗਾਜ਼ੀਆਬਾਦ, ਫ਼ਰੀਦਾਬਾਦ, ਪਾਣੀਪਤ, ਕਰਨਾਲ, ਕੁਰੂਕਸ਼ੇਤਰ, ਅੰਬਾਲਾ ਅਤੇ ਵਿਚਕਾਰਲੇ ਸ਼ਹਿਰਾਂ ਤੋਂ ਵੀ ਲੈਂਦੇ ਤੇ ਛੱਡਦੇ ਹਾਂ।',
  servH: 'ਹਰ ਤਰ੍ਹਾਂ ਦੇ ਸਫ਼ਰ ਲਈ ਕਾਰ',
  s1: 'ਹਵਾਈ ਅੱਡੇ ਤੋਂ ਲੈਣਾ ਤੇ ਛੱਡਣਾ', s1p: 'ਅੰਮ੍ਰਿਤਸਰ, ਦਿੱਲੀ ਅਤੇ ਚੰਡੀਗੜ੍ਹ ਹਵਾਈ ਅੱਡੇ, ਦਿਨ ਹੋਵੇ ਜਾਂ ਰਾਤ।',
  s2: 'ਸ਼ਹਿਰ ਤੋਂ ਬਾਹਰ ਦਾ ਸਫ਼ਰ', s2p: 'ਇੱਕ ਸ਼ਹਿਰ ਤੋਂ ਦੂਜੇ ਸ਼ਹਿਰ, ਇੱਕ ਪਾਸਾ ਜਾਂ ਆਉਣਾ-ਜਾਣਾ, ਜਿੰਨੇ ਦਿਨ ਚਾਹੋ।',
  s3: 'ਗੁਰਦੁਆਰੇ ਅਤੇ ਯਾਤਰਾ', s3p: 'ਸ੍ਰੀ ਹਰਿਮੰਦਰ ਸਾਹਿਬ, ਸ੍ਰੀ ਅਨੰਦਪੁਰ ਸਾਹਿਬ, ਡੇਰਾ ਬਾਬਾ ਨਾਨਕ, ਕਟੜਾ ਅਤੇ ਹੋਰ।',
  s4: 'ਵਿਆਹ ਅਤੇ ਪਰਿਵਾਰਕ ਸਮਾਗਮ', s4p: 'ਰਿਸ਼ਤੇਦਾਰਾਂ ਨੂੰ ਸਟੇਸ਼ਨ ਜਾਂ ਹਵਾਈ ਅੱਡੇ ਤੋਂ ਲਿਆਉਣਾ ਤੇ ਬਾਅਦ ਵਿੱਚ ਘਰ ਛੱਡਣਾ।',
  s5: 'ਪਹਾੜਾਂ ਦੀ ਸੈਰ', s5p: 'ਧਰਮਸ਼ਾਲਾ, ਡਲਹੌਜ਼ੀ ਅਤੇ ਮਨਾਲੀ, ਪੂਰੇ ਸਫ਼ਰ ਲਈ ਇੱਕੋ ਕਾਰ।',
  s6: 'ਮਹੀਨੇਵਾਰ ਕਾਰ', s6p: 'ਕੰਮ, ਆਉਣ-ਜਾਣ ਜਾਂ ਪੰਜਾਬ ਵਿੱਚ ਲੰਮੇ ਠਹਿਰਾਅ ਲਈ ਪੱਕੀ ਕਾਰ।',
  carsH: 'ਦੋ ਤਰ੍ਹਾਂ ਦੀਆਂ ਕਾਰਾਂ', five: '5 ਸੀਟਰ', seven: '7 ਸੀਟਰ', car: 'ਕਾਰ',
  fiveP: 'ਡਰਾਈਵਰ ਤੋਂ ਇਲਾਵਾ 4 ਸਵਾਰੀਆਂ ਤੱਕ। ਹਵਾਈ ਅੱਡੇ, ਹਸਪਤਾਲ ਜਾਂ ਛੋਟੇ ਪਰਿਵਾਰ ਲਈ ਵਧੀਆ।',
  sevenP: 'ਡਰਾਈਵਰ ਤੋਂ ਇਲਾਵਾ 6 ਸਵਾਰੀਆਂ ਤੱਕ। ਵਿਆਹ, ਯਾਤਰਾ ਅਤੇ ਪਰਿਵਾਰ ਨਾਲ ਲੰਮੇ ਸਫ਼ਰ ਲਈ ਵਧੀਆ।',
  askFive: '5 ਸੀਟਰ ਚੁਣੋ', askSeven: '7 ਸੀਟਰ ਚੁਣੋ',
  insta: 'Instagram ’ਤੇ ਸੁਨੇਹਾ ਭੇਜੋ',
  placesH: 'ਮੁੱਖ ਰੂਟ', placesP: 'ਬੁਕਿੰਗ ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਰੂਟ ਚੁਣੋ। ਹਰ ਰੂਟ ਦੂਜੇ ਪਾਸਿਓਂ ਵੀ ਚੱਲਦਾ ਹੈ, ਅਤੇ ਜੋ ਥਾਂ ਸੂਚੀ ਵਿੱਚ ਨਹੀਂ, ਉੱਥੋਂ ਵੀ ਲੈ ਲੈਂਦੇ ਹਾਂ।',
  mapNote: 'ਸ਼ਹਿਰ ਆਪਣੀ ਅਸਲ ਸਥਿਤੀ ’ਤੇ ਹਨ। ਲਕੀਰਾਂ ਦੋ ਥਾਵਾਂ ਨੂੰ ਜੋੜਦੀਆਂ ਹਨ, ਸੜਕਾਂ ਨਹੀਂ।',
  bookH: 'ਆਪਣਾ ਸਫ਼ਰ ਬੁੱਕ ਕਰੋ', trip: 'ਸਫ਼ਰ', from: 'ਕਿੱਥੋਂ ਲੈਣਾ ਹੈ', to: 'ਕਿੱਥੇ ਛੱਡਣਾ ਹੈ', date: 'ਤਾਰੀਖ਼', time: 'ਚੱਲਣ ਦਾ ਸਮਾਂ', people: 'ਸਵਾਰੀਆਂ', name: 'ਤੁਹਾਡਾ ਨਾਮ',
  note: 'ਹੋਰ ਕੁਝ? (ਸਾਮਾਨ, ਰਾਹ ਵਿੱਚ ਰੁਕਣਾ, ਬਜ਼ੁਰਗ)', msgH: 'ਤੁਹਾਡਾ ਸੁਨੇਹਾ', copy: 'ਸੁਨੇਹਾ ਕਾਪੀ ਕਰੋ', swap: 'ਕਿੱਥੋਂ ਤੇ ਕਿੱਥੇ ਆਪਸ ਵਿੱਚ ਬਦਲੋ',
  noPay: 'ਇਹ ਸਿਰਫ਼ ਪੁੱਛਗਿੱਛ ਹੈ। ਕਾਰ ਤੇ ਕਿਰਾਇਆ ਤੈਅ ਹੋਣ ਤੱਕ ਕੁਝ ਵੀ ਬੁੱਕ ਨਹੀਂ ਹੁੰਦਾ ਅਤੇ ਕੋਈ ਪੈਸਾ ਨਹੀਂ ਲੱਗਦਾ।',
  findH: 'ਸੰਪਰਕ ਕਰੋ', dir: 'ਰਸਤਾ ਪਤਾ ਕਰੋ', gm: 'ਫੋਟੋਆਂ, ਰਿਵਿਊ ਅਤੇ ਲੋਕੇਸ਼ਨ', jd: 'Khalsa Travels Dhakkar ਦੇ ਨਾਂ ਹੇਠ', foot: 'ਪੰਜਾਬ, ਦਿੱਲੀ ਅਤੇ ਪਹਾੜਾਂ ਲਈ ਟੈਕਸੀ ਤੇ ਕਾਰ'
}};

// side: where the map label sits (r, l, t, b). Places with side '' are too close to a neighbour, so they show only when chosen.
const PLACES = {
  asr:  { lat: 31.6340, lng: 74.8723, side: 'b', en: 'Amritsar', pa: 'ਅੰਮ੍ਰਿਤਸਰ' },
  hs:   { lat: 31.6200, lng: 74.8765, side: '', en: 'Sri Harmandir Sahib, Amritsar', pa: 'ਸ੍ਰੀ ਹਰਿਮੰਦਰ ਸਾਹਿਬ, ਅੰਮ੍ਰਿਤਸਰ', sEn: 'Harmandir Sahib', sPa: 'ਹਰਿਮੰਦਰ ਸਾਹਿਬ', at: 'b' },
  aair: { lat: 31.7096, lng: 74.7973, side: 't', en: 'Amritsar airport', pa: 'ਅੰਮ੍ਰਿਤਸਰ ਹਵਾਈ ਅੱਡਾ', sEn: 'Airport', sPa: 'ਹਵਾਈ ਅੱਡਾ' },
  dbn:  { lat: 32.0350, lng: 75.0300, side: 't', en: 'Dera Baba Nanak', pa: 'ਡੇਰਾ ਬਾਬਾ ਨਾਨਕ' },
  gsp:  { lat: 32.0419, lng: 75.4053, side: 'r', en: 'Gurdaspur', pa: 'ਗੁਰਦਾਸਪੁਰ' },
  dhk:  { lat: 31.8231, lng: 75.5174, side: 'r', en: 'Dhakar', pa: 'Dhakar' },
  btl:  { lat: 31.8186, lng: 75.2028, side: 'r', en: 'Batala', pa: 'ਬਟਾਲਾ' },
  ptk:  { lat: 32.2643, lng: 75.6421, side: 't', en: 'Pathankot', pa: 'ਪਠਾਨਕੋਟ' },
  jal:  { lat: 31.3260, lng: 75.5762, side: 'r', en: 'Jalandhar', pa: 'ਜਲੰਧਰ' },
  ldh:  { lat: 30.9010, lng: 75.8573, side: 'l', en: 'Ludhiana', pa: 'ਲੁਧਿਆਣਾ' },
  chd:  { lat: 30.7333, lng: 76.7794, side: 'l', en: 'Chandigarh', pa: 'ਚੰਡੀਗੜ੍ਹ' },
  cair: { lat: 30.6735, lng: 76.7885, side: '', en: 'Chandigarh airport', pa: 'ਚੰਡੀਗੜ੍ਹ ਹਵਾਈ ਅੱਡਾ', at: 'l' },
  ans:  { lat: 31.2393, lng: 76.4990, side: 'b', en: 'Sri Anandpur Sahib', pa: 'ਸ੍ਰੀ ਅਨੰਦਪੁਰ ਸਾਹਿਬ', sEn: 'Anandpur Sahib', sPa: 'ਅਨੰਦਪੁਰ ਸਾਹਿਬ' },
  ktr:  { lat: 32.9916, lng: 74.9319, side: 'r', en: 'Katra, for Vaishno Devi', pa: 'ਕਟੜਾ, ਵੈਸ਼ਨੋ ਦੇਵੀ', sEn: 'Katra', sPa: 'ਕਟੜਾ' },
  dsl:  { lat: 32.2190, lng: 76.3234, side: 't', en: 'Dharamshala', pa: 'ਧਰਮਸ਼ਾਲਾ' },
  dlh:  { lat: 32.5387, lng: 75.9700, side: 't', en: 'Dalhousie', pa: 'ਡਲਹੌਜ਼ੀ' },
  mnl:  { lat: 32.2432, lng: 77.1892, side: 't', en: 'Manali', pa: 'ਮਨਾਲੀ' },
  del:  { lat: 28.6139, lng: 77.2090, side: 'r', en: 'Delhi', pa: 'ਦਿੱਲੀ' },
  dair: { lat: 28.5562, lng: 77.1000, side: '', en: 'Delhi airport', pa: 'ਦਿੱਲੀ ਹਵਾਈ ਅੱਡਾ' },
  bs:   { lat: 28.6264, lng: 77.2091, side: '', en: 'Gurdwara Bangla Sahib, Delhi', pa: 'ਗੁਰਦੁਆਰਾ ਬੰਗਲਾ ਸਾਹਿਬ, ਦਿੱਲੀ', sEn: 'Bangla Sahib', sPa: 'ਬੰਗਲਾ ਸਾਹਿਬ' },
  ndls: { lat: 28.6430, lng: 77.2195, side: '', en: 'New Delhi railway station', pa: 'ਨਵੀਂ ਦਿੱਲੀ ਰੇਲਵੇ ਸਟੇਸ਼ਨ', sEn: 'New Delhi station', sPa: 'ਦਿੱਲੀ ਸਟੇਸ਼ਨ' },
  ggn:  { lat: 28.4595, lng: 77.0266, side: 'l', en: 'Gurugram', pa: 'ਗੁਰੂਗ੍ਰਾਮ' },
  noi:  { lat: 28.5355, lng: 77.3910, side: '', en: 'Noida', pa: 'ਨੋਇਡਾ', at: 'r' },
  gzb:  { lat: 28.6692, lng: 77.4538, side: '', en: 'Ghaziabad', pa: 'ਗਾਜ਼ੀਆਬਾਦ' },
  fbd:  { lat: 28.4089, lng: 77.3178, side: '', en: 'Faridabad', pa: 'ਫ਼ਰੀਦਾਬਾਦ' },
  amb:  { lat: 30.3782, lng: 76.7767, side: 'r', en: 'Ambala', pa: 'ਅੰਬਾਲਾ' },
  kkr:  { lat: 29.9695, lng: 76.8783, side: 'r', en: 'Kurukshetra', pa: 'ਕੁਰੂਕਸ਼ੇਤਰ' },
  knl:  { lat: 29.6857, lng: 76.9905, side: 'r', en: 'Karnal', pa: 'ਕਰਨਾਲ' },
  pnp:  { lat: 29.3909, lng: 76.9635, side: 'l', en: 'Panipat', pa: 'ਪਾਣੀਪਤ' }
};

// Pick-up, drop, the filters the route appears under ("all" is Popular).
const ROUTES = [
  ['dair', 'asr', 'all air delhi'], ['dair', 'gsp', 'all air delhi'], ['aair', 'gsp', 'all air'], ['aair', 'ptk', 'all air'],
  ['asr', 'del', 'all delhi'], ['gsp', 'hs', 'all yatra'], ['ptk', 'ktr', 'all yatra'], ['asr', 'dsl', 'all hills'], ['chd', 'mnl', 'all hills'],
  ['dair', 'jal', 'air delhi'], ['dair', 'ldh', 'air delhi'], ['aair', 'jal', 'air'], ['aair', 'dsl', 'air hills'], ['cair', 'jal', 'air'],
  ['ndls', 'asr', 'delhi'], ['ptk', 'del', 'delhi'], ['gsp', 'del', 'delhi'], ['chd', 'del', 'delhi'], ['ggn', 'asr', 'delhi'], ['del', 'mnl', 'delhi hills'], ['gsp', 'bs', 'delhi yatra'],
  ['asr', 'dbn', 'yatra'], ['asr', 'ans', 'yatra'], ['asr', 'ktr', 'yatra'], ['ptk', 'dlh', 'hills'], ['asr', 'dlh', 'hills']
].map(([from, to, k]) => ({ from, to, k: k.split(' ') }));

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

const nameOf = id => PLACES[id][lang];
const find = v => Object.keys(PLACES).find(id => nameOf(id).toLowerCase() === v.trim().toLowerCase());
const spot = v => { const p = PLACES[find(v)]; return encodeURIComponent(p ? `${p.lat},${p.lng}` : `${v.trim()}, India`); };
const directions = (a, b) => `https://www.google.com/maps/dir/?api=1&origin=${spot(a)}&destination=${spot(b)}&travelmode=driving`;

function drawList() {
  $('kinds').innerHTML = Object.entries(T().kinds).map(([k, v]) => `<button type="button" data-k="${k}" aria-pressed="${k === kind}">${v}</button>`).join('');
  $('list').innerHTML = ROUTES.map((r, i) => !r.k.includes(kind) ? '' :
    `<li class="${i === picked ? 'on' : ''}"><button type="button" data-i="${i}">${nameOf(r.from)} <i>→</i> ${nameOf(r.to)}</button><a target="_blank" rel="noopener" aria-label="${T().route}: ${nameOf(r.from)} → ${nameOf(r.to)}" href="${directions(nameOf(r.from), nameOf(r.to))}">${T().route}</a></li>`).join('');
  $('towns').innerHTML = Object.keys(PLACES).map(id => `<option value="${nameOf(id)}">`).join('');
}

function drawMap() {
  const svg = $('map'), w = svg.clientWidth, h = Math.round(w * 1.02);
  if (!w) return;
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  svg.style.height = h + 'px';
  // Two views: Punjab and the hills, or the longer run south to Delhi. Both keep the same shape.
  // A route just chosen is drawn alone; changing the filter brings the others back.
  const south = 30.45, chosen = follow || ROUTES[picked]?.k.includes(kind) ? ROUTES[picked] : undefined, ends = r => [r.from, r.to];
  const far = kind === 'delhi' || follow && chosen && ends(chosen).some(id => PLACES[id].lat < south);
  const [west, wide, north, tall] = far ? [73.8, 4.95, 32.8, 4.55] : [74.35, 3.15, 33.2, 2.75];
  const X = p => (p.lng - west) / wide * w, Y = p => (north - p.lat) / tall * h;
  const inView = p => far || p.lat >= south;
  const routes = follow && chosen ? [chosen] : ROUTES.filter(r => r.k.includes(kind));
  const lines = routes.map(r => {
    const a = PLACES[r.from], b = PLACES[r.to], [x1, y1, x2, y2] = [X(a), Y(a), X(b), Y(b)];
    const bend = inView(a) && inView(b) ? .1 : 0; // lines that leave the map stay straight
    return { on: r === chosen, d: `M${x1} ${y1}Q${(x1 + x2) / 2 + (y1 - y2) * bend} ${(y1 + y2) / 2 + (x2 - x1) * bend} ${x2} ${y2}` };
  }).sort((a, b) => a.on - b.on);
  const near = (a, b) => Math.hypot(a.lat - b.lat, a.lng - b.lng) < .3;
  const active = chosen ? ends(chosen) : [];
  const used = [...new Set(routes.flatMap(ends))];
  const dots = used.filter(id => {
    const p = PLACES[id], beside = list => list.some(q => q !== id && near(PLACES[q], p));
    return inView(p) && (active.includes(id) || !beside(active) && (p.side || !beside(used.filter(q => PLACES[q].side))));
  });
  // Where the lines to Delhi leave the bottom edge of the Punjab view.
  const exits = far ? [] : routes.filter(r => ends(r).some(id => PLACES[id].lat < 29)).map(r => {
    const [s, n] = ends(r).map(id => PLACES[id]).sort((a, b) => a.lat - b.lat);
    return X(n) + (X(s) - X(n)) * (h - Y(n)) / (Y(s) - Y(n));
  });
  const off = { r: [11, 5, 'start'], l: [-11, 5, 'end'], t: [0, -12, 'middle'], b: [0, 23, 'middle'] };
  svg.innerHTML = lines.map(l => `<path class="${l.on ? 'on' : ''}" d="${l.d}"/>`).join('') + dots.map(id => {
    const p = PLACES[id], [dx, dy, a] = off[p.side || p.at || 'l'];
    return `<g class="${active.includes(id) ? 'on' : ''}"><circle cx="${X(p)}" cy="${Y(p)}" r="6"/><text x="${X(p) + dx}" y="${Y(p) + dy}" text-anchor="${a}">${p[lang === 'en' ? 'sEn' : 'sPa'] || p[lang]}</text></g>`;
  }).join('') + (exits.length ? `<text x="${Math.min(...exits) - 12}" y="${h - 10}" text-anchor="end">${nameOf('del')} ↓</text>` : '');
}

function message() {
  const v = id => $(id).value.trim(), m = T().m, d = v('date');
  const date = d && new Date(d + 'T12:00').toLocaleDateString(lang === 'pa' ? 'pa-IN' : 'en-IN', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });
  const rows = [[m.trip, T().trips[trip]], [m.car, car !== 'any' && T().cars[car]], [m.from, v('from')], [m.to, v('to')], [m.date, date], [m.time, v('time')], [m.people, v('people')], [m.name, v('name')], [m.note, v('note')]];
  return T().hello + '\n' + rows.filter(r => r[1]).map(r => r.join(': ')).join('\n');
}
const preview = () => {
  $('bubble').textContent = message();
  const a = $('from').value.trim(), b = $('to').value.trim();
  $('way').hidden = !(a && b);
  if (a && b) $('way').href = directions(a, b);
};

function render() {
  document.documentElement.lang = lang;
  document.title = T().title;
  all('[data-t]').forEach(e => e.textContent = (lang === 'en' ? english : T())[e.dataset.t]);
  $('lang').textContent = T().other; $('lang').lang = lang === 'en' ? 'pa' : 'en';
  all('[data-send]').forEach(b => b.textContent = wa ? T().sendWa : T().sendIg);
  all('[data-p]').forEach(e => e.placeholder = lang === 'en' ? 'Any town, airport or address' : T()[e.dataset.p]);
  $('q-car').innerHTML = Object.entries(T().cars).map(([k, v]) => `<option value="${k}">${v}</option>`).join(''); $('q-car').value = car;
  if (B.phone) all('[data-call]').forEach(a => a.textContent = a.dataset.call ? T().call : `${T().call} ${showPhone(B.phone)}`);
  href('[data-wa]', `https://wa.me/${wa}?text=${encodeURIComponent(T().hello)}`);
  const hours = lang === 'pa' && B.hoursPunjabi || B.hours;
  $('hours').textContent = hours; $('hours').hidden = !hours;
  const radios = (name, opts, on) => Object.entries(opts).map(([k, v]) => `<label><input type="radio" name="${name}" value="${k}" ${k === on ? 'checked' : ''}>${v}</label>`).join('');
  $('trips').innerHTML = radios('trip', T().trips, trip);
  $('carPick').innerHTML = radios('car', T().cars, car);
  fail(''); $('status').textContent = '';
  drawList(); drawMap(); preview();
}

function fail(text) { all('.err').forEach(e => e.textContent = text); if (!text) all('[aria-invalid]').forEach(e => e.removeAttribute('aria-invalid')); }

// The short form at the top and the full form share these fields, so each keeps the other up to date.
const setField = (name, value) => all(`[data-f=${name}]`).forEach(e => { if (e.value !== value) e.value = value; });
function setCar(value) { car = value; $('q-car').value = car; document.querySelector(`[name=car][value="${car}"]`).checked = true; }

function matchRoute() {
  const a = find($('from').value), b = find($('to').value), i = ROUTES.findIndex(r => r.from === a && r.to === b || r.from === b && r.to === a);
  picked = i < 0 ? null : i; follow = true;
  drawList(); drawMap();
}

function pick(i) {
  setField('from', nameOf(ROUTES[i].from)); setField('to', nameOf(ROUTES[i].to));
  fail(''); matchRoute(); preview();
  $('book').scrollIntoView();
}

function valid(form) {
  fail('');
  const n = +$('people').value, d = $('date').value;
  const bad = !$('from').value.trim() ? ['from', 'needFrom'] : !$('to').value.trim() ? ['to', 'needTo'] : d && d < today() ? ['date', 'needPast'] : !(Number.isInteger(n) && n >= 1 && n <= 60) ? ['people', 'needPeople'] : null;
  if (!bad) return true;
  fail(T()[bad[1]]);
  const field = form.querySelector(`[data-f=${bad[0]}]`) || $(bad[0]);
  field.setAttribute('aria-invalid', 'true'); field.focus();
  return false;
}
const copy = () => navigator.clipboard.writeText(message()).then(() => $('status').textContent = T().copied, () => $('status').textContent = T().copyFail);

$('lang').onclick = () => {
  const was = ['from', 'to'].map(id => [id, find($(id).value)]);
  lang = lang === 'en' ? 'pa' : 'en';
  was.forEach(([name, id]) => { if (id) setField(name, nameOf(id)); });
  try { localStorage.lang = lang; } catch {}
  render();
};
$('kinds').onclick = e => { const b = e.target.closest('button'); if (b) { kind = b.dataset.k; follow = false; drawList(); drawMap(); $('kinds').querySelector(`[data-k=${kind}]`).focus(); } };
$('list').onclick = e => { const b = e.target.closest('button'); if (b) pick(+b.dataset.i); };
$('swap').onclick = () => { const a = $('from').value; setField('from', $('to').value); setField('to', a); matchRoute(); preview(); };
const typed = e => {
  const t = e.target;
  if (t.name === 'trip') trip = t.value;
  if (t.name === 'car' || t.id === 'q-car') setCar(t.value);
  if (t.dataset.f) setField(t.dataset.f, t.value);
  if (t.dataset.f === 'from' || t.dataset.f === 'to') matchRoute();
  fail(''); $('status').textContent = '';
  preview();
};
$('form').oninput = $('quick').oninput = typed;
all('[data-car]').forEach(a => a.onclick = () => { setCar(a.dataset.car); preview(); });
$('copy').onclick = () => { if (valid($('form'))) copy(); };
const send = form => {
  if (!valid(form)) return;
  if (wa) return void window.open(`https://wa.me/${wa}?text=${encodeURIComponent(message())}`, '_blank', 'noopener');
  copy();
  window.open(`https://ig.me/m/${B.instagram}`, '_blank', 'noopener');
};
$('send').onclick = () => send($('form'));
$('form').onsubmit = $('quick').onsubmit = e => { e.preventDefault(); send(e.target); };

all('[data-f=date]').forEach(e => e.min = today());
render();
new ResizeObserver(drawMap).observe($('map').parentElement);
document.fonts?.ready.then(drawMap);
}
