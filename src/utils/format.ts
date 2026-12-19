export function formatINR(value: number, decimals = 0): string {
  const safe = Number.isFinite(value) ? value : 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(safe);
}

export function formatNum(value: number, decimals = 0): string {
  const safe = Number.isFinite(value) ? value : 0;
  return new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(safe);
}

export function formatLakhs(value: number, lang: 'te' | 'en'): string {
  const safe = Number.isFinite(value) ? value : 0;
  if (safe >= 10000000) {
    const cr = (safe / 10000000).toFixed(2);
    return lang === 'te' ? `₹${cr} కోట్లు` : `₹${cr} Cr`;
  }
  if (safe >= 100000) {
    const lk = (safe / 100000).toFixed(2);
    return lang === 'te' ? `₹${lk} లక్షలు` : `₹${lk} Lakhs`;
  }
  return formatINR(safe, 0);
}

export function buildWhatsAppUrl(text: string): string {
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

export function buildAppInviteMessage(url: string): string {
  return [
    `ManaTools (మన టూల్స్) – ప్రతి తెలుగువారి ఫోన్‌లో ఉండాల్సిన 8 ఉచిత టూల్స్!`,
    ``,
    `1. చీటీ పాట లెక్కలు (Chit Fund)`,
    `2. ₹2 గ్రామీణ వడ్డీ & బంగారం GST`,
    `3. పాల కేంద్రం బిల్లు & 15 రోజుల లాగ్`,
    `4. కూలీల వేతనాలు & ట్రాక్టర్ కిరాయి`,
    `5. ఇంటి నిర్మాణ మెటీరియల్ అంచనా`,
    `6. కిరాణా సరుకుల బడ్జెట్ లిస్ట్`,
    `7. వివాహ నక్షత్ర పొంతన (36 గుణాలు)`,
    `8. డిజిటల్ చదివింపుల పుస్తకం`,
    ``,
    `లాగిన్ లేదు, 100% ఉచితం & మీ ఫోన్‌లోనే సేవ్ అవుతుంది!`,
    `Try ManaTools free & save it to your home screen:`,
    url,
  ].join('\n');
}


export function getTodayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getOneYearAgoISO(): string {
  const now = new Date();
  now.setFullYear(now.getFullYear() - 1);
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function loadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function saveStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota/privacy errors
  }
}

export function createId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const el = document.createElement('textarea');
    el.value = text;
    el.style.position = 'fixed';
    el.style.opacity = '0';
    document.body.appendChild(el);
    el.focus();
    el.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(el);
    return ok;
  } catch {
    return false;
  }
}

export function downloadCSV(filename: string, rows: string[][]): void {
  const csv = rows
    .map((row) =>
      row
        .map((cell) => `"${String(cell ?? '').replace(/"/g, '""')}"`)
        .join(',')
    )
    .join('\n');
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
