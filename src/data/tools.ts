import { ToolMeta } from '../types';

export const TOOLS: ToolMeta[] = [
  {
    id: 'chit-fund',
    category: 'finance',
    title: {
      te: 'చీటీ పాట లెక్కల టూల్',
      en: 'Chit Fund Auction Calculator',
    },
    subtitle: {
      te: 'Chit Fund Auction Calculator',
      en: 'చీటీ పాట లెక్కలు',
    },
    description: {
      te: 'పాట మొత్తం, కమిషన్ తీసి సభ్యుడికి వచ్చే డివిడెండ్ మరియు నెలకు కట్టాల్సిన అసలు వాయిదా లెక్క.',
      en: 'Calculate net bidder payout, per-member dividend, foreman commission, and actual monthly installment.',
    },
    categoryLabel: {
      te: 'ఆర్థికం',
      en: 'Finance',
    },
    keywords: ['chit', 'chiti', 'auction', 'dividend', 'foreman', 'installment', 'చీటీ', 'పాట', 'డివిడెండ్', 'వాయిదా', 'ఆర్థికం', 'finance'],
    accentBg: 'bg-emerald-50 dark:bg-emerald-500/15',
    accentText: 'text-emerald-700 dark:text-emerald-300',
    accentRing: 'hover:border-emerald-300 dark:hover:border-emerald-700',
    bentoWide: true,
  },
  {
    id: 'interest-gold',
    category: 'finance',
    title: {
      te: 'గ్రామీణ వడ్డీ & బంగారం లెక్క',
      en: 'Village Interest & Gold Calculator',
    },
    subtitle: {
      te: 'Village Interest & Gold GST',
      en: 'వడ్డీ & బంగారం తరుగు',
    },
    description: {
      te: '₹2 వడ్డీ లెక్క (నెలలు/రోజులతో) మరియు 22K బంగారం తరుగు, మజూరీ, 3% GST తో తుది బిల్లు.',
      en: 'Rupee-per-100 monthly village interest calculator plus accurate 22K gold wastage, making & 3% GST bill.',
    },
    categoryLabel: {
      te: 'ఆర్థికం',
      en: 'Finance',
    },
    keywords: ['interest', 'vaddi', 'rupee', 'gold', 'wastage', 'tharugu', 'gst', 'making', '22k', 'jewellery', 'వడ్డీ', 'బంగారం', 'తరుగు', 'మజూరీ', 'ఆర్థికం', 'finance'],
    accentBg: 'bg-amber-50 dark:bg-amber-500/15',
    accentText: 'text-amber-700 dark:text-amber-300',
    accentRing: 'hover:border-amber-300 dark:hover:border-amber-700',
    bentoWide: true,
  },
  {
    id: 'dairy-bill',
    category: 'agri',
    title: {
      te: 'పాల కేంద్రం బిల్లు లెక్క',
      en: 'Dairy Milk Bill Calculator',
    },
    subtitle: {
      te: 'Dairy Milk Bill & 15-Day Log',
      en: 'పాల బిల్లు & డైరీ లాగ్',
    },
    description: {
      te: 'లీటర్లు, ఫ్యాట్ %, SNF ఆధారంగా పాల ధర లెక్క మరియు 15 రోజుల లాగ్ సేవ్ చేసుకునే సదుపాయం.',
      en: 'Compute milk rate by fat %, total payout, and maintain a saved 15-day morning/evening delivery log.',
    },
    categoryLabel: {
      te: 'వ్యవసాయం',
      en: 'Agri & Rural',
    },
    keywords: ['dairy', 'milk', 'fat', 'snf', 'liter', 'log', 'buffalo', 'cow', 'పాలు', 'పాల', 'కేంద్రం', 'ఫ్యాట్', 'బిల్లు', 'వ్యవసాయం', 'agri'],
    accentBg: 'bg-sky-50 dark:bg-sky-500/15',
    accentText: 'text-sky-700 dark:text-sky-300',
    accentRing: 'hover:border-sky-300 dark:hover:border-sky-700',
  },
  {
    id: 'farm-tractor',
    category: 'agri',
    title: {
      te: 'కూలీలు & ట్రాక్టర్ కిరాయి లెక్క',
      en: 'Farm Labor & Tractor Rent',
    },
    subtitle: {
      te: 'Labor Wages & Tractor Hours',
      en: 'కూలీల వేతనాలు & ట్రాక్టర్',
    },
    description: {
      te: 'మగ/ఆడ కూలీల రోజువారీ వేతన బిల్లు మరియు గంటలు, నిమిషాల ప్రకారం ట్రాక్టర్ కిరాయి లెక్క.',
      en: 'Tally male/female farm labor wages across days, or calculate exact tractor rent by hours and minutes.',
    },
    categoryLabel: {
      te: 'వ్యవసాయం',
      en: 'Agri & Rural',
    },
    keywords: ['farm', 'labor', 'labour', 'kooli', 'tractor', 'rent', 'kirayi', 'hours', 'minutes', 'wages', 'కూలీ', 'కూలీలు', 'ట్రాక్టర్', 'కిరాయి', 'వ్యవసాయం', 'agri'],
    accentBg: 'bg-green-50 dark:bg-green-500/15',
    accentText: 'text-green-700 dark:text-green-300',
    accentRing: 'hover:border-green-300 dark:hover:border-green-700',
  },
  {
    id: 'house-estimator',
    category: 'home',
    title: {
      te: 'ఇంటి నిర్మాణ మెటీరియల్ అంచనా',
      en: 'House Construction Estimator',
    },
    subtitle: {
      te: 'Cement, Sand, Steel & Bricks',
      en: 'సిమెంట్, ఇసుక, స్టీల్ & ఇటుకలు',
    },
    description: {
      te: 'చదరపు అడుగుల ప్రకారం సిమెంట్ బస్తాలు, ఇసుక ట్రాక్టర్లు, స్టీల్, ఇటుకలు మరియు పూర్తి ఖర్చు అంచనా.',
      en: 'Estimate cement bags, sand loads, steel kg, bricks, and total budget by sq.ft and finish quality.',
    },
    categoryLabel: {
      te: 'ఇల్లు & వేడుకలు',
      en: 'Home & Events',
    },
    keywords: ['house', 'construction', 'cement', 'sand', 'steel', 'bricks', 'sqft', 'gajam', 'material', 'cost', 'ఇల్లు', 'ఇంటి', 'నిర్మాణం', 'సిమెంట్', 'ఇసుక', 'స్టీల్', 'ఇటుక', 'మెటీరియల్'],
    accentBg: 'bg-orange-50 dark:bg-orange-500/15',
    accentText: 'text-orange-700 dark:text-orange-300',
    accentRing: 'hover:border-orange-300 dark:hover:border-orange-700',
  },
  {
    id: 'ration-list',
    category: 'home',
    title: {
      te: 'కిరాణా సరుకుల బడ్జెట్ మేకర్',
      en: 'Smart Monthly Ration List',
    },
    subtitle: {
      te: 'Monthly Grocery Budget Maker',
      en: 'నెలవారీ సరుకుల జాబితా',
    },
    description: {
      te: 'బియ్యం, పప్పులు, నూనె వంటి 20+ నిత్యావసర సరుకుల ధరలు, పరిమాణం మార్చి WhatsApp లో జాబితా పంపండి.',
      en: 'Pick Telugu household staples, edit unit prices & quantities, track live budget, and send via WhatsApp.',
    },
    categoryLabel: {
      te: 'ఇల్లు & వేడుకలు',
      en: 'Home & Events',
    },
    keywords: ['ration', 'kirana', 'grocery', 'rice', 'dal', 'oil', 'sugar', 'list', 'budget', 'whatsapp', 'కిరాణా', 'సరుకులు', 'బడ్జెట్', 'బియ్యం', 'పప్పు'],
    accentBg: 'bg-teal-50 dark:bg-teal-500/15',
    accentText: 'text-teal-700 dark:text-teal-300',
    accentRing: 'hover:border-teal-300 dark:hover:border-teal-700',
  },
  {
    id: 'nakshatra-match',
    category: 'home',
    title: {
      te: 'వివాహ నక్షత్ర పొంతన',
      en: 'Quick Telugu Nakshatra Match',
    },
    subtitle: {
      te: 'Ashtakoota 36 Gunas & Tara Balam',
      en: '36 గుణాలు & తారా బలం',
    },
    description: {
      te: 'వధువు మరియు వరుడి 27 నక్షత్రాల ఆధారంగా తక్షణ 36 గుణాల పొంతన మరియు తారా బలం ఫలితం.',
      en: 'Instant marriage compatibility score out of 36 Gunas (Ashtakoota) and Tara Balam for all 27 Nakshatras.',
    },
    categoryLabel: {
      te: 'ఇల్లు & వేడుకలు',
      en: 'Home & Events',
    },
    keywords: ['nakshatra', 'match', 'marriage', 'vivaha', 'ponthana', 'gunas', 'ashtakoota', 'tara', 'balam', 'kundali', 'వివాహ', 'నక్షత్ర', 'పొంతన', 'గుణాలు', 'తారా', 'బలం'],
    accentBg: 'bg-rose-50 dark:bg-rose-500/15',
    accentText: 'text-rose-700 dark:text-rose-300',
    accentRing: 'hover:border-rose-300 dark:hover:border-rose-700',
    bentoWide: true,
  },
  {
    id: 'chadhivimpulu',
    category: 'home',
    title: {
      te: 'శుభకార్యాల చదివింపుల పుస్తకం',
      en: 'Digital Chadhivimpulu Book',
    },
    subtitle: {
      te: 'Digital Event Gift Ledger',
      en: 'డిజిటల్ చదివింపుల రిజిస్టర్',
    },
    description: {
      te: 'పెళ్లి, గృహప్రవేశం వంటి శుభకార్యాల్లో వచ్చిన చదివింపుల వివరాలు మీ ఫోన్ లోనే భద్రంగా నమోదు చేయండి.',
      en: 'Private event gift ledger saved on your phone with instant village search, totals, CSV & WhatsApp export.',
    },
    categoryLabel: {
      te: 'ఇల్లు & వేడుకలు',
      en: 'Home & Events',
    },
    keywords: ['chadhivimpulu', 'cadivimpulu', 'katnam', 'gift', 'ledger', 'book', 'wedding', 'function', 'చదివింపులు', 'పుస్తకం', 'శుభకార్యం', 'పెళ్లి', 'గృహప్రవేశం', 'కట్నం'],
    accentBg: 'bg-indigo-50 dark:bg-indigo-500/15',
    accentText: 'text-indigo-700 dark:text-indigo-300',
    accentRing: 'hover:border-indigo-300 dark:hover:border-indigo-700',
    bentoWide: true,
  },
];

export const CATEGORY_FILTERS = [
  { id: 'all' as const, te: 'అన్నీ', en: 'All' },
  { id: 'finance' as const, te: 'ఆర్థికం', en: 'Finance' },
  { id: 'agri' as const, te: 'వ్యవసాయం', en: 'Agri & Rural' },
  { id: 'home' as const, te: 'ఇల్లు & వేడుకలు', en: 'Home & Events' },
];
