// Pure Vanilla JavaScript — SAFAR DRIVE
// Real 5-Car Fleet · BG-Removed Nitro Launch with Spinning Real Tyres
// Full-Page (100vw × 100vh) Mechanical Scroll: Exterior -> Door Open -> Steering Turns -> Seats & Material -> Bonnet Opens & Turbo Engine

import { audioEngine } from './audio.js';
import { prepareCarSprites, prepareSteeringSprite } from './carCutout.js';
import { LaunchRunwayFX, TurboBayCanvasFX } from './launchFx.js';

const BOOKINGS_STORAGE_KEY = 'safar_drive_bookings_v1';

const FLEET = [
  {
    id: 'ertiga',
    num: '01',
    name: 'Maruti Suzuki Ertiga',
    shortName: 'Ertiga',
    category: 'mpv',
    categoryLabel: 'Family MPV',
    image: '/src/assets/images/fleet_ertiga_real_1797243912863.jpg',
    cockpitImage: '/src/assets/images/ertiga_cockpit_real_1797245010724.jpg',
    seatsImage: '/src/assets/images/ertiga_seats_real_1797245008973.jpg',
    bonnetImage: '/src/assets/images/ertiga_bonnet_real_1797245011485.jpg',
    steeringSpec: { cx: 0.528, cy: 0.614, outerR: 0.203, innerRatio: 0.81, hubRatio: 0.43, spokes: '3-spoke' },
    turboSpec: { x: 0.528, y: 0.592, r: 0.017, hotSpots: [[0.556, 0.585], [0.492, 0.560]] },
    dailyRate: 2600,
    seats: '7 Seater',
    luggage: '3 Large Bags',
    engine: '1.5L Smart Hybrid / Turbo Tune',
    transmission: '6-Speed Auto / Manual',
    maxBoostPsi: 14.5,
    redlineRpm: 6400,
    audioPitch: 1.12,
    tagline:
      'Refined 7-seater family MPV built for effortless airport transfers, weekend highway drives, and smooth city agility.',
    stageCopy: [
      'Full-width pearl metallic silhouette with aerodynamic MPV stance and 15-inch machined alloys.',
      'Wide-opening front & sliding second-row doors swing clear for effortless three-row boarding.',
      'Real Ertiga teak-wood & leather flat-bottom Suzuki steering wheel with blue twin dials and SmartPlay Pro.',
      'Authentic Ertiga dual-tone warm beige woven fabric & perforated leatherette 7-seater lounge with roof AC.',
      'Lifting the Ertiga bonnet reveals the 1.5L turbocharged Suzuki engine bay with polished silver turbo snail.',
    ],
  },
  {
    id: 'tavera',
    num: '02',
    name: 'Chevrolet Tavera Neo',
    shortName: 'Tavera',
    category: 'mpv',
    categoryLabel: 'Highway MUV',
    image: '/src/assets/images/fleet_tavera_real_1797243914580.jpg',
    cockpitImage: '/src/assets/images/tavera_cockpit_real_1797245012999.jpg',
    seatsImage: '/src/assets/images/tavera_seats_real_1797245012044.jpg',
    bonnetImage: '/src/assets/images/tavera_bonnet_real_1797245011344.jpg',
    steeringSpec: { cx: 0.550, cy: 0.625, outerR: 0.246, innerRatio: 0.82, hubRatio: 0.44, spokes: '3-spoke' },
    turboSpec: { x: 0.435, y: 0.482, r: 0.019, hotSpots: [[0.460, 0.448], [0.388, 0.525]] },
    dailyRate: 2900,
    seats: '9 Seater',
    luggage: '4 Large Bags',
    engine: '2.0L TCDi Turbo Diesel',
    transmission: '5-Speed Highway Manual',
    maxBoostPsi: 16.8,
    redlineRpm: 5200,
    audioPitch: 0.86,
    tagline:
      'Proven Indian highway workhorse with ladder-frame toughness, high seating visibility, and relaxed 9-passenger long-distance comfort.',
    stageCopy: [
      'High-stance ladder-frame highway MUV with rugged suspension and roof-rail touring geometry.',
      'Tall upright cabin door swings open wide to Tavera’s commanding elevated captain seating deck.',
      'Real Chevrolet Tavera bowtie steering wheel with classic green-backlit analog gauges and rotary AC dials.',
      'Authentic Tavera 9-seater cushioned beige cloth & vinyl bench seats with iconic overhead roof AC blower.',
      'Raise the champagne-gold Tavera bonnet to inspect the 2.0L TCDi 16V intercooled turbo-diesel bay.',
    ],
  },
  {
    id: 'traveller',
    num: '03',
    name: 'Force Tempo Traveller',
    shortName: 'Traveller',
    category: 'van',
    categoryLabel: 'Luxury Group Van',
    image: '/src/assets/images/fleet_traveller_real_1797243916826.jpg',
    cockpitImage: '/src/assets/images/traveller_cockpit_real_1797245033308.jpg',
    seatsImage: '/src/assets/images/traveller_seats_real_1797245033285.jpg',
    bonnetImage: '/src/assets/images/traveller_bonnet_real_1797245036276.jpg',
    steeringSpec: { cx: 0.597, cy: 0.684, outerR: 0.158, innerRatio: 0.83, hubRatio: 0.44, spokes: '4-spoke' },
    turboSpec: { x: 0.448, y: 0.542, r: 0.020, hotSpots: [[0.478, 0.508], [0.445, 0.602]] },
    dailyRate: 6200,
    seats: '12 Seater',
    luggage: '10 Suitcases',
    engine: '2.6L FM CRDi Turbo Diesel',
    transmission: '5-Speed Synchromesh',
    maxBoostPsi: 18.2,
    redlineRpm: 4800,
    audioPitch: 0.74,
    tagline:
      'High-roof luxury touring van with 12 Maharaja pushback recliner seats, standing aisle headroom, and dedicated roof-mounted chiller AC.',
    stageCopy: [
      'Monocoque high-roof luxury coach with twin roof-mounted tropicalized AC pods and panoramic glass.',
      'Step-in side entry opens wide into a full standing-height cabin with walk-through central aisle.',
      'Real Force Tempo Traveller 4-spoke coach steering wheel, tall manual gear stick, and panoramic highway view.',
      'Authentic 12-seater diamond-stitched Maharaja pushback recliner cabin with LED ceiling strips and curtains.',
      'Open the Force Traveller front bonnet to reveal the 2.6L FM CRDi turbo-diesel and front intercooler.',
    ],
  },
  {
    id: 'xuv',
    num: '04',
    name: 'Mahindra XUV700 SUV',
    shortName: 'SUV XUV',
    category: 'suv',
    categoryLabel: 'Flagship SUV',
    image: '/src/assets/images/fleet_xuv_real_1797243915762.jpg',
    cockpitImage: '/src/assets/images/xuv_cockpit_real_1797245035806.jpg',
    seatsImage: '/src/assets/images/xuv_seats_real_1797245037485.jpg',
    bonnetImage: '/src/assets/images/xuv_bonnet_real_1797245039194.jpg',
    steeringSpec: { cx: 0.604, cy: 0.568, outerR: 0.158, innerRatio: 0.81, hubRatio: 0.44, spokes: '3-spoke' },
    turboSpec: { x: 0.514, y: 0.545, r: 0.019, hotSpots: [[0.495, 0.515], [0.580, 0.575]] },
    dailyRate: 4800,
    seats: '7 Seater',
    luggage: '4 Large Bags',
    engine: '2.2L mHawk Turbo / 2.0L mStallion',
    transmission: '6-Speed Torque Converter Auto',
    maxBoostPsi: 21.5,
    redlineRpm: 6200,
    audioPitch: 1.0,
    tagline:
      'Flagship 7-seater performance SUV featuring dual 10.25-inch HD screens, Skyroof panoramic glass, ADAS safety, and punchy 450 Nm turbo torque.',
    stageCopy: [
      'Sculpted flagship SUV body with flush smart door handles, C-shaped LED DRLs, and 18-inch diamond-cut alloys.',
      'Smart flush door unlatches and swings open smoothly into the AdrenoX dual-screen lounge cabin.',
      'Real Mahindra XUV700 flat-bottom Twin-Peaks steering wheel ahead of dual 10.25-inch AdrenoX HD screens.',
      'Authentic XUV700 ventilated ivory perforated leatherette seats, door memory switches, and panoramic Skyroof.',
      'Hydraulic struts raise the sculpted XUV700 bonnet to expose the 450 Nm 2.2L mHawk turbocharger bay.',
    ],
  },
  {
    id: 'jeep',
    num: '05',
    name: 'Mahindra Thar 4x4 Jeep',
    shortName: '4x4 Jeep',
    category: 'suv',
    categoryLabel: '4x4 Off-Road Jeep',
    image: '/src/assets/images/fleet_jeep_real_1797243920205.jpg',
    cockpitImage: '/src/assets/images/jeep_cockpit_real_1797245040178.jpg',
    seatsImage: '/src/assets/images/jeep_seats_real_1797245040399.jpg',
    bonnetImage: '/src/assets/images/jeep_bonnet_real_1797245041081.jpg',
    steeringSpec: { cx: 0.697, cy: 0.656, outerR: 0.192, innerRatio: 0.82, hubRatio: 0.45, spokes: '3-spoke' },
    turboSpec: { x: 0.405, y: 0.376, r: 0.019, hotSpots: [[0.438, 0.348], [0.465, 0.332]] },
    dailyRate: 4400,
    seats: '4 Seater',
    luggage: '2 Expedition Bags',
    engine: '2.0L mStallion Turbo / 4x4 Low',
    transmission: '6-Speed Auto + 4x4 Transfer Case',
    maxBoostPsi: 20.0,
    redlineRpm: 6000,
    audioPitch: 0.94,
    tagline:
      'Iconic go-anywhere 4x4 Jeep with shift-on-the-fly low-range transfer case, mechanical locking differential, chunky all-terrain tyres, and washable trail cabin.',
    stageCopy: [
      'Iconic short-wheelbase 4x4 stance riding on chunky 255/65 R18 BFGoodrich all-terrain rubber.',
      'Exposed-hinge trail door swings open to reveal high-bolster Thar seats and tubular roll cage.',
      'Real Mahindra Thar cockpit with 3-spoke steering wheel, round turbine AC vents, THAR grab handle, and 4H/4L lever.',
      'Authentic Thar stitched black trail bucket seats beneath exposed matte-black roll-cage bars and roof speakers.',
      'Unlatch the clamshell Thar bonnet to unveil the high-torque 2.0L mStallion turbo powerplant.',
    ],
  },
];

const PAINT_OPTIONS = [
  { id: 'stock', name: 'Factory Silver', hex: '#D1D5DB', hood: ['#333a47', '#4c5567', '#232832'], neutral: true },
  { id: 'rosso', name: 'Deep Crimson', hex: '#B91C1C', hood: ['#7f1d1d', '#b91c1c', '#450a0a'], neutral: false },
  { id: 'midnight', name: 'Midnight Blue', hex: '#1E3A8A', hood: ['#172554', '#1e40af', '#0f172a'], neutral: false },
  { id: 'forest', name: 'Himalayan Green', hex: '#165B43', hood: ['#064e3b', '#047857', '#022c22'], neutral: false },
  { id: 'copper', name: 'Sunset Copper', hex: '#C2410C', hood: ['#7c2d12', '#c2410c', '#431407'], neutral: false },
  { id: 'graphite', name: 'Stealth Graphite', hex: '#272B33', hood: ['#181b22', '#2b303c', '#0e1015'], neutral: false, dark: true },
];

const MATERIAL_OPTIONS = [
  {
    id: 'nappa-tan',
    label: 'Tan Nappa',
    hex: '#C28A5B',
    opacity: 0,
    spec: '1.4mm Perforated Tan Nappa Leather · Contrast Diamond Stitching & Brushed Alloy',
  },
  {
    id: 'charcoal-alcantara',
    label: 'Charcoal Alcantara',
    hex: '#1F2430',
    opacity: 0.72,
    spec: 'Quilted Charcoal Alcantara · High-Grip Side Bolsters & Matte Carbon Trim',
  },
  {
    id: 'ivory-touring',
    label: 'Ivory Leather',
    hex: '#D6DDE8',
    opacity: 0.44,
    spec: 'Ventilated Ivory Touring Leather · Soft-Touch Door Pads & Satin Aluminum',
  },
  {
    id: 'saddle-walnut',
    label: 'Saddle Walnut',
    hex: '#7C3F1D',
    opacity: 0.48,
    spec: 'Hand-Stitched Saddle Hide · Open-Pore Walnut Console & Chrome Bezel',
  },
];

const STAGE_META = [
  { kicker: '01 / 05 · FULL EXTERIOR', headline: 'BG-removed full-page vehicle profile', cue: 'SCROLL DOWN TO OPEN DOOR ↓' },
  { kicker: '02 / 05 · GATE KHULE', headline: 'Side door unlatches & swings open', cue: 'KEEP SCROLLING TO STEP INSIDE ↓' },
  { kicker: '03 / 05 · STEERING GHUME', headline: 'Driver cockpit & live rotating steering', cue: 'SCROLL FOR SEATS & MATERIALS ↓' },
  { kicker: '04 / 05 · SEAT & MATERIAL', headline: 'Perforated leather & interior craft', cue: 'SCROLL TO LIFT THE BONNET ↓' },
  { kicker: '05 / 05 · BONUT KHULE · ENGINE', headline: 'Hinged bonnet rises · Turbo engine bay', cue: 'SCROLL DOWN TO BOOK THIS CAR ↓' },
];

function readBookings() {
  try {
    const raw = window.localStorage.getItem(BOOKINGS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeBookings(list) {
  try {
    window.localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(list));
  } catch {
    // ignore storage errors
  }
}

function getDefaultDate(offsetDays) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split('T')[0];
}

function formatINR(amount) {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

function clamp(v, min, max) {
  return Math.min(max, Math.max(min, v));
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function damp(curr, target, lambda, dt) {
  return curr + (target - curr) * (1 - Math.exp(-lambda * dt));
}

// ==========================================================================
// APPLICATION STATE
// ==========================================================================
const state = {
  view: 'home',
  filter: 'all',
  activeCar: FLEET[3],
  activeSprites: null,
  steeringSprite: null,
  selectedPaint: PAINT_OPTIONS[0],
  selectedMaterial: MATERIAL_OPTIONS[0],
  driveMode: 'chauffeur',
  throttleHeld: false,
  launching: false,
  bookings: readBookings(),

  // Continuous Scroll-Driven Stage Choreography
  targetProgress: 0,
  smoothProgress: 0,
  activeStageIdx: -1,
  doorSoundPlayed: false,
  bonnetSoundPlayed: false,
  manualSteerOffset: 0,
  steerDragActive: false,
  steerDragLastX: 0,
};

const dyno = {
  rpm: 850,
  boostPsi: -5.4,
  prevThrottling: false,
  hudTimer: 0,
};

// DOM References
const viewHome = document.getElementById('view-home');
const viewDetail = document.getElementById('view-detail');
const homeNav = document.getElementById('home-nav');
const detailNav = document.getElementById('detail-nav');
const topbarPrimaryBtn = document.getElementById('btn-topbar-primary');
const toastEl = document.getElementById('toast');

const launchOverlay = document.getElementById('turbo-launch-overlay');
const launchCarName = document.getElementById('launch-car-name');
const launchBoostEl = document.getElementById('launch-boost');
const launchRpmEl = document.getElementById('launch-rpm');
const launchWheelSpdEl = document.getElementById('launch-wheel-spd');

const scrollTrack = document.getElementById('detail-scroll-track');
const layerExterior = document.getElementById('stage-layer-exterior');
const layerSteering = document.getElementById('stage-layer-steering');
const layerSeats = document.getElementById('stage-layer-seats');
const layerBonnet = document.getElementById('stage-layer-bonnet');

const stageCarRig = document.getElementById('stage-car-rig');
const stageCarBodyImg = document.getElementById('stage-car-body-img');
const stagePaintTint = document.getElementById('stage-paint-tint');
const stageDoorCavity = document.getElementById('stage-door-cavity');
const stageDoorCavityImg = document.getElementById('stage-door-cavity-img');
const stageDoorLeaf = document.getElementById('stage-door-leaf');
const stageDoorImg = document.getElementById('stage-door-img');
const stageDoorTint = document.getElementById('stage-door-tint');

const steeringCanvas = document.getElementById('steering-stage-canvas');
const steeringCtx = steeringCanvas.getContext('2d');
const seatsPanRig = document.getElementById('seats-pan-rig');
const stageSeatsImg = document.getElementById('stage-seats-img');
const seatsMaterialTint = document.getElementById('seats-material-tint');
const bonnetEngineRig = document.getElementById('bonnet-engine-rig');
const stageBonnetImg = document.getElementById('stage-bonnet-img');
const bonnetHoodLid = document.getElementById('bonnet-hood-lid');

const launchFx = new LaunchRunwayFX(document.getElementById('launch-fx-canvas'));
const turboBayFx = new TurboBayCanvasFX(document.getElementById('detail-turbo-canvas'));

let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2500);
}

// ==========================================================================
// STEERING WHEEL CANVAS RENDERER (Real Steering Rotates, Speedo Stays Steady!)
// ==========================================================================
let steerCanvasW = 0;
let steerCanvasH = 0;

function resizeSteeringCanvas() {
  if (!steeringCanvas) return;
  const rect = steeringCanvas.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  steerCanvasW = rect.width;
  steerCanvasH = rect.height;
  steeringCanvas.width = Math.round(steerCanvasW * dpr);
  steeringCanvas.height = Math.round(steerCanvasH * dpr);
  steeringCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function renderSteeringStage(steerDeg) {
  if (!state.steeringSprite || !steerCanvasW || !steerCanvasH) return;
  const {
    img,
    wheelCanvas,
    cxNorm,
    cyNorm,
    sizeNormW,
    outerRNormW,
    innerRatio,
    hubRatio,
    spokeLayout,
  } = state.steeringSprite;
  const ctx = steeringCtx;
  ctx.clearRect(0, 0, steerCanvasW, steerCanvasH);

  const imgAspect = img.naturalWidth / img.naturalHeight;
  const viewAspect = steerCanvasW / steerCanvasH;
  let drawW, drawH, offsetX, offsetY;
  if (viewAspect > imgAspect) {
    drawW = steerCanvasW;
    drawH = steerCanvasW / imgAspect;
    offsetX = 0;
    offsetY = (steerCanvasH - drawH) * 0.5;
  } else {
    drawH = steerCanvasH;
    drawW = steerCanvasH * imgAspect;
    offsetX = (steerCanvasW - drawW) * 0.5;
    offsetY = 0;
  }

  // 1. Draw full-bleed real cockpit background photo for THIS specific vehicle
  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);

  const cx = offsetX + cxNorm * drawW;
  const cy = offsetY + cyNorm * drawH;
  const wheelDrawSize = sizeNormW * drawW;
  const outerR = outerRNormW * drawW;
  const innerR = outerR * (innerRatio || 0.815);
  const hubR = outerR * (hubRatio || 0.44);

  // 2. Cleanly shadow ONLY the static spokes & center column behind the rotating wheel
  //    (leaving the upper speedometer/gauges 100% untouched & stationary!)
  ctx.save();
  ctx.fillStyle = '#0e1015';
  ctx.beginPath();
  ctx.arc(cx, cy, hubR * 0.98, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(cx - innerR * 1.03, cy - outerR * 0.14);
  ctx.lineTo(cx + innerR * 1.03, cy - outerR * 0.14);
  ctx.lineTo(cx + innerR * 1.03, cy + outerR * 0.28);
  ctx.lineTo(cx - innerR * 1.03, cy + outerR * 0.28);
  ctx.closePath();
  ctx.fill();

  if (spokeLayout === '4-spoke') {
    [1, -1].forEach((side) => {
      ctx.beginPath();
      ctx.moveTo(cx + side * hubR * 0.25, cy + hubR * 0.65);
      ctx.lineTo(cx + side * hubR * 0.74, cy + hubR * 0.46);
      ctx.lineTo(cx + side * innerR * 0.64, cy + innerR * 0.88);
      ctx.lineTo(cx + side * innerR * 0.22, cy + innerR * 1.0);
      ctx.closePath();
      ctx.fill();
    });
  } else {
    ctx.beginPath();
    ctx.moveTo(cx - outerR * 0.28, cy + hubR * 0.6);
    ctx.lineTo(cx + outerR * 0.28, cy + hubR * 0.6);
    ctx.lineTo(cx + outerR * 0.23, cy + innerR * 1.03);
    ctx.lineTo(cx - outerR * 0.23, cy + innerR * 1.03);
    ctx.closePath();
    ctx.fill();
  }

  // Subtle dark depth ring under outer rim so spinning rim casts clean shadow
  ctx.beginPath();
  ctx.arc(cx, cy, outerR * 1.01, 0, Math.PI * 2);
  ctx.arc(cx, cy, innerR * 0.99, 0, Math.PI * 2, true);
  ctx.fillStyle = 'rgba(10, 12, 16, 0.88)';
  ctx.fill('evenodd');
  ctx.restore();

  // 3. Draw THIS car's REAL extracted steering wheel rotated smoothly by steerDeg!
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((steerDeg * Math.PI) / 180);
  ctx.drawImage(
    wheelCanvas,
    -wheelDrawSize * 0.5,
    -wheelDrawSize * 0.5,
    wheelDrawSize,
    wheelDrawSize
  );
  ctx.restore();
}

// ==========================================================================
// SCROLL REVEAL OBSERVER (HOME FLEET ROWS + PROCESS ITEMS)
// ==========================================================================
let revealObserver = null;
function observeReveals() {
  if (revealObserver) revealObserver.disconnect();
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    },
    { threshold: 0.14 }
  );
  document.querySelectorAll('.fleet-row, .reveal-on-scroll').forEach((el) => {
    revealObserver.observe(el);
  });
}

function updateHomeScrollParallax() {
  if (state.view !== 'home') return;
  const vh = window.innerHeight;
  document.querySelectorAll('.fleet-row.is-visible .fleet-row-img').forEach((img) => {
    const rect = img.getBoundingClientRect();
    const progress = clamp((rect.top + rect.height * 0.5) / vh - 0.5, -0.6, 0.6);
    img.style.transform = `scale(1.03) translateX(${(-progress * 18).toFixed(1)}px)`;
  });
}

// ==========================================================================
// RENDER HOMEPAGE AVAILABLE CARS CATALOG (5 REAL VEHICLES)
// ==========================================================================
function renderFleetCatalog() {
  const container = document.getElementById('fleet-rows');
  const filtered =
    state.filter === 'all' ? FLEET : FLEET.filter((c) => c.category === state.filter);

  container.innerHTML = filtered
    .map(
      (car) => `
      <article class="fleet-row">
        <div class="fleet-row-media" data-launch-car="${car.id}" role="button" tabindex="0" aria-label="Launch ${car.name} and inspect full-screen">
          <img src="${car.image}" alt="${car.name}" class="fleet-row-img" referrerpolicy="no-referrer" />
        </div>

        <div class="fleet-row-info">
          <div class="fleet-row-meta">
            <span class="mono">${car.num}.</span>
            <span>${car.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>Available Today</span>
          </div>

          <h3 class="fleet-row-title">${car.name}</h3>
          <p class="fleet-row-desc">${car.tagline}</p>

          <div class="fleet-row-specs">
            <div>
              <span>Seating</span>
              <strong>${car.seats}</strong>
            </div>
            <div>
              <span>Luggage</span>
              <strong>${car.luggage}</strong>
            </div>
            <div>
              <span>Engine</span>
              <strong>${car.engine.split(' ')[0]} ${car.engine.split(' ')[1]}</strong>
            </div>
          </div>

          <div class="fleet-row-footer">
            <div class="fleet-row-price mono">
              ${formatINR(car.dailyRate)} <small>/ day</small>
            </div>
            <button type="button" class="btn-primary" data-launch-car="${car.id}">
              Nitro Launch &amp; Tour →
            </button>
          </div>
        </div>
      </article>`
    )
    .join('');

  observeReveals();
  updateHomeScrollParallax();
}

function renderHomeBookings() {
  const section = document.getElementById('saved-bookings-section');
  const list = document.getElementById('home-bookings-list');
  if (!state.bookings.length) {
    section.classList.add('hidden');
    return;
  }
  section.classList.remove('hidden');
  list.innerHTML = state.bookings
    .map(
      (b) => `
      <div class="booking-chip-card">
        <div>
          <strong>${b.code} · ${b.carName}</strong>
          <div class="booking-chip-meta">
            ${b.city} · ${b.pickupDate} to ${b.returnDate} · ${b.driveMode === 'chauffeur' ? 'With Driver' : 'Self-Drive'}
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:14px;flex-shrink:0;">
          <strong class="mono">${formatINR(b.total)}</strong>
          <button type="button" class="delete-link" data-cancel-booking="${b.code}">Cancel</button>
        </div>
      </div>`
    )
    .join('');
}

// ==========================================================================
// BG-REMOVED NITRO LAUNCH WITH SPINNING TYRES -> FULL-PAGE CAR DETAIL
// ==========================================================================
async function launchCarToDetail(carId) {
  if (state.launching) return;
  const car = FLEET.find((c) => c.id === carId) || FLEET[0];
  state.launching = true;
  state.activeCar = car;
  state.selectedPaint = PAINT_OPTIONS[0];
  state.selectedMaterial = MATERIAL_OPTIONS[0];

  // Prepare transparent BG-removed cutout, spinning wheels, door leaf & THIS car's real steering wheel!
  let sprites;
  try {
    [sprites, state.steeringSprite] = await Promise.all([
      prepareCarSprites(car),
      prepareSteeringSprite(car.id, car.cockpitImage, car.steeringSpec),
    ]);
  } catch {
    state.launching = false;
    openDetailPage(car, null);
    return;
  }
  state.activeSprites = sprites;

  // Show full-viewport Nitro Canvas Launch Overlay
  launchCarName.textContent = car.name;
  launchBoostEl.textContent = '+0.0 PSI';
  launchRpmEl.textContent = '950';
  launchWheelSpdEl.textContent = '0 KM/H';

  launchOverlay.classList.remove('hidden');
  void launchOverlay.offsetWidth;
  launchOverlay.classList.add('is-active');

  // Fire Turbo Launch Sound & BG-Removed Spinning-Tyre Canvas Runway!
  audioEngine.playTurboLaunch(car.audioPitch);
  launchFx.start(sprites);

  const startTime = performance.now();
  const gaugeTick = (now) => {
    const t = clamp((now - startTime) / 1120, 0, 1);
    const boost = (t * car.maxBoostPsi).toFixed(1);
    const rpm = Math.round(950 + Math.pow(t, 0.8) * (car.redlineRpm - 950));
    const wheelKmh = Math.round(Math.pow(t, 1.35) * 218);
    launchBoostEl.textContent = `+${boost} PSI`;
    launchRpmEl.textContent = rpm.toLocaleString();
    launchWheelSpdEl.textContent = `${wheelKmh} KM/H`;
    if (t < 1 && state.launching) {
      requestAnimationFrame(gaugeTick);
    }
  };
  requestAnimationFrame(gaugeTick);

  // At 520ms: Nitro Blast phase! Car rockets forward off-screen with spinning tyres!
  setTimeout(() => {
    launchFx.setPhase('blast');
  }, 520);

  // At 1240ms: Transition smoothly into the full-page scroll car inspection stage!
  setTimeout(() => {
    openDetailPage(car, sprites);
    launchOverlay.classList.remove('is-active');
    setTimeout(() => {
      launchOverlay.classList.add('hidden');
      launchFx.stop();
      state.launching = false;
    }, 240);
  }, 1240);
}

// ==========================================================================
// PAGE 2: FULL-PAGE (100vw × 100vh) MECHANICAL SCROLL EXPERIENCE
// ==========================================================================
function openDetailPage(car, sprites) {
  state.view = 'detail';
  state.activeCar = car;
  state.activeSprites = sprites;
  state.activeStageIdx = -1;
  state.targetProgress = 0;
  state.smoothProgress = 0;
  state.doorSoundPlayed = false;
  state.bonnetSoundPlayed = false;
  state.manualSteerOffset = 0;

  document.body.classList.add('is-detail-mode');
  viewHome.classList.add('hidden');
  viewDetail.classList.remove('hidden');
  homeNav.classList.add('hidden');
  detailNav.classList.remove('hidden');
  topbarPrimaryBtn.textContent = 'All Cars';

  // Populate HUD Identity
  document.getElementById('detail-title').textContent = car.name;
  document.getElementById('detail-rate-pill').textContent = `${formatINR(car.dailyRate)}/day`;
  document.getElementById('hood-badge-text').textContent = `${car.shortName.toUpperCase()} · ${car.engine.split('/')[0].trim().toUpperCase()}`;

  // Swap Door Cavity, Seats & Open-Bonnet Engine Bay to THIS car's own real model photographs!
  stageDoorCavityImg.src = car.cockpitImage;
  stageDoorCavityImg.alt = `${car.name} interior preview`;
  stageSeatsImg.src = car.seatsImage;
  stageSeatsImg.alt = `${car.name} real seats and cabin material`;
  stageBonnetImg.src = car.bonnetImage;
  stageBonnetImg.alt = `${car.name} raised bonnet and real engine bay`;
  turboBayFx.setTurboConfig(car.turboSpec);

  // Place BG-removed car cutout + exact per-car side door leaf & interior cavity!
  if (sprites) {
    stageCarBodyImg.src = sprites.bodyDataUrl;
    stageCarBodyImg.alt = car.name;
    stageDoorImg.src = sprites.doorDataUrl;
    stageDoorImg.alt = `${car.name} opening door`;

    const db = sprites.geom.doorBox;
    const styleBox = (el) => {
      el.style.left = `${(db.x * 100).toFixed(2)}%`;
      el.style.top = `${(db.y * 100).toFixed(2)}%`;
      el.style.width = `${(db.w * 100).toFixed(2)}%`;
      el.style.height = `${(db.h * 100).toFixed(2)}%`;
    };
    styleBox(stageDoorCavity);
    styleBox(stageDoorLeaf);
  } else {
    stageCarBodyImg.src = car.image;
  }

  renderPaintSwatches();
  renderMaterialSwatches();
  applyDetailPaint();
  applyCabinMaterial();

  // Booking summary
  document.getElementById('detail-booking-form').classList.remove('hidden');
  document.getElementById('detail-receipt').classList.add('hidden');
  document.getElementById('booking-heading').textContent = `Reserve ${car.name}`;
  document.getElementById('summary-thumb').src = car.image;
  document.getElementById('summary-thumb').alt = car.name;
  updateBookingPricing();

  window.scrollTo({ top: 0, behavior: 'instant' });
  setTimeout(() => {
    resizeSteeringCanvas();
    turboBayFx.resize();
    applyStageChoreography(0);
  }, 60);
}

function goBackToHome() {
  state.view = 'home';
  setDetailThrottle(false);
  audioEngine.stopEngine();

  document.body.classList.remove('is-detail-mode');
  viewDetail.classList.add('hidden');
  viewHome.classList.remove('hidden');
  detailNav.classList.add('hidden');
  homeNav.classList.remove('hidden');
  topbarPrimaryBtn.textContent = 'Explore Cars';

  renderHomeBookings();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  setTimeout(() => observeReveals(), 100);
}

function jumpToStageProgress(normP) {
  if (!scrollTrack) return;
  const maxScroll = Math.max(1, scrollTrack.offsetHeight - window.innerHeight);
  const targetY = scrollTrack.offsetTop + normP * maxScroll;
  window.scrollTo({ top: targetY, behavior: 'smooth' });
}

function renderPaintSwatches() {
  const row = document.getElementById('detail-paint-swatches');
  row.innerHTML = PAINT_OPTIONS.map(
    (p) => `
    <button
      type="button"
      class="swatch-btn ${state.selectedPaint.id === p.id ? 'is-active' : ''}"
      data-paint-id="${p.id}"
      title="${p.name}"
      aria-label="${p.name}"
      style="background-color: ${p.hex};"
    ></button>`
  ).join('');
}

function applyDetailPaint() {
  const p = state.selectedPaint;
  stagePaintTint.style.backgroundColor = p.hex;
  stageDoorTint.style.backgroundColor = p.hex;

  const op = p.neutral ? '0' : p.dark ? '0.52' : '0.72';
  stagePaintTint.style.opacity = op;
  stageDoorTint.style.opacity = op;

  // Match the 3D rising bonnet cover paint finish too!
  bonnetHoodLid.style.setProperty('--hood-top', p.hood[0]);
  bonnetHoodLid.style.setProperty('--hood-mid', p.hood[1]);
  bonnetHoodLid.style.setProperty('--hood-bot', p.hood[2]);

  updateBookingPricing();
}

function renderMaterialSwatches() {
  const wrap = document.getElementById('material-swatch-buttons');
  wrap.innerHTML = MATERIAL_OPTIONS.map(
    (m) => `
    <button
      type="button"
      class="trim-btn ${state.selectedMaterial.id === m.id ? 'is-active' : ''}"
      data-material-id="${m.id}"
    >${m.label}</button>`
  ).join('');
}

function applyCabinMaterial() {
  const m = state.selectedMaterial;
  seatsMaterialTint.style.backgroundColor = m.hex;
  seatsMaterialTint.style.opacity = String(m.opacity);
  document.getElementById('material-spec-text').textContent = m.spec;
  updateBookingPricing();
}

function updateActiveStageUI(idx) {
  if (idx === state.activeStageIdx) return;
  state.activeStageIdx = idx;

  const meta = STAGE_META[idx] || STAGE_META[0];
  document.getElementById('stage-kicker').textContent = meta.kicker;
  document.getElementById('stage-headline').textContent = meta.headline;
  document.getElementById('stage-subcopy').textContent = state.activeCar.stageCopy[idx] || '';
  document.getElementById('stage-scroll-cue').textContent = meta.cue;

  // Swap contextual bottom dock cleanly
  document.getElementById('dock-exterior').classList.toggle('hidden', idx > 1);
  document.getElementById('dock-steering').classList.toggle('hidden', idx !== 2);
  document.getElementById('dock-seats').classList.toggle('hidden', idx !== 3);
  document.getElementById('dock-bonnet').classList.toggle('hidden', idx !== 4);

  // Highlight active chapter stop on right rail
  document.querySelectorAll('.rail-btn[data-stage-idx]').forEach((btn) => {
    btn.classList.toggle('is-active', Number(btn.dataset.stageIdx) === idx);
  });
}

// ==========================================================================
// CONTINUOUS SCROLL CHOREOGRAPHY ENGINE (0.0 -> 1.0 across all 5 stages!)
// ==========================================================================
function applyStageChoreography(p) {
  // Update right-edge vertical progress bar
  const railFill = document.getElementById('rail-fill');
  if (railFill) railFill.style.height = `${(p * 100).toFixed(1)}%`;

  // Determine active chapter index
  let stageIdx = 0;
  if (p < 0.14) stageIdx = 0;
  else if (p < 0.39) stageIdx = 1;
  else if (p < 0.60) stageIdx = 2;
  else if (p < 0.78) stageIdx = 3;
  else stageIdx = 4;
  updateActiveStageUI(stageIdx);

  // ------------------------------------------------------------------------
  // STAGE 0 & 1: FULL-PAGE BG-REMOVED CAR -> 3D GATE KHULE -> ZOOM INSIDE!
  // ------------------------------------------------------------------------
  const extOpacity = 1 - smoothstep(0.35, 0.42, p);
  layerExterior.style.opacity = extOpacity.toFixed(3);
  layerExterior.classList.toggle('stage-hidden', extOpacity <= 0.01);

  if (extOpacity > 0.01) {
    const doorT = smoothstep(0.14, 0.31, p);
    const zoomT = smoothstep(0.29, 0.42, p);

    if (doorT > 0.12 && !state.doorSoundPlayed) {
      state.doorSoundPlayed = true;
      audioEngine.playDoorLatch();
    } else if (doorT < 0.03) {
      state.doorSoundPlayed = false;
    }

    const doorDeg = doorT * 74;
    document.getElementById('hud-door-deg').textContent = `${Math.round(doorDeg)}°`;

    // Reveal dark lit cabin interior cavity inside the side door opening
    stageDoorCavity.style.opacity = clamp(doorT * 2.4, 0, 1).toFixed(3);

    // Swing the extracted real side door panel outward in true 3D around its right front hinge!
    stageDoorLeaf.style.opacity = doorT > 0.01 ? '1' : '0';
    stageDoorLeaf.style.transform = `perspective(1100px) rotateY(${doorDeg.toFixed(2)}deg)`;

    // Zoom entire full-page car smoothly directly into the opened doorway!
    const db = state.activeSprites ? state.activeSprites.geom.doorBox : { x: 0.38, y: 0.27, w: 0.18, h: 0.44 };
    const originX = (db.x + db.w * 0.45) * 100;
    const originY = (db.y + db.h * 0.48) * 100;
    const scale = 1 + zoomT * 1.85;
    stageCarRig.style.transformOrigin = `${originX.toFixed(1)}% ${originY.toFixed(1)}%`;
    stageCarRig.style.transform = `scale(${scale.toFixed(3)})`;
  }

  // ------------------------------------------------------------------------
  // STAGE 2: FULL-PAGE COCKPIT WITH REAL ROTATING STEERING WHEEL!
  // ------------------------------------------------------------------------
  const steerIn = smoothstep(0.35, 0.42, p);
  const steerOut = 1 - smoothstep(0.57, 0.63, p);
  const steerOpacity = steerIn * steerOut;
  layerSteering.style.opacity = steerOpacity.toFixed(3);
  layerSteering.classList.toggle('stage-hidden', steerOpacity <= 0.01);

  if (steerOpacity > 0.01) {
    const steerT = clamp((p - 0.39) / 0.21, 0, 1);
    // Smooth full turn left -> right -> center synced to scroll + manual test offset
    const scrollSteerDeg = Math.sin(steerT * Math.PI * 2) * 62;
    const totalSteerDeg = clamp(scrollSteerDeg + state.manualSteerOffset, -110, 110);
    renderSteeringStage(totalSteerDeg);

    const absDeg = Math.round(Math.abs(totalSteerDeg));
    const dirLabel = absDeg < 3 ? 'CENTER' : totalSteerDeg < 0 ? 'LEFT' : 'RIGHT';
    document.getElementById('hud-steer-deg').textContent = `${totalSteerDeg > 0 ? '+' : ''}${Math.round(totalSteerDeg)}° ${dirLabel}`;
  }

  // ------------------------------------------------------------------------
  // STAGE 3: FULL-PAGE SEATS & TACTILE MATERIAL MACRO SHOWCASE!
  // ------------------------------------------------------------------------
  const seatIn = smoothstep(0.57, 0.63, p);
  const seatOut = 1 - smoothstep(0.75, 0.81, p);
  const seatOpacity = seatIn * seatOut;
  layerSeats.style.opacity = seatOpacity.toFixed(3);
  layerSeats.classList.toggle('stage-hidden', seatOpacity <= 0.01);

  if (seatOpacity > 0.01) {
    const seatT = clamp((p - 0.60) / 0.18, 0, 1);
    const scale = 1.02 + seatT * 0.1;
    const panX = -2.8 + seatT * 5.6;
    const panY = 1.8 - seatT * 3.6;
    seatsPanRig.style.transform = `scale(${scale.toFixed(3)}) translate3d(${panX.toFixed(2)}%, ${panY.toFixed(2)}%, 0)`;
  }

  // ------------------------------------------------------------------------
  // STAGE 4: 3D HINGED BONNET RISES TO EXPOSE TURBO ENGINE BAY!
  // ------------------------------------------------------------------------
  const bonnetIn = smoothstep(0.75, 0.81, p);
  layerBonnet.style.opacity = bonnetIn.toFixed(3);
  layerBonnet.classList.toggle('stage-hidden', bonnetIn <= 0.01);

  if (bonnetIn > 0.01) {
    const liftT = smoothstep(0.80, 0.93, p);

    if (liftT > 0.1 && !state.bonnetSoundPlayed) {
      state.bonnetSoundPlayed = true;
      audioEngine.playBonnetOpen();
    } else if (liftT < 0.03) {
      state.bonnetSoundPlayed = false;
    }

    const hoodDeg = liftT * 88;
    document.getElementById('hud-bonnet-deg').textContent = `${Math.round(hoodDeg)}°`;

    // 3D hinged hood rises upward around its top cowl edge & clears out of view!
    const hoodAlpha = 1 - smoothstep(0.72, 0.98, liftT);
    bonnetHoodLid.style.opacity = hoodAlpha.toFixed(3);
    bonnetHoodLid.style.transform = `perspective(1400px) rotateX(${hoodDeg.toFixed(2)}deg) translateY(${(-liftT * 24).toFixed(2)}%)`;
  }
}

function readDetailScrollProgress() {
  if (state.view !== 'detail' || !scrollTrack) return;
  const rect = scrollTrack.getBoundingClientRect();
  const maxScroll = Math.max(1, scrollTrack.offsetHeight - window.innerHeight);
  state.targetProgress = clamp(-rect.top / maxScroll, 0, 1);
}

// ==========================================================================
// BOOKING PRICING & RESERVATION SUBMISSION
// ==========================================================================
function getBookDays() {
  const p = document.getElementById('book-pickup').value;
  const r = document.getElementById('book-return').value;
  const diff = Math.round((new Date(r).getTime() - new Date(p).getTime()) / (1000 * 60 * 60 * 24));
  return Number.isFinite(diff) && diff > 0 ? Math.min(diff, 30) : 1;
}

function updateBookingPricing() {
  const car = state.activeCar;
  const days = getBookDays();
  const vehicleCost = car.dailyRate * days;
  const driverDaily = state.driveMode === 'chauffeur' ? 800 : 0;
  const driverCost = driverDaily * days;
  const total = vehicleCost + driverCost;

  document.getElementById('summary-car-name').textContent = car.name;
  document.getElementById('summary-car-sub').textContent =
    `${car.seats} · ${state.selectedPaint.name} · ${state.selectedMaterial.label}`;
  document.getElementById('sum-days-label').textContent =
    `Vehicle (${days} ${days === 1 ? 'day' : 'days'} × ${formatINR(car.dailyRate)})`;
  document.getElementById('sum-vehicle-cost').textContent = formatINR(vehicleCost);

  const driverRow = document.getElementById('sum-driver-row');
  driverRow.classList.toggle('hidden', driverCost === 0);
  document.getElementById('sum-driver-cost').textContent = formatINR(driverCost);

  document.getElementById('sum-total').textContent = formatINR(total);
  document.getElementById('btn-confirm-booking').textContent = `Confirm Booking · ${formatINR(total)}`;
}

// ==========================================================================
// MAIN ANIMATION LOOP (Smooth Scroll Damping + Live Turbo Impeller & Audio)
// ==========================================================================
function setDetailThrottle(active) {
  if (active && !audioEngine.running) {
    audioEngine.startEngine();
  }
  state.throttleHeld = active;
  document.getElementById('btn-dyno-rev')?.classList.toggle('is-revving', active);
}

function triggerDetailBov() {
  if (!audioEngine.running) audioEngine.startEngine();
  audioEngine.triggerBov(0.92);
  audioEngine.triggerExhaustPop(0.72);
  turboBayFx.emitBovMist();
}

let lastFrame = performance.now();
function tick(now) {
  const dt = Math.min((now - lastFrame) / 1000, 0.05);
  lastFrame = now;

  if (state.view === 'detail') {
    // 1. Silky scroll damping for mechanical choreography
    state.smoothProgress = damp(state.smoothProgress, state.targetProgress, 10, dt);
    if (Math.abs(state.smoothProgress - state.targetProgress) < 0.0002) {
      state.smoothProgress = state.targetProgress;
    }
    applyStageChoreography(state.smoothProgress);

    // Gently relax manual steering nudge back toward 0 when user isn't dragging
    if (!state.steerDragActive && Math.abs(state.manualSteerOffset) > 0.1) {
      state.manualSteerOffset = damp(state.manualSteerOffset, 0, 2.2, dt);
    }

    // 2. Live Engine & Open-Bonnet Turbo Impeller Dyno Physics
    const car = state.activeCar;
    const isThrottling = state.throttleHeld;

    if (dyno.prevThrottling && !isThrottling && dyno.boostPsi > 4.0) {
      audioEngine.triggerBov(clamp(dyno.boostPsi / car.maxBoostPsi, 0.4, 1));
      audioEngine.triggerExhaustPop(0.72);
      turboBayFx.emitBovMist();
    }
    dyno.prevThrottling = isThrottling;

    const targetRpm = isThrottling ? car.redlineRpm * 0.94 : 850;
    dyno.rpm = damp(dyno.rpm, targetRpm, isThrottling ? 4.8 : 3.2, dt);

    const rpmFrac = clamp((dyno.rpm - 850) / (car.redlineRpm - 850), 0, 1);
    const targetBoost = isThrottling ? -1.5 + Math.pow(rpmFrac, 1.1) * (car.maxBoostPsi + 1.5) : -5.4;
    dyno.boostPsi = damp(dyno.boostPsi, targetBoost, isThrottling ? 3.1 : 7.0, dt);
    const boostNorm = clamp(dyno.boostPsi / car.maxBoostPsi, 0, 1);

    // Subtle realistic engine block tremor on high rev when bonnet is open
    if (state.smoothProgress > 0.74) {
      if (isThrottling || boostNorm > 0.12) {
        const shakeX = Math.sin(now * 0.07) * (1.2 + boostNorm * 2.8);
        const shakeY = Math.cos(now * 0.09) * (0.8 + boostNorm * 1.8);
        bonnetEngineRig.style.transform = `translate3d(${shakeX.toFixed(2)}px, ${shakeY.toFixed(2)}px, 0) scale(1.015)`;
      } else {
        bonnetEngineRig.style.transform = 'none';
      }
      turboBayFx.render(dt, boostNorm);
    }

    if (audioEngine.running) {
      audioEngine.updateTelemetry({
        rpm: dyno.rpm,
        redlineRpm: car.redlineRpm,
        throttle: isThrottling ? 1 : 0,
        boostNorm,
        pitchScale: car.audioPitch,
      });
    }

    dyno.hudTimer += dt;
    if (dyno.hudTimer >= 0.065) {
      dyno.hudTimer = 0;
      document.getElementById('dyno-rpm').textContent = Math.round(dyno.rpm).toLocaleString();
      document.getElementById('dyno-boost').textContent =
        `${dyno.boostPsi >= 0 ? '+' : ''}${dyno.boostPsi.toFixed(1)} PSI`;
    }
  }

  requestAnimationFrame(tick);
}

// ==========================================================================
// EVENT WIRING
// ==========================================================================
function bindEvents() {
  document.getElementById('brand-home-link').addEventListener('click', (e) => {
    e.preventDefault();
    if (state.view === 'detail') goBackToHome();
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  topbarPrimaryBtn.addEventListener('click', () => {
    if (state.view === 'detail') goBackToHome();
    else document.getElementById('fleet-showcase').scrollIntoView({ behavior: 'smooth' });
  });

  // Home & Detail section navigation
  document.querySelectorAll('[data-nav-target], [data-detail-target]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const id = link.dataset.navTarget || link.dataset.detailTarget;
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Direct stage jump buttons (top nav + right vertical rail)
  document.querySelectorAll('[data-stage-jump]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      audioEngine.playClick();
      jumpToStageProgress(Number(btn.dataset.stageJump));
    });
  });

  document.getElementById('btn-scroll-fleet').addEventListener('click', () => {
    document.getElementById('fleet-showcase').scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('btn-quick-sound').addEventListener('click', (e) => {
    audioEngine.ensureContext();
    audioEngine.triggerBov(0.75);
    e.currentTarget.textContent = 'Engine Audio Ready';
    showToast('Turbo & Engine Audio Enabled');
  });

  document.getElementById('hero-featured-trigger').addEventListener('click', () => {
    launchCarToDetail('xuv');
  });

  // Pre-warm BG-removed car sprites & real steering wheel sprite on hover for instant Nitro launch!
  document.addEventListener('pointerenter', (e) => {
    const trigger = e.target.closest?.('[data-launch-car]');
    if (!trigger) return;
    const car = FLEET.find((c) => c.id === trigger.dataset.launchCar);
    if (car) {
      prepareCarSprites(car).catch(() => {});
      prepareSteeringSprite(car.id, car.cockpitImage, car.steeringSpec).catch(() => {});
    }
  }, true);

  // Delegated clicks for car launches & booking cancellations
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-launch-car]');
    if (trigger) {
      launchCarToDetail(trigger.dataset.launchCar);
      return;
    }

    const cancelBtn = e.target.closest('[data-cancel-booking]');
    if (cancelBtn) {
      const code = cancelBtn.dataset.cancelBooking;
      state.bookings = state.bookings.filter((b) => b.code !== code);
      writeBookings(state.bookings);
      renderHomeBookings();
      audioEngine.playClick();
      showToast(`Cancelled booking ${code}`);
    }
  });

  // Category filter tabs
  document.querySelectorAll('.filter-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.filter = tab.dataset.filter;
      document.querySelectorAll('.filter-tab').forEach((t) =>
        t.classList.toggle('is-active', t.dataset.filter === state.filter)
      );
      audioEngine.playClick();
      renderFleetCatalog();
    });
  });

  // Back buttons & Replay Nitro Launch
  document.getElementById('btn-back-fleet').addEventListener('click', goBackToHome);
  document.getElementById('btn-switch-car').addEventListener('click', goBackToHome);
  document.getElementById('btn-receipt-home').addEventListener('click', goBackToHome);
  document.getElementById('btn-replay-launch').addEventListener('click', () => {
    launchCarToDetail(state.activeCar.id);
  });

  // Exterior Paint Swatches
  document.getElementById('detail-paint-swatches').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-paint-id]');
    if (!btn) return;
    const found = PAINT_OPTIONS.find((p) => p.id === btn.dataset.paintId);
    if (!found) return;
    state.selectedPaint = found;
    audioEngine.playClick();
    renderPaintSwatches();
    applyDetailPaint();
  });

  // Interactive Steering Turn Buttons & Drag on Steering Canvas
  document.getElementById('btn-steer-left').addEventListener('click', () => {
    audioEngine.playClick();
    state.manualSteerOffset = clamp(state.manualSteerOffset - 45, -100, 100);
  });
  document.getElementById('btn-steer-right').addEventListener('click', () => {
    audioEngine.playClick();
    state.manualSteerOffset = clamp(state.manualSteerOffset + 45, -100, 100);
  });

  steeringCanvas.addEventListener('pointerdown', (e) => {
    state.steerDragActive = true;
    state.steerDragLastX = e.clientX;
  });
  window.addEventListener('pointermove', (e) => {
    if (!state.steerDragActive) return;
    const dx = e.clientX - state.steerDragLastX;
    state.steerDragLastX = e.clientX;
    state.manualSteerOffset = clamp(state.manualSteerOffset + dx * 0.65, -110, 110);
  });
  window.addEventListener('pointerup', () => {
    state.steerDragActive = false;
  });

  // Seats & Tactile Material Swatches
  document.getElementById('material-swatch-buttons').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-material-id]');
    if (!btn) return;
    const found = MATERIAL_OPTIONS.find((m) => m.id === btn.dataset.materialId);
    if (!found) return;
    state.selectedMaterial = found;
    audioEngine.playClick();
    renderMaterialSwatches();
    applyCabinMaterial();
  });

  // Open-Bonnet Turbo Rev & BOV Controls
  const dynoRevBtn = document.getElementById('btn-dyno-rev');
  dynoRevBtn.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    setDetailThrottle(true);
  });
  dynoRevBtn.addEventListener('pointerup', () => setDetailThrottle(false));
  dynoRevBtn.addEventListener('pointerleave', () => state.throttleHeld && setDetailThrottle(false));
  dynoRevBtn.addEventListener('pointercancel', () => state.throttleHeld && setDetailThrottle(false));
  document.getElementById('btn-dyno-bov').addEventListener('click', triggerDetailBov);

  // Booking Dates & Drive Mode
  document.getElementById('book-pickup').value = getDefaultDate(1);
  document.getElementById('book-return').value = getDefaultDate(4);
  document.getElementById('book-pickup').addEventListener('change', updateBookingPricing);
  document.getElementById('book-return').addEventListener('change', updateBookingPricing);

  document.querySelectorAll('.drive-choice').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.driveMode = btn.dataset.drive;
      document.querySelectorAll('.drive-choice').forEach((b) =>
        b.classList.toggle('is-selected', b.dataset.drive === state.driveMode)
      );
      audioEngine.playClick();
      updateBookingPricing();
    });
  });

  // Booking Form Submission
  const form = document.getElementById('detail-booking-form');
  const receipt = document.getElementById('detail-receipt');
  const errEl = document.getElementById('book-error');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    errEl.classList.add('hidden');

    const name = document.getElementById('book-name').value.trim();
    const phone = document.getElementById('book-phone').value.trim();
    const email = document.getElementById('book-email').value.trim();
    const city = document.getElementById('book-city').value;
    const pickupDate = document.getElementById('book-pickup').value;
    const returnDate = document.getElementById('book-return').value;

    const fail = (msg) => {
      errEl.textContent = msg;
      errEl.classList.remove('hidden');
    };

    if (name.length < 2) return fail('Please enter your full name.');
    if (phone.length < 8) return fail('Please enter a valid mobile number.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail('Please enter a valid email address.');
    if (new Date(returnDate) <= new Date(pickupDate)) {
      return fail('Return date must be at least one day after pickup.');
    }

    const days = getBookDays();
    const total =
      (state.activeCar.dailyRate + (state.driveMode === 'chauffeur' ? 800 : 0)) * days;

    const booking = {
      code: `SFR-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
      carId: state.activeCar.id,
      carName: state.activeCar.name,
      paint: state.selectedPaint.name,
      material: state.selectedMaterial.label,
      driveMode: state.driveMode,
      city,
      pickupDate,
      returnDate,
      days,
      total,
      customerName: name,
    };

    state.bookings = [booking, ...state.bookings];
    writeBookings(state.bookings);

    document.getElementById('rec-code').textContent = `Booking ${booking.code}`;
    document.getElementById('rec-desc').textContent =
      `${booking.carName} (${booking.paint} · ${booking.material}) reserved for ${booking.customerName} in ${booking.city}.`;
    document.getElementById('rec-pickup').textContent = booking.pickupDate;
    document.getElementById('rec-return').textContent = booking.returnDate;
    document.getElementById('rec-total').textContent = formatINR(booking.total);

    form.classList.add('hidden');
    receipt.classList.remove('hidden');
    audioEngine.playClick();
    showToast(`Confirmed ${booking.code} · ${booking.carName}`);
  });

  document.getElementById('btn-receipt-again').addEventListener('click', () => {
    receipt.classList.add('hidden');
    form.classList.remove('hidden');
  });

  // Scroll & Resize listeners
  window.addEventListener(
    'scroll',
    () => {
      updateHomeScrollParallax();
      readDetailScrollProgress();
    },
    { passive: true }
  );

  window.addEventListener('resize', () => {
    resizeSteeringCanvas();
    turboBayFx.resize();
  });
}

// ==========================================================================
// BOOTSTRAP
// ==========================================================================
renderFleetCatalog();
renderHomeBookings();
bindEvents();
// Preload featured XUV cutout & steering sprite silently for instant launch
prepareCarSprites(FLEET[3]).catch(() => {});
prepareSteeringSprite(FLEET[3].id, FLEET[3].cockpitImage, FLEET[3].steeringSpec).catch(() => {});
requestAnimationFrame(tick);
