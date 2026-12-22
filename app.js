// AITAM Directory: Leadership + 15 Engineering Faculty (Blocks A-H; GF 1-10, FF 10-12, SF 10-15)
const DIRECTORY = [
  {
    id: 'principal',
    nameEn: 'Principal',
    nameTe: 'ప్రిన్సిపాల్',
    nameHi: 'प्रिंसिपल',
    subjectEn: 'A BLOCK & ADMINISTRATIVE · PRINCIPAL CABIN',
    block: 'A Block',
    blockTe: 'ఏ బ్లాక్',
    blockHi: 'ए ब्लॉक',
    floorEn: 'Second Floor',
    floorTe: 'రెండవ అంతస్తు',
    floorHi: 'दूसरी मंज़िल',
    cabin: 'Principal Cabin (SF 12)',
    keywords: ['principal', 'principal cabin', 'a block', 'administrative', 'ece', 'sf 12', 'sf12', 'ప్రిన్సిపాల్', 'प्रिंसिपल']
  },
  {
    id: 'director',
    nameEn: 'Director',
    nameTe: 'డైరెక్టర్',
    nameHi: 'डायरेक्टर',
    subjectEn: 'A BLOCK & ADMINISTRATIVE · DIRECTOR CABIN',
    block: 'A Block',
    blockTe: 'ఏ బ్లాక్',
    blockHi: 'ए ब्लॉक',
    floorEn: 'Second Floor',
    floorTe: 'రెండవ అంతస్తు',
    floorHi: 'दूसरी मंज़िल',
    cabin: 'Director Cabin (SF 13)',
    keywords: ['director', 'director cabin', 'directors cabin', 'a block', 'administrative', 'sf 13', 'sf13', 'డైరెక్టర్', 'डायरेक्टर']
  },
  {
    id: 'hod',
    nameEn: 'HOD',
    nameTe: 'హెచ్ ఓ డి',
    nameHi: 'एचओडी',
    subjectEn: 'Department Head',
    block: 'C Block',
    blockTe: 'సి బ్లాక్',
    blockHi: 'सी ब्लॉक',
    floorEn: 'Second Floor',
    floorTe: 'రెండవ అంతస్తు',
    floorHi: 'दूसरी मंज़िल',
    cabin: 'SF 15',
    keywords: ['hod', 'head', 'c block', 'sf 15', 'sf15', 'హెచ్‌ఓడి', 'హెచ్ ఓ డి', 'एचओडी']
  },
  {
    id: 'suresh-babu',
    nameEn: 'Dr. Suresh Babu',
    nameTe: 'డాక్టర్ సురేష్ బాబు',
    nameHi: 'डॉक्टर सुरेश बाबू',
    subjectEn: 'Data Structures & Algorithms (CSE)',
    block: 'A Block',
    blockTe: 'ఏ బ్లాక్',
    blockHi: 'ए ब्लॉक',
    floorEn: 'Ground Floor',
    floorTe: 'గ్రౌండ్ ఫ్లోర్',
    floorHi: 'ग्राउंड फ्लोर',
    cabin: 'GF 3',
    keywords: ['suresh', 'data structures', 'algorithms', 'cse', 'gf 3', 'సురేష్', 'सुरेश']
  },
  {
    id: 'lakshmi-narayana',
    nameEn: 'Prof. Lakshmi Narayana',
    nameTe: 'ప్రొఫెసర్ లక్ష్మీ నారాయణ',
    nameHi: 'प्रोफेसर लक्ष्मी नारायण',
    subjectEn: 'Operating Systems (CSE)',
    block: 'B Block',
    blockTe: 'బి బ్లాక్',
    blockHi: 'बी ब्लॉक',
    floorEn: 'First Floor',
    floorTe: 'మొదటి అంతస్తు',
    floorHi: 'पहली मंज़िल',
    cabin: 'FF 10',
    keywords: ['lakshmi', 'narayana', 'operating systems', 'os', 'ff 10', 'లక్ష్మీ', 'लक्ष्मी']
  },
  {
    id: 'anitha-devi',
    nameEn: 'Dr. Anitha Devi',
    nameTe: 'డాక్టర్ అనిత దేవి',
    nameHi: 'डॉक्टर अनीता देवी',
    subjectEn: 'Artificial Intelligence & ML',
    block: 'C Block',
    blockTe: 'సి బ్లాక్',
    blockHi: 'सी ब्लॉक',
    floorEn: 'Ground Floor',
    floorTe: 'గ్రౌండ్ ఫ్లోర్',
    floorHi: 'ग्राउंड फ्लोर',
    cabin: 'GF 7',
    keywords: ['anitha', 'devi', 'ai', 'ml', 'artificial intelligence', 'machine learning', 'gf 7', 'అనిత', 'अनीता']
  },
  {
    id: 'venkateswara-rao',
    nameEn: 'Prof. Venkateswara Rao',
    nameTe: 'ప్రొఫెసర్ వెంకటేశ్వర రావు',
    nameHi: 'प्रोफेसर वेंकटेश्वर राव',
    subjectEn: 'Digital Signal Processing (ECE)',
    block: 'D Block',
    blockTe: 'డి బ్లాక్',
    blockHi: 'डी ब्लॉक',
    floorEn: 'Second Floor',
    floorTe: 'రెండవ అంతస్తు',
    floorHi: 'दूसरी मंज़िल',
    cabin: 'SF 10',
    keywords: ['venkateswara', 'venkatesh', 'dsp', 'signal', 'ece', 'sf 10', 'వెంకటేశ్వర', 'वेंकटेश्वर']
  },
  {
    id: 'padmavathi',
    nameEn: 'Dr. Padmavathi K.',
    nameTe: 'డాక్టర్ పద్మావతి',
    nameHi: 'डॉक्टर पद्मावती',
    subjectEn: 'VLSI Design (ECE)',
    block: 'D Block',
    blockTe: 'డి బ్లాక్',
    blockHi: 'डी ब्लॉक',
    floorEn: 'First Floor',
    floorTe: 'మొదటి అంతస్తు',
    floorHi: 'पहली मंज़िल',
    cabin: 'FF 11',
    keywords: ['padmavathi', 'padma', 'vlsi', 'ece', 'ff 11', 'పద్మావతి', 'पद्मावती']
  },
  {
    id: 'rajesh-kumar',
    nameEn: 'Prof. Rajesh Kumar',
    nameTe: 'ప్రొఫెసర్ రాజేష్ కుమార్',
    nameHi: 'प्रोफेसर राजेश कुमार',
    subjectEn: 'Power Systems (EEE)',
    block: 'E Block',
    blockTe: 'ఈ బ్లాక్',
    blockHi: 'ई ब्लॉक',
    floorEn: 'Ground Floor',
    floorTe: 'గ్రౌండ్ ఫ్లోర్',
    floorHi: 'ग्राउंड फ्लोर',
    cabin: 'GF 2',
    keywords: ['rajesh', 'power systems', 'eee', 'gf 2', 'రాజేష్', 'राजेश']
  },
  {
    id: 'srinivas-reddy',
    nameEn: 'Dr. Srinivas Reddy',
    nameTe: 'డాక్టర్ శ్రీనివాస్ రెడ్డి',
    nameHi: 'डॉक्टर श्रीनिवास रेड्डी',
    subjectEn: 'Control Systems (EEE)',
    block: 'E Block',
    blockTe: 'ఈ బ్లాక్',
    blockHi: 'ई ब्लॉक',
    floorEn: 'Second Floor',
    floorTe: 'రెండవ అంతస్తు',
    floorHi: 'दूसरी मंज़िल',
    cabin: 'SF 14',
    keywords: ['srinivas', 'reddy', 'control systems', 'eee', 'sf 14', 'శ్రీనివాస్', 'श्रीनिवास']
  },
  {
    id: 'mahesh-varma',
    nameEn: 'Prof. Mahesh Varma',
    nameTe: 'ప్రొఫెసర్ మహేష్ వర్మ',
    nameHi: 'प्रोफेसर महेश वर्मा',
    subjectEn: 'Thermodynamics (Mechanical)',
    block: 'F Block',
    blockTe: 'ఎఫ్ బ్లాక్',
    blockHi: 'एफ ब्लॉक',
    floorEn: 'Ground Floor',
    floorTe: 'గ్రౌండ్ ఫ్లోర్',
    floorHi: 'ग्राउंड फ्लोर',
    cabin: 'GF 5',
    keywords: ['mahesh', 'varma', 'thermodynamics', 'mechanical', 'mech', 'gf 5', 'మహేష్', 'महेश']
  },
  {
    id: 'kiranmai',
    nameEn: 'Dr. Kiranmai S.',
    nameTe: 'డాక్టర్ కిరణ్మయి',
    nameHi: 'डॉक्टर किरणमयी',
    subjectEn: 'Fluid Mechanics (Mechanical)',
    block: 'F Block',
    blockTe: 'ఎఫ్ బ్లాక్',
    blockHi: 'एफ ब्लॉक',
    floorEn: 'First Floor',
    floorTe: 'మొదటి అంతస్తు',
    floorHi: 'पहली मंज़िल',
    cabin: 'FF 12',
    keywords: ['kiranmai', 'kiran', 'fluid', 'mechanical', 'ff 12', 'కిరణ్మయి', 'किरणमयी']
  },
  {
    id: 'prasad-rao',
    nameEn: 'Prof. Prasad Rao',
    nameTe: 'ప్రొఫెసర్ ప్రసాద్ రావు',
    nameHi: 'प्रोफेसर प्रसाद राव',
    subjectEn: 'Structural Engineering (Civil)',
    block: 'G Block',
    blockTe: 'జి బ్లాక్',
    blockHi: 'जी ब्लॉक',
    floorEn: 'Ground Floor',
    floorTe: 'గ్రౌండ్ ఫ్లోర్',
    floorHi: 'ग्राउंड फ्लोर',
    cabin: 'GF 9',
    keywords: ['prasad', 'structural', 'civil', 'gf 9', 'ప్రసాద్', 'प्रसाद']
  },
  {
    id: 'divya-bharathi',
    nameEn: 'Dr. Divya Bharathi',
    nameTe: 'డాక్టర్ దివ్య భారతి',
    nameHi: 'डॉक्टर दिव्या भारती',
    subjectEn: 'Geotechnical Engineering (Civil)',
    block: 'G Block',
    blockTe: 'జి బ్లాక్',
    blockHi: 'जी ब्लॉक',
    floorEn: 'Second Floor',
    floorTe: 'రెండవ అంతస్తు',
    floorHi: 'दूसरी मंज़िल',
    cabin: 'SF 11',
    keywords: ['divya', 'bharathi', 'geotechnical', 'civil', 'sf 11', 'దివ్య', 'दिव्या']
  },
  {
    id: 'harish-chandra',
    nameEn: 'Prof. Harish Chandra',
    nameTe: 'ప్రొఫెసర్ హరీష్ చంద్ర',
    nameHi: 'प्रोफेसर हरीश चंद्र',
    subjectEn: 'Database Management Systems (IT)',
    block: 'H Block',
    blockTe: 'హెచ్ బ్లాక్',
    blockHi: 'एच ब्लॉक',
    floorEn: 'Ground Floor',
    floorTe: 'గ్రౌండ్ ఫ్లోర్',
    floorHi: 'ग्राउंड फ्लोर',
    cabin: 'GF 1',
    keywords: ['harish', 'chandra', 'dbms', 'database', 'it', 'gf 1', 'హరీష్', 'हरीश']
  },
  {
    id: 'swathi-priya',
    nameEn: 'Dr. Swathi Priya',
    nameTe: 'డాక్టర్ స్వాతి ప్రియ',
    nameHi: 'डॉक्टर स्वाति प्रिया',
    subjectEn: 'Computer Networks (IT)',
    block: 'H Block',
    blockTe: 'హెచ్ బ్లాక్',
    blockHi: 'एच ब्लॉक',
    floorEn: 'First Floor',
    floorTe: 'మొదటి అంతస్తు',
    floorHi: 'पहली मंज़िल',
    cabin: 'FF 10',
    keywords: ['swathi', 'priya', 'networks', 'computer networks', 'it', 'స్వాతి', 'स्वाति']
  },
  {
    id: 'ramesh-naidu',
    nameEn: 'Dr. Ramesh Naidu',
    nameTe: 'డాక్టర్ రమేష్ నాయుడు',
    nameHi: 'डॉक्टर रमेश नायडू',
    subjectEn: 'Engineering Mathematics',
    block: 'A Block',
    blockTe: 'ఏ బ్లాక్',
    blockHi: 'ए ब्लॉक',
    floorEn: 'Ground Floor',
    floorTe: 'గ్రౌండ్ ఫ్లోర్',
    floorHi: 'ग्राउंड फ्लोर',
    cabin: 'GF 6',
    keywords: ['ramesh', 'naidu', 'maths', 'mathematics', 'gf 6', 'రమేష్', 'रमेश']
  },
  {
    id: 'kavitha-rani',
    nameEn: 'Prof. Kavitha Rani',
    nameTe: 'ప్రొఫెసర్ కవిత రాణి',
    nameHi: 'प्रोफेसर कविता रानी',
    subjectEn: 'Engineering Physics',
    block: 'B Block',
    blockTe: 'బి బ్లాక్',
    blockHi: 'बी ब्लॉक',
    floorEn: 'Ground Floor',
    floorTe: 'గ్రౌండ్ ఫ్లోర్',
    floorHi: 'ग्राउंड फ्लोर',
    cabin: 'GF 10',
    keywords: ['kavitha', 'rani', 'physics', 'gf 10', 'కవిత', 'कविता']
  }
];

const TELUGU_HINT_WORDS = [
  'ekkada', 'unnaru', 'unnaaru', 'cheppu', 'cheppandi', 'chupinchu', 'chupinchandi',
  'daari', 'vellali', 'kavali', 'gadi', 'garu', 'direct chey', 'teesukellu', 'nannu'
];

const HINDI_HINT_WORDS = [
  'kahan', 'kaha', 'hai', 'hain', 'kidhar', 'batao', 'bataiye', 'dikhao', 'dikhaiye',
  'rasta', 'raasta', 'jana', 'jaana', 'chahiye', 'madad', 'le chalo', 'direct karo', 'milna'
];

const DIRECT_ME_KEYWORDS = [
  'direct me', 'direct', 'take me', 'navigate', 'route', 'directions', 'way to',
  'దారి', 'దారి చూపించు', 'తీసుకెళ్ళు', 'daari', 'chupinchu', 'vellali',
  'रास्ता', 'दिखाओ', 'ले चलो', 'rasta', 'raasta', 'le chalo', 'dikhao'
];

let lastDetectedLang = 'en';
let activePersonId = DIRECTORY[0].id;

// Tap-to-Speak Mic State (starts OFF, stops after each completed query)
let recognition = null;
let isRecognizing = false;
let isSpeaking = false;
let recognitionLang = 'en-IN';

const searchInput = document.getElementById('searchInput');
const micBtn = document.getElementById('micBtn');
const micStatePill = document.getElementById('micStatePill');
const statusText = document.getElementById('statusText');
const transcriptBox = document.getElementById('transcriptBox');
const directBanner = document.getElementById('directBanner');
const activeResult = document.getElementById('activeResult');
const mapPanel = document.getElementById('mapPanel');
const mapPanelTitle = document.getElementById('mapPanelTitle');
const mapFrame = document.getElementById('mapFrame');
const openFullMapLink = document.getElementById('openFullMapLink');
const closeMapBtn = document.getElementById('closeMapBtn');
const openCampusMapBtn = document.getElementById('openCampusMapBtn');
const portalToggleBtn = document.getElementById('portalToggleBtn');
const facultyPortalBody = document.getElementById('facultyPortalBody');
const facultyGrid = document.getElementById('facultyGrid');
const portalCount = document.getElementById('portalCount');
const detectedLangBadge = document.getElementById('detectedLangBadge');
const qrUrlInput = document.getElementById('qrUrlInput');
const qrCodeContainer = document.getElementById('qrCodeContainer');
const downloadQrBtn = document.getElementById('downloadQrBtn');

// Map each AITAM directory block to its exact block ID in map.html
const BLOCK_TO_MAP_ID = {
  'A Block': 'a_block',
  'B Block': 'b_block',
  'C Block': 'eee_block',
  'D Block': 'cse_block',
  'E Block': 'mech_civil',
  'F Block': 'e_block',
  'G Block': 'library',
  'H Block': 'h_block'
};

// Auto-detect Telugu, Hindi, or English from Unicode script or spoken words
function detectLanguage(text) {
  if (/[\u0C00-\u0C7F]/.test(text)) return 'te';
  if (/[\u0900-\u097F]/.test(text)) return 'hi';
  const lower = text.toLowerCase();
  if (TELUGU_HINT_WORDS.some(w => lower.includes(w))) return 'te';
  if (HINDI_HINT_WORDS.some(w => lower.includes(w))) return 'hi';
  return 'en';
}

function updateLangBadge(lang) {
  lastDetectedLang = lang;
  if (lang === 'te') {
    detectedLangBadge.textContent = 'Detected: తెలుగు';
  } else if (lang === 'hi') {
    detectedLangBadge.textContent = 'Detected: हिन्दी';
  } else {
    detectedLangBadge.textContent = 'Detected: English';
  }
}

// Convert cabin code (e.g. "SF 12" or "Director Cabin (SF 13)") into natural spoken Telugu / Hindi
function formatCabinSpoken(cabin, lang) {
  const match = cabin.match(/\b(GF|FF|SF)\s*(\d+)\b/i);
  if (!match) return cabin;
  const prefix = match[1].toUpperCase();
  const num = match[2];
  if (lang === 'te') {
    const map = { GF: 'జి ఎఫ్', FF: 'ఎఫ్ ఎఫ్', SF: 'ఎస్ ఎఫ్' };
    return `${map[prefix] || prefix} ${num}`;
  }
  if (lang === 'hi') {
    const map = { GF: 'जी एफ', FF: 'एफ एफ', SF: 'एस एफ' };
    return `${map[prefix] || prefix} ${num}`;
  }
  return cabin;
}

function updateMicUI(state, customText) {
  micBtn.classList.remove('listening', 'speaking', 'stopped');
  micStatePill.classList.remove('stopped');

  if (state === 'listening') {
    micBtn.classList.add('listening');
    micStatePill.textContent = 'Listening';
    statusText.textContent = customText || 'Listening (English, Telugu, Hindi)... Tap mic to stop.';
  } else if (state === 'speaking') {
    micBtn.classList.add('speaking');
    micStatePill.textContent = 'Speaking';
    statusText.textContent = customText || 'Quanta is speaking...';
  } else {
    micBtn.classList.add('stopped');
    micStatePill.classList.add('stopped');
    micStatePill.textContent = 'Mic Off';
    statusText.textContent = customText || 'Tap mic to speak (English, Telugu, Hindi).';
  }
}

function speak(text, lang) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  const targetLang = lang === 'te' ? 'te-IN' : lang === 'hi' ? 'hi-IN' : 'en-IN';
  utterance.lang = targetLang;
  utterance.rate = lang === 'te' ? 0.90 : lang === 'hi' ? 0.93 : 0.96;
  utterance.pitch = 1.0;

  const voices = window.speechSynthesis.getVoices();
  const prefix = lang === 'te' ? 'te' : lang === 'hi' ? 'hi' : 'en-in';
  const matchedVoice =
    voices.find(v => v.lang.toLowerCase().startsWith(prefix) && v.name.toLowerCase().includes('google')) ||
    voices.find(v => v.lang.toLowerCase().startsWith(prefix)) ||
    (lang === 'en' ? voices.find(v => v.lang.toLowerCase().startsWith('en')) : null);
  if (matchedVoice) utterance.voice = matchedVoice;

  const speakingLabel =
    lang === 'te' ? 'క్వాంటా తెలుగులో మాట్లాడుతోంది...' :
    lang === 'hi' ? 'क्वांटा हिंदी में बोल रही है...' :
    'Quanta is speaking...';

  utterance.onstart = () => {
    isSpeaking = true;
    stopMic();
    updateMicUI('speaking', speakingLabel);
  };

  utterance.onend = () => {
    isSpeaking = false;
    updateMicUI('stopped');
  };

  utterance.onerror = () => {
    isSpeaking = false;
    updateMicUI('stopped');
  };

  window.speechSynthesis.speak(utterance);
}

function buildLocationSpeech(person, lang) {
  const cabinSpoken = formatCabinSpoken(person.cabin, lang);
  if (lang === 'te') {
    return `${person.nameTe} గారి క్యాబిన్, ${person.blockTe}, ${person.floorTe}, గది నంబర్ ${cabinSpoken} లో ఉంది. దయచేసి అక్కడికి దారి చూడటానికి, డైరెక్ట్ మీ అని చెప్పండి.`;
  }
  if (lang === 'hi') {
    return `${person.nameHi} का केबिन ${person.blockHi}, ${person.floorHi}, कमरा नंबर ${cabinSpoken} में है। वहां का रास्ता देखने के लिए डायरेक्ट मी बोलें।`;
  }
  return `${person.nameEn} is in ${person.block}, ${person.floorEn}, Cabin ${person.cabin}. Say Direct me to open the route.`;
}

function buildDirectSpeech(person, lang) {
  const cabinSpoken = formatCabinSpoken(person.cabin, lang);
  if (lang === 'te') {
    return `${person.nameTe} గారి దగ్గరికి, ${person.blockTe}, ${person.floorTe}, గది నంబర్ ${cabinSpoken} కు నేరుగా దారి చూపిస్తున్నాను.`;
  }
  if (lang === 'hi') {
    return `${person.nameHi} के लिए ${person.blockHi}, ${person.floorHi}, कमरा नंबर ${cabinSpoken} का सीधा रास्ता दिखा रही हूँ।`;
  }
  return `Directing you to ${person.nameEn} at ${person.block}, ${person.floorEn}, Cabin ${person.cabin}.`;
}

function renderActiveCard(person) {
  activeResult.innerHTML = '';
  if (!person) return;

  const card = document.createElement('article');
  card.className = 'person-card highlighted';
  card.innerHTML = `
    <div class="person-info">
      <h3>${person.nameEn}</h3>
      <p class="person-subject">${person.subjectEn}</p>
      <p class="person-location">${person.block} · ${person.floorEn}</p>
      <span class="cabin-pill">Cabin ${person.cabin}</span>
    </div>
    <div class="card-actions">
      <button class="btn-primary direct-btn">Direct Me</button>
      <button class="btn-secondary speak-btn">Speak</button>
    </div>
  `;
  card.querySelector('.direct-btn').addEventListener('click', e => {
    e.stopPropagation();
    directToPerson(person, lastDetectedLang);
  });
  card.querySelector('.speak-btn').addEventListener('click', e => {
    e.stopPropagation();
    speak(buildLocationSpeech(person, lastDetectedLang), lastDetectedLang);
  });
  activeResult.appendChild(card);
}

function executePersonSelection(person, lang = lastDetectedLang) {
  activePersonId = person.id;
  directBanner.hidden = true;
  mapPanel.hidden = true;
  renderActiveCard(person);
  renderPortalGrid(searchInput.value);
  speak(buildLocationSpeech(person, lang), lang);
}

function directToPerson(person, lang = lastDetectedLang) {
  activePersonId = person.id;
  renderActiveCard(person);
  renderPortalGrid(searchInput.value);

  directBanner.hidden = false;
  if (lang === 'te') {
    directBanner.innerHTML = `<div><strong>${person.nameTe}</strong> · ${person.blockTe}, ${person.floorTe}, క్యాబిన్ <strong>${person.cabin}</strong></div><span>→ Maps</span>`;
  } else if (lang === 'hi') {
    directBanner.innerHTML = `<div><strong>${person.nameHi}</strong> · ${person.blockHi}, ${person.floorHi}, केबिन <strong>${person.cabin}</strong></div><span>→ Maps</span>`;
  } else {
    directBanner.innerHTML = `<div><strong>${person.nameEn}</strong> · ${person.block}, ${person.floorEn}, Cabin <strong>${person.cabin}</strong></div><span>→ Maps</span>`;
  }

  const mapBlockId = BLOCK_TO_MAP_ID[person.block] || 'a_block';
  const mapParams = new URLSearchParams({
    from: 'main_gate',
    to: mapBlockId,
    lock: '1',
    person: person.nameEn,
    cabin: `${person.block} · ${person.cabin}`
  });
  const mapUrl = `map.html?${mapParams.toString()}`;

  mapPanelTitle.textContent = `Route to ${person.nameEn} (${person.block}, Cabin ${person.cabin})`;
  openFullMapLink.href = mapUrl;
  mapPanel.hidden = false;
  mapFrame.src = mapUrl;

  speak(buildDirectSpeech(person, lang), lang);

  window.dispatchEvent(new CustomEvent('aitam:directRoute', {
    detail: {
      college: 'AITAM',
      id: person.id,
      name: person.nameEn,
      block: person.block,
      mapBlockId,
      floor: person.floorEn,
      cabin: person.cabin
    }
  }));
}

openCampusMapBtn.addEventListener('click', () => {
  const mapUrl = 'map.html';
  mapPanelTitle.textContent = 'AITAM Campus Map — Select Start, Stops & Destination';
  openFullMapLink.href = mapUrl;
  mapPanel.hidden = false;
  mapFrame.src = mapUrl;
});

closeMapBtn.addEventListener('click', () => {
  mapPanel.hidden = true;
});

mapPanel.addEventListener('click', e => {
  if (e.target === mapPanel) {
    mapPanel.hidden = true;
  }
});

function findPerson(query) {
  const q = query.toLowerCase().trim();
  if (!q) return null;
  return DIRECTORY.find(p =>
    p.nameEn.toLowerCase().includes(q) ||
    p.subjectEn.toLowerCase().includes(q) ||
    p.block.toLowerCase().includes(q) ||
    p.cabin.toLowerCase().includes(q) ||
    p.keywords.some(kw => q.includes(kw.toLowerCase()))
  ) || null;
}

function isDirectCommand(query) {
  const q = query.toLowerCase();
  return DIRECT_ME_KEYWORDS.some(kw => q.includes(kw));
}

function handleAssistantQuery(rawQuery) {
  const query = rawQuery.trim();
  if (!query) return;

  const lang = detectLanguage(query);
  updateLangBadge(lang);

  transcriptBox.hidden = false;
  transcriptBox.textContent = `"${query}"`;

  const match = findPerson(query);
  const wantsDirect = isDirectCommand(query);

  if (wantsDirect) {
    const target = match || DIRECTORY.find(p => p.id === activePersonId) || DIRECTORY[0];
    directToPerson(target, lang);
    return;
  }

  if (match) {
    executePersonSelection(match, lang);
  } else {
    const msg =
      lang === 'te' ? 'క్షమించండి, ఆ పేరు దొరకలేదు. దయచేసి ప్రిన్సిపాల్, డైరెక్టర్, హెచ్ ఓ డి లేదా ఫ్యాకల్టీ పేరు అడగండి.' :
      lang === 'hi' ? 'माफ़ कीजिए, यह नाम नहीं मिला। कृपया प्रिंसिपल, डायरेक्टर, एचओडी या किसी फैकल्टी का नाम पूछें।' :
      'Sorry, I could not find that person. Try Principal, Director, HOD, or a faculty name.';
    speak(msg, lang);
  }
}

// Single Collapsible Faculty Portal
function setPortalOpen(open) {
  portalToggleBtn.setAttribute('aria-expanded', String(open));
  facultyPortalBody.hidden = !open;
}

function renderPortalGrid(filterText = '') {
  const q = filterText.toLowerCase().trim();
  const items = q
    ? DIRECTORY.filter(p =>
        p.nameEn.toLowerCase().includes(q) ||
        p.subjectEn.toLowerCase().includes(q) ||
        p.block.toLowerCase().includes(q) ||
        p.cabin.toLowerCase().includes(q) ||
        p.keywords.some(k => k.toLowerCase().includes(q))
      )
    : DIRECTORY;

  portalCount.textContent = `${items.length} member${items.length === 1 ? '' : 's'} · Blocks A–H (Click to open & select)`;
  facultyGrid.innerHTML = '';

  if (items.length === 0) {
    facultyGrid.innerHTML = '<p class="person-location">No matching faculty found.</p>';
    return;
  }

  items.forEach(person => {
    const card = document.createElement('article');
    card.className = `person-card${person.id === activePersonId ? ' highlighted' : ''}`;
    card.innerHTML = `
      <div class="person-info">
        <h3>${person.nameEn}</h3>
        <p class="person-subject">${person.subjectEn}</p>
        <p class="person-location">${person.block} · ${person.floorEn}</p>
        <span class="cabin-pill">Cabin ${person.cabin}</span>
      </div>
      <div class="card-actions">
        <button class="btn-primary direct-btn">Direct Me</button>
      </div>
    `;
    card.addEventListener('click', () => {
      executePersonSelection(person, lastDetectedLang);
    });
    card.querySelector('.direct-btn').addEventListener('click', e => {
      e.stopPropagation();
      directToPerson(person, lastDetectedLang);
    });
    facultyGrid.appendChild(card);
  });
}

// Single-Turn Tap-to-Speak Speech Recognition (auto-stops after one completed task)
function startMic() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    updateMicUI('stopped', 'Voice recognition is not supported in this browser.');
    return;
  }
  if (isRecognizing) return;

  window.speechSynthesis?.cancel();
  isSpeaking = false;

  try {
    recognition = new SpeechRecognition();
    recognition.lang = recognitionLang;
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      isRecognizing = true;
      updateMicUI('listening');
    };

    recognition.onresult = event => {
      const spokenText = event.results[0][0].transcript.trim();
      stopMic();
      if (spokenText) {
        handleAssistantQuery(spokenText);
      }
    };

    recognition.onerror = event => {
      isRecognizing = false;
      if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
        updateMicUI('stopped', 'Mic permission denied. Allow mic in browser settings and tap mic.');
      } else if (event.error === 'language-not-supported' && recognitionLang !== 'en-US') {
        recognitionLang = 'en-US';
        startMic();
      } else {
        updateMicUI('stopped');
      }
    };

    recognition.onend = () => {
      isRecognizing = false;
      if (!isSpeaking) {
        updateMicUI('stopped');
      }
    };

    recognition.start();
  } catch (_) {
    isRecognizing = false;
    updateMicUI('stopped');
  }
}

function stopMic() {
  if (recognition && isRecognizing) {
    try { recognition.stop(); } catch (_) {}
  }
  isRecognizing = false;
  if (!isSpeaking) {
    updateMicUI('stopped');
  }
}

micBtn.addEventListener('click', () => {
  if (isRecognizing) {
    stopMic();
  } else {
    startMic();
  }
});

portalToggleBtn.addEventListener('click', () => {
  const isOpen = portalToggleBtn.getAttribute('aria-expanded') === 'true';
  setPortalOpen(!isOpen);
});

searchInput.addEventListener('input', e => {
  const val = e.target.value;
  renderPortalGrid(val);
  if (val.trim()) setPortalOpen(true);
});

searchInput.addEventListener('keydown', e => {
  if (e.key === 'Enter' && searchInput.value.trim()) {
    handleAssistantQuery(searchInput.value);
  }
});

document.querySelectorAll('.prompt-chip').forEach(chip => {
  chip.addEventListener('click', () => {
    handleAssistantQuery(chip.dataset.query);
  });
});

// Live QR Code Generator (points directly to the portal URL)
function renderQRCode(url) {
  qrCodeContainer.innerHTML = '';
  if (typeof QRCode !== 'undefined') {
    new QRCode(qrCodeContainer, {
      text: url,
      width: 160,
      height: 160,
      colorDark: '#232726',
      colorLight: '#ffffff',
      correctLevel: QRCode.CorrectLevel.M
    });
  } else {
    qrCodeContainer.innerHTML = '<span style="font-size:11px;color:#666">QR Ready</span>';
  }
}

downloadQrBtn.addEventListener('click', () => {
  const canvas = qrCodeContainer.querySelector('canvas');
  const img = qrCodeContainer.querySelector('img');
  const dataUrl = canvas ? canvas.toDataURL('image/png') : img?.src;
  if (!dataUrl) return;

  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = 'aitam-main-gate-qr.png';
  link.click();
});

qrUrlInput.addEventListener('input', e => {
  if (e.target.value.trim()) renderQRCode(e.target.value.trim());
});

// Initialize on QR Scan / Page Load
window.addEventListener('DOMContentLoaded', () => {
  const portalUrl = window.location.href.split('?')[0];
  qrUrlInput.value = portalUrl;
  renderQRCode(portalUrl);

  const params = new URLSearchParams(window.location.search);
  const targetId = params.get('person');
  const preselected = targetId ? DIRECTORY.find(p => p.id === targetId) : null;

  renderPortalGrid();
  updateMicUI('stopped');
  if (preselected) {
    activePersonId = preselected.id;
    renderActiveCard(preselected);
  }

  if ('speechSynthesis' in window) {
    window.speechSynthesis.getVoices();
    setTimeout(() => {
      if (preselected) {
        speak(buildLocationSpeech(preselected, 'en'), 'en');
      }
    }, 350);
  }
});