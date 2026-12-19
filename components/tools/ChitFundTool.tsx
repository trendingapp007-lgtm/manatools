import { useEffect, useMemo, useState } from 'react';
import { ToolHandleProps } from '../../types';
import { formatINR } from '../../utils/format';
import { Field, HeroResult, inputCls, ResultRow } from '../ToolUI';

const DEFAULTS = {
  chitValue: 500000,
  months: 20,
  commissionPct: 5,
  currentMonth: 5,
  bidAmount: 120000,
};

export default function ChitFundTool({
  lang,
  onShareTextChange,
  onRegisterReset,
}: ToolHandleProps) {
  const [chitValue, setChitValue] = useState(DEFAULTS.chitValue);
  const [months, setMonths] = useState(DEFAULTS.months);
  const [commissionPct, setCommissionPct] = useState(DEFAULTS.commissionPct);
  const [currentMonth, setCurrentMonth] = useState(DEFAULTS.currentMonth);
  const [bidAmount, setBidAmount] = useState(DEFAULTS.bidAmount);

  useEffect(() => {
    onRegisterReset(() => {
      setChitValue(DEFAULTS.chitValue);
      setMonths(DEFAULTS.months);
      setCommissionPct(DEFAULTS.commissionPct);
      setCurrentMonth(DEFAULTS.currentMonth);
      setBidAmount(DEFAULTS.bidAmount);
    });
  }, [onRegisterReset]);

  const calc = useMemo(() => {
    const safeMonths = Math.max(1, Math.floor(months || 1));
    const safeChit = Math.max(0, chitValue || 0);
    const safeCommPct = Math.max(0, Math.min(20, commissionPct || 0));
    const safeBid = Math.max(0, Math.min(safeChit, bidAmount || 0));
    const safeCurMonth = Math.max(1, Math.min(safeMonths, Math.floor(currentMonth || 1)));

    const grossInstallment = safeChit / safeMonths;
    const commissionAmt = safeChit * (safeCommPct / 100);
    const netPayableToBidder = safeChit - safeBid;
    const dividendPool = Math.max(0, safeBid - commissionAmt);
    const dividendPerMember = dividendPool / safeMonths;
    const actualInstallment = Math.max(0, grossInstallment - dividendPerMember);
    const remainingMonths = safeMonths - safeCurMonth;
    const bidTooLow = safeBid < commissionAmt;
    const bidExceeded = (bidAmount || 0) > safeChit;

    return {
      safeMonths,
      safeChit,
      safeCommPct,
      safeBid,
      safeCurMonth,
      grossInstallment,
      commissionAmt,
      netPayableToBidder,
      dividendPool,
      dividendPerMember,
      actualInstallment,
      remainingMonths,
      bidTooLow,
      bidExceeded,
    };
  }, [chitValue, months, commissionPct, currentMonth, bidAmount]);

  useEffect(() => {
    const text =
      lang === 'te'
        ? [
            `చీటీ పాట లెక్క - ManaTools (మన టూల్స్)`,
            `-------------------------`,
            `మొత్తం చీటీ విలువ: ${formatINR(calc.safeChit)}`,
            `మొత్తం నెలలు/సభ్యులు: ${calc.safeMonths}`,
            `ప్రస్తుత నెల: ${calc.safeCurMonth}`,
            `పాట మొత్తం (Bid): ${formatINR(calc.safeBid)}`,
            `ఫోర్‌మన్ కమిషన్ (${calc.safeCommPct}%): ${formatINR(calc.commissionAmt)}`,
            `-------------------------`,
            `పాడిన వారికి వచ్చే నికర మొత్తం: ${formatINR(calc.netPayableToBidder)}`,
            `ఒక్కో సభ్యుడి డివిడెండ్: ${formatINR(calc.dividendPerMember)}`,
            `ఈ నెల కట్టాల్సిన అసలు వాయిదా: ${formatINR(calc.actualInstallment)}`,
          ].join('\n')
        : [
            `Chit Fund Auction Calculation - ManaTools`,
            `-------------------------`,
            `Total Chit Value: ${formatINR(calc.safeChit)}`,
            `Months / Members: ${calc.safeMonths}`,
            `Current Month: ${calc.safeCurMonth}`,
            `Auction Bid Amount: ${formatINR(calc.safeBid)}`,
            `Foreman Commission (${calc.safeCommPct}%): ${formatINR(calc.commissionAmt)}`,
            `-------------------------`,
            `Net Payable to Bidder: ${formatINR(calc.netPayableToBidder)}`,
            `Dividend per Member: ${formatINR(calc.dividendPerMember)}`,
            `Actual Monthly Installment: ${formatINR(calc.actualInstallment)}`,
          ].join('\n');
    onShareTextChange(text);
  }, [calc, lang, onShareTextChange]);

  const presetValues = [100000, 200000, 500000, 1000000];

  return (
    <div className="space-y-6">
      {/* Quick chit value presets */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs text-slate-500 dark:text-slate-400 mr-1">
          {lang === 'te' ? 'త్వరిత ఎంపిక:' : 'Quick presets:'}
        </span>
        {presetValues.map((val) => (
          <button
            key={val}
            type="button"
            onClick={() => {
              setChitValue(val);
              setBidAmount(Math.round(val * 0.24));
            }}
            className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-medium tabular-nums transition-colors ${
              chitValue === val
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {val >= 100000 ? `₹${val / 100000}L` : formatINR(val)}
          </button>
        ))}
      </div>

      {/* Inputs Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field
          label={lang === 'te' ? 'మొత్తం చీటీ విలువ (₹)' : 'Total Chit Value (₹)'}
        >
          <input
            type="number"
            min={0}
            step={10000}
            className={inputCls}
            value={chitValue || ''}
            onChange={(e) => setChitValue(Number(e.target.value))}
          />
        </Field>

        <Field
          label={lang === 'te' ? 'మొత్తం నెలలు / సభ్యులు' : 'Total Months / Members'}
        >
          <input
            type="number"
            min={1}
            max={120}
            className={inputCls}
            value={months || ''}
            onChange={(e) => setMonths(Number(e.target.value))}
          />
        </Field>

        <Field
          label={lang === 'te' ? 'ఫోర్‌మన్ కమిషన్ (%)' : 'Foreman Commission (%)'}
          hint={lang === 'te' ? 'సాధారణంగా 5%' : 'Usually 5%'}
        >
          <input
            type="number"
            min={0}
            max={20}
            step={0.5}
            className={inputCls}
            value={commissionPct}
            onChange={(e) => setCommissionPct(Number(e.target.value))}
          />
        </Field>

        <Field
          label={lang === 'te' ? 'ప్రస్తుత నెల సంఖ్య' : 'Current Month Number'}
          hint={`${lang === 'te' ? 'మిగిలిన నెలలు' : 'Remaining'}: ${calc.remainingMonths}`}
        >
          <input
            type="number"
            min={1}
            max={Math.max(1, months)}
            className={inputCls}
            value={currentMonth || ''}
            onChange={(e) => setCurrentMonth(Number(e.target.value))}
          />
        </Field>

        <div className="sm:col-span-2">
          <Field
            label={lang === 'te' ? 'పాట మొత్తం / బిడ్ (₹)' : 'Bid / Auction Amount (₹)'}
            hint={
              calc.safeChit > 0
                ? `${((calc.safeBid / calc.safeChit) * 100).toFixed(1)}%`
                : undefined
            }
          >
            <input
              type="number"
              min={0}
              step={1000}
              className={inputCls}
              value={bidAmount || ''}
              onChange={(e) => setBidAmount(Number(e.target.value))}
            />
          </Field>
          {calc.bidExceeded && (
            <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
              {lang === 'te'
                ? 'పాట మొత్తం చీటీ విలువ కంటే ఎక్కువ ఉండకూడదు.'
                : 'Bid amount cannot exceed total chit value.'}
            </p>
          )}
          {calc.bidTooLow && !calc.bidExceeded && (
            <p className="mt-1.5 text-xs text-amber-700 dark:text-amber-400">
              {lang === 'te'
                ? 'పాట మొత్తం కమిషన్ కంటే తక్కువగా ఉన్నందున డివిడెండ్ ₹0 గా ఉంటుంది.'
                : 'Bid is lower than foreman commission, so dividend is ₹0.'}
            </p>
          )}
        </div>
      </div>

      {/* Results */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <HeroResult
          label={lang === 'te' ? 'పాడిన వారికి వచ్చే నికర మొత్తం' : 'Net Amount Payable to Bidder'}
          value={formatINR(calc.netPayableToBidder)}
          sub={
            lang === 'te'
              ? `చీటీ విలువ − పాట మొత్తం`
              : `Chit Value − Bid Amount`
          }
          accentClass="bg-emerald-600 text-white dark:bg-emerald-500/20 dark:text-emerald-100 dark:border dark:border-emerald-500/30"
        />
        <HeroResult
          label={lang === 'te' ? 'ఈ నెల కట్టాల్సిన అసలు వాయిదా' : 'Actual Monthly Installment'}
          value={formatINR(calc.actualInstallment)}
          sub={
            lang === 'te'
              ? `ఒక్కో సభ్యుడి డివిడెండ్: ${formatINR(calc.dividendPerMember)}`
              : `Dividend per member: ${formatINR(calc.dividendPerMember)}`
          }
          accentClass="bg-slate-900 text-white dark:bg-slate-800 dark:text-slate-100 dark:border dark:border-slate-700"
        />
      </div>

      <div className="divide-y divide-slate-200/80 dark:divide-slate-800 border-t border-b border-slate-200/80 dark:border-slate-800">
        <ResultRow
          label={lang === 'te' ? 'సాధారణ నెలవారీ వాయిదా (డివిడెండ్ ముందు)' : 'Gross Monthly Installment'}
          value={formatINR(calc.grossInstallment)}
        />
        <ResultRow
          label={
            lang === 'te'
              ? `ఫోర్‌మన్ కమిషన్ (${calc.safeCommPct}%)`
              : `Foreman Commission (${calc.safeCommPct}%)`
          }
          value={formatINR(calc.commissionAmt)}
        />
        <ResultRow
          label={lang === 'te' ? 'మొత్తం డివిడెండ్ (పాట − కమిషన్)' : 'Total Dividend Pool'}
          value={formatINR(calc.dividendPool)}
        />
        <ResultRow
          label={lang === 'te' ? 'ఒక్కో సభ్యుడికి తగ్గే డివిడెండ్' : 'Dividend per Member'}
          value={formatINR(calc.dividendPerMember)}
          highlight
        />
      </div>
    </div>
  );
}
