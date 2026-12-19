import { useEffect, useMemo, useState } from 'react';
import { ToolHandleProps } from '../../types';
import { formatINR, getOneYearAgoISO, getTodayISO } from '../../utils/format';
import { Field, HeroResult, inputCls, ResultRow, SegmentedTabs } from '../ToolUI';

export default function InterestGoldTool({
  lang,
  onShareTextChange,
  onRegisterReset,
}: ToolHandleProps) {
  const [tab, setTab] = useState<'interest' | 'gold'>('interest');

  // Village Interest state
  const [principal, setPrincipal] = useState(100000);
  const [rupeeRate, setRupeeRate] = useState(2); // ₹2 per ₹100 per month
  const [startDate, setStartDate] = useState(getOneYearAgoISO());
  const [endDate, setEndDate] = useState(getTodayISO());
  const [interestType, setInterestType] = useState<'simple' | 'compound'>('simple');

  // Gold Wastage & GST state
  const [purity, setPurity] = useState<'22K' | '24K' | '18K'>('22K');
  const [grams, setGrams] = useState(10);
  const [ratePerGram, setRatePerGram] = useState(7450);
  const [wastagePct, setWastagePct] = useState(12);
  const [makingType, setMakingType] = useState<'flat' | 'perGram'>('flat');
  const [makingValue, setMakingValue] = useState(2500);

  useEffect(() => {
    onRegisterReset(() => {
      if (tab === 'interest') {
        setPrincipal(100000);
        setRupeeRate(2);
        setStartDate(getOneYearAgoISO());
        setEndDate(getTodayISO());
        setInterestType('simple');
      } else {
        setPurity('22K');
        setGrams(10);
        setRatePerGram(7450);
        setWastagePct(12);
        setMakingType('flat');
        setMakingValue(2500);
      }
    });
  }, [onRegisterReset, tab]);

  const interestCalc = useMemo(() => {
    const p = Math.max(0, principal || 0);
    const r = Math.max(0, rupeeRate || 0);
    const s = new Date(startDate + 'T00:00:00');
    const e = new Date(endDate + 'T00:00:00');
    const invalidRange = isNaN(s.getTime()) || isNaN(e.getTime()) || e < s;

    if (invalidRange) {
      return {
        invalidRange: true,
        years: 0,
        months: 0,
        days: 0,
        totalMonths: 0,
        annualPct: r * 12,
        interest: 0,
        totalAmount: p,
      };
    }

    // Traditional Telugu village 30-day month accounting method
    let yDiff = e.getFullYear() - s.getFullYear();
    let mDiff = e.getMonth() - s.getMonth();
    let dDiff = e.getDate() - s.getDate();

    if (dDiff < 0) {
      mDiff -= 1;
      dDiff += 30;
    }
    if (mDiff < 0) {
      yDiff -= 1;
      mDiff += 12;
    }

    const totalMonths = yDiff * 12 + mDiff + dDiff / 30;
    let totalInterest = 0;

    if (interestType === 'simple') {
      totalInterest = (p * r * totalMonths) / 100;
    } else {
      // Annual compounding based on ₹ rate/100/month
      const fullYears = yDiff;
      const remMonths = mDiff + dDiff / 30;
      const annualRateDecimal = (r * 12) / 100;
      const amountAfterYears = p * Math.pow(1 + annualRateDecimal, fullYears);
      const remInterest = (amountAfterYears * r * remMonths) / 100;
      totalInterest = amountAfterYears - p + remInterest;
    }

    return {
      invalidRange: false,
      years: yDiff,
      months: mDiff,
      days: dDiff,
      totalMonths,
      annualPct: r * 12,
      interest: totalInterest,
      totalAmount: p + totalInterest,
      principal: p,
    };
  }, [principal, rupeeRate, startDate, endDate, interestType]);

  const goldCalc = useMemo(() => {
    const g = Math.max(0, grams || 0);
    const rate = Math.max(0, ratePerGram || 0);
    const wPct = Math.max(0, wastagePct || 0);
    const mVal = Math.max(0, makingValue || 0);

    const goldValue = g * rate;
    const wastageGrams = g * (wPct / 100);
    const wastageValue = wastageGrams * rate;
    const makingCharges = makingType === 'flat' ? mVal : g * mVal;
    const subTotal = goldValue + wastageValue + makingCharges;
    const gstAmount = subTotal * 0.03; // Standard 3% GST on jewellery in India
    const finalBill = subTotal + gstAmount;
    const effectivePerGram = g > 0 ? finalBill / g : 0;

    return {
      g,
      rate,
      wPct,
      goldValue,
      wastageGrams,
      wastageValue,
      makingCharges,
      subTotal,
      gstAmount,
      finalBill,
      effectivePerGram,
    };
  }, [grams, ratePerGram, wastagePct, makingType, makingValue]);

  useEffect(() => {
    if (tab === 'interest') {
      const durTe = `${interestCalc.years} సం. ${interestCalc.months} నెల. ${interestCalc.days} రోజులు`;
      const durEn = `${interestCalc.years}y ${interestCalc.months}m ${interestCalc.days}d`;
      const text =
        lang === 'te'
          ? [
              `గ్రామీణ వడ్డీ లెక్క - ManaTools`,
              `-------------------------`,
              `అసలు: ${formatINR(principal)}`,
              `వడ్డీ రేటు: ₹${rupeeRate} వడ్డీ (సంవత్సరానికి ${interestCalc.annualPct.toFixed(1)}%)`,
              `తేదీలు: ${startDate} నుండి ${endDate}`,
              `కాలం: ${durTe} (${interestCalc.totalMonths.toFixed(2)} నెలలు)`,
              `రకం: ${interestType === 'simple' ? 'సాధారణ వడ్డీ' : 'చక్రవడ్డీ'}`,
              `-------------------------`,
              `మొత్తం వడ్డీ: ${formatINR(Math.round(interestCalc.interest))}`,
              `చెల్లించాల్సిన మొత్తం: ${formatINR(Math.round(interestCalc.totalAmount))}`,
            ].join('\n')
          : [
              `Village Interest Calculation - ManaTools`,
              `-------------------------`,
              `Principal: ${formatINR(principal)}`,
              `Rate: ₹${rupeeRate} per ₹100/month (${interestCalc.annualPct.toFixed(1)}% p.a.)`,
              `Period: ${startDate} to ${endDate} (${durEn})`,
              `Type: ${interestType === 'simple' ? 'Simple Interest' : 'Compound Yearly'}`,
              `-------------------------`,
              `Total Interest: ${formatINR(Math.round(interestCalc.interest))}`,
              `Total Payable: ${formatINR(Math.round(interestCalc.totalAmount))}`,
            ].join('\n');
      onShareTextChange(text);
    } else {
      const text =
        lang === 'te'
          ? [
              `బంగారం కొనుగోలు బిల్లు (${purity}) - ManaTools`,
              `-------------------------`,
              `బరువు: ${goldCalc.g} గ్రాములు | ధర: ${formatINR(goldCalc.rate)}/గ్రా.`,
              `బంగారం విలువ: ${formatINR(Math.round(goldCalc.goldValue))}`,
              `తరుగు (${goldCalc.wPct}% = ${goldCalc.wastageGrams.toFixed(2)}g): ${formatINR(Math.round(goldCalc.wastageValue))}`,
              `మజూరీ (Making): ${formatINR(Math.round(goldCalc.makingCharges))}`,
              `GST (3%): ${formatINR(Math.round(goldCalc.gstAmount))}`,
              `-------------------------`,
              `తుది బిల్లు: ${formatINR(Math.round(goldCalc.finalBill))}`,
            ].join('\n')
          : [
              `Gold Jewellery Bill (${purity}) - ManaTools`,
              `-------------------------`,
              `Weight: ${goldCalc.g} g | Rate: ${formatINR(goldCalc.rate)}/g`,
              `Gold Value: ${formatINR(Math.round(goldCalc.goldValue))}`,
              `Wastage (${goldCalc.wPct}% = ${goldCalc.wastageGrams.toFixed(2)}g): ${formatINR(Math.round(goldCalc.wastageValue))}`,
              `Making Charges: ${formatINR(Math.round(goldCalc.makingCharges))}`,
              `GST (3%): ${formatINR(Math.round(goldCalc.gstAmount))}`,
              `-------------------------`,
              `Final Bill: ${formatINR(Math.round(goldCalc.finalBill))}`,
            ].join('\n');
      onShareTextChange(text);
    }
  }, [tab, lang, interestCalc, goldCalc, principal, rupeeRate, startDate, endDate, interestType, purity, onShareTextChange]);

  return (
    <div className="space-y-6">
      <SegmentedTabs
        value={tab}
        onChange={setTab}
        tabs={[
          { id: 'interest', label: lang === 'te' ? 'గ్రామీణ వడ్డీ' : 'Village Interest' },
          { id: 'gold', label: lang === 'te' ? 'బంగారం & GST' : 'Gold Calculator' },
        ]}
      />

      {tab === 'interest' ? (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-500 dark:text-slate-400 mr-1">
              {lang === 'te' ? 'త్వరిత వడ్డీ:' : 'Quick rate:'}
            </span>
            {[1, 1.5, 2, 2.5, 3].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRupeeRate(r)}
                className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-medium tabular-nums transition-colors ${
                  rupeeRate === r
                    ? 'bg-amber-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                ₹{r} {lang === 'te' ? 'వడ్డీ' : ''}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label={lang === 'te' ? 'అసలు మొత్తం (₹)' : 'Principal Amount (₹)'}>
              <input
                type="number"
                min={0}
                step={1000}
                className={inputCls}
                value={principal || ''}
                onChange={(e) => setPrincipal(Number(e.target.value))}
              />
            </Field>
            <Field
              label={lang === 'te' ? 'నెలకు ₹100 కు వడ్డీ (₹)' : 'Rate per ₹100 / month (₹)'}
              hint={`${interestCalc.annualPct.toFixed(1)}% / yr`}
            >
              <input
                type="number"
                min={0}
                step={0.25}
                className={inputCls}
                value={rupeeRate}
                onChange={(e) => setRupeeRate(Number(e.target.value))}
              />
            </Field>
            <Field label={lang === 'te' ? 'ప్రారంభ తేదీ' : 'Start Date'}>
              <input
                type="date"
                className={inputCls}
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </Field>
            <Field label={lang === 'te' ? 'ముగింపు తేదీ' : 'End Date'}>
              <input
                type="date"
                className={inputCls}
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </Field>
          </div>

          <SegmentedTabs
            value={interestType}
            onChange={setInterestType}
            tabs={[
              { id: 'simple', label: lang === 'te' ? 'సాధారణ వడ్డీ' : 'Simple Interest' },
              { id: 'compound', label: lang === 'te' ? 'చక్రవడ్డీ (సంవత్సరానికి)' : 'Compound (Yearly)' },
            ]}
          />

          {interestCalc.invalidRange ? (
            <p className="text-sm text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10 p-3.5 rounded-xl">
              {lang === 'te'
                ? 'ముగింపు తేదీ ప్రారంభ తేదీ కంటే తర్వాత ఉండాలి.'
                : 'End date must be after start date.'}
            </p>
          ) : (
            <>
              <HeroResult
                label={lang === 'te' ? 'చెల్లించాల్సిన మొత్తం (అసలు + వడ్డీ)' : 'Total Payable Amount'}
                value={formatINR(Math.round(interestCalc.totalAmount))}
                sub={
                  lang === 'te'
                    ? `కాలం: ${interestCalc.years} సం. ${interestCalc.months} నెల. ${interestCalc.days} రోజులు (${interestCalc.totalMonths.toFixed(2)} నెలలు)`
                    : `Duration: ${interestCalc.years}y ${interestCalc.months}m ${interestCalc.days}d (${interestCalc.totalMonths.toFixed(2)} months)`
                }
                accentClass="bg-amber-600 text-white dark:bg-amber-500/20 dark:text-amber-100 dark:border dark:border-amber-500/30"
              />

              <div className="divide-y divide-slate-200/80 dark:divide-slate-800 border-t border-b border-slate-200/80 dark:border-slate-800">
                <ResultRow label={lang === 'te' ? 'అసలు (Principal)' : 'Principal'} value={formatINR(principal)} />
                <ResultRow
                  label={lang === 'te' ? 'మొత్తం వడ్డీ' : 'Total Interest'}
                  value={formatINR(Math.round(interestCalc.interest))}
                  highlight
                />
                <ResultRow
                  label={lang === 'te' ? 'వార్షిక వడ్డీ శాతం' : 'Annual Interest Rate'}
                  value={`${interestCalc.annualPct.toFixed(2)}% p.a.`}
                />
              </div>
            </>
          )}
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            {(['22K', '24K', '18K'] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => {
                  setPurity(p);
                  setRatePerGram(p === '24K' ? 8120 : p === '22K' ? 7450 : 6090);
                }}
                className={`min-h-[34px] px-3.5 py-1 rounded-lg text-xs font-semibold transition-colors ${
                  purity === p
                    ? 'bg-amber-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {p === '22K' ? '22K (916)' : p}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label={lang === 'te' ? 'బంగారం బరువు (గ్రాములు)' : 'Gold Weight (Grams)'}>
              <input
                type="number"
                min={0}
                step={0.1}
                className={inputCls}
                value={grams || ''}
                onChange={(e) => setGrams(Number(e.target.value))}
              />
            </Field>
            <Field label={lang === 'te' ? `ఈరోజు ${purity} ధర / గ్రాము (₹)` : `Today's ${purity} Rate / Gram (₹)`}>
              <input
                type="number"
                min={0}
                step={50}
                className={inputCls}
                value={ratePerGram || ''}
                onChange={(e) => setRatePerGram(Number(e.target.value))}
              />
            </Field>
            <Field
              label={lang === 'te' ? 'తరుగు / Wastage (%)' : 'Wastage (%)'}
              hint={`${goldCalc.wastageGrams.toFixed(2)} g`}
            >
              <input
                type="number"
                min={0}
                max={40}
                step={0.5}
                className={inputCls}
                value={wastagePct}
                onChange={(e) => setWastagePct(Number(e.target.value))}
              />
            </Field>
            <Field
              label={
                makingType === 'flat'
                  ? lang === 'te' ? 'మజూరీ / Making Charges (₹)' : 'Making Charges (₹ Flat)'
                  : lang === 'te' ? 'మజూరీ / గ్రాము (₹/g)' : 'Making Charges (₹ / gram)'
              }
            >
              <div className="flex gap-2">
                <input
                  type="number"
                  min={0}
                  step={100}
                  className={inputCls}
                  value={makingValue}
                  onChange={(e) => setMakingValue(Number(e.target.value))}
                />
                <button
                  type="button"
                  onClick={() => setMakingType((prev) => (prev === 'flat' ? 'perGram' : 'flat'))}
                  className="min-h-[44px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200 shrink-0"
                >
                  {makingType === 'flat' ? '₹' : '₹/g'}
                </button>
              </div>
            </Field>
          </div>

          <HeroResult
            label={lang === 'te' ? 'తుది బంగారం బిల్లు (3% GST తో)' : 'Final Accurate Jewellery Bill (incl. 3% GST)'}
            value={formatINR(Math.round(goldCalc.finalBill))}
            sub={`${lang === 'te' ? 'గ్రాముకు తుది ధర' : 'Effective cost/gram'}: ${formatINR(Math.round(goldCalc.effectivePerGram))}`}
            accentClass="bg-amber-600 text-white dark:bg-amber-500/20 dark:text-amber-100 dark:border dark:border-amber-500/30"
          />

          <div className="divide-y divide-slate-200/80 dark:divide-slate-800 border-t border-b border-slate-200/80 dark:border-slate-800">
            <ResultRow
              label={lang === 'te' ? 'నికర బంగారం విలువ' : 'Net Gold Value'}
              value={formatINR(Math.round(goldCalc.goldValue))}
              sub={`${goldCalc.g}g × ${formatINR(goldCalc.rate)}`}
            />
            <ResultRow
              label={lang === 'te' ? `తరుగు / Wastage (${goldCalc.wPct}%)` : `Wastage (${goldCalc.wPct}%)`}
              value={formatINR(Math.round(goldCalc.wastageValue))}
              sub={`+${goldCalc.wastageGrams.toFixed(2)} g`}
            />
            <ResultRow
              label={lang === 'te' ? 'మజూరీ (Making Charges)' : 'Making Charges'}
              value={formatINR(Math.round(goldCalc.makingCharges))}
            />
            <ResultRow
              label={lang === 'te' ? 'GST ముందు మొత్తం' : 'Subtotal before GST'}
              value={formatINR(Math.round(goldCalc.subTotal))}
            />
            <ResultRow
              label={lang === 'te' ? 'GST (3%)' : 'GST (3%)'}
              value={formatINR(Math.round(goldCalc.gstAmount))}
              highlight
            />
          </div>
        </div>
      )}
    </div>
  );
}
