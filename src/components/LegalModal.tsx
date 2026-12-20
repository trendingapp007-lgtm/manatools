import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  FileText,
  Mail,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import { Lang } from '../types';
import { copyToClipboard } from '../utils/format';

export type LegalTab = 'privacy' | 'terms' | 'contact';

const SUPPORT_EMAIL = 'support@bajibabafashion.online';
const LAST_UPDATED_TE = 'డిసెంబర్ 2026';
const LAST_UPDATED_EN = 'December 2026';

interface LegalModalProps {
  initialTab: LegalTab;
  lang: Lang;
  onClose: () => void;
  onClearAllData: () => void;
  onToast: (message: string) => void;
}

export default function LegalModal({
  initialTab,
  lang,
  onClose,
  onClearAllData,
  onToast,
}: LegalModalProps) {
  const [tab, setTab] = useState<LegalTab>(initialTab);
  const [confirmClear, setConfirmClear] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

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

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(SUPPORT_EMAIL);
    if (ok) {
      setCopiedEmail(true);
      onToast(
        lang === 'te'
          ? 'ఇమెయిల్ కాపీ చేయబడింది'
          : 'Email address copied'
      );
      window.setTimeout(() => setCopiedEmail(false), 1800);
    }
  };

  const tabs: { id: LegalTab; te: string; en: string }[] = [
    { id: 'privacy', te: 'గోప్యతా విధానం', en: 'Privacy Policy' },
    { id: 'terms', te: 'నిబంధనలు', en: 'Terms & Conditions' },
    { id: 'contact', te: 'సంప్రదించండి', en: 'Contact Us' },
  ];

  const headerMeta = {
    privacy: {
      Icon: ShieldCheck,
      titleTe: 'గోప్యతా విధానం (Privacy Policy)',
      titleEn: 'Privacy Policy',
      subTe: `చివరి నవీకరణ: ${LAST_UPDATED_TE}`,
      subEn: `Last updated: ${LAST_UPDATED_EN}`,
    },
    terms: {
      Icon: FileText,
      titleTe: 'నిబంధనలు & షరతులు (Terms)',
      titleEn: 'Terms & Conditions',
      subTe: `చివరి నవీకరణ: ${LAST_UPDATED_TE}`,
      subEn: `Last updated: ${LAST_UPDATED_EN}`,
    },
    contact: {
      Icon: Mail,
      titleTe: 'సంప్రదించండి (Contact Us)',
      titleEn: 'Contact Us',
      subTe: 'ManaTools (మన టూల్స్) సహాయం & సలహాలు',
      subEn: 'ManaTools Support & Feedback',
    },
  }[tab];

  const HeaderIcon = headerMeta.Icon;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/55 dark:bg-slate-950/75 backdrop-blur-[2px] p-0 sm:p-5 animate-modal-fade"
    >
      <div className="w-full sm:max-w-2xl max-h-[90dvh] sm:max-h-[86dvh] flex flex-col bg-white dark:bg-[#0F172A] rounded-t-3xl sm:rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xl overflow-hidden animate-sheet-up">
        {/* Header */}
        <div className="px-5 pt-5 pb-3.5 sm:px-6 border-b border-slate-200/80 dark:border-slate-800 space-y-4 shrink-0">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-teal-50 dark:bg-teal-500/15 text-teal-700 dark:text-teal-300 flex items-center justify-center shrink-0">
                <HeaderIcon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h2
                  id="legal-modal-title"
                  className="text-lg font-bold text-slate-900 dark:text-white tracking-tight truncate"
                >
                  {lang === 'te' ? headerMeta.titleTe : headerMeta.titleEn}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  ManaTools (మన టూల్స్) · {lang === 'te' ? headerMeta.subTe : headerMeta.subEn}
                </p>
              </div>
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label={lang === 'te' ? 'మూసివేయి' : 'Close'}
              className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-xl text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Segmented Tabs */}
          <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80">
            {tabs.map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setTab(item.id);
                    setConfirmClear(false);
                  }}
                  className={`min-h-[38px] px-2.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
                    active
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  {lang === 'te' ? item.te : item.en}
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto custom-scroll px-5 py-5 sm:px-6 text-sm leading-relaxed text-slate-700 dark:text-slate-300 space-y-5">
          {tab === 'privacy' && (
            <>
              <section className="space-y-1.5">
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  {lang === 'te'
                    ? '1. వ్యక్తిగత సమాచారం & లోకల్ స్టోరేజ్'
                    : '1. Local Browser Storage & Personal Data'}
                </h3>
                <p>
                  {lang === 'te'
                    ? 'ManaTools (మన టూల్స్) లో మీరు నమోదు చేసే పాల బిల్లు లాగ్, శుభకార్యాల చదివింపుల పుస్తకం మరియు నెలవారీ కిరాణా సరుకుల జాబితా మీ బ్రౌజర్ (localStorage) లో మాత్రమే సేవ్ అవుతాయి. ఈ వెబ్‌సైట్ ఉపయోగించడానికి ఎలాంటి ఖాతా లేదా లాగిన్ అవసరం లేదు. మీ వ్యక్తిగత లెక్కలు ఏ సర్వర్‌కు పంపబడవు.'
                    : 'Data you enter in ManaTools—including your dairy milk log, Chadhivimpulu gift ledger, and monthly ration list—is stored solely inside your own browser using localStorage. No account registration is required, and your calculation entries are never uploaded to our servers.'}
                </p>
              </section>

              <section className="pt-4 border-t border-slate-200/80 dark:border-slate-800 space-y-1.5">
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  {lang === 'te'
                    ? '2. Google AdSense & ప్రకటనల కుకీలు'
                    : '2. Google AdSense & Advertising Cookies'}
                </h3>
                <p>
                  {lang === 'te'
                    ? 'ఈ ఉచిత సేవను కొనసాగించడానికి భవిష్యత్తులో Google AdSense వంటి తృతీయ-పక్ష ప్రకటన సేవలను ఉపయోగించవచ్చు. Google మరియు దాని భాగస్వాములు ఈ వెబ్‌సైట్ లేదా ఇతర వెబ్‌సైట్లలో మీ గత సందర్శనల ఆధారంగా సంబంధిత ప్రకటనలను చూపించడానికి కుకీలను (DoubleClick DART cookie సహా) ఉపయోగించవచ్చు.'
                    : 'To keep ManaTools free for everyone, we may use third-party advertising services such as Google AdSense. Google and its partners use cookies (including the DoubleClick cookie) to serve ads based on a user’s prior visits to this website or other websites on the internet.'}
                </p>
                <p>
                  {lang === 'te' ? (
                    <>
                      వ్యక్తిగతీకరించిన ప్రకటనలను నిలిపివేయాలనుకుంటే మీరు{' '}
                      <a
                        href="https://adssettings.google.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-teal-700 dark:text-teal-300 underline hover:opacity-80"
                      >
                        Google Ads Settings
                      </a>{' '}
                      లేదా{' '}
                      <a
                        href="https://www.aboutads.info/choices/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-teal-700 dark:text-teal-300 underline hover:opacity-80"
                      >
                        aboutads.info
                      </a>{' '}
                      ద్వారా మార్పులు చేసుకోవచ్చు.
                    </>
                  ) : (
                    <>
                      You may opt out of personalized advertising by visiting{' '}
                      <a
                        href="https://adssettings.google.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-teal-700 dark:text-teal-300 underline hover:opacity-80"
                      >
                        Google Ads Settings
                      </a>{' '}
                      or manage third-party vendor cookies at{' '}
                      <a
                        href="https://www.aboutads.info/choices/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-teal-700 dark:text-teal-300 underline hover:opacity-80"
                      >
                        aboutads.info
                      </a>
                      .
                    </>
                  )}
                </p>
              </section>

              <section className="pt-4 border-t border-slate-200/80 dark:border-slate-800 space-y-1.5">
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  {lang === 'te'
                    ? '3. లాగ్ ఫైళ్లు & సాధారణ అనలిటిక్స్'
                    : '3. Log Files & Standard Analytics'}
                </h3>
                <p>
                  {lang === 'te'
                    ? 'సాధారణ వెబ్ హోస్టింగ్ భద్రత మరియు పనితీరు మెరుగుదల కోసం బ్రౌజర్ రకం, పరికర రకం, సమయం వంటి ప్రాథమిక సాంకేతిక లాగ్ వివరాలు మాత్రమే హోస్టింగ్ ప్రొవైడర్ వద్ద నమోదు కావచ్చు. ఇవి వ్యక్తిగత గుర్తింపు కోసం ఉపయోగించబడవు.'
                    : 'Like most standard websites, our hosting provider may automatically log non-personally-identifiable technical data such as browser type, device type, referring pages, and timestamps solely for security, uptime, and performance diagnostics.'}
                </p>
              </section>

              <section className="pt-4 border-t border-slate-200/80 dark:border-slate-800 space-y-1.5">
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  {lang === 'te'
                    ? '4. పిల్లల గోప్యత & విధాన మార్పులు'
                    : '4. Children’s Privacy & Policy Updates'}
                </h3>
                <p>
                  {lang === 'te'
                    ? 'ManaTools ఉద్దేశపూర్వకంగా 13 ఏళ్లలోపు పిల్లల నుండి ఎలాంటి వ్యక్తిగత సమాచారాన్ని సేకరించదు. అవసరాన్ని బట్టి ఈ గోప్యతా విధానాన్ని మేము ఎప్పుడైనా నవీకరించవచ్చు; తాజా మార్పులు ఇక్కడే ప్రచురించబడతాయి. సందేహాలకు '
                    : 'ManaTools does not knowingly collect personal information from children under 13. We may update this Privacy Policy from time to time and post the revised date above. For any privacy questions, write to '}
                  <a
                    href={`mailto:${SUPPORT_EMAIL}`}
                    className="text-teal-700 dark:text-teal-300 font-medium underline"
                  >
                    {SUPPORT_EMAIL}
                  </a>
                  .
                </p>
              </section>

              {/* Browser Data Control */}
              <section className="pt-4 border-t border-slate-200/80 dark:border-slate-800 space-y-2.5">
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  {lang === 'te'
                    ? 'సేవ్ చేసిన బ్రౌజర్ డేటా నిర్వహణ'
                    : 'Manage Saved Browser Data'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {lang === 'te'
                    ? 'మీ పాల లాగ్, చదివింపుల పుస్తకం మరియు సవరించిన కిరాణా జాబితాను శాశ్వతంగా తొలగించడానికి కింది బటన్ ఉపయోగించండి.'
                    : 'Permanently delete your saved dairy log, Chadhivimpulu ledger entries, and modified ration list from this browser.'}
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
              </section>
            </>
          )}

          {tab === 'terms' && (
            <>
              <section className="space-y-1.5">
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  {lang === 'te'
                    ? '1. నిబంధనల అంగీకారం'
                    : '1. Acceptance of Terms'}
                </h3>
                <p>
                  {lang === 'te'
                    ? 'ManaTools (మన టూల్స్) వెబ్‌సైట్‌ను ఉపయోగించడం ద్వారా మీరు ఈ నిబంధనలు & షరతులకు అంగీకరిస్తున్నట్లే. మీరు ఈ నిబంధనలతో ఏకీభవించకపోతే, దయచేసి ఈ సేవను ఉపయోగించడం ఆపివేయండి.'
                    : 'By accessing and using ManaTools (మన టూల్స్), you agree to be bound by these Terms & Conditions. If you do not agree with any part of these terms, please discontinue use of the website.'}
                </p>
              </section>

              <section className="pt-4 border-t border-slate-200/80 dark:border-slate-800 space-y-1.5">
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  {lang === 'te'
                    ? '2. లెక్కల ఖచ్చితత్వం & గమనిక (Disclaimer)'
                    : '2. Accuracy Disclaimer for Calculators'}
                </h3>
                <p>
                  {lang === 'te'
                    ? 'చీటీ పాట, గ్రామీణ వడ్డీ, బంగారం GST, పాల బిల్లు, ట్రాక్టర్ కిరాయి, ఇంటి నిర్మాణ అంచనా మరియు నక్షత్ర పొంతన ఫలితాలు ప్రామాణిక సూత్రాల ఆధారంగా ప్రాథమిక సమాచారం కోసం మాత్రమే అందించబడ్డాయి. పెద్ద ఆర్థిక లేదా వ్యక్తిగత నిర్ణయాల ముందు స్థానిక ధరలు, రసీదులు లేదా సంబంధిత నిపుణులు/పెద్దల సలహా తీసుకోవడం తప్పనిసరి.'
                    : 'All calculations—including Chit Fund bids, village interest, gold GST bills, dairy billing, construction material estimates, and Nakshatra matching—are provided for informational and reference purposes only. Please double-check final figures with local rates, receipts, or qualified professionals/elders before making major financial or personal decisions.'}
                </p>
              </section>

              <section className="pt-4 border-t border-slate-200/80 dark:border-slate-800 space-y-1.5">
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  {lang === 'te'
                    ? '3. బాధ్యత పరిమితి & డేటా భద్రత'
                    : '3. Local Data & Limitation of Liability'}
                </h3>
                <p>
                  {lang === 'te'
                    ? 'ఈ టూల్ "యథాతథంగా" (as is) అందించబడుతుంది. మీరు మీ బ్రౌజర్‌లో సేవ్ చేసిన పాల లాగ్ లేదా చదివింపుల పుస్తకం డేటా మీ పరికరం క్యాష్ క్లియర్ చేయడం వల్ల లేదా బ్రౌజర్ మార్చడం వల్ల పోతే దానికి ManaTools బాధ్యత వహించదు. ముఖ్యమైన రికార్డులను ఎప్పటికప్పుడు CSV లేదా WhatsApp ద్వారా బ్యాకప్ చేసుకోవాలని సూచిస్తున్నాము.'
                    : 'ManaTools is provided “as is” without warranties of any kind. Because ledger data is stored locally in your browser, clearing browser storage or switching devices may erase saved entries. Please back up important Chadhivimpulu or dairy records periodically using the CSV or WhatsApp export options.'}
                </p>
              </section>

              <section className="pt-4 border-t border-slate-200/80 dark:border-slate-800 space-y-1.5">
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  {lang === 'te'
                    ? '4. తృతీయ-పక్ష లింకులు & మేధో సంపత్తి'
                    : '4. Third-Party Links & Acceptable Use'}
                </h3>
                <p>
                  {lang === 'te'
                    ? 'ఈ వెబ్‌సైట్‌లో WhatsApp షేర్ లింకులు లేదా ప్రకటనలు ఉండవచ్చు. ఆ బాహ్య సేవల కంటెంట్ లేదా గోప్యతా విధానాలకు ManaTools బాధ్యత వహించదు. ఈ టూల్స్‌ను చట్టబద్ధమైన రోజువారీ అవసరాల కోసమే ఉపయోగించాలి.'
                    : 'Our site may include external links (such as WhatsApp sharing) and third-party advertisements. ManaTools is not responsible for the content or practices of external websites. You agree to use these utilities strictly for lawful personal and household purposes.'}
                </p>
              </section>

              <section className="pt-4 border-t border-slate-200/80 dark:border-slate-800 space-y-1.5">
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  {lang === 'te' ? '5. మార్పులు & సంప్రదింపు' : '5. Changes to Terms'}
                </h3>
                <p>
                  {lang === 'te'
                    ? 'ఈ నిబంధనలను మేము ఎప్పుడైనా సవరించవచ్చు. నిబంధనలపై ఏవైనా ప్రశ్నలు ఉంటే '
                    : 'We reserve the right to modify these terms at any time. Questions regarding these Terms & Conditions can be sent to '}
                  <a
                    href={`mailto:${SUPPORT_EMAIL}`}
                    className="text-teal-700 dark:text-teal-300 font-medium underline"
                  >
                    {SUPPORT_EMAIL}
                  </a>
                  .
                </p>
              </section>
            </>
          )}

          {tab === 'contact' && (
            <div className="space-y-5">
              <p className="leading-relaxed">
                {lang === 'te'
                  ? 'ManaTools (మన టూల్స్) గురించి మీ అభిప్రాయాలు, కొత్త తెలుగు టూల్ సూచనలు, సమస్యల నివేదికలు లేదా Google AdSense / విధాన సంబంధిత ప్రశ్నలు ఉంటే మాకు నేరుగా ఇమెయిల్ పంపండి.'
                  : 'Have feedback, found a calculation issue, want to suggest a new Telugu utility tool, or have policy/AdSense inquiries? Reach out to our team directly by email.'}
              </p>

              <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 space-y-4">
                <div className="space-y-1">
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {lang === 'te' ? 'అధికారిక సపోర్ట్ ఇమెయిల్' : 'Official Support Email'}
                  </div>
                  <a
                    href={`mailto:${SUPPORT_EMAIL}`}
                    className="text-base sm:text-lg font-bold text-teal-700 dark:text-teal-300 hover:underline break-all"
                  >
                    {SUPPORT_EMAIL}
                  </a>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent('ManaTools Support / Feedback')}`}
                    className="min-h-[42px] px-4 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4" />
                    <span>{lang === 'te' ? 'ఇమెయిల్ పంపండి' : 'Send Email'}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-sm font-medium inline-flex items-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
                  >
                    {copiedEmail ? (
                      <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                    <span>
                      {copiedEmail
                        ? lang === 'te' ? 'కాపీ అయింది' : 'Copied'
                        : lang === 'te' ? 'ఇమెయిల్ కాపీ' : 'Copy Email'}
                    </span>
                  </button>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200/80 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 space-y-1.5">
                <p>
                  {lang === 'te'
                    ? 'సాధారణంగా మేము 24 నుండి 48 గంటల్లో మీ ఇమెయిల్‌కు సమాధానం ఇస్తాము.'
                    : 'Typical response time: within 24–48 business hours.'}
                </p>
                <p>
                  {lang === 'te'
                    ? 'దయచేసి ఇమెయిల్‌లో మీకు ఎదురైన సమస్య లేదా సూచనను తెలుగులో లేదా ఇంగ్లీష్‌లో తెలియజేయండి.'
                    : 'You may write to us in either Telugu or English.'}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
