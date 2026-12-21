// Central data manifest for PANCHOLOHA CRAFT
// All imagery references ONLY the 50 original sequential temple frames (optimized copies in /public/frames/).

export const TOTAL_FRAMES = 50

// Full Ultra-HD 1280x720 WebP frames (quality 94, method 6) from untouched original JPGs
export const FRAME_URLS = Array.from({ length: TOTAL_FRAMES }, (_, idx) => {
  const num = String(idx + 1).padStart(3, '0')
  return `/frames/ezgif-frame-${num}.webp`
})

// High-clarity mobile 960x540 WebP frames (quality 92, method 6) for memory-conscious devices
export const MOBILE_FRAME_URLS = Array.from({ length: TOTAL_FRAMES }, (_, idx) => {
  const num = String(idx + 1).padStart(3, '0')
  return `/frames/mobile/ezgif-frame-${num}.webp`
})

export const HERO_CHAPTERS = [
  { start: 0, end: 9, label: 'I · Arunachaleswarar Temple Gopuram' },
  { start: 10, end: 23, label: 'II · Devotees in Sacred Prayer' },
  { start: 24, end: 37, label: 'III · Entering the Granite Mandapam' },
  { start: 38, end: 49, label: 'IV · Divine Nataraja in Golden Light' },
]

export function getHeroChapter(frameIndex) {
  const found = HERO_CHAPTERS.find(
    (ch) => frameIndex >= ch.start && frameIndex <= ch.end
  )
  return found ? found.label : HERO_CHAPTERS[0].label
}

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'sculptures', label: 'Our Sculptures' },
  { id: 'craftsmanship', label: 'Craftsmanship' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
]

export const SACRED_METALS = [
  {
    name: 'Gold',
    tamil: 'Thangam',
    meaning: 'Purity & Radiance',
    gradient: 'radial-gradient(circle at 35% 30%, #fff0b8, #d4a33b 58%, #7d5918)',
  },
  {
    name: 'Silver',
    tamil: 'Velli',
    meaning: 'Serenity & Grace',
    gradient: 'radial-gradient(circle at 35% 30%, #ffffff, #c8c8cc 60%, #6f7078)',
  },
  {
    name: 'Copper',
    tamil: 'Chembu',
    meaning: 'Vital Energy',
    gradient: 'radial-gradient(circle at 35% 30%, #f0b28a, #b8663b 60%, #5c2a12)',
  },
  {
    name: 'Brass',
    tamil: 'Pithalai',
    meaning: 'Sacred Resonance',
    gradient: 'radial-gradient(circle at 35% 30%, #f5df96, #b5923c 60%, #5c4616)',
  },
  {
    name: 'Lead',
    tamil: 'Eeyam',
    meaning: 'Grounded Strength',
    gradient: 'radial-gradient(circle at 35% 30%, #c4c6cc, #72757e 60%, #2f3136)',
  },
]

export const SCULPTURE_CATEGORIES = [
  'All',
  'Shaivite Icons',
  'Temple Deities',
  'Sacred Ensembles',
]

export const SCULPTURES = [
  {
    id: 'nataraja',
    name: 'Nataraja',
    epithet: 'Lord of the Cosmic Dance',
    category: 'Shaivite Icons',
    badge: 'Signature Masterpiece',
    image: '/frames/sculptures/nataraja.webp',
    alt: 'Luminous Panchaloha Nataraja sculpture dancing inside a blazing golden Thiruvachi halo',
    heightRange: '18" – 72"',
    finish: 'Antique Temple Gold Patina',
    description:
      'Captured in eternal Ananda Tandava within the flaming Thiruvachi halo, uniting creation, preservation, and dissolution in museum-grade Chola proportion.',
    specifications: {
      alloy: 'Traditional 5-Metal Aimpon (Copper, Brass, Lead, Silver, Gold)',
      technique: 'Madhuchista Vidhana (Single-Pour Solid Lost-Wax Casting)',
      proportions: 'Uttama Dasa Tala — Shilpa Shastra Compliant',
      leadTime: '10 – 16 Weeks (Hand-chased & Sanctified Finish)',
    },
  },
  {
    id: 'annamalaiyar',
    name: 'Annamalaiyar',
    epithet: 'Arunachaleswarar · Pillar of Sacred Fire',
    category: 'Shaivite Icons',
    badge: 'Temple Heritage',
    image: '/frames/sculptures/annamalaiyar.webp',
    alt: 'Illuminated golden gopuram of Arunachaleswarar Temple under the night sky',
    heightRange: '15" – 54"',
    finish: 'Aged Bronze & Bright Gold Highlights',
    description:
      'Inspired by the timeless majesty of Tiruvannamalai’s Agni Lingam and towering golden gopuram, forged for home sanctums and grand temple consecrations.',
    specifications: {
      alloy: 'Certified Panchaloha Sacred Alloy',
      technique: 'Solid Lost-Wax Core & Fine Hand Engraving',
      proportions: 'Agamic Sanctum Scale',
      leadTime: '8 – 14 Weeks',
    },
  },
  {
    id: 'shiva',
    name: 'Shiva',
    epithet: 'Mahadeva · Supreme Ascetic',
    category: 'Shaivite Icons',
    badge: 'Collector Series',
    image: '/frames/sculptures/shiva.webp',
    alt: 'Close view of the radiant Shiva bronze figure surrounded by golden rays',
    heightRange: '14" – 48"',
    finish: 'Warm Oil-Rubbed Chola Bronze',
    description:
      'Rendered with serene poise and commanding grace—from Chandrashekhara and Somaskanda to Dakshinamurthy—honouring the quiet stillness inside divine power.',
    specifications: {
      alloy: 'Authentic Aimpon Alloy with Trace Gold & Silver',
      technique: 'Single-Piece Lost-Wax Casting',
      proportions: 'Uttama Nava Tala',
      leadTime: '8 – 12 Weeks',
    },
  },
  {
    id: 'parvati',
    name: 'Parvati',
    epithet: 'Unnamulai Amman · Divine Shakti',
    category: 'Temple Deities',
    badge: 'Grace Series',
    image: '/frames/sculptures/parvati.webp',
    alt: 'Golden sanctum doorway framed by carved stone pillars and luminous sculpture',
    heightRange: '12" – 48"',
    finish: 'Satin Antique Gold Finish',
    description:
      'Sculpted in lyrical tribhanga posture with delicate silk drapery folds, karanda makuta crown, and lotus mudra—embodying compassion and cosmic balance.',
    specifications: {
      alloy: 'Traditional 5-Metal Panchaloha',
      technique: 'Precision Beeswax Carving & Manual Chasing',
      proportions: 'Classical Thanjavur Lineage',
      leadTime: '8 – 12 Weeks',
    },
  },
  {
    id: 'ganesha',
    name: 'Ganesha',
    epithet: 'Vinayaka · Remover of Obstacles',
    category: 'Temple Deities',
    badge: 'Auspicious Classic',
    image: '/frames/sculptures/ganesha.webp',
    alt: 'Sacred temple mandapam entrance glowing with incense and warm lamplight',
    heightRange: '9" – 36"',
    finish: 'Deep Temple Patina & Gold Trim',
    description:
      'A revered guardian of new beginnings, sculpted with joyful balance, intricate ornaments, and a lotus pedestal ready for daily archana and heirloom gifting.',
    specifications: {
      alloy: 'Solid Aimpon Alloy',
      technique: 'Lost-Wax Casting with Hand-Burnished Reliefs',
      proportions: 'Shilpa Shastra Pancha Tala',
      leadTime: '6 – 10 Weeks',
    },
  },
  {
    id: 'murugan',
    name: 'Murugan',
    epithet: 'Kartikeya · Lord of Sacred Wisdom',
    category: 'Temple Deities',
    badge: 'Tamil Heritage',
    image: '/frames/sculptures/murugan.webp',
    alt: 'Golden sunbeams streaming across carved temple pillars and brass lamps',
    heightRange: '12" – 48"',
    finish: 'Radiant Antique Gold & Bronze',
    description:
      'Crafted with youthful radiance holding the sacred Vel, flanked optionally by Valli and Deivanai—reflecting the deep devotional artistry of Tamil Nadu.',
    specifications: {
      alloy: 'Traditional 5-Metal Panchaloha',
      technique: 'Hand-Modelled Wax & Fine Jewellery Chasing',
      proportions: 'Agamic Uttama Proportion',
      leadTime: '8 – 12 Weeks',
    },
  },
  {
    id: 'traditional-deities',
    name: 'Traditional Hindu Deities',
    epithet: 'Bespoke Utsava & Sanctum Commissions',
    category: 'Sacred Ensembles',
    badge: 'Custom Commissions',
    image: '/frames/sculptures/deities.webp',
    alt: 'Devotees gathered before the illuminated golden temple sanctum during ritual',
    heightRange: 'Custom Scales',
    finish: 'Curated Patina to Temple Specification',
    description:
      'Bespoke commissions for Lakshmi, Saraswati, Vishnu, Hanuman, Krishna, and full temple utsava murti ensembles created directly in dialogue with sthapatis.',
    specifications: {
      alloy: 'Custom Certified Aimpon Formula',
      technique: 'Bespoke Agamic Consultation & Solid Casting',
      proportions: 'Tailored to Temple Garbhagriha or Private Altar',
      leadTime: '12 – 24 Weeks',
    },
  },
]

export const CRAFT_STAGES = [
  {
    step: '01',
    title: 'Traditional Design',
    sanskrit: 'Shilpa Shastra & Talamana',
    image: '/frames/ezgif-frame-006.webp',
    alt: 'Illuminated Arunachaleswarar Temple gopuram representing classical architectural proportion',
    description:
      'Every sculpture begins in quiet contemplation and mathematical harmony. Master sthapatis measure sacred proportions using palm-leaf ratios (talamana) drawn from centuries-old Agamic scriptures and Chola temple geometry.',
    highlight: 'Palm-leaf proportional drawings & iconographic blessing',
  },
  {
    step: '02',
    title: 'Wax Modelling',
    sanskrit: 'Madhuchista · Sacred Beeswax',
    image: '/frames/ezgif-frame-018.webp',
    alt: 'Devotees raising hands in reverence beneath the towering golden temple facade',
    description:
      'A blend of pure forest beeswax, dammar resin, and sesame oil is warmed and sculpted entirely by hand. Every curl of hair, flame tongue of the Thiruvachi, and serene curve of expression is carved directly into this unique wax figure.',
    highlight: 'One-of-a-kind wax masterwork — never mass-duplicated',
  },
  {
    step: '03',
    title: 'Mould Preparation',
    sanskrit: 'Kaveri Alluvial Clay Layers',
    image: '/frames/ezgif-frame-033.webp',
    alt: 'Ancient granite temple mandapam corridor glowing softly with golden lamps',
    description:
      'The finished wax form is tenderly coated in successive layers of fine silt clay gathered from the Kaveri river basin, bound with rice husk and cotton fibre. Each coat sun-dries slowly, preserving micro-details before the wax is gently melted away.',
    highlight: 'Three distinct mineral clay coats cured under sunlight',
  },
  {
    step: '04',
    title: 'Panchaloha Metal Casting',
    sanskrit: 'Aimpon · The Five-Metal Pour',
    image: '/frames/ezgif-frame-039.webp',
    alt: 'Golden temple sanctum doors opening to reveal the radiant bronze Nataraja',
    description:
      'Gold, silver, copper, brass, and lead are ceremonially combined and liquefied in a glowing furnace. In a single unbroken pour, the molten Aimpon flows into the heated clay mould—forever uniting all five sacred elements into one enduring form.',
    highlight: 'Single unbroken pour under traditional devotional chant',
  },
  {
    step: '05',
    title: 'Finishing & Polishing',
    sanskrit: 'Chasing, Patination & Awakening',
    image: '/frames/ezgif-frame-048.webp',
    alt: 'Finished radiant golden Nataraja sculpture surrounded by glowing oil lamps',
    description:
      'Once cooled, the clay shell is broken open forever, ensuring no two sculptures are identical. Master artisans spend weeks hand-chiselling fine jewellery, engraving sacred folds, and burnishing the bronze to a luminous antique temple gold glow.',
    highlight: 'Weeks of meticulous hand-chasing & heirloom patination',
  },
]

export const GALLERY_CATEGORIES = ['All', 'Temple', 'Devotion', 'Sanctum', 'Nataraja']

export const GALLERY_ITEMS = [
  {
    id: 'g1',
    frame: '/frames/ezgif-frame-001.webp',
    title: 'Awakening Over Arunachala',
    category: 'Temple',
    caption: 'Opening aerial frame (01/50) — Arunachaleswarar Temple gopuram radiant against the midnight sky.',
  },
  {
    id: 'g2',
    frame: '/frames/ezgif-frame-005.webp',
    title: 'Golden Gopuram Ascent',
    category: 'Temple',
    caption: 'Frame 05/50 — Every tier of sculpted temple architecture bathed in warm amber illumination.',
  },
  {
    id: 'g3',
    frame: '/frames/ezgif-frame-010.webp',
    title: 'Sacred Smoke & Floodlight',
    category: 'Temple',
    caption: 'Frame 10/50 — Incense clouds drifting past the monumental South Indian temple tower.',
  },
  {
    id: 'g4',
    frame: '/frames/ezgif-frame-015.webp',
    title: 'Chorus of Raised Hands',
    category: 'Devotion',
    caption: 'Frame 15/50 — Devotees lifting their palms in collective reverence before the golden shrine.',
  },
  {
    id: 'g5',
    frame: '/frames/ezgif-frame-020.webp',
    title: 'Twilight Congregation',
    category: 'Devotion',
    caption: 'Frame 20/50 — Traditional silk sarees and veshtis gathering in unified prayer.',
  },
  {
    id: 'g6',
    frame: '/frames/ezgif-frame-025.webp',
    title: 'Pathway to the Sanctum',
    category: 'Devotion',
    caption: 'Frame 25/50 — Moving gently through the crowd toward the glowing golden doorway.',
  },
  {
    id: 'g7',
    frame: '/frames/ezgif-frame-030.webp',
    title: 'First Glimpse Within',
    category: 'Sanctum',
    caption: 'Frame 30/50 — The silhouette of Nataraja shines through the temple entrance.',
  },
  {
    id: 'g8',
    frame: '/frames/ezgif-frame-034.webp',
    title: 'Pillared Granite Mandapam',
    category: 'Sanctum',
    caption: 'Frame 34/50 — Warm oil-lamp glow meeting sacred incense across carved stone columns.',
  },
  {
    id: 'g9',
    frame: '/frames/ezgif-frame-038.webp',
    title: 'Opening the Sanctum Doors',
    category: 'Sanctum',
    caption: 'Frame 38/50 — Heavy wooden temple doors part to reveal the luminous cosmic dancer.',
  },
  {
    id: 'g10',
    frame: '/frames/ezgif-frame-041.webp',
    title: 'Beams of Divine Gold',
    category: 'Nataraja',
    caption: 'Frame 41/50 — Radiant light rays cascading between hanging brass kuthuvilakku lamps.',
  },
  {
    id: 'g11',
    frame: '/frames/ezgif-frame-045.webp',
    title: 'Ring of Eternal Flame',
    category: 'Nataraja',
    caption: 'Frame 45/50 — The intricate Panchaloha Nataraja gleaming inside the flaming Thiruvachi.',
  },
  {
    id: 'g12',
    frame: '/frames/ezgif-frame-050.webp',
    title: 'Ananda Tandava Finale',
    category: 'Nataraja',
    caption: 'Closing frame (50/50) — The divine climax of devotion, bronze, and golden illumination.',
  },
]
