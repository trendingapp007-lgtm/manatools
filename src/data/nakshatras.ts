export interface NakshatraInfo {
  index: number; // 0..26
  te: string;
  en: string;
  rasi: number; // 0..11 (Mesha=0 .. Meena=11)
  rasiTe: string;
  rasiEn: string;
  gana: 0 | 1 | 2; // 0=Deva, 1=Manushya, 2=Rakshasa
  nadi: 0 | 1 | 2; // 0=Adi, 1=Madhya, 2=Antya
  yoni: number; // 0..13
}

// Yoni: 0=Horse, 1=Elephant, 2=Sheep, 3=Serpent, 4=Dog, 5=Cat, 6=Rat, 7=Cow, 8=Buffalo, 9=Tiger, 10=Deer, 11=Monkey, 12=Mongoose, 13=Lion
export const NAKSHATRAS: NakshatraInfo[] = [
  { index: 0, te: 'అశ్విని', en: 'Ashwini', rasi: 0, rasiTe: 'మేషం', rasiEn: 'Mesha', gana: 0, nadi: 0, yoni: 0 },
  { index: 1, te: 'భరణి', en: 'Bharani', rasi: 0, rasiTe: 'మేషం', rasiEn: 'Mesha', gana: 1, nadi: 1, yoni: 1 },
  { index: 2, te: 'కృత్తిక', en: 'Krittika', rasi: 1, rasiTe: 'వృషభం', rasiEn: 'Vrishabha', gana: 2, nadi: 2, yoni: 2 },
  { index: 3, te: 'రోహిణి', en: 'Rohini', rasi: 1, rasiTe: 'వృషభం', rasiEn: 'Vrishabha', gana: 1, nadi: 2, yoni: 3 },
  { index: 4, te: 'మృగశిర', en: 'Mrigashira', rasi: 1, rasiTe: 'వృషభం', rasiEn: 'Vrishabha', gana: 0, nadi: 1, yoni: 3 },
  { index: 5, te: 'ఆర్ద్ర', en: 'Ardra', rasi: 2, rasiTe: 'మిథునం', rasiEn: 'Mithuna', gana: 1, nadi: 0, yoni: 4 },
  { index: 6, te: 'పునర్వసు', en: 'Punarvasu', rasi: 2, rasiTe: 'మిథునం', rasiEn: 'Mithuna', gana: 0, nadi: 0, yoni: 5 },
  { index: 7, te: 'పుష్యమి', en: 'Pushya', rasi: 3, rasiTe: 'కర్కాటకం', rasiEn: 'Karkataka', gana: 0, nadi: 1, yoni: 2 },
  { index: 8, te: 'ఆశ్లేష', en: 'Ashlesha', rasi: 3, rasiTe: 'కర్కాటకం', rasiEn: 'Karkataka', gana: 2, nadi: 2, yoni: 5 },
  { index: 9, te: 'మఘ', en: 'Magha', rasi: 4, rasiTe: 'సింహం', rasiEn: 'Simha', gana: 2, nadi: 2, yoni: 6 },
  { index: 10, te: 'పుబ్బ (పూర్వ ఫల్గుణి)', en: 'Purva Phalguni', rasi: 4, rasiTe: 'సింహం', rasiEn: 'Simha', gana: 1, nadi: 1, yoni: 6 },
  { index: 11, te: 'ఉత్తర (ఉత్తర ఫల్గుణి)', en: 'Uttara Phalguni', rasi: 5, rasiTe: 'కన్య', rasiEn: 'Kanya', gana: 1, nadi: 0, yoni: 7 },
  { index: 12, te: 'హస్త', en: 'Hasta', rasi: 5, rasiTe: 'కన్య', rasiEn: 'Kanya', gana: 0, nadi: 0, yoni: 8 },
  { index: 13, te: 'చిత్త', en: 'Chitra', rasi: 6, rasiTe: 'తుల', rasiEn: 'Tula', gana: 2, nadi: 1, yoni: 9 },
  { index: 14, te: 'స్వాతి', en: 'Swati', rasi: 6, rasiTe: 'తుల', rasiEn: 'Tula', gana: 0, nadi: 2, yoni: 8 },
  { index: 15, te: 'విశాఖ', en: 'Vishakha', rasi: 6, rasiTe: 'తుల', rasiEn: 'Tula', gana: 2, nadi: 2, yoni: 9 },
  { index: 16, te: 'అనూరాధ', en: 'Anuradha', rasi: 7, rasiTe: 'వృశ్చికం', rasiEn: 'Vrishchika', gana: 0, nadi: 1, yoni: 10 },
  { index: 17, te: 'జ్యేష్ఠ', en: 'Jyeshtha', rasi: 7, rasiTe: 'వృశ్చికం', rasiEn: 'Vrishchika', gana: 2, nadi: 0, yoni: 10 },
  { index: 18, te: 'మూల', en: 'Moola', rasi: 8, rasiTe: 'ధనుస్సు', rasiEn: 'Dhanu', gana: 2, nadi: 0, yoni: 4 },
  { index: 19, te: 'పూర్వాషాఢ', en: 'Purva Ashadha', rasi: 8, rasiTe: 'ధనుస్సు', rasiEn: 'Dhanu', gana: 1, nadi: 1, yoni: 11 },
  { index: 20, te: 'ఉత్తరాషాఢ', en: 'Uttara Ashadha', rasi: 9, rasiTe: 'మకరం', rasiEn: 'Makara', gana: 1, nadi: 2, yoni: 12 },
  { index: 21, te: 'శ్రవణం', en: 'Shravana', rasi: 9, rasiTe: 'మకరం', rasiEn: 'Makara', gana: 0, nadi: 2, yoni: 11 },
  { index: 22, te: 'ధనిష్ఠ', en: 'Dhanishta', rasi: 10, rasiTe: 'కుంభం', rasiEn: 'Kumbha', gana: 2, nadi: 1, yoni: 13 },
  { index: 23, te: 'శతభిషం', en: 'Shatabhisha', rasi: 10, rasiTe: 'కుంభం', rasiEn: 'Kumbha', gana: 2, nadi: 0, yoni: 0 },
  { index: 24, te: 'పూర్వాభాద్ర', en: 'Purva Bhadrapada', rasi: 10, rasiTe: 'కుంభం', rasiEn: 'Kumbha', gana: 1, nadi: 0, yoni: 13 },
  { index: 25, te: 'ఉత్తరాభాద్ర', en: 'Uttara Bhadrapada', rasi: 11, rasiTe: 'మీనం', rasiEn: 'Meena', gana: 1, nadi: 1, yoni: 7 },
  { index: 26, te: 'రేవతి', en: 'Revati', rasi: 11, rasiTe: 'మీనం', rasiEn: 'Meena', gana: 0, nadi: 2, yoni: 1 },
];

// Varna hierarchy by Rasi: Brahmin(3): Cancer, Scorpio, Pisces; Kshatriya(2): Aries, Leo, Sagittarius;
// Vaishya(1): Taurus, Virgo, Capricorn; Shudra(0): Gemini, Libra, Aquarius
const RASI_VARNA = [2, 1, 0, 3, 2, 1, 0, 3, 2, 1, 0, 3];

// Vashya group by Rasi: 0=Chatushpad (Aries,Taurus,Cap), 1=Manav (Gem,Vir,Lib,Sag,Aqu), 2=Jalachar (Can,Pis), 3=Vanachar (Leo), 4=Keeta (Sco)
const RASI_VASHYA = [0, 0, 1, 2, 3, 1, 1, 4, 1, 0, 1, 2];

const VASHYA_MATRIX: number[][] = [
  [2, 1, 1, 0, 1],
  [1, 2, 1.5, 0, 1],
  [1, 1.5, 2, 0.5, 1],
  [0, 0, 0.5, 2, 0],
  [1, 1, 1, 0, 2],
];

// Rasi Lord (0=Sun, 1=Moon, 2=Mars, 3=Mercury, 4=Jupiter, 5=Venus, 6=Saturn)
const RASI_LORD = [2, 5, 3, 1, 0, 3, 5, 2, 4, 6, 6, 4];

// Natural Planetary Relationship: 2=Friend, 1=Neutral, 0=Enemy
const PLANET_REL: number[][] = [
  // Sun, Moon, Mars, Merc, Jup, Ven, Sat
  [2, 2, 2, 1, 2, 0, 0], // Sun
  [2, 2, 1, 2, 1, 1, 1], // Moon
  [2, 2, 2, 0, 2, 1, 1], // Mars
  [2, 0, 1, 2, 1, 2, 1], // Mercury
  [2, 2, 2, 0, 2, 0, 1], // Jupiter
  [0, 0, 1, 2, 1, 2, 2], // Venus
  [0, 0, 0, 2, 1, 2, 2], // Saturn
];

// Gana matrix (rows=Bride, cols=Groom): 0=Deva, 1=Manushya, 2=Rakshasa
const GANA_MATRIX: number[][] = [
  [6, 6, 1],
  [5, 6, 0],
  [1, 0, 6],
];

// 14x14 classical Yoni compatibility matrix
const YONI_MATRIX: number[][] = [
  [4, 2, 2, 3, 2, 2, 2, 1, 0, 1, 2, 3, 2, 1], // 0 Horse
  [2, 4, 3, 3, 2, 2, 2, 2, 3, 1, 2, 3, 2, 0], // 1 Elephant
  [2, 3, 4, 2, 1, 2, 1, 3, 3, 1, 2, 0, 3, 1], // 2 Sheep
  [3, 3, 2, 4, 2, 1, 1, 1, 1, 2, 2, 2, 0, 2], // 3 Serpent
  [2, 2, 1, 2, 4, 2, 1, 2, 2, 1, 0, 2, 1, 1], // 4 Dog
  [2, 2, 2, 1, 2, 4, 0, 2, 2, 1, 3, 3, 2, 1], // 5 Cat
  [2, 2, 1, 1, 1, 0, 4, 2, 2, 2, 2, 2, 1, 2], // 6 Rat
  [1, 2, 3, 1, 2, 2, 2, 4, 3, 0, 3, 2, 2, 1], // 7 Cow
  [0, 3, 3, 1, 2, 2, 2, 3, 4, 1, 2, 2, 2, 1], // 8 Buffalo
  [1, 1, 1, 2, 1, 1, 2, 0, 1, 4, 1, 1, 2, 1], // 9 Tiger
  [2, 2, 2, 2, 0, 3, 2, 3, 2, 1, 4, 2, 2, 1], // 10 Deer
  [3, 3, 0, 2, 2, 3, 2, 2, 2, 1, 2, 4, 3, 2], // 11 Monkey
  [2, 2, 3, 0, 1, 2, 1, 2, 2, 2, 2, 3, 4, 2], // 12 Mongoose
  [1, 0, 1, 2, 1, 1, 2, 1, 1, 1, 1, 2, 2, 4], // 13 Lion
];

const TARA_NAMES = [
  { te: 'జన్మ తార', en: 'Janma Tara', good: false },
  { te: 'సంపత్ తార', en: 'Sampat Tara', good: true },
  { te: 'విపత్ తార', en: 'Vipat Tara', good: false },
  { te: 'క్షేమ తార', en: 'Kshema Tara', good: true },
  { te: 'ప్రత్యక్ తార', en: 'Pratyak Tara', good: false },
  { te: 'సాధన తార', en: 'Sadhana Tara', good: true },
  { te: 'నైధన (వధ) తార', en: 'Naidhana Tara', good: false },
  { te: 'మిత్ర తార', en: 'Mitra Tara', good: true },
  { te: 'పరమ మిత్ర తార', en: 'Param Mitra Tara', good: true },
];

export interface KootaItem {
  key: string;
  nameTe: string;
  nameEn: string;
  score: number;
  max: number;
}

export interface MatchResult {
  total: number;
  max: number;
  status: 'good' | 'average' | 'consult';
  taraStatus: 'good' | 'average' | 'consult';
  brideToGroomTara: { te: string; en: string; good: boolean };
  groomToBrideTara: { te: string; en: string; good: boolean };
  kootas: KootaItem[];
  bride: NakshatraInfo;
  groom: NakshatraInfo;
}

export function calculateNakshatraMatch(brideIdx: number, groomIdx: number): MatchResult {
  const bride = NAKSHATRAS[brideIdx] ?? NAKSHATRAS[0];
  const groom = NAKSHATRAS[groomIdx] ?? NAKSHATRAS[0];

  // 1. Varna (1)
  const bVarna = RASI_VARNA[bride.rasi];
  const gVarna = RASI_VARNA[groom.rasi];
  const varna = gVarna >= bVarna ? 1 : 0;

  // 2. Vashya (2)
  const vashya = VASHYA_MATRIX[RASI_VASHYA[bride.rasi]][RASI_VASHYA[groom.rasi]];

  // 3. Tara (3) — Navatara counted both ways
  const bToGCount = ((groom.index - bride.index + 27) % 27) + 1;
  const gToBCount = ((bride.index - groom.index + 27) % 27) + 1;
  const bToGTaraIdx = (bToGCount - 1) % 9;
  const gToBTaraIdx = (gToBCount - 1) % 9;
  const bToGTara = TARA_NAMES[bToGTaraIdx];
  const gToBTara = TARA_NAMES[gToBTaraIdx];
  const tara = (bToGTara.good ? 1.5 : 0) + (gToBTara.good ? 1.5 : 0);

  let taraStatus: 'good' | 'average' | 'consult' = 'consult';
  if (bToGTara.good && gToBTara.good) taraStatus = 'good';
  else if (bToGTara.good || gToBTara.good) taraStatus = 'average';

  // 4. Yoni (4)
  const yoni = YONI_MATRIX[bride.yoni][groom.yoni];

  // 5. Graha Maitri (5)
  const bLord = RASI_LORD[bride.rasi];
  const gLord = RASI_LORD[groom.rasi];
  const rel1 = PLANET_REL[bLord][gLord];
  const rel2 = PLANET_REL[gLord][bLord];
  let maitri = 0;
  if (rel1 === 2 && rel2 === 2) maitri = 5;
  else if ((rel1 === 2 && rel2 === 1) || (rel1 === 1 && rel2 === 2)) maitri = 4;
  else if (rel1 === 1 && rel2 === 1) maitri = 3;
  else if ((rel1 === 2 && rel2 === 0) || (rel1 === 0 && rel2 === 2)) maitri = 1;
  else if ((rel1 === 1 && rel2 === 0) || (rel1 === 0 && rel2 === 1)) maitri = 0.5;
  else maitri = 0;

  // 6. Gana (6)
  const gana = GANA_MATRIX[bride.gana][groom.gana];

  // 7. Bhakoot / Rasi (7)
  const rasiDist = ((groom.rasi - bride.rasi + 12) % 12) + 1;
  // Inauspicious pairs: 2/12, 6/8, 5/9
  const isInauspiciousBhakoot = [2, 5, 6, 8, 9, 12].includes(rasiDist);
  let bhakoot = isInauspiciousBhakoot ? 0 : 7;
  // Classical exception: same lord or mutual friends mitigates some Bhakoot dosha
  if (bhakoot === 0 && bLord === gLord) bhakoot = 7;

  // 8. Nadi (8)
  const nadi = bride.nadi === groom.nadi ? 0 : 8;

  const kootas: KootaItem[] = [
    { key: 'varna', nameTe: 'వర్ణ కూటమి', nameEn: 'Varna', score: varna, max: 1 },
    { key: 'vashya', nameTe: 'వశ్య కూటమి', nameEn: 'Vashya', score: vashya, max: 2 },
    { key: 'tara', nameTe: 'తారా కూటమి', nameEn: 'Tara', score: tara, max: 3 },
    { key: 'yoni', nameTe: 'యోని కూటమి', nameEn: 'Yoni', score: yoni, max: 4 },
    { key: 'maitri', nameTe: 'గ్రహ మైత్రి', nameEn: 'Graha Maitri', score: maitri, max: 5 },
    { key: 'gana', nameTe: 'గణ కూటమి', nameEn: 'Gana', score: gana, max: 6 },
    { key: 'bhakoot', nameTe: 'భకూట (రాశి)', nameEn: 'Bhakoot (Rasi)', score: bhakoot, max: 7 },
    { key: 'nadi', nameTe: 'నాడి కూటమి', nameEn: 'Nadi', score: nadi, max: 8 },
  ];

  const total = Math.round(kootas.reduce((acc, k) => acc + k.score, 0) * 10) / 10;

  let status: 'good' | 'average' | 'consult' = 'consult';
  if (total >= 24) status = 'good';
  else if (total >= 18) status = 'average';

  return {
    total,
    max: 36,
    status,
    taraStatus,
    brideToGroomTara: bToGTara,
    groomToBrideTara: gToBTara,
    kootas,
    bride,
    groom,
  };
}
