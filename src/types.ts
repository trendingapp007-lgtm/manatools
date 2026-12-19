export type Lang = 'te' | 'en';

export type CategoryId = 'all' | 'finance' | 'agri' | 'home';

export type ToolId =
  | 'chit-fund'
  | 'dairy-bill'
  | 'farm-tractor'
  | 'house-estimator'
  | 'nakshatra-match'
  | 'chadhivimpulu'
  | 'ration-list'
  | 'interest-gold';

export interface ToolMeta {
  id: ToolId;
  category: Exclude<CategoryId, 'all'>;
  title: { te: string; en: string };
  subtitle: { te: string; en: string };
  description: { te: string; en: string };
  categoryLabel: { te: string; en: string };
  keywords: string[];
  accentBg: string;
  accentText: string;
  accentRing: string;
  bentoWide?: boolean;
}

export interface DairyEntry {
  id: string;
  date: string;
  shift: 'morning' | 'evening';
  animal: 'buffalo' | 'cow';
  liters: number;
  fat: number;
  snf: number;
  ratePerLiter: number;
  amount: number;
}

export interface ChadhivimpuEntry {
  id: string;
  eventName: string;
  guestName: string;
  village: string;
  amount: number;
  relation?: string;
  createdAt: string;
}

export interface RationItem {
  id: string;
  nameTe: string;
  nameEn: string;
  unitTe: string;
  unitEn: string;
  category: 'grains' | 'oils_spices' | 'essentials';
  price: number;
  qty: number;
  checked: boolean;
  isCustom?: boolean;
}

export interface ToolHandleProps {
  lang: Lang;
  onShareTextChange: (text: string) => void;
  onRegisterReset: (fn: () => void) => void;
  onToast: (message: string) => void;
}
