// Central data manifest for PANCHOLOHA CRAFT
// All imagery references ONLY the 50 original sequential temple frames (optimized copies in /public/frames/).

export const TOTAL_FRAMES = 50;

// Full Ultra-HD 1280x720 WebP frames (quality 94, method 6) from untouched original JPGs
export const FRAME_URLS = Array.from({ length: TOTAL_FRAMES }, (_, idx) => {
  const num = String(idx + 1).padStart(3, "0");
  return `/frames/ezgif-frame-${num}.jpg`;
});

// High-clarity mobile 960x540 WebP frames (quality 92, method 6) for memory-conscious devices
export const MOBILE_FRAME_URLS = Array.from(
  { length: TOTAL_FRAMES },
  (_, idx) => {
    const num = String(idx + 1).padStart(3, "0");
    return `/frames/mobile/ezgif-frame-${num}.jpg`;
  },
);

export const HERO_CHAPTERS = [
  { start: 0, end: 9, label: "I · Arunachaleswarar Temple Gopuram" },
  { start: 10, end: 23, label: "II · Devotees in Sacred Prayer" },
  { start: 24, end: 37, label: "III · Entering the Granite Mandapam" },
  { start: 38, end: 49, label: "IV · Divine Nataraja in Golden Light" },
];

export function getHeroChapter(frameIndex) {
  const found = HERO_CHAPTERS.find(
    (ch) => frameIndex >= ch.start && frameIndex <= ch.end,
  );
  return found ? found.label : HERO_CHAPTERS[0].label;
}

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About Us" },
  { id: "sculptures", label: "Our Sculptures" },
  { id: "craftsmanship", label: "Craftsmanship" },
  { id: "gallery", label: "Gallery" },
  { id: "contact", label: "Contact" },
];

export const SACRED_METALS = [
  {
    name: "Gold",
    tamil: "Thangam",
    meaning: "Purity & Radiance",
    gradient:
      "radial-gradient(circle at 35% 30%, #fff0b8, #d4a33b 58%, #7d5918)",
  },
  {
    name: "Silver",
    tamil: "Velli",
    meaning: "Serenity & Grace",
    gradient:
      "radial-gradient(circle at 35% 30%, #ffffff, #c8c8cc 60%, #6f7078)",
  },
  {
    name: "Copper",
    tamil: "Chembu",
    meaning: "Vital Energy",
    gradient:
      "radial-gradient(circle at 35% 30%, #f0b28a, #b8663b 60%, #5c2a12)",
  },
  {
    name: "Brass",
    tamil: "Pithalai",
    meaning: "Sacred Resonance",
    gradient:
      "radial-gradient(circle at 35% 30%, #f5df96, #b5923c 60%, #5c4616)",
  },
  {
    name: "Lead",
    tamil: "Eeyam",
    meaning: "Grounded Strength",
    gradient:
      "radial-gradient(circle at 35% 30%, #c4c6cc, #72757e 60%, #2f3136)",
  },
];

export const SCULPTURE_CATEGORIES = [
  "All",
  "Shaivite Icons",
  "Temple Deities",
  "Sacred Ensembles",
];

export const SCULPTURES = [
  {
    id: "nataraja",
    name: "Nataraja",
    epithet: "Lord of the Cosmic Dance",
    category: "Shaivite Icons",
    badge: "Signature Masterpiece",
    image: "/frames/sculptures/nataraja.jpg",
    alt: "Luminous Panchaloha Nataraja sculpture dancing inside a blazing golden Thiruvachi halo",
    heightRange: '18" – 72"',
    finish: "Antique Temple Gold Patina",
    description:
      "Captured in eternal Ananda Tandava within the flaming Thiruvachi halo, uniting creation, preservation, and dissolution in museum-grade Chola proportion.",
    specifications: {
      alloy: "Traditional 5-Metal Aimpon (Copper, Brass, Lead, Silver, Gold)",
      technique: "Madhuchista Vidhana (Single-Pour Solid Lost-Wax Casting)",
      proportions: "Uttama Dasa Tala — Shilpa Shastra Compliant",
      leadTime: "10 – 16 Weeks (Hand-chased & Sanctified Finish)",
    },
  },
  {
    id: "aimpon-kodi-chain",
    name: "Aimpon Kodi Chain",
    epithet: "Panchaloha · Heritage Link Craft",
    category: "Aimpon Jewellery",
    badge: "Temple Heritage",
    image: "/frames/insta/image (2).png",
    alt: "Traditional Aimpon Panchaloha chain with interlocking links held in hand",
    lengthRange: '18" – 24"',
    finish: "Warm Gold-Tone Polish",
    description:
      "Handcrafted from traditional Aimpon (Panchaloha) with closely linked South Indian chainwork and an S-hook clasp, made for daily wear and festive styling.",
    specifications: {
      alloy: "Certified Panchaloha Sacred Alloy",
      technique: "Hand-Linked Chainwork & S-Clasp Finish",
      wearStyle: "Everyday & Festive Neckwear",
      leadTime: "3 – 7 Days", // update to match your stock/dispatch window
    },
  },
  {
    id: "aimpon-facet-chain",
    name: "Aimpon Facet Link Chain",
    epithet: "Panchaloha · Bold Flat-Link Craft",
    category: "Aimpon Jewellery",
    badge: "Collector Series",
    image: "/frames/insta/image (3).png",
    alt: "Close view of a broad, facet-linked Aimpon Panchaloha chain held in hand",
    lengthRange: '20" – 26"',
    finish: "Warm Mirror-Polished Aimpon",
    description:
      "Built with wider, faceted interlocking links that catch light cleanly across every turn—balanced for a bolder presence while keeping everyday wearability.",
    specifications: {
      alloy: "Authentic Aimpon Alloy with Trace Gold & Silver",
      technique: "Hand-Fitted Flat Links & Hook Clasp",
      wearStyle: "Statement Daily & Festive Neckwear",
      leadTime: "3 – 7 Days",
    },
  },
  {
    id: "aimpon-mugappu-chain",
    name: "Aimpon Mugappu Chain",
    epithet: "Panchaloha · Elongated Bar & Link",
    category: "Aimpon Jewellery",
    badge: "Grace Series",
    image: "/frames/insta/image (4).png",
    alt: "Close view of an Aimpon Panchaloha chain with alternating elongated bars and small links",
    lengthRange: '18" – 24"',
    finish: "Satin Warm Gold Finish",
    description:
      "Alternating fluted bar segments and tight links create a fluid, refined drape—designed for effortless grace in daily wear, festive sarees, or traditional kurtas.",
    specifications: {
      alloy: "Traditional 5-Metal Panchaloha",
      technique: "Segmented Bar Assembly & Hand Finishing",
      wearStyle: "Refined Daily & Festive Neckwear",
      leadTime: "3 – 7 Days",
    },
  },
  {
    id: "aimpon-murukku-chain",
    name: "Aimpon Murukku Chain",
    epithet: "Panchaloha · Classic Twisted Rope",
    category: "Aimpon Jewellery",
    badge: "Auspicious Classic",
    image: "/frames/insta/image (5).png",
    alt: "Coiled Aimpon Panchaloha murukku rope chain with end-caps and S-hook clasp held in hand",
    lengthRange: '18" – 24"',
    finish: "Rich Warm Gold-Tone Polish",
    description:
      "Woven in a full, spiral murukku rope pattern with capped ends and a secure S-hook clasp—delivering a bold, traditional silhouette ideal for daily wear, sacred rituals, and heirloom gifting.",
    specifications: {
      alloy: "Solid Aimpon Alloy",
      technique: "Tightly Twisted Rope Weave with End-Cap Clasp",
      wearStyle: "Classic Daily, Bridal & Festive Neckwear",
      leadTime: "3 – 7 Days",
    },
  },
  {
    id: "aimpon-double-box-chain",
    name: "Aimpon Classic Kodi Chain",
    epithet: "Panchaloha · Precision Flat-Link Weave",
    category: "Aimpon Jewellery",
    badge: "Tamil Heritage",
    image: "/frames/insta/image (6).png",
    alt: "Close view of a finely linked Aimpon Panchaloha kodi chain with S-hook clasp held in hand",
    lengthRange: '18" – 24"',
    finish: "Bright Mirror Gold-Tone Polish",
    description:
      "Engineered with tightly interlocked, flat-sided links and a traditional S-hook clasp—giving the unmistakable gleam and sturdy drape of heritage South Indian daily-wear gold chains.",
    specifications: {
      alloy: "Traditional 5-Metal Panchaloha",
      technique: "Uniform Interlocking Link Assembly & S-Clasp",
      wearStyle: "Everyday, Office & Temple Wear",
      leadTime: "3 – 7 Days",
    },
  },
  {
    id: "custom-aimpon-chains",
    name: "Custom Aimpon Rope Chain",
    epithet: "Bespoke Lengths & Bridal Orders",
    category: "Custom Orders",
    badge: "Custom Commissions",
    image: "/frames/insta/image (7).png",
    alt: "Coiled Aimpon Panchaloha murukku rope chain with end-caps and S-hook clasp held in hand",
    lengthRange: 'Custom Lengths (16" – 30")',
    finish: "Curated Polish to Customer Specification",
    description:
      "Made-to-order Aimpon (Panchaloha) chains tailored to your preferred length, thickness, and clasp style—crafted for thali kodi, bridal sets, temple offerings, and family heirloom gifting.",
    specifications: {
      alloy: "Custom Certified Aimpon Formula",
      technique: "Hand-Twisted Murukku Weave & Capped S-Clasp",
      wearStyle: "Tailored for Daily, Bridal & Thali Kodi Wear",
      leadTime: "7 – 14 Days",
    },
  },

  {
    id: "aimpon-nataraja-pendant",
    name: "Aimpon Nataraja Pendant Set",
    epithet: "Panchaloha · Cosmic Dance Medallion",
    category: "Aimpon Jewellery",
    badge: "Temple Heritage",
    image: "/frames/insta/image (9).png",
    alt: "Three graduated Aimpon Panchaloha Nataraja pendants framed in flame halos",
    heightRange: "3 Sizes (Mini – Statement)",
    finish: "Warm Rose-Gold & Burnished Aimpon",
    description:
      "Intricately cast Nataraja pendants framed within a beaded flame prabhamandala and finished with a sturdy bail—crafted to pair with Kodi, Murukku, or rope chains.",
    specifications: {
      alloy: "Traditional 5-Metal Panchaloha",
      technique: "Fine Lost-Wax Casting & Hand Relief Chasing",
      proportions: "Chola Nataraja Medallion Scale",
      leadTime: "3 – 7 Days",
    },
  },
  {
    id: "aimpon-nandi-sivan-kaappu",
    name: "Aimpon Nandi Sivan Kaappu",
    epithet: "Panchaloha · Dual Nandi & Shivalingam Kada",
    category: "Aimpon Jewellery",
    badge: "Temple Heritage",
    image: "/frames/insta/image (10).png",
    alt: "Aimpon Panchaloha open cuff kaappu featuring a central Shivalingam flanked by twin Nandi heads",
    sizeRange: '2.4" – 2.8" (Adjustable Open Cuff)',
    finish: "Mirror-Polished Warm Aimpon",
    description:
      "A traditional South Indian open-cuff kaappu featuring a central Shivalingam flanked symmetrically by twin Nandi motifs—cast in solid Aimpon for spiritual devotion and commanding daily wear.",
    specifications: {
      alloy: "Traditional 5-Metal Panchaloha",
      technique: "Solid Lost-Wax Casting & Hand Relief Polishing",
      wearStyle: "Everyday Devotional & Festive Wristwear",
      leadTime: "3 – 7 Days",
    },
  },
  {
    id: "aimpon-murugan-mini-idol",
    name: "Aimpon Murugan Mini Vigraha",
    epithet: "Panchaloha · Pocket Sanctum Murugan",
    category: "Aimpon Sculptures",
    badge: "Tamil Heritage",
    image: "/frames/insta/image (11).png",
    alt: "Miniature Aimpon Panchaloha Murugan idol with Vel and peacock base held in hand",
    heightRange: '2" – 4" (Mini Scale)',
    finish: "Warm Antique Gold-Tone Aimpon",
    description:
      "A compact, finely detailed Murugan vigraha with Vel and peacock pedestal—suited for travel altars, car dashboards, study desks, or auspicious pocket keepsakes.",
    specifications: {
      alloy: "Traditional 5-Metal Panchaloha",
      technique: "Miniature Lost-Wax Casting & Fine Hand Chasing",
      proportions: "Compact Devotional Scale",
      leadTime: "3 – 7 Days",
    },
  },
  {
    id: "aimpon-murugan-trio-set",
    name: "Aimpon Murugan Vigraha Set",
    epithet: "Panchaloha · Graduated Trio with Vel & Peacock",
    category: "Aimpon Sculptures",
    badge: "Tamil Heritage",
    image: "/frames/insta/image (12).png",
    alt: "Set of three graduated Aimpon Panchaloha Murugan idols with Vel and peacock bases held in hand",
    heightRange: '2" – 4.5" (Set of 3 Sizes)',
    finish: "Warm Antique Gold-Tone Aimpon",
    description:
      "A harmonious trio of finely cast Murugan vigrahas featuring the sacred Vel, peacock, and lotus pedestal in graduated sizes—ideal for home altars, festival poojas, and auspicious gifting.",
    specifications: {
      alloy: "Traditional 5-Metal Panchaloha",
      technique: "Solid Lost-Wax Casting & Fine Hand Chasing",
      proportions: "Compact Devotional Trio Scale",
      leadTime: "3 – 7 Days",
    },
  },
  {
    id: "rudraksha-shivalingam-mala",
    name: "Rudraksha Shivalingam Mala",
    epithet: "Sacred Beads · Silver-Capped Temple Pendant",
    category: "Aimpon Jewellery",
    badge: "Temple Heritage",
    image: "/frames/insta/image (13).png",
    alt: "Dark rudraksha bead mala with silver spacer caps and an ornate Shivalingam arch pendant",
    lengthRange: '24" – 30" (With Statement Pendant)',
    finish: "Bright Silver-Tone Polish & Natural Rudraksha",
    description:
      "Natural rudraksha beads hand-strung with polished silver-toned spacer caps, anchored by an intricately carved Shivalingam pendant framed beneath a temple arch with delicate blue and red accents.",
    specifications: {
      alloy: "Silver-Finish Metal Caps & Sacred Pendant",
      technique: "Hand-Strung Beadwork & Fine Arch Casting",
      wearStyle: "Devotional, Temple & Festival Wear",
      leadTime: "3 – 7 Days",
    },
  },
  {
    id: "rudraksha-shiva-family-mala",
    name: "Rudraksha Shiva Family Mala",
    epithet: "Sacred Beads · Silver-Capped Temple Pendant",
    category: "Aimpon Jewellery",
    badge: "Temple Heritage",
    image: "/frames/insta/image (14).png",
    alt: "Brown rudraksha bead mala with wide silver spacer caps and an ornate Shiva-Parvati family pendant with enamel drops",
    lengthRange: '24" – 30" (With Statement Pendant)',
    finish: "Bright Silver-Tone Polish & Natural Rudraksha",
    description:
      "Natural rudraksha beads hand-strung with wide silver-toned spacer caps, anchored by an intricately sculpted pendant of Shiva, Parvati, Ganesha, and Murugan—accented with enamel drop charms and a central ruby-toned stone.",
    specifications: {
      alloy: "Silver-Finish Metal Caps & Sacred Pendant",
      technique: "Hand-Strung Beadwork & Deep Relief Casting",
      wearStyle: "Devotional, Temple & Festival Wear",
      leadTime: "3 – 7 Days",
    },
  },
  {
    id: "aimpon-murugan-thiruvatchi-idol",
    name: "Murugan with Thiruvatchi Arch",
    epithet: "Panchaloha · Vel & Seval Kodi Vigraha",
    category: "Aimpon Sculptures",
    badge: "Temple Heritage",
    image: "/frames/insta/image (15).png",
    alt: "Standing Aimpon Panchaloha Murugan idol holding a Vel and rooster flag beneath an engraved Thiruvatchi arch",
    heightRange: '8" – 12" (Home Sanctum Scale)',
    finish: "Mirror-Polished Golden Aimpon",
    description:
      "A commanding standing Murugan vigraha holding the sacred Vel and Seval Kodi (rooster flag), framed by a finely engraved Thiruvatchi prabhamandala arch topped with a kirtimukha crest—crafted for home pooja rooms and devotional gifting.",
    specifications: {
      alloy: "Traditional 5-Metal Panchaloha",
      technique: "Solid Lost-Wax Casting & Hand-Engraved Arch",
      proportions: "Agamic Sanctum Scale",
      leadTime: "1 – 2 Weeks",
    },
  },
  {
    id: "aimpon-shanmugar-idol",
    name: "Aimpon Shanmugar Vigraha",
    epithet: "Panchaloha · Six-Faced Arumugan on Peacock",
    category: "Aimpon Sculptures",
    badge: "Tamil Heritage",
    image: "/frames/insta/image (16).png",
    alt: "Six-faced Aimpon Panchaloha Shanmugar idol with multiple arms and a sculpted peacock on a lotus pedestal",
    heightRange: '6" – 10" (Home Sanctum Scale)',
    finish: "Mirror-Polished Golden Aimpon",
    description:
      "A finely cast six-faced Shanmugar (Arumugan) vigraha with multiple sacred arms and an intricately detailed peacock vahana atop a lotus pedestal—crafted for home sanctums, Skanda Sashti poojas, and devotional gifting.",
    specifications: {
      alloy: "Traditional 5-Metal Panchaloha",
      technique: "Solid Lost-Wax Casting & Fine Hand Chasing",
      proportions: "Agamic Sanctum Scale",
      leadTime: "1 – 2 Weeks",
    },
  },
  {
    id: "aimpon-andal-idol",
    name: "Aimpon Andal Vigraha",
    epithet: "Panchaloha · Srivilliputhur Nachiyar with Parrot",
    category: "Aimpon Sculptures",
    badge: "Temple Heritage",
    image: "/frames/insta/image (17).png",
    alt: "Standing Aimpon Panchaloha Andal idol with a tilted kondai hair bun and parrot perched on a staff, resting on a lotus pedestal",
    heightRange: '6" – 10" (Home Sanctum Scale)',
    finish: "Mirror-Polished Rose-Gold Aimpon",
    description:
      "A graceful standing Andal (Nachiyar) vigraha sculpted with her iconic tilted kondai, intricate garlands, and a sacred parrot perched in hand atop a tiered lotus pedestal—crafted for home altars, Margazhi poojas, and heirloom gifting.",
    specifications: {
      alloy: "Traditional 5-Metal Panchaloha",
      technique: "Solid Lost-Wax Casting & Fine Hand Chasing",
      proportions: "Classical Vaishnava Sanctum Scale",
      leadTime: "1 – 2 Weeks",
    },
  },
  {
    id: "aimpon-standing-shanmugar-idol",
    name: "Standing Shanmugar Vigraha",
    epithet: "Panchaloha · Six-Faced Arumugan with Vel",
    category: "Aimpon Sculptures",
    badge: "Tamil Heritage",
    image: "/frames/insta/image (18).png",
    alt: "Standing six-faced Aimpon Panchaloha Shanmugar idol with twelve arms holding the sacred Vel on a tiered lotus pedestal",
    heightRange: '6" – 10" (Home Sanctum Scale)',
    finish: "Mirror-Polished Golden Aimpon",
    description:
      "A commanding standing Shanmugar (Arumugan) vigraha with six serene faces and twelve sacred arms bearing the Vel and divine emblems atop a tiered lotus pedestal—crafted for home sanctums, Skanda Sashti poojas, and heirloom gifting.",
    specifications: {
      alloy: "Traditional 5-Metal Panchaloha",
      technique: "Solid Lost-Wax Casting & Fine Hand Chasing",
      proportions: "Agamic Sanctum Scale",
      leadTime: "1 – 2 Weeks",
    },
  },
  {
    id: "rudraksha-sri-chakra-mala",
    name: "Rudraksha Sri Chakra Mala",
    epithet: "Sacred Beads · Enamelled Sri Yantra Pendant",
    category: "Aimpon Jewellery",
    badge: "Temple Heritage",
    image: "/frames/insta/image (19).png",
    alt: "Gold-capped brown rudraksha bead mala with an ornate Sri Chakra pendant featuring red and green enamel lotus petals and stone accents",
    lengthRange: '24" – 30" (With Statement Pendant)',
    finish: "Antique Gold-Tone Polish & Enamel Work",
    description:
      "Natural rudraksha beads hand-strung with carved gold-toned caps, anchored by an intricately detailed Sri Chakra (Sri Yantra) pendant bordered with red and green enamel lotus petals, shimmering stone accents, and a sculpted dome drop—crafted for sacred rituals, temple wear, and heirloom gifting.",
    specifications: {
      alloy: "Traditional 5-Metal Panchaloha / Gold-Tone Finish",
      technique: "Hand-Strung Beadwork, Enamel Inlay & Fine Casting",
      wearStyle: "Devotional, Temple & Festival Wear",
      leadTime: "3 – 7 Days",
    },
  },
  {
  "id": "panchaloha-karuppasamy-idol-86086",
  "name": "Panchaloha Karuppasamy Idol with Aruval & Gada",
  "epithet": "Divine Guardian Deity · Sacred Tamil Heritage",
  "category": "Panchaloha Vigrahas & Idols",
  "badge": "Temple Heritage",
  "image": "/images/img1.jpeg",
  "alt": "Traditional panchaloha metal idol of Lord Karuppasamy standing on a tiered pedestal, holding a raised curved sword (aruval) in his right hand and resting a mace (gada) in his left hand, adorned with royal ornaments and crown",
  "lengthRange": "3.5\" – 5\" Height (Traditional Miniature Vigraha)",
  "finish": "Antique Brass / Polished Panchaloha Gold-Tone Finish",
  "description": "An intricately cast panchaloha idol of Lord Karuppasamy (the revered Tamil guardian deity), depicted in a fierce heroic posture holding a raised aruval (curved warrior sword) in his right hand and a gada (mace) by his side. Rendered with traditional ornamental attire, mustache, warrior crown, and standing firmly on a tiered square pedestal—ideal for home shrines, temple worship, protective altar placement, and sacred gifting.",
  "specifications": {
    "alloy": "Traditional 5-Metal Panchaloha / Antique Gold-Tone Brass",
    "technique": "Lost-Wax Hand Casting, Detailed Chasing & Hand Polishing",
    "wearStyle": "Home Puja Altar, Guardian Deity Worship & Temple Vigraha",
    "leadTime": "3 – 7 Days"
  }
},
{
  "id": "panchaloha-madurai-veeran-idol-img2",
  "name": "Panchaloha Madurai Veeran Idol (Karuppasamy Warrior)",
  "epithet": "Divine Protector · Traditional Tamil Guardian Deity",
  "category": "Aimpon / Panchaloha Idols",
  "badge": "Temple Heritage",
  "image": "/images/img2.jpeg",
  "alt": "Traditional panchaloha metal idol of Lord Madurai Veeran / Karuppasamy standing on an ornamental lotus pedestal, holding an aruval (curved warrior sword) resting on his right shoulder, wearing a sacred garland, traditional dhoti, and carrying a symbolic travel bag / pouch at his waist",
  "lengthRange": "3.5\" – 4.5\" Height (Traditional Miniature Vigraha)",
  "finish": "Antique Gold-Tone Panchaloha Finish",
  "description": "An intricately cast traditional panchaloha idol of Lord Madurai Veeran (the legendary guardian warrior deity / Karuppannasamy), captured carrying his sacred aruval (curved sword) over his right shoulder and holding a traveler's bundle / pouch at his left hip. Depicted with a heroic warrior mustache, sacred garland, protective ornaments, and standing firmly atop a carved lotus-petal base. Handcrafted according to traditional Tamil folk and temple iconography for protection, home shrines, and village deity worship.",
  "specifications": {
    "alloy": "Traditional 5-Metal Panchaloha / Gold-Tone Brass Finish",
    "technique": "Lost-Wax Hand Casting, Traditional Chasing & Hand Polishing",
    "wearStyle": "Home Altar, Guardian Deity Puja & Sacred Temple Heritage",
    "leadTime": "3 – 7 Days"
  }
},
{
  "id": "panchaloha-temple-gopuram-pendant-img3",
  "name": "Panchaloha Sacred Hill Temple Gopuram Pendant",
  "epithet": "3D Miniature Shrine · Sacred Temple Heritage",
  "category": "Aimpon Jewellery",
  "badge": "Temple Heritage",
  "image": "/images/img3.jpeg",
  "alt": "Three-dimensional panchaloha gold-toned pendant framed in a square arch, depicting a conical sacred hill temple with a detailed stepped gopuram tower, miniature deity carvings at the base, and a grooved bail loop at the top",
  "lengthRange": "1.2\" – 1.8\" Height (Statement 3D Pendant)",
  "finish": "Antique Gold-Tone Panchaloha Finish",
  "description": "A finely cast 3D panchaloha pendant modeled as a sacred hilltop shrine inside a minimalist rectangular frame. The conical dome features intricate micro-relief carvings of a towering stepped gopuram flanked by miniature shrine arches and deity figures at the base, finished with a ribbed top bail—crafted for devotional chain wear, temple visits, and heirloom gifting.",
  "specifications": {
    "alloy": "Traditional 5-Metal Panchaloha / Gold-Tone Finish",
    "technique": "Lost-Wax 3D Micro-Casting & Hand Polishing",
    "wearStyle": "Devotional Pendant, Temple & Festival Wear",
    "leadTime": "3 – 7 Days"
  }
},
{
  "id": "panchaloha-shivalingam-nandi-set-img4",
  "name": "Panchaloha Shivalingam with Nandi Set",
  "epithet": "Sacred Shrine Pair · Shaivite Temple Heritage",
  "category": "Aimpon / Panchaloha Idols",
  "badge": "Temple Heritage",
  "image": "/images/img4.jpeg",
  "alt": "Traditional panchaloha metal set featuring an ornate Shivalingam on a carved lotus avudaiyar base beside a seated Nandi bull on a beaded rectangular pedestal",
  "lengthRange": "2.5\" – 4\" Height (Set of 2: Lingam & Nandi)",
  "finish": "Antique Gold-Tone Panchaloha Finish",
  "description": "A sacred panchaloha duo pairing a carved Shivalingam set into a sculpted lotus avudaiyar pedestal with a seated Nandi (sacred bull) adorned with necklaces, bells, and ornamental trappings. Cast with traditional relief motifs for daily abhishekam, home puja altars, temple sanctums, and auspicious gifting.",
  "specifications": {
    "alloy": "Traditional 5-Metal Panchaloha / Gold-Tone Finish",
    "technique": "Lost-Wax Hand Casting, Detailed Chasing & Hand Polishing",
    "wearStyle": "Home Puja Altar, Abhishekam Set & Temple Vigraha",
    "leadTime": "3 – 7 Days"
  }
},
{
  "id": "panchaloha-karuppasamy-idol-img5",
  "name": "Panchaloha Karuppasamy Idol with Aruval & Gada",
  "epithet": "Divine Guardian Deity · Sacred Tamil Heritage",
  "category": "Aimpon / Panchaloha Idols",
  "badge": "Temple Heritage",
  "image": "/images/img5.jpeg",
  "alt": "Traditional panchaloha metal idol of Lord Karuppasamy standing on a tiered square pedestal, holding a raised curved sword (aruval) in his right hand and resting a mace (gada) in his left hand, adorned with warrior ornaments and crown",
  "lengthRange": "3.5\" – 5\" Height (Traditional Miniature Vigraha)",
  "finish": "Antique Gold-Tone Panchaloha Finish",
  "description": "An intricately cast panchaloha idol of Lord Karuppasamy (the revered Tamil guardian deity), depicted in a fierce heroic posture holding a raised aruval (curved warrior sword) in his right hand and a gada (mace) by his side. Rendered with traditional ornamental attire, mustache, warrior crown, and standing firmly on a tiered square pedestal—crafted for home shrines, temple worship, protective altar placement, and sacred gifting.",
  "specifications": {
    "alloy": "Traditional 5-Metal Panchaloha / Antique Gold-Tone Finish",
    "technique": "Lost-Wax Hand Casting, Detailed Chasing & Hand Polishing",
    "wearStyle": "Home Puja Altar, Guardian Deity Worship & Temple Vigraha",
    "leadTime": "3 – 7 Days"
  }
},
{
  "id": "panchaloha-ayyappan-utkutikasana-idol-img6",
  "name": "Panchaloha Lord Ayyappan Idol (Seated on Lotus Pedestal)",
  "epithet": "Dharma Sastha · Sacred Sabarimala Heritage",
  "category": "Aimpon / Panchaloha Idols",
  "badge": "Temple Heritage",
  "image": "/images/img6.jpeg",
  "alt": "Traditional panchaloha metal idol of Lord Ayyappan seated in a meditative royal posture on a lotus-petal pedestal over a carved square base, wearing a sacred thread (poonool), crown, earrings, and holding a yogic staff/mace in his right hand",
  "lengthRange": "3.5\" – 5\" Height (Traditional Miniature Vigraha)",
  "finish": "Antique Gold-Tone Panchaloha Finish",
  "description": "A finely cast panchaloha idol of Lord Ayyappan (Dharma Sastha), seated serenely atop a double-tiered lotus pedestal over a sculpted square base. Crafted with traditional South Indian iconography featuring a conical crown, sacred thread (poonool), necklaces, circular earrings, and holding a ceremonial object in his right hand while displaying a blessing gesture with his left—ideal for home puja altars, Mandala Kalam worship, and sacred gifting.",
  "specifications": {
    "alloy": "Traditional 5-Metal Panchaloha / Gold-Tone Finish",
    "technique": "Lost-Wax Hand Casting, Detailed Chasing & Hand Polishing",
    "wearStyle": "Home Puja Altar, Sabarimala Devotional Worship & Temple Vigraha",
    "leadTime": "3 – 7 Days"
  }
},
{
  "id": "panchaloha-vishwaroopa-pendant-img7",
  "name": "Panchaloha Vishwaroopa Lakshmi Narayana Pendant",
  "epithet": "Multi-Headed Cosmic Form · Sacred Temple Heritage",
  "category": "Aimpon Jewellery",
  "badge": "Temple Heritage",
  "image": "/images/img7.jpeg",
  "alt": "Intricate panchaloha gold-toned pendant depicting the Vishwaroopa cosmic form with tiered rows of multiple heads and radiating arms framing a seated divine couple on a lotus pedestal, topped with a ribbed bail loop",
  "lengthRange": "1.2\" – 1.8\" Height (Statement 3D Pendant)",
  "finish": "Antique Gold-Tone Panchaloha Finish",
  "description": "A finely detailed panchaloha pendant portraying the grand Vishwaroopa form—featuring stacked tiers of multiple heads rising above a seated divine couple on a carved lotus-petal pedestal, encircled by an aura of radiating arms holding sacred attributes. Finished with a grooved top bail loop for devotional chain wear, temple visits, and auspicious gifting.",
  "specifications": {
    "alloy": "Traditional 5-Metal Panchaloha / Gold-Tone Finish",
    "technique": "Lost-Wax 3D Micro-Casting, Fine Chasing & Hand Polishing",
    "wearStyle": "Devotional Pendant, Temple & Festival Wear",
    "leadTime": "3 – 7 Days"
  }
},
{
  "id": "panchaloha-tirupati-balaji-gopuram-idol-img8",
  "name": "Panchaloha Tirupati Balaji Temple Gopuram Idol",
  "epithet": "Miniature Sanctum Shrine · Sacred Tirumala Heritage",
  "category": "Aimpon / Panchaloha Idols",
  "badge": "Temple Heritage",
  "image": "/images/img8.jpeg",
  "alt": "Intricately cast panchaloha miniature Dravidian temple gopuram shrine featuring Lord Venkateswara (Tirupati Balaji) standing inside a recessed central sanctum arch flanked by carved pillars, topped with a multi-tiered tower and row of kalasams on a footed rectangular base",
  "lengthRange": "4\" – 6\" Height (Miniature Temple Shrine)",
  "finish": "Antique Gold-Tone Panchaloha Finish",
  "description": "A finely crafted panchaloha miniature temple shrine modeled after a traditional South Indian Dravidian rajagopuram, enshrining Lord Venkateswara (Tirupati Balaji) within a detailed central arched sanctum. Flanked by sculpted pillars and crowned with ornate tiered storeys, a barrel-vaulted shikhara, and a row of miniature kalasams resting on a beaded, footed rectangular platform—ideal for home puja altars, spiritual decor, and auspicious gifting.",
  "specifications": {
    "alloy": "Traditional 5-Metal Panchaloha / Gold-Tone Finish",
    "technique": "Lost-Wax 3D Hand Casting, Architectural Micro-Detailing & Hand Polishing",
    "wearStyle": "Home Puja Altar, Sanctum Decor & Heirloom Gifting",
    "leadTime": "3 – 7 Days"
  }
},
{
  "id": "panchaloha-tirupati-balaji-gopuram-idol-img9",
  "name": "Panchaloha Tirupati Balaji Temple Gopuram Idol",
  "epithet": "Miniature Sanctum Shrine · Sacred Tirumala Heritage",
  "category": "Aimpon / Panchaloha Idols",
  "badge": "Temple Heritage",
  "image": "/images/img9.jpeg",
  "alt": "Intricately cast panchaloha miniature Dravidian temple gopuram shrine featuring Lord Venkateswara (Tirupati Balaji) standing inside a recessed central sanctum arch flanked by carved pillars, topped with a multi-tiered tower and row of kalasams on a footed rectangular base",
  "lengthRange": "4\" – 6\" Height (Miniature Temple Shrine)",
  "finish": "Antique Gold-Tone Panchaloha Finish",
  "description": "A finely crafted panchaloha miniature temple shrine modeled after a traditional South Indian Dravidian rajagopuram, enshrining Lord Venkateswara (Tirupati Balaji) within a detailed central arched sanctum. Flanked by sculpted pillars and crowned with ornate tiered storeys, a barrel-vaulted shikhara, and a row of miniature kalasams resting on a beaded, footed rectangular platform—ideal for home puja altars, spiritual decor, and auspicious gifting.",
  "specifications": {
    "alloy": "Traditional 5-Metal Panchaloha / Gold-Tone Finish",
    "technique": "Lost-Wax 3D Hand Casting, Architectural Micro-Detailing & Hand Polishing",
    "wearStyle": "Home Puja Altar, Sanctum Decor & Heirloom Gifting",
    "leadTime": "3 – 7 Days"
  }
},
{
  "id": "panchaloha-ayyappan-utkutikasana-idol-img10",
  "name": "Panchaloha Lord Ayyappan Idol (Seated on Lotus Pedestal)",
  "epithet": "Dharma Sastha · Sacred Sabarimala Heritage",
  "category": "Aimpon / Panchaloha Idols",
  "badge": "Temple Heritage",
  "image": "/images/img10.jpeg",
  "alt": "Traditional panchaloha metal idol of Lord Ayyappan seated in a meditative royal posture on a lotus-petal pedestal over a carved square base, wearing a sacred thread (poonool), crown, earrings, and holding a yogic staff/mace in his right hand",
  "lengthRange": "3.5\" – 5\" Height (Traditional Miniature Vigraha)",
  "finish": "Antique Gold-Tone Panchaloha Finish",
  "description": "A finely cast panchaloha idol of Lord Ayyappan (Dharma Sastha), seated serenely atop a double-tiered lotus pedestal over a sculpted square base. Crafted with traditional South Indian iconography featuring a conical crown, sacred thread (poonool), necklaces, circular earrings, and holding a ceremonial object in his right hand while displaying a blessing gesture with his left—ideal for home puja altars, Mandala Kalam worship, and sacred gifting.",
  "specifications": {
    "alloy": "Traditional 5-Metal Panchaloha / Gold-Tone Finish",
    "technique": "Lost-Wax Hand Casting, Detailed Chasing & Hand Polishing",
    "wearStyle": "Home Puja Altar, Sabarimala Devotional Worship & Temple Vigraha",
    "leadTime": "3 – 7 Days"
  }
},
{
  "id": "panchaloha-tirupati-balaji-gopuram-idol-img11",
  "name": "Panchaloha Tirupati Balaji Temple Gopuram Idol",
  "epithet": "Miniature Sanctum Shrine · Sacred Tirumala Heritage",
  "category": "Aimpon / Panchaloha Idols",
  "badge": "Temple Heritage",
  "image": "/images/img11.jpeg",
  "alt": "Intricately cast panchaloha miniature Dravidian temple gopuram shrine featuring Lord Venkateswara (Tirupati Balaji) standing inside a recessed central sanctum arch flanked by carved pillars, topped with a multi-tiered tower and row of kalasams on a footed rectangular base",
  "lengthRange": "4\" – 6\" Height (Miniature Temple Shrine)",
  "finish": "Antique Gold-Tone Panchaloha Finish",
  "description": "A finely crafted panchaloha miniature temple shrine modeled after a traditional South Indian Dravidian rajagopuram, enshrining Lord Venkateswara (Tirupati Balaji) within a detailed central arched sanctum. Flanked by sculpted pillars and crowned with ornate tiered storeys, a barrel-vaulted shikhara, and a row of miniature kalasams resting on a beaded, footed rectangular platform—ideal for home puja altars, spiritual decor, and auspicious gifting.",
  "specifications": {
    "alloy": "Traditional 5-Metal Panchaloha / Gold-Tone Finish",
    "technique": "Lost-Wax 3D Hand Casting, Architectural Micro-Detailing & Hand Polishing",
    "wearStyle": "Home Puja Altar, Sanctum Decor & Heirloom Gifting",
    "leadTime": "3 – 7 Days"
  }
},
{
  "id": "panchaloha-murugan-peacock-arch-pendant-img12",
  "name": "Panchaloha Lord Murugan with Peacock Arch Pendant",
  "epithet": "Vel & Mayil Sanctum · Sacred Tamil Heritage",
  "category": "Aimpon Jewellery",
  "badge": "Temple Heritage",
  "image": "/images/img12.jpeg",
  "alt": "Three-dimensional panchaloha gold-toned pendant featuring Lord Murugan holding a Vel with a peacock behind him, framed inside an ornate prabhavali arch crowned with a Yali motif on a tiered pedestal, topped with a ribbed bail loop",
  "lengthRange": "1.2\" – 1.8\" Height (Statement 3D Pendant)",
  "finish": "Antique Gold-Tone Panchaloha Finish",
  "description": "An intricately cast 3D panchaloha pendant portraying Lord Murugan holding his sacred Vel with his peacock (Mayil) displayed behind him, enshrined inside an ornate temple arch (prabhavali) topped with a traditional Yali crest. Set atop a sculpted stepped pedestal and finished with a ribbed top bail loop—crafted for devotional chain wear, temple visits, and heirloom gifting.",
  "specifications": {
    "alloy": "Traditional 5-Metal Panchaloha / Gold-Tone Finish",
    "technique": "Lost-Wax 3D Micro-Casting, Fine Chasing & Hand Polishing",
    "wearStyle": "Devotional Pendant, Temple & Festival Wear",
    "leadTime": "3 – 7 Days"
  }
},
{
  "id": "panchaloha-vishwaroopa-pendant-img13",
  "name": "Panchaloha Vishwaroopa Lakshmi Narayana Pendant",
  "epithet": "Multi-Headed Cosmic Form · Sacred Temple Heritage",
  "category": "Aimpon Jewellery",
  "badge": "Temple Heritage",
  "image": "/images/img13.jpeg",
  "alt": "Intricate panchaloha gold-toned pendant depicting the Vishwaroopa cosmic form with tiered rows of multiple heads and radiating arms framing a seated divine couple on a lotus pedestal, topped with a ribbed bail loop",
  "lengthRange": "1.2\" – 1.8\" Height (Statement 3D Pendant)",
  "finish": "Antique Gold-Tone Panchaloha Finish",
  "description": "A finely detailed panchaloha pendant portraying the grand Vishwaroopa form—featuring stacked tiers of multiple heads rising above a seated divine couple on a carved lotus-petal pedestal, encircled by an aura of radiating arms holding sacred attributes. Finished with a grooved top bail loop for devotional chain wear, temple visits, and auspicious gifting.",
  "specifications": {
    "alloy": "Traditional 5-Metal Panchaloha / Gold-Tone Finish",
    "technique": "Lost-Wax 3D Micro-Casting, Fine Chasing & Hand Polishing",
    "wearStyle": "Devotional Pendant, Temple & Festival Wear",
    "leadTime": "3 – 7 Days"
  }
},
{
  "id": "panchaloha-shivalingam-nandi-set-img14",
  "name": "Panchaloha Shivalingam with Nandi Set",
  "epithet": "Sacred Shrine Pair · Shaivite Temple Heritage",
  "category": "Aimpon / Panchaloha Idols",
  "badge": "Temple Heritage",
  "image": "/images/img14.jpeg",
  "alt": "Traditional panchaloha metal set featuring an ornate Shivalingam on a carved lotus avudaiyar base beside a seated Nandi bull on a beaded rectangular pedestal",
  "lengthRange": "2.5\" – 4\" Height (Set of 2: Lingam & Nandi)",
  "finish": "Antique Gold-Tone Panchaloha Finish",
  "description": "A sacred panchaloha duo pairing a carved Shivalingam set into a sculpted lotus avudaiyar pedestal with a seated Nandi (sacred bull) adorned with necklaces, bells, and ornamental trappings. Cast with traditional relief motifs for daily abhishekam, home puja altars, temple sanctums, and auspicious gifting.",
  "specifications": {
    "alloy": "Traditional 5-Metal Panchaloha / Gold-Tone Finish",
    "technique": "Lost-Wax Hand Casting, Detailed Chasing & Hand Polishing",
    "wearStyle": "Home Puja Altar, Abhishekam Set & Temple Vigraha",
    "leadTime": "3 – 7 Days"
  }
},
{
  "id": "panchaloha-nataraja-prabhavali-pendant-img15",
  "name": "Panchaloha Lord Nataraja Idol / Pendant",
  "epithet": "Cosmic Dance of Shiva · Chola Temple Heritage",
  "category": "Aimpon / Panchaloha Idols",
  "badge": "Temple Heritage",
  "image": "/images/img15.jpeg",
  "alt": "Intricately cast panchaloha gold-toned Lord Nataraja performing the cosmic dance (Ananda Tandava) within a flaming prabhavali arch ring, standing atop Apasmara on a carved lotus-petal pedestal, featuring dual top suspension loops",
  "lengthRange": "2.5\" – 4\" Height (Pendant / Miniature Vigraha)",
  "finish": "Antique Gold-Tone Panchaloha Finish",
  "description": "A finely crafted panchaloha depiction of Lord Nataraja performing the sacred Ananda Tandava (cosmic dance) surrounded by an ornate ring of fire (prabhavali) crowned with a traditional flame crest. Sculpted with flowing matted locks, four arms holding the damaru and sacred fire, and dancing atop Apasmara on a lotus-petal base, finished with dual top suspension rings for hanging, display, or ceremonial use.",
  "specifications": {
    "alloy": "Traditional 5-Metal Panchaloha / Gold-Tone Finish",
    "technique": "Lost-Wax Hand Casting, Detailed Chasing & Hand Polishing",
    "wearStyle": "Home Puja Altar, Wall/Car Hanging & Sacred Temple Heritage",
    "leadTime": "3 – 7 Days"
  }
},
{
  "id": "panchaloha-temple-gopuram-deity-pendant-img16",
  "name": "Panchaloha Temple Rajagopuram Pendant",
  "epithet": "Stepped Dravidian Tower · Sacred Temple Heritage",
  "category": "Aimpon Jewellery",
  "badge": "Temple Heritage",
  "image": "/images/img16.jpeg",
  "alt": "Three-dimensional panchaloha gold-toned pendant shaped like a multi-tiered Dravidian temple rajagopuram tower, featuring a detailed deity carving (Perumal / Narasimhar) framed within an ornate arched sanctum at the base, topped with a smooth curved bail loop",
  "lengthRange": "1.2\" – 1.8\" Height (Statement 3D Pendant)",
  "finish": "Antique Gold-Tone Panchaloha Finish",
  "description": "A finely cast 3D panchaloha pendant modeled after a traditional South Indian multi-tiered temple rajagopuram. Crafted with intricate horizontal architectural tiers rising above a sculpted arched niche enshrining a deity relief at the base, and finished with a polished curved bail loop—ideal for devotional chain wear, temple visits, and heirloom gifting.",
  "specifications": {
    "alloy": "Traditional 5-Metal Panchaloha / Gold-Tone Finish",
    "technique": "Lost-Wax 3D Micro-Casting, Architectural Detailing & Hand Polishing",
    "wearStyle": "Devotional Pendant, Temple & Festival Wear",
    "leadTime": "3 – 7 Days"
  }
},
{
  "id": "panchaloha-tirupati-balaji-gopuram-idol-img17",
  "name": "Panchaloha Tirupati Balaji Temple Gopuram Idol",
  "epithet": "Miniature Sanctum Shrine · Sacred Tirumala Heritage",
  "category": "Aimpon / Panchaloha Idols",
  "badge": "Temple Heritage",
  "image": "/images/img17.jpeg",
  "alt": "Intricately cast panchaloha miniature Dravidian temple gopuram shrine featuring Lord Venkateswara (Tirupati Balaji) standing inside a recessed central sanctum arch flanked by carved pillars, topped with a multi-tiered tower and row of kalasams on a footed rectangular base",
  "lengthRange": "4\" – 6\" Height (Miniature Temple Shrine)",
  "finish": "Antique Gold-Tone Panchaloha Finish",
  "description": "A finely crafted panchaloha miniature temple shrine modeled after a traditional South Indian Dravidian rajagopuram, enshrining Lord Venkateswara (Tirupati Balaji) within a detailed central arched sanctum. Flanked by sculpted pillars and crowned with ornate tiered storeys, a barrel-vaulted shikhara, and a row of miniature kalasams resting on a beaded, footed rectangular platform—ideal for home puja altars, spiritual decor, and auspicious gifting.",
  "specifications": {
    "alloy": "Traditional 5-Metal Panchaloha / Gold-Tone Finish",
    "technique": "Lost-Wax 3D Hand Casting, Architectural Micro-Detailing & Hand Polishing",
    "wearStyle": "Home Puja Altar, Sanctum Decor & Heirloom Gifting",
    "leadTime": "3 – 7 Days"
  }
},
{
  "id": "panchaloha-vishwaroopa-pendant-img18",
  "name": "Panchaloha Vishwaroopa Lakshmi Narayana Pendant",
  "epithet": "Multi-Headed Cosmic Form · Sacred Temple Heritage",
  "category": "Aimpon Jewellery",
  "badge": "Temple Heritage",
  "image": "/images/img18.jpeg",
  "alt": "Intricate panchaloha gold-toned pendant depicting the Vishwaroopa cosmic form with tiered rows of multiple heads and radiating arms framing a seated divine couple on a lotus pedestal, topped with a ribbed bail loop",
  "lengthRange": "1.2\" – 1.8\" Height (Statement 3D Pendant)",
  "finish": "Antique Gold-Tone Panchaloha Finish",
  "description": "A finely detailed panchaloha pendant portraying the grand Vishwaroopa form—featuring stacked tiers of multiple heads rising above a seated divine couple on a carved lotus-petal pedestal, encircled by an aura of radiating arms holding sacred attributes. Finished with a grooved top bail loop for devotional chain wear, temple visits, and auspicious gifting.",
  "specifications": {
    "alloy": "Traditional 5-Metal Panchaloha / Gold-Tone Finish",
    "technique": "Lost-Wax 3D Micro-Casting, Fine Chasing & Hand Polishing",
    "wearStyle": "Devotional Pendant, Temple & Festival Wear",
    "leadTime": "3 – 7 Days"
  }
},
{
  "id": "panchaloha-ayyappan-arch-pendant-img19",
  "name": "Panchaloha Lord Ayyappan Prabhavali Arch Pendant",
  "epithet": "Dharma Sastha Sanctum · Sacred Sabarimala Heritage",
  "category": "Aimpon Jewellery",
  "badge": "Temple Heritage",
  "image": "/images/img19.jpeg",
  "alt": "Three-dimensional panchaloha gold-toned pendant featuring Lord Ayyappan seated in a meditative yogic posture inside an ornate prabhavali arch crowned with a floral Yali crest on a stepped pedestal, topped with a suspension bail loop",
  "lengthRange": "1.2\" – 1.8\" Height (Statement 3D Pendant)",
  "finish": "Antique Gold-Tone Panchaloha Finish",
  "description": "A finely cast 3D panchaloha pendant portraying Lord Ayyappan (Dharma Sastha) seated in his signature yogic posture within an ornate temple arch (prabhavali) topped with a sculpted floral and Yali crest. Set over a stepped pedestal and finished with a top suspension loop—crafted for devotional chain wear, Sabarimala pilgrimage seasons, and sacred gifting.",
  "specifications": {
    "alloy": "Traditional 5-Metal Panchaloha / Gold-Tone Finish",
    "technique": "Lost-Wax 3D Micro-Casting, Fine Chasing & Hand Polishing",
    "wearStyle": "Devotional Pendant, Temple & Festival Wear",
    "leadTime": "3 – 7 Days"
  }
},
{
  "id": "panchaloha-ayyappan-arch-pendant-img20",
  "name": "Panchaloha Lord Ayyappan Prabhavali Arch Pendant",
  "epithet": "Dharma Sastha Sanctum · Sacred Sabarimala Heritage",
  "category": "Aimpon Jewellery",
  "badge": "Temple Heritage",
  "image": "/images/img20.jpeg",
  "alt": "Three-dimensional panchaloha gold-toned pendant featuring Lord Ayyappan seated in a meditative yogic posture inside an ornate prabhavali arch crowned with a floral Yali crest on a stepped pedestal, topped with a suspension bail loop",
  "lengthRange": "1.2\" – 1.8\" Height (Statement 3D Pendant)",
  "finish": "Antique Gold-Tone Panchaloha Finish",
  "description": "A finely cast 3D panchaloha pendant portraying Lord Ayyappan (Dharma Sastha) seated in his signature yogic posture within an ornate temple arch (prabhavali) topped with a sculpted floral and Yali crest. Set over a stepped pedestal and finished with a top suspension loop—crafted for devotional chain wear, Sabarimala pilgrimage seasons, and sacred gifting.",
  "specifications": {
    "alloy": "Traditional 5-Metal Panchaloha / Gold-Tone Finish",
    "technique": "Lost-Wax 3D Micro-Casting, Fine Chasing & Hand Polishing",
    "wearStyle": "Devotional Pendant, Temple & Festival Wear",
    "leadTime": "3 – 7 Days"
  }
},
{
  "id": "panchaloha-ayyappan-arch-pendant-img22",
  "name": "Panchaloha Lord Ayyappan Prabhavali Arch Pendant",
  "epithet": "Dharma Sastha Sanctum · Sacred Sabarimala Heritage",
  "category": "Aimpon Jewellery",
  "badge": "Temple Heritage",
  "image": "/images/img22.jpeg",
  "alt": "Three-dimensional panchaloha gold-toned pendant featuring Lord Ayyappan seated in a meditative yogic posture inside an ornate prabhavali arch crowned with a floral Yali crest on a stepped pedestal, topped with a suspension bail loop",
  "lengthRange": "1.2\" – 1.8\" Height (Statement 3D Pendant)",
  "finish": "Antique Gold-Tone Panchaloha Finish",
  "description": "A finely cast 3D panchaloha pendant portraying Lord Ayyappan (Dharma Sastha) seated in his signature yogic posture within an ornate temple arch (prabhavali) topped with a sculpted floral and Yali crest. Set over a stepped pedestal and finished with a top suspension loop—crafted for devotional chain wear, Sabarimala pilgrimage seasons, and sacred gifting.",
  "specifications": {
    "alloy": "Traditional 5-Metal Panchaloha / Gold-Tone Finish",
    "technique": "Lost-Wax 3D Micro-Casting, Fine Chasing & Hand Polishing",
    "wearStyle": "Devotional Pendant, Temple & Festival Wear",
    "leadTime": "3 – 7 Days"
  }
},
{
  "id": "panchaloha-naga-deity-bust-idol-img23",
  "name": "Panchaloha Naga Deity Bust Idol with Cobra Hood",
  "epithet": "Sacred Serpent Canopy · South Indian Temple Heritage",
  "category": "Aimpon / Panchaloha Idols",
  "badge": "Temple Heritage",
  "image": "/images/img23.jpeg",
  "alt": "Traditional panchaloha gold-toned deity bust idol framed by lotus petals beneath a multi-hooded cobra canopy, mounted on a footed rectangular pedestal with beaded trim",
  "lengthRange": "3\" – 5\" Height (Tabletop Deity Bust)",
  "finish": "Antique Gold-Tone Panchaloha Finish",
  "description": "A finely cast panchaloha deity bust framed within sculpted lotus petals and sheltered beneath a multi-hooded cobra canopy, resting on a footed rectangular pedestal with beaded trim. Crafted with traditional South Indian temple relief detailing for home puja altars, Naga worship, and auspicious gifting.",
  "specifications": {
    "alloy": "Traditional 5-Metal Panchaloha / Gold-Tone Finish",
    "technique": "Lost-Wax Hand Casting, Detailed Chasing & Hand Polishing",
    "wearStyle": "Home Puja Altar, Naga Worship & Temple Vigraha",
    "leadTime": "3 – 7 Days"
  }
},
{
  "id": "panchaloha-ayyappan-arch-pendant-img24",
  "name": "Panchaloha Lord Ayyappan Prabhavali Arch Pendant",
  "epithet": "Dharma Sastha Sanctum · Sacred Sabarimala Heritage",
  "category": "Aimpon Jewellery",
  "badge": "Temple Heritage",
  "image": "/images/img24.jpeg",
  "alt": "Three-dimensional panchaloha gold-toned pendant featuring Lord Ayyappan seated in a meditative yogic posture inside an ornate prabhavali arch crowned with a floral Yali crest on a stepped pedestal, topped with a suspension bail loop",
  "lengthRange": "1.2\" – 1.8\" Height (Statement 3D Pendant)",
  "finish": "Antique Gold-Tone Panchaloha Finish",
  "description": "A finely cast 3D panchaloha pendant portraying Lord Ayyappan (Dharma Sastha) seated in his signature yogic posture within an ornate temple arch (prabhavali) topped with a sculpted floral and Yali crest. Set over a stepped pedestal and finished with a top suspension loop—crafted for devotional chain wear, Sabarimala pilgrimage seasons, and sacred gifting.",
  "specifications": {
    "alloy": "Traditional 5-Metal Panchaloha / Gold-Tone Finish",
    "technique": "Lost-Wax 3D Micro-Casting, Fine Chasing & Hand Polishing",
    "wearStyle": "Devotional Pendant, Temple & Festival Wear",
    "leadTime": "3 – 7 Days"
  }
},
{
  "id": "panchaloha-pazhani-dhandayuthapani-idol-img25",
  "name": "Panchaloha Lord Murugan (Dhandayuthapani / Pazhani Andavar) Idol",
  "epithet": "Sacred Staff & Bird Crest · Kongu Temple Heritage",
  "category": "Aimpon / Panchaloha Idols",
  "badge": "Temple Heritage",
  "image": "/images/img25.jpeg",
  "alt": "Standing panchaloha gold-toned idol of Lord Murugan as Dhandayuthapani holding a tall staff topped with a perched bird, wearing a traditional turban crown, garlands, and pleated dhoti on a carved lotus and cross-lattice pedestal",
  "lengthRange": "3\" – 5\" Height (Standing Puja Idol)",
  "finish": "Antique Gold-Tone Panchaloha Finish",
  "description": "A finely cast panchaloha standing idol of Lord Murugan depicted in the Dhandayuthapani (Pazhani) tradition, holding a long staff crowned with a perched bird and adorned with ornate garlands, flowing shoulder drapery, and a pleated dhoti. Set on a lotus-petal and cross-lattice pedestal—ideal for home puja altars, devotional shrines, and auspicious gifting.",
  "specifications": {
    "alloy": "Traditional 5-Metal Panchaloha / Gold-Tone Finish",
    "technique": "Lost-Wax Hand Casting, Detailed Chasing & Hand Polishing",
    "wearStyle": "Home Puja Altar, Sanctum Decor & Heirloom Gifting",
    "leadTime": "3 – 7 Days"
  }
},
{
  "id": "panchaloha-durga-lion-idol-img26",
  "name": "Panchaloha Goddess Durga Seated on Lion Idol",
  "epithet": "Shakti Sanctum · South Indian Temple Heritage",
  "category": "Aimpon / Panchaloha Idols",
  "badge": "Temple Heritage",
  "image": "/images/img26.jpeg",
  "alt": "Multi-armed panchaloha gold-toned idol of Goddess Durga seated upon a striding lion on a beaded footed rectangular pedestal, displaying a circular halo, abhaya mudra, trishula, sword, chakra, mace, and bow",
  "lengthRange": "4\" – 6\" Height (Tabletop Puja Idol)",
  "finish": "Antique Gold-Tone Panchaloha Finish",
  "description": "A finely cast panchaloha idol of Goddess Durga seated regally atop her striding lion mount, framed by a sculpted circular halo and holding sacred attributes including the trishula, sword, mace, and bow while extending blessings in abhaya mudra. Resting on a beaded, footed rectangular pedestal—ideal for home puja altars, Navaratri worship, and auspicious gifting.",
  "specifications": {
    "alloy": "Traditional 5-Metal Panchaloha / Gold-Tone Finish",
    "technique": "Lost-Wax Hand Casting, Detailed Chasing & Hand Polishing",
    "wearStyle": "Home Puja Altar, Sanctum Decor & Heirloom Gifting",
    "leadTime": "3 – 7 Days"
  }
},
{
  "id": "panchaloha-murugan-vel-tamil-script-stand-img28",
  "name": "Panchaloha Lord Murugan Vel with Tamil Script Stand",
  "epithet": "Vibhuti, Ruby & Sacred Vel · Tamil Temple Heritage",
  "category": "Aimpon / Panchaloha Idols",
  "badge": "Temple Heritage",
  "image": "/images/img28.jpeg",
  "alt": "Standing panchaloha gold-toned Lord Murugan Vel spear on a lotus-petal base, featuring a leaf-shaped blade inlaid with white vibhuti stripes and a central crimson stone, with an open diamond frame displaying the Tamil letters முருகள் and a central Vel motif",
  "lengthRange": "5\" – 8\" Height (Standing Puja Vel)",
  "finish": "Antique Gold-Tone Panchaloha Finish with Enamel & Stone Accent",
  "description": "A sacred panchaloha standing Vel dedicated to Lord Murugan, featuring a leaf-shaped spearhead inlaid with white vibhuti stripes and a central ruby-toned stone. Around the central shaft sits an ornate open diamond frame incorporating Tamil script lettering and a central Vel emblem, mounted on a sculpted lotus-petal base for home puja altars, Thaipusam devotion, and auspicious gifting.",
  "specifications": {
    "alloy": "Traditional 5-Metal Panchaloha / Gold-Tone Finish with Enamel & Stone Inlay",
    "technique": "Lost-Wax Hand Casting, Openwork Detailing & Hand Polishing",
    "wearStyle": "Home Puja Altar, Sanctum Decor & Heirloom Gifting",
    "leadTime": "3 – 7 Days"
  }
}

];

export const CRAFT_STAGES = [
  {
    step: "01",
    title: "Traditional Design",
    sanskrit: "Shilpa Shastra & Talamana",
    image: "/frames/ezgif-frame-006.jpg",
    alt: "Illuminated Arunachaleswarar Temple gopuram representing classical architectural proportion",
    description:
      "Every sculpture begins in quiet contemplation and mathematical harmony. Master sthapatis measure sacred proportions using palm-leaf ratios (talamana) drawn from centuries-old Agamic scriptures and Chola temple geometry.",
    highlight: "Palm-leaf proportional drawings & iconographic blessing",
  },
  {
    step: "02",
    title: "Wax Modelling",
    sanskrit: "Madhuchista · Sacred Beeswax",
    image: "/frames/ezgif-frame-018.jpg",
    alt: "Devotees raising hands in reverence beneath the towering golden temple facade",
    description:
      "A blend of pure forest beeswax, dammar resin, and sesame oil is warmed and sculpted entirely by hand. Every curl of hair, flame tongue of the Thiruvachi, and serene curve of expression is carved directly into this unique wax figure.",
    highlight: "One-of-a-kind wax masterwork — never mass-duplicated",
  },
  {
    step: "03",
    title: "Mould Preparation",
    sanskrit: "Kaveri Alluvial Clay Layers",
    image: "/frames/ezgif-frame-033.jpg",
    alt: "Ancient granite temple mandapam corridor glowing softly with golden lamps",
    description:
      "The finished wax form is tenderly coated in successive layers of fine silt clay gathered from the Kaveri river basin, bound with rice husk and cotton fibre. Each coat sun-dries slowly, preserving micro-details before the wax is gently melted away.",
    highlight: "Three distinct mineral clay coats cured under sunlight",
  },
  {
    step: "04",
    title: "Panchaloha Metal Casting",
    sanskrit: "Aimpon · The Five-Metal Pour",
    image: "/frames/ezgif-frame-039.jpg",
    alt: "Golden temple sanctum doors opening to reveal the radiant bronze Nataraja",
    description:
      "Gold, silver, copper, brass, and lead are ceremonially combined and liquefied in a glowing furnace. In a single unbroken pour, the molten Aimpon flows into the heated clay mould—forever uniting all five sacred elements into one enduring form.",
    highlight: "Single unbroken pour under traditional devotional chant",
  },
  {
    step: "05",
    title: "Finishing & Polishing",
    sanskrit: "Chasing, Patination & Awakening",
    image: "/frames/ezgif-frame-048.jpg",
    alt: "Finished radiant golden Nataraja sculpture surrounded by glowing oil lamps",
    description:
      "Once cooled, the clay shell is broken open forever, ensuring no two sculptures are identical. Master artisans spend weeks hand-chiselling fine jewellery, engraving sacred folds, and burnishing the bronze to a luminous antique temple gold glow.",
    highlight: "Weeks of meticulous hand-chasing & heirloom patination",
  },
];

export const GALLERY_CATEGORIES = [
  "All",
  "Temple",
  "Devotion",
  "Sanctum",
  "Nataraja",
];

export const GALLERY_ITEMS = [
{
    id: "g1",
    frame: "/frames/insta/image (20).png",
    title: "Rudraksha Shiva Family Mala",
    category: "Aimpon Jewellery",
    caption:
      "Gold-capped rudraksha bead mala anchored by an ornate Shiva-on-Nandi family pendant with Ganesha, Murugan, and a sculpted dome drop.",
  },
 {
    id: "g2",
    frame: "/frames/insta/image (21).png",
    title: "Rudraksha Nataraja Mala",
    category: "Aimpon Jewellery",
    caption:
      "Gold-capped natural rudraksha bead mala anchored by a finely cast Nataraja pendant framed within a flame-rimmed prabhamandala.",
  },
 {
    id: "g3",
    frame: "/frames/insta/image (22).png",
    title: "Enamelled Sri Chakra Rudraksha Mala",
    category: "Aimpon Jewellery",
    caption:
      "Close-up of a gold-capped rudraksha mala featuring an enamelled Sri Chakra pendant, twin side pillars with Nandi motifs, and a sculpted kalash drop.",
  },
 {
    id: "g4",
    frame: "/frames/insta/image (23).png",
    title: "Rudraksha Nataraja Mala — Close-Up",
    category: "Aimpon Jewellery",
    caption:
      "Hand-held detail of a gold-capped rudraksha bead mala linked by dual S-hooks to a finely cast Nataraja pendant in a flame-rimmed prabhamandala.",
  },
  {
    id: "g5",
    frame: "/frames/insta/image (24).png",
    title: "Rudraksha Shiva Family Mala — Close-Up",
    category: "Aimpon Jewellery",
    caption:
      "Hand-held detail of a gold-capped rudraksha mala featuring an ornate arch pendant of Shiva and Parvati on Nandi flanked by Ganesha and Murugan, finished with ruby-toned accents and a sculpted kalash drop.",
  },
  {
    id: "g6",
    frame: "/frames/insta/image (25).png",
    title: "Ananda Natarajar Aimpon Rudraksha Mala",
    category: "Aimpon Jewellery",
    caption:
      "Promotional showcase of the gold-capped Aimpon rudraksha mala featuring an Ananda Natarajar pendant framed within a flame-rimmed prabhamandala.",
  },
 {
    id: "g7",
    frame: "/frames/insta/image (26).png",
    title: "Rishaba Vahana Gowri Shankar Mala",
    category: "Aimpon Jewellery",
    caption:
      "Promotional showcase of the gold-capped rudraksha mala featuring Shiva and Parvati seated on Nandi flanked by Ganesha and Murugan, finished with a sculpted kalash drop.",
  },
 {
    id: "g8",
    frame: "/frames/insta/image (27).png",
    title: "Signature Temple Pendant Collection",
    category: "Aimpon Jewellery",
    caption:
      "Three-panel close-up showcasing the Rishabharudar family arch, Ananda Natarajar in a flame-rimmed prabhamandala, and enamelled Sri Chakra pendants.",
  },
{
    id: "g9",
    frame: "/frames/insta/image (28).png",
    title: "Aimpon Andal Vigraha — Close-Up",
    category: "Aimpon Sculptures",
    caption:
      "Hand-held detail of a standing Aimpon Panchaloha vigraha featuring a finely sculpted parrot perched on the right hand, tall conical crown, and pleated temple drapery.",
  },
 {
    id: "g10",
    frame: "/frames/insta/image (29).png",
    title: "Silver-Finish Nataraja Kalash Pendant",
    category: "Aimpon Jewellery",
    caption:
      "Hand-held workshop close-up of a silver-toned Nataraja pendant framed in a prabhamandala above an intricately engraved kalash dome drop.",
  },
  {
    id: "g11",
    frame: "/frames/ezgif-frame-045.jpg",
    title: "Ring of Eternal Flame",
    category: "Nataraja",
    caption:
      "Frame 45/50 — The intricate Panchaloha Nataraja gleaming inside the flaming Thiruvachi.",
  },
  {
    id: "g12",
    frame: "/frames/ezgif-frame-050.jpg",
    title: "Ananda Tandava Finale",
    category: "Nataraja",
    caption:
      "Closing frame (50/50) — The divine climax of devotion, bronze, and golden illumination.",
  },
];
