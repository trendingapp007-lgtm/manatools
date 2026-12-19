import React, { useEffect, useRef, useState } from 'react';
import { ShieldCheck, Trash2, X } from 'lucide-react';
import { Lang } from '../types';

interface AboutModalProps {
  lang: Lang;
  onClose: () => void;
  onClearAllData: () => void;
}

export default function AboutModal({
  lang,
  onClose,
  onClearAllData,
}: AboutModalProps) {
  const [confirmClear, setConfirmClear] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-modal-title"
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/55 dark:bg-slate-950/75 backdrop-blur-[2px] p-0 sm:p-5 animate-modal-fade"
    >
      <div className="w-full sm:max-w-lg max-h-[88dvh] flex flex-col bg-white dark:bg-[#0F172A] rounded-t-3xl sm:rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xl overflow-hidden animate-sheet-up">
        <div className="flex items-center justify-between gap-3 px-5 pt-5 pb-4 sm:px-6 border-b border-slate-200/80 dark:border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-500/15 text-teal-700 dark:text-teal-300 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2
                id="about-modal-title"
                className="text-lg font-bold text-slate-900 dark:text-white tracking-tight"
              >
                {lang === 'te' ? 'గోప్యత & సమాచారం' : 'Privacy & About'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                ManaTools (మన టూల్స్)
              </p>
            </div>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={lang === 'te' ? 'మూసివేయి' : 'Close'}
            className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-xl text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto custom-scroll px-5 py-5 sm:px-6 space-y-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          <div className="space-y-2">
            <h3 className="font-semibold text-slate-900 dark:text-white">
              {lang === 'te' ? '100% ప్రైవేట్ — మీ ఫోన్‌లోనే సేవ్ అవుతుంది' : '100% Private Local Storage'}
            </h3>
            <p>
              {lang === 'te'
                ? 'మీ పాల బిల్లు లాగ్, చదివింపుల పుస్తకం మరియు నెలవారీ కిరాణా సరుకుల జాబితా అన్నీ మీ బ్రౌజర్ (localStorage) లో మాత్రమే సేవ్ అవుతాయి. ఎలాంటి లాగిన్ అవసరం లేదు మరియు మీ వివరాలు ఏ సర్వర్‌కు పంపబడవు.'
                : 'Your dairy log, Chadhivimpulu gift ledger, and monthly ration list are saved strictly inside your own browser storage. There are no accounts, no cloud uploads, and no tracking.'}
            </p>
          </div>

          <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 space-y-2">
            <h3 className="font-semibold text-slate-900 dark:text-white">
              {lang === 'te' ? 'సాధారణ గమనిక (Disclaimer)' : 'Calculation Disclaimer'}
            </h3>
            <p>
              {lang === 'te'
                ? 'ఇంటి నిర్మాణ అంచనా, బంగారం GST, వడ్డీ లెక్కలు మరియు నక్షత్ర పొంతన ఫలితాలు ప్రామాణిక సూత్రాల ఆధారంగా ప్రాథమిక అంచనా కోసం మాత్రమే. తుది నిర్ణయాలకు ముందు స్థానిక ధరలు లేదా సంబంధిత నిపుణులు/పెద్దల సలహా తీసుకోండి.'
                : 'Construction estimates, gold GST bills, village interest calculations, and Nakshatra matching are provided as quick reference estimates. Please verify final rates or consult qualified professionals/elders before major decisions.'}
            </p>
          </div>

          <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 space-y-3">
            <h3 className="font-semibold text-slate-900 dark:text-white">
              {lang === 'te' ? 'సేవ్ చేసిన డేటా నిర్వహణ' : 'Manage Saved Browser Data'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'te'
                ? 'ఈ బటన్ నొక్కితే మీ పాల లాగ్, చదివింపుల పుస్తకం మరియు సవరించిన కిరాణా జాబితా శాశ్వతంగా తొలగించబడతాయి.'
                : 'This permanently clears your saved dairy log, Chadhivimpulu entries, and custom ration list items from this browser.'}
            </p>

            {!confirmClear ? (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="min-h-[42px] px-4 py-2 rounded-xl border border-rose-200 dark:border-rose-900/60 text-rose-700 dark:text-rose-300 text-sm font-medium inline-flex items-center gap-2 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                {lang === 'te' ? 'సేవ్ చేసిన డేటా అంతా తొలగించు' : 'Clear Saved Local Data'}
              </button>
            ) : (
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onClearAllData();
                    setConfirmClear(false);
                    onClose();
                  }}
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold transition-colors"
                >
                  {lang === 'te' ? 'అవును, తొలగించు' : 'Yes, Clear Everything'}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="min-h-[42px] px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                >
                  {lang === 'te' ? 'రద్దు' : 'Cancel'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
