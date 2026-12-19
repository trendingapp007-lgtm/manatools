import { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp, Download, Share, Smartphone, X } from 'lucide-react';
import { Lang } from '../types';
import { loadStorage, saveStorage } from '../utils/format';

const DISMISS_KEY = 'manatools_install_dismissed';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

interface InstallBannerProps {
  lang: Lang;
  onToast: (message: string) => void;
}

export default function InstallBanner({ lang, onToast }: InstallBannerProps) {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [dismissed, setDismissed] = useState<boolean>(() =>
    loadStorage<boolean>(DISMISS_KEY, false)
  );
  const [showSteps, setShowSteps] = useState(false);

  useEffect(() => {
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsInstalled(standalone);

    const ua = window.navigator.userAgent.toLowerCase();
    setIsIOS(/iphone|ipad|ipod/.test(ua));

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
      onToast(
        lang === 'te'
          ? 'మన టూల్స్ మీ హోమ్ స్క్రీన్‌లో సేవ్ అయింది!'
          : 'ManaTools added to your home screen!'
      );
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, [lang, onToast]);

  const handleDismiss = () => {
    setDismissed(true);
    saveStorage(DISMISS_KEY, true);
  };

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
      setDeferredPrompt(null);
    }
  };

  if (isInstalled || dismissed) {
    return null;
  }

  const isInstallable = Boolean(deferredPrompt);

  return (
    <div
      className={`${
        isInstallable ? 'block' : 'block sm:hidden'
      } rounded-2xl bg-teal-50/80 dark:bg-teal-950/35 border border-teal-200/80 dark:border-teal-800/70 p-4`}
    >
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center shrink-0 mt-0.5">
          <Smartphone className="w-5 h-5" />
        </div>

        <div className="flex-1 min-w-0 space-y-2.5">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                {lang === 'te'
                  ? 'యాప్ లాగా మీ హోమ్ స్క్రీన్‌లో సేవ్ చేసుకోండి'
                  : 'Install App / Save to Home Screen'}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                {lang === 'te'
                  ? 'మళ్లీ సెర్చ్ చేయకుండా ఒక్క ట్యాప్‌తో అన్ని 8 టూల్స్ వెంటనే ఓపెన్ చేయండి.'
                  : 'Bookmark ManaTools on your phone for instant one-tap access anytime.'}
              </p>
            </div>
            <button
              type="button"
              onClick={handleDismiss}
              aria-label={lang === 'te' ? 'సూచన మూసివేయి' : 'Dismiss install tip'}
              className="min-w-[36px] min-h-[36px] -mt-1 -mr-1 inline-flex items-center justify-center rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-teal-100/80 dark:hover:bg-teal-900/40 transition-colors shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isInstallable ? (
              <button
                type="button"
                onClick={handleInstallClick}
                className="min-h-[40px] px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                <span>{lang === 'te' ? 'యాప్ ఇన్‌స్టాల్ చేయండి' : 'Install App'}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowSteps((prev) => !prev)}
                aria-expanded={showSteps}
                className="min-h-[40px] px-3.5 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
              >
                {showSteps ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
                <span>{lang === 'te' ? 'ఎలా సేవ్ చేయాలి?' : 'How to Save'}</span>
              </button>
            )}
          </div>

          {!isInstallable && showSteps && (
            <div className="pt-2.5 border-t border-teal-200/70 dark:border-teal-800/60 text-xs text-slate-700 dark:text-slate-200 space-y-2 leading-relaxed">
              {isIOS ? (
                <ol className="list-decimal list-inside space-y-1">
                  <li>
                    {lang === 'te' ? (
                      <>
                        Safari కింద ఉన్న{' '}
                        <span className="inline-flex items-center gap-1 font-semibold">
                          Share <Share className="w-3 h-3 inline" />
                        </span>{' '}
                        బటన్‌ను నొక్కండి.
                      </>
                    ) : (
                      <>
                        Tap the{' '}
                        <span className="inline-flex items-center gap-1 font-semibold">
                          Share <Share className="w-3 h-3 inline" />
                        </span>{' '}
                        button in Safari toolbar.
                      </>
                    )}
                  </li>
                  <li>
                    {lang === 'te' ? (
                      <>
                        కిందకు స్క్రోల్ చేసి <strong>Add to Home Screen</strong> ఎంచుకుని <strong>Add</strong> నొక్కండి.
                      </>
                    ) : (
                      <>
                        Scroll down, tap <strong>Add to Home Screen</strong>, then tap <strong>Add</strong>.
                      </>
                    )}
                  </li>
                </ol>
              ) : (
                <ol className="list-decimal list-inside space-y-1">
                  <li>
                    {lang === 'te' ? (
                      <>
                        Chrome కుడి పైన ఉన్న <strong>⋮ (Menu)</strong> బటన్‌ను నొక్కండి.
                      </>
                    ) : (
                      <>
                        Tap the <strong>⋮ (Menu)</strong> icon at the top-right of Chrome.
                      </>
                    )}
                  </li>
                  <li>
                    {lang === 'te' ? (
                      <>
                        <strong>Add to Home screen</strong> లేదా <strong>Install app</strong> ఎంచుకోండి.
                      </>
                    ) : (
                      <>
                        Tap <strong>Add to Home screen</strong> or <strong>Install app</strong>.
                      </>
                    )}
                  </li>
                </ol>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
