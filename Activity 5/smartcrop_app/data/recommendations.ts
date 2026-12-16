// Offline disease-management guidance. Delivered with the app so recommendations work
// without any network call (meets the "optional actionable guidance" requirement
// while keeping the app fully offline post-install).
export type Recommendation = { summary: string; actions: string[]; severity: 'ok' | 'watch' | 'act' };

const HEALTHY: Recommendation = {
  severity: 'ok',
  summary: 'No disease detected. The leaf appears healthy.',
  actions: [
    'Maintain current irrigation and fertilization routine.',
    'Continue weekly visual scouting for early symptoms.',
    'Rotate crops seasonally to prevent soil-borne pathogen build-up.',
  ],
};

const GENERIC: Recommendation = {
  severity: 'act',
  summary: 'Disease detected. Remove affected tissue and treat promptly.',
  actions: [
    'Remove and destroy infected leaves (do not compost).',
    'Improve airflow by pruning and widening plant spacing.',
    'Avoid overhead watering; water at the soil line in the morning.',
    'Apply the recommended fungicide or bactericide per label dosage.',
    'Re-inspect in 5–7 days; if it spreads, consult an agricultural extension office.',
  ],
};

const MAP: Record<string, Recommendation> = {
  'apple scab': {
    severity: 'act',
    summary: 'Apple scab is a fungal disease (Venturia inaequalis). Olive-green spots that turn brown and crack.',
    actions: [
      'Rake and destroy fallen leaves to remove overwintering spores.',
      'Apply captan or myclobutanil beginning at green-tip, every 7–10 days through wet spring weather.',
      'Prune to open canopy for faster leaf drying.',
      'Plant resistant cultivars (e.g., Liberty, Enterprise, Pristine) in replanting.',
    ],
  },
  'black rot': {
    severity: 'act',
    summary: 'Black rot (Botryosphaeria obtusa / Guignardia bidwellii). Circular dark spots; fruit mummies.',
    actions: [
      'Remove mummified fruit and cankered wood during dormant pruning.',
      'Spray captan + sulfur beginning at tight cluster.',
      'Maintain balanced nitrogen; excess promotes susceptibility.',
    ],
  },
  'cedar apple rust': {
    severity: 'act',
    summary: 'Cedar-apple rust needs both apple and juniper hosts. Yellow-orange spots on upper leaf.',
    actions: [
      'Remove nearby junipers within 1 km if possible.',
      'Apply myclobutanil at pink bud stage, repeat every 7–10 days through petal fall.',
    ],
  },
  'powdery mildew': {
    severity: 'act',
    summary: 'White powdery coating caused by Podosphaeria / Erysiphe fungi.',
    actions: [
      'Apply sulfur or potassium bicarbonate at first sign.',
      'Improve air circulation; avoid shaded, humid micro-climates.',
      'Remove severely infected leaves.',
    ],
  },
  'common rust': {
    severity: 'act',
    summary: 'Puccinia sorghi rust pustules on both leaf surfaces.',
    actions: [
      'Plant rust-resistant hybrids.',
      'Apply azoxystrobin or propiconazole if rust appears before tasseling.',
    ],
  },
  'northern leaf blight': {
    severity: 'act',
    summary: 'Exserohilum turcicum — long, cigar-shaped gray-green lesions on corn.',
    actions: [
      'Rotate out of corn for one season.',
      'Till residue to speed decomposition.',
      'Fungicide (pyraclostrobin + metconazole) at VT/R1 stage if pressure is high.',
    ],
  },
  'cercospora leaf spot': {
    severity: 'act',
    summary: 'Gray leaf spot — Cercospora zeae-maydis; rectangular tan lesions bounded by veins.',
    actions: [
      'Rotate crops; avoid continuous corn on the same field.',
      'Apply strobilurin/triazole fungicide at VT if conditions are humid.',
    ],
  },
  'bacterial spot': {
    severity: 'act',
    summary: 'Xanthomonas bacteria — small dark water-soaked spots; copper-tolerant strains common.',
    actions: [
      'Use certified disease-free seed and transplants.',
      'Spray copper + mancozeb weekly in wet weather.',
      'Avoid working plants when wet to prevent spread.',
    ],
  },
  'early blight': {
    severity: 'act',
    summary: 'Alternaria solani — concentric \"bull’s-eye\" rings on lower leaves first.',
    actions: [
      'Mulch to prevent soil splash.',
      'Apply chlorothalonil or mancozeb on a 7–10 day schedule.',
      'Stake plants; remove lower infected leaves.',
    ],
  },
  'late blight': {
    severity: 'act',
    summary: 'Phytophthora infestans — highly destructive; water-soaked lesions with white sporulation.',
    actions: [
      'Destroy infected plants immediately; do not compost.',
      'Apply chlorothalonil preventively; use mandipropamid/cymoxanil curatively.',
      'Do not plant tomatoes near potatoes.',
      'Report outbreaks to your local agricultural office — this is a quarantine-level pathogen.',
    ],
  },
  'leaf mold': {
    severity: 'act',
    summary: 'Passalora fulva — pale green to yellow patches on upper leaf, olive mold beneath.',
    actions: [
      'Lower greenhouse humidity below 85%.',
      'Prune lower leaves and increase ventilation.',
      'Apply chlorothalonil or copper-based spray.',
    ],
  },
  'septoria leaf spot': {
    severity: 'act',
    summary: 'Septoria lycopersici — many small circular spots with dark borders and gray centers.',
    actions: [
      'Remove lower leaves; mulch base of plant.',
      'Apply chlorothalonil weekly; rotate with copper.',
    ],
  },
  'spider mites': {
    severity: 'act',
    summary: 'Tetranychus urticae — stippling and fine webbing on undersides.',
    actions: [
      'Spray water on undersides to dislodge mites.',
      'Release predatory mites (Phytoseiulus persimilis) in greenhouses.',
      'Use insecticidal soap or horticultural oil; rotate miticides to prevent resistance.',
    ],
  },
  'target spot': {
    severity: 'act',
    summary: 'Corynespora cassiicola — small brown spots that enlarge into target-like lesions.',
    actions: [
      'Prune and destroy infected foliage.',
      'Apply chlorothalonil or azoxystrobin.',
      'Rotate out of tomato for one season.',
    ],
  },
  'yellow leaf curl virus': {
    severity: 'act',
    summary: 'Tomato Yellow Leaf Curl Virus (TYLCV) — spread by whiteflies.',
    actions: [
      'Control whiteflies with yellow sticky traps and insecticidal soap.',
      'Remove and destroy infected plants.',
      'Use virus-resistant varieties and reflective mulch.',
    ],
  },
  'mosaic virus': {
    severity: 'act',
    summary: 'Tobacco/Tomato Mosaic Virus (TMV/ToMV) — mottled yellow-green leaves.',
    actions: [
      'Remove infected plants; wash hands and tools with soap or diluted bleach.',
      'Do not use tobacco products while handling plants.',
      'Use resistant varieties and virus-free seed.',
    ],
  },
  'haunglongbing': {
    severity: 'act',
    summary: 'Citrus greening — bacterial disease spread by Asian citrus psyllid. Currently incurable.',
    actions: [
      'Remove and destroy infected trees to limit spread.',
      'Control psyllid vectors with approved insecticides.',
      'Report to local plant health authority — quarantine pest in many regions.',
    ],
  },
  'esca': {
    severity: 'act',
    summary: 'Esca (Black Measles) — complex of fungi affecting grape wood and leaves.',
    actions: [
      'Prune during dry weather; seal large cuts with wound sealant.',
      'Remove and burn severely affected vines.',
    ],
  },
  'leaf blight': {
    severity: 'act',
    summary: 'Isariopsis leaf spot on grape — angular brown-black spots.',
    actions: [
      'Improve canopy airflow by leaf-pulling.',
      'Apply copper fungicide early in the season.',
    ],
  },
  'leaf scorch': {
    severity: 'act',
    summary: 'Diplocarpon earlianum on strawberry — small purple spots that enlarge and scorch the leaf.',
    actions: [
      'Renovate strawberry beds after harvest.',
      'Apply captan early in the season.',
    ],
  },
};

export function recommendationFor(label: string): Recommendation {
  if (/healthy/i.test(label)) return HEALTHY;
  const low = label.toLowerCase();
  for (const key of Object.keys(MAP)) if (low.includes(key)) return MAP[key];
  return GENERIC;
}
