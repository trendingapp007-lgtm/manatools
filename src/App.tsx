import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Globe,
  MessageCircle,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import InstallBanner from './components/InstallBanner';
import LegalModal, { LegalTab } from './components/LegalModal';
import { ToolIcon } from './components/ToolIcon';
import ToolModal from './components/ToolModal';
import { CATEGORY_FILTERS, TOOLS } from './data/tools';
import {
  CategoryId,
  ChadhivimpuEntry,
  DairyEntry,
  Lang,
  RationItem,
  ToolId,
  ToolMeta,
} from './types';
import {
  buildAppInviteMessage,
  buildWhatsAppUrl,
  formatINR,
  loadStorage,
  saveStorage,
} from './utils/format';

const LANG_KEY = 'manatools_lang';
const THEME_KEY = 'manatools_theme';
const DAIRY_KEY = 'manatools_dairy_log';
const CHADHIVIMPULU_KEY = 'manatools_chadhivimpulu';
const RATION_KEY = 'manatools_ration_list';

interface SavedSummary {
  dairyCount: number;
  dairyTotal: number;
  chadhCount: number;
  chadhTotal: number;
  rationChecked: number;
  rationTotal: number;
}

function readSavedSummary(): SavedSummary {
  const dairy = loadStorage<DairyEntry[]>(DAIRY_KEY, []);
  const chadh = loadStorage<ChadhivimpuEntry[]>(CHADHIVIMPULU_KEY, []);
  const ration = loadStorage<RationItem[]>(RATION_KEY, []);

  const dairyTotal = Array.isArray(dairy)
    ? dairy.reduce((acc, item) => acc + (Number(item.amount) || 0), 0)
    : 0;
  const chadhTotal = Array.isArray(chadh)
    ? chadh.reduce((acc, item) => acc + (Number(item.amount) || 0), 0)
    : 0;
  const checkedRation = Array.isArray(ration)
    ? ration.filter((item) => item.checked)
    : [];
  const rationTotal = checkedRation.reduce(
    (acc, item) => acc + (Number(item.price) || 0) * (Number(item.qty) || 0),
    0
  );

  return {
    dairyCount: Array.isArray(dairy) ? dairy.length : 0,
    dairyTotal,
    chadhCount: Array.isArray(chadh) ? chadh.length : 0,
    chadhTotal,
    rationChecked: checkedRation.length,
    rationTotal,
  };
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = loadStorage<string>(LANG_KEY, 'te');
    return saved === 'en' ? 'en' : 'te';
  });

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = loadStorage<string>(THEME_KEY, '');
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  const [category, setCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeToolId, setActiveToolId] = useState<ToolId | null>(null);
  const [legalTab, setLegalTab] = useState<LegalTab | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [savedSummary, setSavedSummary] = useState<SavedSummary>(() => readSavedSummary());

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    saveStorage(LANG_KEY, lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    saveStorage(THEME_KEY, darkMode ? 'dark' : 'light');
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const appUrl = useMemo(() => {
    if (typeof window === 'undefined') return '';
    return `${window.location.origin}${window.location.pathname}`;
  }, []);

  const whatsappInviteUrl = useMemo(
    () => buildWhatsAppUrl(buildAppInviteMessage(appUrl)),
    [appUrl]
  );

  useEffect(() => {
    if (!appUrl) return;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = appUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = appUrl;
  }, [appUrl]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        !activeToolId &&
        !legalTab &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA' &&
        document.activeElement?.tagName !== 'SELECT'
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeToolId, legalTab]);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2400);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const refreshSavedSummary = useCallback(() => {
    setSavedSummary(readSavedSummary());
  }, []);

  const handleClearAllData = useCallback(() => {
    try {
      window.localStorage.removeItem(DAIRY_KEY);
      window.localStorage.removeItem(CHADHIVIMPULU_KEY);
      window.localStorage.removeItem(RATION_KEY);
    } catch {
      // Ignore storage errors
    }
    refreshSavedSummary();
    showToast(
      lang === 'te'
        ? 'సేవ్ చేసిన డేటా మొత్తం తొలగించబడింది'
        : 'All saved browser data cleared'
    );
  }, [lang, refreshSavedSummary, showToast]);

  const filteredTools = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TOOLS.filter((tool) => {
      const matchCategory = category === 'all' || tool.category === category;
      if (!matchCategory) return false;
      if (!q) return true;
      const haystack = [
        tool.title.te,
        tool.title.en,
        tool.subtitle.te,
        tool.subtitle.en,
        tool.description.te,
        tool.description.en,
        tool.categoryLabel.te,
        tool.categoryLabel.en,
        ...tool.keywords,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [category, searchQuery]);

  const activeTool = useMemo(
    () => TOOLS.find((t) => t.id === activeToolId) ?? null,
    [activeToolId]
  );

  const isDefaultBento = category === 'all' && searchQuery.trim() === '';

  const getToolMetaNote = (tool: ToolMeta): string | null => {
    if (tool.id === 'dairy-bill' && savedSummary.dairyCount > 0) {
      return lang === 'te'
        ? `${savedSummary.dairyCount} ఎంట్రీలు సేవ్ · ${formatINR(savedSummary.dairyTotal)}`
        : `${savedSummary.dairyCount} saved · ${formatINR(savedSummary.dairyTotal)}`;
    }
    if (tool.id === 'chadhivimpulu' && savedSummary.chadhCount > 0) {
      return lang === 'te'
        ? `${savedSummary.chadhCount} మంది అతిథులు · ${formatINR(savedSummary.chadhTotal)}`
        : `${savedSummary.chadhCount} guests · ${formatINR(savedSummary.chadhTotal)}`;
    }
    if (tool.id === 'ration-list' && savedSummary.rationChecked > 0) {
      return lang === 'te'
        ? `${savedSummary.rationChecked} సరుకులు · ${formatINR(savedSummary.rationTotal)}`
        : `${savedSummary.rationChecked} selected · ${formatINR(savedSummary.rationTotal)}`;
    }
    return null;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6F8] dark:bg-[#0B1120] text-slate-900 dark:text-slate-100 transition-colors">
      {/* Top Navigation Bar (Clean 3-Zone Contract) */}
      <header className="sticky top-0 z-30 bg-[#F4F6F8]/90 dark:bg-[#0B1120]/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/90">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => {
              setCategory('all');
              setSearchQuery('');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded-md"
          >
            {lang === 'te' ? 'మన టూల్స్' : 'ManaTools'}
          </button>

          {/* Zone 2: Clean Typography Category Navigation (Desktop) */}
          <nav
            aria-label={lang === 'te' ? 'వర్గాలు' : 'Categories'}
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {CATEGORY_FILTERS.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded ${
                    active
                      ? 'text-teal-700 dark:text-teal-300 font-semibold'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {lang === 'te' ? cat.te : cat.en}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-[21px] h-[2px] bg-teal-600 dark:bg-teal-400"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Share on WhatsApp, Language & Theme Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={whatsappInviteUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={
                lang === 'te'
                  ? 'మన టూల్స్ ను WhatsApp లో షేర్ చేయండి'
                  : 'Share ManaTools on WhatsApp'
              }
              className="min-h-[40px] px-3 sm:px-3.5 py-1.5 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0B1120]"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span className="hidden lg:inline">
                {lang === 'te' ? 'WhatsApp లో షేర్' : 'Share on WhatsApp'}
              </span>
              <span className="lg:hidden">
                {lang === 'te' ? 'షేర్' : 'Share'}
              </span>
            </a>

            <button
              type="button"
              onClick={() => setLang((prev) => (prev === 'te' ? 'en' : 'te'))}
              aria-label={lang === 'te' ? 'Switch to English' : 'తెలుగులోకి మార్చండి'}
              className="min-h-[40px] px-2.5 sm:px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
            >
              <Globe className="w-4 h-4 text-teal-600 dark:text-teal-400" />
              <span>{lang === 'te' ? 'EN' : 'తెలుగు'}</span>
            </button>

            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label={
                darkMode
                  ? lang === 'te' ? 'లైట్ మోడ్' : 'Switch to light mode'
                  : lang === 'te' ? 'డార్క్ మోడ్' : 'Switch to dark mode'
              }
              className="min-w-[40px] min-h-[40px] rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 inline-flex items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8 sm:space-y-10">
        {/* Hero & Search Section */}
        <section className="space-y-6">
          <div className="max-w-3xl space-y-3">
            <h1 className="text-[clamp(1.75rem,3.4vw,2.75rem)] font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.18] [text-wrap:balance]">
              {lang === 'te'
                ? 'ప్రతి తెలుగువారి రోజువారీ పనులకు ఉచిత డిజిటల్ నేస్తం'
                : 'Daily Utility Calculators for Every Telugu Household'}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
              {lang === 'te'
                ? 'చీటీ పాట, పాల బిల్లు, ట్రాక్టర్ కిరాయి, ఇంటి నిర్మాణ అంచనా, నక్షత్ర పొంతన, చదివింపుల పుస్తకం మరియు కిరాణా జాబితా — లాగిన్ లేకుండా, మీ ఫోన్‌లోనే భద్రంగా.'
                : '8 fast, private tools for chit funds, village interest, gold GST, dairy billing, farm labor, construction estimates, Nakshatra matching, and event gift ledgers.'}
            </p>
          </div>

          {/* Live Search Bar + Mobile Category Filter */}
          <div className="space-y-3.5">
            <div className="relative max-w-xl">
              <Search className="w-4.5 h-4.5 text-slate-400 dark:text-slate-500 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape' && searchQuery) {
                    setSearchQuery('');
                  }
                }}
                placeholder={
                  lang === 'te'
                    ? 'టూల్ వెతకండి... (ఉదా: చీటీ, పాలు, బంగారం, tractor, ration)'
                    : 'Search tools... (e.g. chit, milk, gold, tractor, ration)'
                }
                aria-label={lang === 'te' ? 'టూల్ వెతకండి' : 'Search tools'}
                className="w-full min-h-[48px] pl-11 pr-11 py-3 rounded-xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 text-sm sm:text-base text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-600 dark:focus:ring-teal-400/30 dark:focus:border-teal-400 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    searchInputRef.current?.focus();
                  }}
                  aria-label={lang === 'te' ? 'సెర్చ్ క్లియర్ చేయండి' : 'Clear search'}
                  className="absolute right-2 top-1/2 -translate-y-1/2 min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Mobile Category Filter Tabs */}
            <div className="flex md:hidden items-center gap-1.5 overflow-x-auto pb-1 -mx-1 px-1">
              {CATEGORY_FILTERS.map((cat) => {
                const active = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={`min-h-[40px] px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-teal-700 dark:bg-teal-500 text-white dark:text-slate-950'
                        : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {lang === 'te' ? cat.te : cat.en}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile Install App / Save to Home Screen Tip */}
          <InstallBanner lang={lang} onToast={showToast} />
        </section>

        {/* Bento Tools Grid */}
        <section aria-label={lang === 'te' ? 'అన్ని టూల్స్' : 'All Tools'} className="space-y-4">
          <div className="flex items-center justify-between gap-4 border-b border-slate-200/80 dark:border-slate-800/80 pb-3">
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
              {category === 'all'
                ? lang === 'te'
                  ? 'అన్ని టూల్స్'
                  : 'All Utilities'
                : CATEGORY_FILTERS.find((c) => c.id === category)?.[lang]}
              <span className="ml-2 text-slate-400 dark:text-slate-500 font-mono tabular-nums font-normal">
                {filteredTools.length}
              </span>
            </h2>
            {(category !== 'all' || searchQuery.trim() !== '') && (
              <button
                type="button"
                onClick={() => {
                  setCategory('all');
                  setSearchQuery('');
                }}
                className="text-xs font-medium text-teal-700 dark:text-teal-300 hover:underline whitespace-nowrap shrink-0"
              >
                {lang === 'te' ? 'అన్నీ చూపించు' : 'Show all'}
              </button>
            )}
          </div>

          {filteredTools.length === 0 ? (
            <div className="py-16 px-6 text-center rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200/80 dark:border-slate-800 space-y-3">
              <p className="text-base font-semibold text-slate-900 dark:text-white">
                {lang === 'te'
                  ? 'మీ సెర్చ్‌కు సరిపోయే టూల్స్ కనిపించలేదు'
                  : 'No matching tools found'}
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                {lang === 'te'
                  ? 'చీటీ, వడ్డీ, పాలు, ట్రాక్టర్, ఇల్లు, నక్షత్రం లేదా చదివింపులు అని ప్రయత్నించండి.'
                  : 'Try searching for chit, interest, gold, milk, tractor, house, ration, or nakshatra.'}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setCategory('all');
                  }}
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold transition-colors"
                >
                  {lang === 'te' ? 'సెర్చ్ క్లియర్ చేయండి' : 'Clear search'}
                </button>
              </div>
            </div>
          ) : (
            <div
              className={`grid gap-4 sm:gap-5 ${
                isDefaultBento
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                  : 'grid-cols-1 md:grid-cols-2'
              }`}
            >
              {filteredTools.map((tool) => {
                const metaNote = getToolMetaNote(tool);
                const wideSpan = isDefaultBento && tool.bentoWide ? 'sm:col-span-2 lg:col-span-2' : '';

                return (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() => setActiveToolId(tool.id)}
                    className={`group text-left flex flex-col justify-between p-5 sm:p-6 rounded-2xl bg-white dark:bg-[#0F172A] border border-slate-200/90 dark:border-slate-800/90 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0B1120] ${tool.accentRing} ${wideSpan}`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-start justify-between gap-3">
                        <div
                          className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${tool.accentBg} ${tool.accentText}`}
                        >
                          <ToolIcon id={tool.id} className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-medium text-slate-500 dark:text-slate-400 text-right leading-tight">
                          {tool.categoryLabel[lang]}
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight leading-snug group-hover:text-teal-700 dark:group-hover:text-teal-300 transition-colors">
                          {tool.title[lang]}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {tool.subtitle[lang]}
                        </p>
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
                          {tool.description[lang]}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 pt-3.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-3">
                      <span className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums truncate">
                        {metaNote ??
                          (tool.id === 'chit-fund'
                            ? lang === 'te' ? 'డివిడెండ్ & వాయిదా' : 'Dividend & installment'
                            : tool.id === 'interest-gold'
                            ? lang === 'te' ? '₹2 వడ్డీ & 3% GST' : 'Rupee rate & 3% GST'
                            : tool.id === 'dairy-bill'
                            ? lang === 'te' ? '15 రోజుల లాగ్ సేవ్' : '15-day log saved locally'
                            : tool.id === 'farm-tractor'
                            ? lang === 'te' ? 'గంటలు/నిమిషాల లెక్క' : 'Hours & minutes rent'
                            : tool.id === 'house-estimator'
                            ? lang === 'te' ? 'చ.అడుగులు / గజాలు' : 'Sq.ft & Sq. yards'
                            : tool.id === 'ration-list'
                            ? lang === 'te' ? '20+ నిత్యావసర సరుకులు' : '20+ household staples'
                            : tool.id === 'nakshatra-match'
                            ? lang === 'te' ? '36 గుణాలు & తారా బలం' : '36 Gunas & Tara Balam'
                            : lang === 'te' ? 'CSV & WhatsApp ఎగుమతి' : 'CSV & WhatsApp export')}
                      </span>

                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 dark:text-teal-300 whitespace-nowrap shrink-0 group-hover:translate-x-0.5 transition-transform">
                        {lang === 'te' ? 'తెరవండి' : 'Open'}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </section>
      </main>

      {/* Quiet Footer with Prominent WhatsApp Share */}
      <footer className="border-t border-slate-200/80 dark:border-slate-800/80 mt-auto bg-white/50 dark:bg-[#0F172A]/40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-7 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200/70 dark:border-slate-800/70">
            <div className="space-y-1 max-w-lg">
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                {lang === 'te'
                  ? 'మీ కుటుంబం & స్నేహితులకు ఇది ఉపయోగపడుతుందా?'
                  : 'Find these free Telugu tools helpful?'}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {lang === 'te'
                  ? 'చీటీ, పాల బిల్లు, ట్రాక్టర్ కిరాయి & చదివింపుల లెక్కలను మీ WhatsApp గ్రూపుల్లో సులభంగా పంచుకోండి.'
                  : 'Share ManaTools with family and WhatsApp groups so everyone can calculate faster.'}
              </p>
            </div>
            <a
              href={whatsappInviteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[46px] px-5 py-2.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#0B1120]"
            >
              <MessageCircle className="w-4.5 h-4.5 shrink-0" />
              <span>
                {lang === 'te'
                  ? 'మన టూల్స్ ను WhatsApp లో షేర్ చేయండి'
                  : 'Share ManaTools on WhatsApp'}
              </span>
            </a>
          </div>

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                ManaTools (మన టూల్స్)
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {lang === 'te'
                  ? '100% ఉచితం & మీ బ్రౌజర్‌లోనే సేవ్ అవుతుంది'
                  : '100% free & saved privately in your browser'}
              </span>
            </div>

            <nav
              aria-label={lang === 'te' ? 'చట్టపరమైన లింకులు' : 'Legal links'}
              className="flex flex-wrap items-center gap-x-3 gap-y-2"
            >
              <button
                type="button"
                onClick={() => setLegalTab('privacy')}
                className="font-medium text-slate-700 dark:text-slate-300 hover:text-teal-700 dark:hover:text-teal-300 hover:underline transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded"
              >
                {lang === 'te' ? 'గోప్యతా విధానం' : 'Privacy Policy'}
              </button>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
              <button
                type="button"
                onClick={() => setLegalTab('terms')}
                className="font-medium text-slate-700 dark:text-slate-300 hover:text-teal-700 dark:hover:text-teal-300 hover:underline transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded"
              >
                {lang === 'te' ? 'నిబంధనలు & షరతులు' : 'Terms & Conditions'}
              </button>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">·</span>
              <button
                type="button"
                onClick={() => setLegalTab('contact')}
                className="font-medium text-slate-700 dark:text-slate-300 hover:text-teal-700 dark:hover:text-teal-300 hover:underline transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded"
              >
                {lang === 'te' ? 'సంప్రదించండి' : 'Contact Us'}
              </button>
              <span aria-hidden="true" className="hidden sm:inline text-slate-300 dark:text-slate-700">·</span>
              <a
                href="mailto:support@bajibabafashion.online"
                className="text-slate-500 dark:text-slate-400 hover:text-teal-700 dark:hover:text-teal-300 hover:underline transition-colors whitespace-nowrap shrink-0"
              >
                support@bajibabafashion.online
              </a>
            </nav>
          </div>
        </div>
      </footer>

      {/* Active Tool Modal */}
      {activeTool && (
        <ToolModal
          tool={activeTool}
          lang={lang}
          onClose={() => setActiveToolId(null)}
          onToast={showToast}
          onDataChange={refreshSavedSummary}
        />
      )}

      {/* Legal, Privacy Policy, Terms & Contact Modal */}
      {legalTab && (
        <LegalModal
          initialTab={legalTab}
          lang={lang}
          onClose={() => setLegalTab(null)}
          onClearAllData={handleClearAllData}
          onToast={showToast}
        />
      )}

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-medium shadow-lg whitespace-nowrap animate-toast-pop"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
