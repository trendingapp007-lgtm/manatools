import { useEffect, useMemo, useState } from 'react';
import { ToolHandleProps } from '../../types';
import { formatINR } from '../../utils/format';
import { Field, HeroResult, inputCls, ResultRow, SegmentedTabs } from '../ToolUI';

export default function FarmTractorTool({
  lang,
  onShareTextChange,
  onRegisterReset,
}: ToolHandleProps) {
  const [tab, setTab] = useState<'labor' | 'tractor'>('labor');

  // Labor state
  const [maleCount, setMaleCount] = useState(4);
  const [maleWage, setMaleWage] = useState(500);
  const [femaleCount, setFemaleCount] = useState(6);
  const [femaleWage, setFemaleWage] = useState(350);
  const [days, setDays] = useState(3);
  const [extraPerDay, setExtraPerDay] = useState(0);

  // Tractor state
  const [hours, setHours] = useState(2);
  const [minutes, setMinutes] = useState(30);
  const [ratePerHour, setRatePerHour] = useState(1200);

  useEffect(() => {
    onRegisterReset(() => {
      if (tab === 'labor') {
        setMaleCount(4);
        setMaleWage(500);
        setFemaleCount(6);
        setFemaleWage(350);
        setDays(3);
        setExtraPerDay(0);
      } else {
        setHours(2);
        setMinutes(30);
        setRatePerHour(1200);
      }
    });
  }, [onRegisterReset, tab]);

  const labor = useMemo(() => {
    const safeDays = Math.max(0, days || 0);
    const maleDaily = Math.max(0, maleCount || 0) * Math.max(0, maleWage || 0);
    const femaleDaily = Math.max(0, femaleCount || 0) * Math.max(0, femaleWage || 0);
    const extraDaily = Math.max(0, extraPerDay || 0);
    const dailyTotal = maleDaily + femaleDaily + extraDaily;
    const grandTotal = dailyTotal * safeDays;
    const totalWorkers = Math.max(0, maleCount || 0) + Math.max(0, femaleCount || 0);
    const totalManDays = totalWorkers * safeDays;
    return {
      maleTotal: maleDaily * safeDays,
      femaleTotal: femaleDaily * safeDays,
      extraTotal: extraDaily * safeDays,
      dailyTotal,
      grandTotal,
      totalManDays,
      safeDays,
    };
  }, [maleCount, maleWage, femaleCount, femaleWage, days, extraPerDay]);

  const tractor = useMemo(() => {
    const safeH = Math.max(0, hours || 0);
    const safeM = Math.max(0, minutes || 0);
    const safeRate = Math.max(0, ratePerHour || 0);
    const totalMinutes = safeH * 60 + safeM;
    const decimalHours = totalMinutes / 60;
    const ratePerMinute = safeRate / 60;
    const totalRent = decimalHours * safeRate;
    const normH = Math.floor(totalMinutes / 60);
    const normM = Math.round(totalMinutes % 60);
    return { totalMinutes, decimalHours, ratePerMinute, totalRent, normH, normM, safeRate };
  }, [hours, minutes, ratePerHour]);

  useEffect(() => {
    if (tab === 'labor') {
      const text =
        lang === 'te'
          ? [
              `వ్యవసాయ కూలీల బిల్లు - ManaTools`,
              `-------------------------`,
              `మగ కూలీలు: ${maleCount} × ${formatINR(maleWage)} × ${labor.safeDays} రోజులు = ${formatINR(labor.maleTotal)}`,
              `ఆడ కూలీలు: ${femaleCount} × ${formatINR(femaleWage)} × ${labor.safeDays} రోజులు = ${formatINR(labor.femaleTotal)}`,
              ...(labor.extraTotal > 0 ? [`అదనపు ఖర్చులు (టీ/భోజనం): ${formatINR(labor.extraTotal)}`] : []),
              `రోజువారీ మొత్తం: ${formatINR(labor.dailyTotal)}`,
              `మొత్తం కూలీల బిల్లు: ${formatINR(labor.grandTotal)}`,
            ].join('\n')
          : [
              `Farm Labor Wage Bill - ManaTools`,
              `-------------------------`,
              `Male workers: ${maleCount} × ${formatINR(maleWage)} × ${labor.safeDays} days = ${formatINR(labor.maleTotal)}`,
              `Female workers: ${femaleCount} × ${formatINR(femaleWage)} × ${labor.safeDays} days = ${formatINR(labor.femaleTotal)}`,
              ...(labor.extraTotal > 0 ? [`Extra expenses: ${formatINR(labor.extraTotal)}`] : []),
              `Daily Total: ${formatINR(labor.dailyTotal)}`,
              `Total Wage Bill: ${formatINR(labor.grandTotal)}`,
            ].join('\n');
      onShareTextChange(text);
    } else {
      const text =
        lang === 'te'
          ? [
              `ట్రాక్టర్ కిరాయి లెక్క - ManaTools`,
              `-------------------------`,
              `నడిచిన సమయం: ${tractor.normH} గం. ${tractor.normM} ని. (${tractor.decimalHours.toFixed(2)} గంటలు)`,
              `గంటకు కిరాయి: ${formatINR(tractor.safeRate)}`,
              `నిమిషానికి: ${formatINR(tractor.ratePerMinute, 2)}`,
              `మొత్తం ట్రాక్టర్ కిరాయి: ${formatINR(Math.round(tractor.totalRent))}`,
            ].join('\n')
          : [
              `Tractor Rent Calculation - ManaTools`,
              `-------------------------`,
              `Run Time: ${tractor.normH} hr ${tractor.normM} min (${tractor.decimalHours.toFixed(2)} hrs)`,
              `Rate per Hour: ${formatINR(tractor.safeRate)}`,
              `Rate per Minute: ${formatINR(tractor.ratePerMinute, 2)}`,
              `Total Tractor Rent: ${formatINR(Math.round(tractor.totalRent))}`,
            ].join('\n');
      onShareTextChange(text);
    }
  }, [tab, lang, labor, tractor, maleCount, maleWage, femaleCount, femaleWage, onShareTextChange]);

  const tractorPresets = [
    { labelTe: 'కల్టివేటర్', labelEn: 'Cultivator', rate: 900 },
    { labelTe: 'రోటవేటర్', labelEn: 'Rotavator', rate: 1200 },
    { labelTe: 'నాగలి', labelEn: 'MB Plough', rate: 1400 },
    { labelTe: 'హార్వెస్టర్', labelEn: 'Harvester', rate: 2400 },
  ];

  return (
    <div className="space-y-6">
      <SegmentedTabs
        value={tab}
        onChange={setTab}
        tabs={[
          { id: 'labor', label: lang === 'te' ? 'కూలీల వేతనాలు' : 'Farm Labor' },
          { id: 'tractor', label: lang === 'te' ? 'ట్రాక్టర్ కిరాయి' : 'Tractor Rent' },
        ]}
      />

      {tab === 'labor' ? (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label={lang === 'te' ? 'మగ కూలీల సంఖ్య' : 'Male Workers'}>
              <input
                type="number"
                min={0}
                className={inputCls}
                value={maleCount}
                onChange={(e) => setMaleCount(Number(e.target.value))}
              />
            </Field>
            <Field label={lang === 'te' ? 'మగ కూలీ రోజువారీ వేతనం (₹)' : 'Male Daily Wage (₹)'}>
              <input
                type="number"
                min={0}
                step={10}
                className={inputCls}
                value={maleWage}
                onChange={(e) => setMaleWage(Number(e.target.value))}
              />
            </Field>
            <Field label={lang === 'te' ? 'ఆడ కూలీల సంఖ్య' : 'Female Workers'}>
              <input
                type="number"
                min={0}
                className={inputCls}
                value={femaleCount}
                onChange={(e) => setFemaleCount(Number(e.target.value))}
              />
            </Field>
            <Field label={lang === 'te' ? 'ఆడ కూలీ రోజువారీ వేతనం (₹)' : 'Female Daily Wage (₹)'}>
              <input
                type="number"
                min={0}
                step={10}
                className={inputCls}
                value={femaleWage}
                onChange={(e) => setFemaleWage(Number(e.target.value))}
              />
            </Field>
            <Field label={lang === 'te' ? 'పని రోజుల సంఖ్య' : 'Number of Days'}>
              <input
                type="number"
                min={0}
                step={0.5}
                className={inputCls}
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
              />
            </Field>
            <Field
              label={lang === 'te' ? 'రోజుకు అదనపు ఖర్చు (టీ/భోజనం ₹)' : 'Extra per Day (Tea/Food ₹)'}
              hint={lang === 'te' ? 'ఐచ్ఛికం' : 'Optional'}
            >
              <input
                type="number"
                min={0}
                step={50}
                className={inputCls}
                value={extraPerDay}
                onChange={(e) => setExtraPerDay(Number(e.target.value))}
              />
            </Field>
          </div>

          <HeroResult
            label={lang === 'te' ? 'మొత్తం కూలీల బిల్లు' : 'Total Wage Bill'}
            value={formatINR(labor.grandTotal)}
            sub={`${lang === 'te' ? 'రోజువారీ మొత్తం' : 'Daily total'}: ${formatINR(labor.dailyTotal)} · ${labor.totalManDays} ${lang === 'te' ? 'కూలీ-రోజులు' : 'man-days'}`}
            accentClass="bg-green-700 text-white dark:bg-green-500/20 dark:text-green-100 dark:border dark:border-green-500/30"
          />

          <div className="divide-y divide-slate-200/80 dark:divide-slate-800 border-t border-b border-slate-200/80 dark:border-slate-800">
            <ResultRow
              label={lang === 'te' ? 'మగ కూలీల మొత్తం' : 'Male Workers Total'}
              value={formatINR(labor.maleTotal)}
            />
            <ResultRow
              label={lang === 'te' ? 'ఆడ కూలీల మొత్తం' : 'Female Workers Total'}
              value={formatINR(labor.femaleTotal)}
            />
            {labor.extraTotal > 0 && (
              <ResultRow
                label={lang === 'te' ? 'అదనపు ఖర్చులు (టీ/భోజనం)' : 'Extra Expenses'}
                value={formatINR(labor.extraTotal)}
              />
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-500 dark:text-slate-400 mr-1">
              {lang === 'te' ? 'సాధారణ ధరలు:' : 'Common rates:'}
            </span>
            {tractorPresets.map((p) => (
              <button
                key={p.rate}
                type="button"
                onClick={() => setRatePerHour(p.rate)}
                className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                  ratePerHour === p.rate
                    ? 'bg-green-700 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {lang === 'te' ? p.labelTe : p.labelEn} · ₹{p.rate}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Field label={lang === 'te' ? 'గంటలు (Hours)' : 'Hours Run'}>
              <input
                type="number"
                min={0}
                className={inputCls}
                value={hours}
                onChange={(e) => setHours(Number(e.target.value))}
              />
            </Field>
            <Field label={lang === 'te' ? 'నిమిషాలు (Minutes)' : 'Minutes Run'}>
              <input
                type="number"
                min={0}
                max={59}
                className={inputCls}
                value={minutes}
                onChange={(e) => setMinutes(Number(e.target.value))}
              />
            </Field>
            <Field label={lang === 'te' ? 'గంటకు కిరాయి (₹)' : 'Rate per Hour (₹)'}>
              <input
                type="number"
                min={0}
                step={50}
                className={inputCls}
                value={ratePerHour}
                onChange={(e) => setRatePerHour(Number(e.target.value))}
              />
            </Field>
          </div>

          {/* Quick time adders */}
          <div className="flex flex-wrap items-center gap-2">
            {[15, 30, 45, 60].map((addMin) => (
              <button
                key={addMin}
                type="button"
                onClick={() => {
                  const total = Math.max(0, hours * 60 + minutes + addMin);
                  setHours(Math.floor(total / 60));
                  setMinutes(total % 60);
                }}
                className="min-h-[34px] px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                {addMin === 60
                  ? lang === 'te' ? '+1 గంట' : '+1 hr'
                  : `+${addMin} ${lang === 'te' ? 'ని.' : 'min'}`}
              </button>
            ))}
          </div>

          <HeroResult
            label={lang === 'te' ? 'ఖచ్చితమైన ట్రాక్టర్ కిరాయి' : 'Exact Tractor Rent'}
            value={formatINR(Math.round(tractor.totalRent))}
            sub={`${lang === 'te' ? 'ఖచ్చితమైన మొత్తం' : 'Exact'}: ${formatINR(tractor.totalRent, 2)} · ${tractor.normH} ${lang === 'te' ? 'గం.' : 'hr'} ${tractor.normM} ${lang === 'te' ? 'ని.' : 'min'}`}
            accentClass="bg-green-700 text-white dark:bg-green-500/20 dark:text-green-100 dark:border dark:border-green-500/30"
          />

          <div className="divide-y divide-slate-200/80 dark:divide-slate-800 border-t border-b border-slate-200/80 dark:border-slate-800">
            <ResultRow
              label={lang === 'te' ? 'దశాంశ గంటలు' : 'Decimal Hours'}
              value={`${tractor.decimalHours.toFixed(2)} hrs`}
            />
            <ResultRow
              label={lang === 'te' ? 'నిమిషానికి కిరాయి' : 'Rate per Minute'}
              value={formatINR(tractor.ratePerMinute, 2)}
            />
            <ResultRow
              label={lang === 'te' ? 'మొత్తం నిమిషాలు' : 'Total Minutes'}
              value={`${Math.round(tractor.totalMinutes)} min`}
            />
          </div>
        </div>
      )}
    </div>
  );
}
