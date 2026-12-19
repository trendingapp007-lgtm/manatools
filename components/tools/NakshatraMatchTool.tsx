import { useEffect, useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, Info } from 'lucide-react';
import { calculateNakshatraMatch, NAKSHATRAS } from '../../data/nakshatras';
import { ToolHandleProps } from '../../types';
import { Field, HeroResult, selectCls } from '../ToolUI';

export default function NakshatraMatchTool({
  lang,
  onShareTextChange,
  onRegisterReset,
}: ToolHandleProps) {
  const [brideIdx, setBrideIdx] = useState(3); // Rohini
  const [groomIdx, setGroomIdx] = useState(12); // Hasta

  useEffect(() => {
    onRegisterReset(() => {
      setBrideIdx(3);
      setGroomIdx(12);
    });
  }, [onRegisterReset]);

  const result = useMemo(() => calculateNakshatraMatch(brideIdx, groomIdx), [brideIdx, groomIdx]);

  const statusMeta = {
    good: {
      te: 'శుభం (మంచి పొంతన)',
      en: 'Good Compatibility',
      badgeCls: 'bg-emerald-600 text-white dark:bg-emerald-500/20 dark:text-emerald-100 dark:border dark:border-emerald-500/30',
      Icon: CheckCircle2,
    },
    average: {
      te: 'మధ్యమం (సాధారణ పొంతన)',
      en: 'Average Compatibility',
      badgeCls: 'bg-amber-600 text-white dark:bg-amber-500/20 dark:text-amber-100 dark:border dark:border-amber-500/30',
      Icon: Info,
    },
    consult: {
      te: 'పెద్దల / సిద్ధాంతి సలహా తీసుకోండి',
      en: 'Consult Elder / Astrologer',
      badgeCls: 'bg-rose-600 text-white dark:bg-rose-500/20 dark:text-rose-100 dark:border dark:border-rose-500/30',
      Icon: AlertCircle,
    },
  };

  const taraMeta = {
    good: { te: 'శుభం (Good)', en: 'Good (Shubha)', color: 'text-emerald-700 dark:text-emerald-300' },
    average: { te: 'మధ్యమం (Average)', en: 'Average (Madhyama)', color: 'text-amber-700 dark:text-amber-300' },
    consult: { te: 'పెద్దల సలహా (Consult Elder)', en: 'Consult Elder', color: 'text-rose-700 dark:text-rose-300' },
  };

  const curStatus = statusMeta[result.status];
  const StatusIcon = curStatus.Icon;

  useEffect(() => {
    const text =
      lang === 'te'
        ? [
            `వివాహ నక్షత్ర పొంతన - ManaTools`,
            `-------------------------`,
            `వధువు: ${result.bride.te} (${result.bride.en}) - ${result.bride.rasiTe}`,
            `వరుడు: ${result.groom.te} (${result.groom.en}) - ${result.groom.rasiTe}`,
            `-------------------------`,
            `మొత్తం గుణాలు: ${result.total} / 36`,
            `ఫలితం: ${curStatus.te}`,
            `తారా బలం: ${taraMeta[result.taraStatus].te}`,
            `(${result.brideToGroomTara.te} / ${result.groomToBrideTara.te})`,
            ``,
            `గమనిక: పూర్తి జాతక పరిశీలన కోసం దయచేసి సిద్ధాంతి లేదా పెద్దలను సంప్రదించండి.`,
          ].join('\n')
        : [
            `Telugu Nakshatra Match - ManaTools`,
            `-------------------------`,
            `Bride: ${result.bride.en} (${result.bride.te}) - ${result.bride.rasiEn}`,
            `Groom: ${result.groom.en} (${result.groom.te}) - ${result.groom.rasiEn}`,
            `-------------------------`,
            `Total Gunas: ${result.total} / 36`,
            `Result: ${curStatus.en}`,
            `Tara Balam: ${taraMeta[result.taraStatus].en}`,
            `(${result.brideToGroomTara.en} / ${result.groomToBrideTara.en})`,
            ``,
            `Disclaimer: For full Kundali matching, please consult a qualified Vedic scholar/elder.`,
          ].join('\n');
    onShareTextChange(text);
  }, [result, lang, curStatus.te, curStatus.en, onShareTextChange]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label={lang === 'te' ? 'వధువు నక్షత్రం (Bride)' : "Bride's Nakshatra"}>
          <select
            className={selectCls}
            value={brideIdx}
            onChange={(e) => setBrideIdx(Number(e.target.value))}
          >
            {NAKSHATRAS.map((n) => (
              <option key={n.index} value={n.index}>
                {n.index + 1}. {n.te} — {n.en} ({lang === 'te' ? n.rasiTe : n.rasiEn})
              </option>
            ))}
          </select>
        </Field>

        <Field label={lang === 'te' ? 'వరుడి నక్షత్రం (Groom)' : "Groom's Nakshatra"}>
          <select
            className={selectCls}
            value={groomIdx}
            onChange={(e) => setGroomIdx(Number(e.target.value))}
          >
            {NAKSHATRAS.map((n) => (
              <option key={n.index} value={n.index}>
                {n.index + 1}. {n.te} — {n.en} ({lang === 'te' ? n.rasiTe : n.rasiEn})
              </option>
            ))}
          </select>
        </Field>
      </div>

      {/* Main Score */}
      <HeroResult
        label={lang === 'te' ? 'మొత్తం అష్టకూట గుణ పొంతన' : 'Ashtakoota Compatibility Score'}
        value={`${result.total} / 36`}
        sub={`${lang === 'te' ? curStatus.te : curStatus.en}`}
        accentClass={curStatus.badgeCls}
      />

      {/* Tara Balam Summary */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/80">
        <div className="flex items-start gap-3">
          <StatusIcon className={`w-5 h-5 mt-0.5 shrink-0 ${taraMeta[result.taraStatus].color}`} />
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {lang === 'te' ? 'తారా బలం స్థితి (Tara Balam)' : 'Tara Balam Status'}
            </div>
            <div className={`text-sm font-semibold ${taraMeta[result.taraStatus].color}`}>
              {lang === 'te' ? taraMeta[result.taraStatus].te : taraMeta[result.taraStatus].en}
            </div>
          </div>
        </div>
        <div className="text-xs text-slate-600 dark:text-slate-300 space-y-0.5 sm:text-right">
          <div>
            {lang === 'te' ? 'వధువు → వరుడు: ' : 'Bride → Groom: '}
            <span className="font-medium">
              {lang === 'te' ? result.brideToGroomTara.te : result.brideToGroomTara.en}
            </span>
          </div>
          <div>
            {lang === 'te' ? 'వరుడు → వధువు: ' : 'Groom → Bride: '}
            <span className="font-medium">
              {lang === 'te' ? result.groomToBrideTara.te : result.groomToBrideTara.en}
            </span>
          </div>
        </div>
      </div>

      {/* 8 Koota Breakdown */}
      <div className="space-y-2.5">
        <div className="text-sm font-semibold text-slate-900 dark:text-white">
          {lang === 'te' ? 'అష్టకూటాల వివరాలు (8 Kootas)' : 'Ashtakoota Breakdown'}
        </div>
        <div className="divide-y divide-slate-200/70 dark:divide-slate-800 border-t border-b border-slate-200/70 dark:border-slate-800">
          {result.kootas.map((k) => {
            const pct = (k.score / k.max) * 100;
            return (
              <div key={k.key} className="py-2.5 grid grid-cols-12 items-center gap-3">
                <div className="col-span-5 text-sm text-slate-700 dark:text-slate-300 truncate">
                  {lang === 'te' ? k.nameTe : k.nameEn}
                </div>
                <div className="col-span-5">
                  <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        pct >= 66
                          ? 'bg-emerald-500'
                          : pct >= 33
                          ? 'bg-amber-500'
                          : 'bg-rose-500'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
                <div className="col-span-2 text-right font-mono tabular-nums text-xs sm:text-sm font-semibold text-slate-900 dark:text-white">
                  {k.score}/{k.max}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Polite Disclaimer */}
      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed bg-slate-50 dark:bg-slate-800/40 p-3.5 rounded-xl">
        {lang === 'te'
          ? 'వినయపూర్వక గమనిక: ఇది ప్రామాణిక నక్షత్ర ఆధారిత ప్రాథమిక పొంతన మాత్రమే. కుజ దోషం, లగ్న బలం, దశా సంధి మరియు పాదాల ఆధారిత పూర్తి జాతక పరిశీలన కోసం దయచేసి అర్హత గల సిద్ధాంతి లేదా పెద్దలను సంప్రదించండి.'
          : 'Polite Disclaimer: This is a quick Nakshatra-based preliminary Ashtakoota match (using primary Rasi). For complete marriage compatibility including Pada, Kuja Dosha, Lagna, and Dasha Sandhi, please consult a qualified Vedic scholar or family elder.'}
      </p>
    </div>
  );
}
