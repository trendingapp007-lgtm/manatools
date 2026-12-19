import { useEffect, useMemo, useState } from 'react';
import { ToolHandleProps } from '../../types';
import { formatINR, formatLakhs, formatNum } from '../../utils/format';
import { Field, HeroResult, inputCls, ResultRow, SegmentedTabs } from '../ToolUI';

type QualityTier = 'budget' | 'standard' | 'premium';

const TIERS: Record<
  QualityTier,
  {
    ratePerSqft: number;
    cementPerSqft: number;
    sandCuftPerSqft: number;
    steelPerSqft: number;
    bricksPerSqft: number;
    aggregateCuftPerSqft: number;
    labelTe: string;
    labelEn: string;
    descTe: string;
    descEn: string;
  }
> = {
  budget: {
    ratePerSqft: 1450,
    cementPerSqft: 0.38,
    sandCuftPerSqft: 1.65,
    steelPerSqft: 3.2,
    bricksPerSqft: 8.2,
    aggregateCuftPerSqft: 1.25,
    labelTe: 'బడ్జెట్ (సాధారణం)',
    labelEn: 'Budget',
    descTe: 'సాధారణ టైల్స్, ఫిట్టింగ్‌లు & పెయింట్',
    descEn: 'Standard flooring, fittings & basic finish',
  },
  standard: {
    ratePerSqft: 1850,
    cementPerSqft: 0.42,
    sandCuftPerSqft: 1.8,
    steelPerSqft: 3.8,
    bricksPerSqft: 8.5,
    aggregateCuftPerSqft: 1.35,
    labelTe: 'స్టాండర్డ్ (మధ్యస్థం)',
    labelEn: 'Standard',
    descTe: 'విట్రిఫైడ్ టైల్స్, టేకు ఫ్రేమ్, మంచి నాణ్యత',
    descEn: 'Vitrified tiles, teak door frames & branded fittings',
  },
  premium: {
    ratePerSqft: 2450,
    cementPerSqft: 0.46,
    sandCuftPerSqft: 1.95,
    steelPerSqft: 4.5,
    bricksPerSqft: 9.0,
    aggregateCuftPerSqft: 1.5,
    labelTe: 'ప్రీమియం (లగ్జరీ)',
    labelEn: 'Premium',
    descTe: 'గ్రానైట్/మార్బుల్, ఫాల్స్ సీలింగ్, ప్రీమియం ఇంటీరియర్',
    descEn: 'Granite/marble, false ceiling & luxury interiors',
  },
};

export default function HouseEstimatorTool({
  lang,
  onShareTextChange,
  onRegisterReset,
}: ToolHandleProps) {
  const [unit, setUnit] = useState<'sqft' | 'gajam'>('sqft');
  const [areaInput, setAreaInput] = useState(1200);
  const [tier, setTier] = useState<QualityTier>('standard');

  useEffect(() => {
    onRegisterReset(() => {
      setUnit('sqft');
      setAreaInput(1200);
      setTier('standard');
    });
  }, [onRegisterReset]);

  const calc = useMemo(() => {
    const safeArea = Math.max(0, areaInput || 0);
    const sqft = unit === 'gajam' ? safeArea * 9 : safeArea;
    const cfg = TIERS[tier];

    const cementBags = Math.ceil(sqft * cfg.cementPerSqft);
    const sandCuft = sqft * cfg.sandCuftPerSqft;
    const sandTons = sandCuft / 23; // ~23 cu.ft per metric ton river/M-sand
    const sandTractors = sandCuft / 100; // ~100 cu.ft per tractor load
    const steelKg = Math.round(sqft * cfg.steelPerSqft);
    const bricks = Math.ceil(sqft * cfg.bricksPerSqft);
    const aggregateCuft = sqft * cfg.aggregateCuftPerSqft;
    const aggregateTractors = aggregateCuft / 100;
    const totalCost = Math.round(sqft * cfg.ratePerSqft);

    return {
      sqft,
      cfg,
      cementBags,
      sandTons,
      sandTractors,
      steelKg,
      bricks,
      aggregateTractors,
      totalCost,
      structureCost: Math.round(totalCost * 0.65),
      finishingCost: Math.round(totalCost * 0.2),
      mepCost: Math.round(totalCost * 0.15),
    };
  }, [areaInput, unit, tier]);

  useEffect(() => {
    const text =
      lang === 'te'
        ? [
            `ఇంటి నిర్మాణ మెటీరియల్ అంచనా - ManaTools`,
            `-------------------------`,
            `విస్తీర్ణం: ${formatNum(Math.round(calc.sqft))} చ.అడుగులు (${formatNum(calc.sqft / 9, 1)} గజాలు)`,
            `నాణ్యత రకం: ${calc.cfg.labelTe} (₹${calc.cfg.ratePerSqft}/Sq.Ft)`,
            `-------------------------`,
            `సిమెంట్ బస్తాలు (50kg): ${formatNum(calc.cementBags)}`,
            `ఇసుక: ${calc.sandTons.toFixed(1)} టన్నులు (~${calc.sandTractors.toFixed(1)} ట్రాక్టర్లు)`,
            `స్టీల్ (TMT): ${formatNum(calc.steelKg)} కేజీలు (${(calc.steelKg / 1000).toFixed(2)} టన్నులు)`,
            `ఇటుకలు: ${formatNum(calc.bricks)}`,
            `కంకర: ~${calc.aggregateTractors.toFixed(1)} ట్రాక్టర్లు`,
            `-------------------------`,
            `సుమారు మొత్తం ఖర్చు: ${formatINR(calc.totalCost)} (${formatLakhs(calc.totalCost, 'te')})`,
          ].join('\n')
        : [
            `House Construction Estimate - ManaTools`,
            `-------------------------`,
            `Built-up Area: ${formatNum(Math.round(calc.sqft))} Sq.Ft (${formatNum(calc.sqft / 9, 1)} Sq.Yds)`,
            `Quality Tier: ${calc.cfg.labelEn} (₹${calc.cfg.ratePerSqft}/Sq.Ft)`,
            `-------------------------`,
            `Cement (50kg bags): ${formatNum(calc.cementBags)}`,
            `Sand: ${calc.sandTons.toFixed(1)} Tons (~${calc.sandTractors.toFixed(1)} Tractors)`,
            `Steel (TMT): ${formatNum(calc.steelKg)} kg (${(calc.steelKg / 1000).toFixed(2)} Tons)`,
            `Bricks: ${formatNum(calc.bricks)}`,
            `Aggregate (Metal): ~${calc.aggregateTractors.toFixed(1)} Tractors`,
            `-------------------------`,
            `Approx. Total Cost: ${formatINR(calc.totalCost)} (${formatLakhs(calc.totalCost, 'en')})`,
          ].join('\n');
    onShareTextChange(text);
  }, [calc, lang, onShareTextChange]);

  const handleUnitChange = (newUnit: 'sqft' | 'gajam') => {
    if (newUnit === unit) return;
    setUnit(newUnit);
    if (newUnit === 'gajam') {
      setAreaInput(Math.round(areaInput / 9));
    } else {
      setAreaInput(Math.round(areaInput * 9));
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
        <Field
          label={
            unit === 'sqft'
              ? lang === 'te' ? 'విస్తీర్ణం (చదరపు అడుగులు)' : 'Built-up Area (Sq. Feet)'
              : lang === 'te' ? 'విస్తీర్ణం (గజాలు / Sq. Yards)' : 'Built-up Area (Sq. Yards)'
          }
          hint={
            unit === 'sqft'
              ? `${formatNum(calc.sqft / 9, 1)} ${lang === 'te' ? 'గజాలు' : 'gajam'}`
              : `${formatNum(Math.round(calc.sqft))} sq.ft`
          }
        >
          <input
            type="number"
            min={0}
            step={50}
            className={inputCls}
            value={areaInput || ''}
            onChange={(e) => setAreaInput(Number(e.target.value))}
          />
        </Field>
        <SegmentedTabs
          value={unit}
          onChange={handleUnitChange}
          tabs={[
            { id: 'sqft', label: lang === 'te' ? 'చ.అడుగులు' : 'Sq. Feet' },
            { id: 'gajam', label: lang === 'te' ? 'గజాలు' : 'Sq. Yards' },
          ]}
        />
      </div>

      {/* Quality Tier Selection */}
      <div className="space-y-2">
        <div className="text-sm font-medium text-slate-700 dark:text-slate-200">
          {lang === 'te' ? 'నిర్మాణ నాణ్యత రకం' : 'Construction Quality Tier'}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {(['budget', 'standard', 'premium'] as QualityTier[]).map((t) => {
            const cfg = TIERS[t];
            const active = tier === t;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setTier(t)}
                className={`text-left p-3.5 rounded-xl border transition-all min-h-[44px] ${
                  active
                    ? 'border-orange-600 dark:border-orange-400 bg-orange-50 dark:bg-orange-500/15'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/40 hover:border-slate-300 dark:hover:border-slate-600'
                }`}
              >
                <div className="text-sm font-semibold text-slate-900 dark:text-white">
                  {lang === 'te' ? cfg.labelTe : cfg.labelEn}
                </div>
                <div className="mt-0.5 text-xs font-mono tabular-nums text-orange-700 dark:text-orange-300">
                  ₹{cfg.ratePerSqft} / sq.ft
                </div>
                <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-snug">
                  {lang === 'te' ? cfg.descTe : cfg.descEn}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <HeroResult
        label={lang === 'te' ? 'సుమారు మొత్తం నిర్మాణ ఖర్చు' : 'Approx. Total Construction Cost'}
        value={formatINR(calc.totalCost)}
        sub={`${formatLakhs(calc.totalCost, lang)} · ${formatNum(Math.round(calc.sqft))} sq.ft × ₹${calc.cfg.ratePerSqft}`}
        accentClass="bg-orange-600 text-white dark:bg-orange-500/20 dark:text-orange-100 dark:border dark:border-orange-500/30"
      />

      {/* Material Quantities */}
      <div className="divide-y divide-slate-200/80 dark:divide-slate-800 border-t border-b border-slate-200/80 dark:border-slate-800">
        <ResultRow
          label={lang === 'te' ? 'సిమెంట్ బస్తాలు (50 కేజీలు)' : 'Cement Bags (50 kg)'}
          value={`${formatNum(calc.cementBags)} ${lang === 'te' ? 'బస్తాలు' : 'bags'}`}
        />
        <ResultRow
          label={lang === 'te' ? 'ఇసుక (Sand)' : 'Sand'}
          value={`${calc.sandTons.toFixed(1)} ${lang === 'te' ? 'టన్నులు' : 'tons'}`}
          sub={`≈ ${calc.sandTractors.toFixed(1)} ${lang === 'te' ? 'ట్రాక్టర్ లోడ్‌లు' : 'tractor loads'}`}
        />
        <ResultRow
          label={lang === 'te' ? 'స్టీల్ / ఇనుము (TMT)' : 'Steel (TMT Bars)'}
          value={`${formatNum(calc.steelKg)} kg`}
          sub={`${(calc.steelKg / 1000).toFixed(2)} ${lang === 'te' ? 'టన్నులు' : 'tons'}`}
        />
        <ResultRow
          label={lang === 'te' ? 'ఇటుకలు (Bricks)' : 'Bricks (Standard 9″)'}
          value={formatNum(calc.bricks)}
        />
        <ResultRow
          label={lang === 'te' ? 'కంకర (Aggregate)' : 'Aggregate (Metal)'}
          value={`≈ ${calc.aggregateTractors.toFixed(1)} ${lang === 'te' ? 'ట్రాక్టర్లు' : 'tractors'}`}
        />
      </div>

      {/* Cost split bar */}
      <div className="space-y-2">
        <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
          {lang === 'te' ? 'దశల వారీ ఖర్చు అంచనా' : 'Phase-wise Cost Split'}
        </div>
        <div className="h-2.5 w-full rounded-full overflow-hidden flex bg-slate-100 dark:bg-slate-800">
          <div className="bg-orange-600 h-full" style={{ width: '65%' }} />
          <div className="bg-amber-500 h-full" style={{ width: '20%' }} />
          <div className="bg-teal-600 h-full" style={{ width: '15%' }} />
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-600 dark:text-slate-400 tabular-nums">
          <span>{lang === 'te' ? 'నిర్మాణం' : 'Structure'} (65%): {formatLakhs(calc.structureCost, lang)}</span>
          <span>{lang === 'te' ? 'ఫినిషింగ్' : 'Finishing'} (20%): {formatLakhs(calc.finishingCost, lang)}</span>
          <span>{lang === 'te' ? 'ఎలక్ట్రికల్/ప్లంబింగ్' : 'MEP'} (15%): {formatLakhs(calc.mepCost, lang)}</span>
        </div>
      </div>

      <p className="text-xs text-slate-500 dark:text-slate-400">
        {lang === 'te'
          ? 'గమనిక: ఇది ప్రాథమిక అంచనా మాత్రమే. ప్రాంతీయ ఇసుక/ఇటుక ధరలు, ప్లాన్ డిజైన్ ఆధారంగా ఖర్చు 10–15% మారవచ్చు.'
          : 'Note: Preliminary thumb-rule estimate. Actual quantities and costs may vary by 10–15% depending on local rates and structural design.'}
      </p>
    </div>
  );
}
