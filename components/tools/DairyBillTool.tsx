import { useEffect, useMemo, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { DairyEntry, ToolHandleProps } from '../../types';
import { createId, formatINR, getTodayISO, loadStorage, saveStorage } from '../../utils/format';
import { Field, HeroResult, inputCls, ResultRow, SegmentedTabs } from '../ToolUI';

const STORAGE_KEY = 'manatools_dairy_log';

export default function DairyBillTool({
  lang,
  onShareTextChange,
  onRegisterReset,
  onToast,
}: ToolHandleProps) {
  const [liters, setLiters] = useState(5);
  const [fat, setFat] = useState(6.5);
  const [snf, setSnf] = useState(8.5);
  const [ratePerFat, setRatePerFat] = useState(7.5);
  const [snfBonusRate, setSnfBonusRate] = useState(0);
  const [date, setDate] = useState(getTodayISO());
  const [shift, setShift] = useState<'morning' | 'evening'>('morning');
  const [animal, setAnimal] = useState<'buffalo' | 'cow'>('buffalo');
  const [log, setLog] = useState<DairyEntry[]>(() => loadStorage<DairyEntry[]>(STORAGE_KEY, []));

  useEffect(() => {
    saveStorage(STORAGE_KEY, log);
  }, [log]);

  useEffect(() => {
    onRegisterReset(() => {
      setLiters(5);
      setFat(animal === 'cow' ? 4.2 : 6.5);
      setSnf(8.5);
      setRatePerFat(7.5);
      setSnfBonusRate(0);
      setDate(getTodayISO());
    });
  }, [onRegisterReset, animal]);

  const calc = useMemo(() => {
    const safeLiters = Math.max(0, liters || 0);
    const safeFat = Math.max(0, fat || 0);
    const safeSnf = Math.max(0, snf || 0);
    const safeRateFat = Math.max(0, ratePerFat || 0);
    const safeSnfRate = Math.max(0, snfBonusRate || 0);

    const ratePerLiter = safeFat * safeRateFat + safeSnf * safeSnfRate;
    const totalAmount = safeLiters * ratePerLiter;
    return { safeLiters, safeFat, safeSnf, ratePerLiter, totalAmount };
  }, [liters, fat, snf, ratePerFat, snfBonusRate]);

  const summary = useMemo(() => {
    const totalLiters = log.reduce((sum, e) => sum + e.liters, 0);
    const totalAmount = log.reduce((sum, e) => sum + e.amount, 0);
    const avgFat = totalLiters > 0 ? log.reduce((sum, e) => sum + e.fat * e.liters, 0) / totalLiters : 0;
    return { totalLiters, totalAmount, avgFat };
  }, [log]);

  useEffect(() => {
    const lines =
      lang === 'te'
        ? [
            `పాల కేంద్రం బిల్లు - ManaTools (మన టూల్స్)`,
            `-------------------------`,
            `తేదీ: ${date} (${shift === 'morning' ? 'ఉదయం' : 'సాయంత్రం'})`,
            `పాలు: ${animal === 'buffalo' ? 'గేదె పాలు' : 'ఆవు పాలు'}`,
            `పరిమాణం: ${calc.safeLiters} లీటర్లు | ఫ్యాట్: ${calc.safeFat}%${calc.safeSnf > 0 ? ` | SNF: ${calc.safeSnf}%` : ''}`,
            `లీటర్ ధర: ${formatINR(calc.ratePerLiter, 2)}`,
            `ఈ ఎంట్రీ మొత్తం: ${formatINR(calc.totalAmount, 2)}`,
          ]
        : [
            `Dairy Milk Bill - ManaTools`,
            `-------------------------`,
            `Date: ${date} (${shift === 'morning' ? 'Morning' : 'Evening'})`,
            `Type: ${animal === 'buffalo' ? 'Buffalo' : 'Cow'}`,
            `Qty: ${calc.safeLiters} L | Fat: ${calc.safeFat}%${calc.safeSnf > 0 ? ` | SNF: ${calc.safeSnf}%` : ''}`,
            `Rate per Liter: ${formatINR(calc.ratePerLiter, 2)}`,
            `Entry Total: ${formatINR(calc.totalAmount, 2)}`,
          ];

    if (log.length > 0) {
      lines.push(
        ``,
        lang === 'te'
          ? `15 రోజుల లాగ్ మొత్తం (${log.length} ఎంట్రీలు):`
          : `15-Day Log Summary (${log.length} entries):`,
        lang === 'te'
          ? `మొత్తం లీటర్లు: ${summary.totalLiters.toFixed(1)} L | సగటు ఫ్యాట్: ${summary.avgFat.toFixed(1)}%`
          : `Total Liters: ${summary.totalLiters.toFixed(1)} L | Avg Fat: ${summary.avgFat.toFixed(1)}%`,
        lang === 'te'
          ? `మొత్తం బిల్లు: ${formatINR(summary.totalAmount, 2)}`
          : `Total Bill: ${formatINR(summary.totalAmount, 2)}`
      );
    }

    onShareTextChange(lines.join('\n'));
  }, [calc, date, shift, animal, log.length, summary, lang, onShareTextChange]);

  const handleAddEntry = () => {
    if (calc.safeLiters <= 0 || calc.ratePerLiter <= 0) {
      onToast(lang === 'te' ? 'సరైన లీటర్లు మరియు ఫ్యాట్ % నమోదు చేయండి' : 'Enter valid liters and fat %');
      return;
    }
    const entry: DairyEntry = {
      id: createId(),
      date,
      shift,
      animal,
      liters: calc.safeLiters,
      fat: calc.safeFat,
      snf: calc.safeSnf,
      ratePerLiter: Math.round(calc.ratePerLiter * 100) / 100,
      amount: Math.round(calc.totalAmount * 100) / 100,
    };
    setLog((prev) => [entry, ...prev].slice(0, 60));
    onToast(lang === 'te' ? '15 రోజుల లాగ్‌లో సేవ్ చేయబడింది' : 'Added to 15-day dairy log');
  };

  const handleDelete = (id: string) => {
    setLog((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearLog = () => {
    setLog([]);
    onToast(lang === 'te' ? 'లాగ్ క్లియర్ చేయబడింది' : 'Dairy log cleared');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <SegmentedTabs
          value={animal}
          onChange={(v) => {
            setAnimal(v);
            setFat(v === 'cow' ? 4.2 : 6.5);
            setRatePerFat(v === 'cow' ? 7.0 : 7.5);
          }}
          tabs={[
            { id: 'buffalo', label: lang === 'te' ? 'గేదె పాలు' : 'Buffalo' },
            { id: 'cow', label: lang === 'te' ? 'ఆవు పాలు' : 'Cow' },
          ]}
        />
        <SegmentedTabs
          value={shift}
          onChange={setShift}
          tabs={[
            { id: 'morning', label: lang === 'te' ? 'ఉదయం' : 'Morning' },
            { id: 'evening', label: lang === 'te' ? 'సాయంత్రం' : 'Evening' },
          ]}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label={lang === 'te' ? 'తేదీ' : 'Date'}>
          <input type="date" className={inputCls} value={date} onChange={(e) => setDate(e.target.value)} />
        </Field>

        <Field label={lang === 'te' ? 'పాల పరిమాణం (లీటర్లు)' : 'Milk Quantity (Liters)'}>
          <input
            type="number"
            min={0}
            step={0.5}
            className={inputCls}
            value={liters || ''}
            onChange={(e) => setLiters(Number(e.target.value))}
          />
        </Field>

        <Field label={lang === 'te' ? 'ఫ్యాట్ % (Fat %)' : 'Fat %'}>
          <input
            type="number"
            min={0}
            max={15}
            step={0.1}
            className={inputCls}
            value={fat || ''}
            onChange={(e) => setFat(Number(e.target.value))}
          />
        </Field>

        <Field
          label={lang === 'te' ? 'ఫ్యాట్ యూనిట్ ధర (₹)' : 'Rate per Fat Unit (₹)'}
          hint={lang === 'te' ? 'ఉదా: ₹7.50' : 'e.g. ₹7.50'}
        >
          <input
            type="number"
            min={0}
            step={0.1}
            className={inputCls}
            value={ratePerFat || ''}
            onChange={(e) => setRatePerFat(Number(e.target.value))}
          />
        </Field>

        <Field
          label={lang === 'te' ? 'SNF % (ఐచ్ఛికం)' : 'SNF % (Optional)'}
        >
          <input
            type="number"
            min={0}
            max={15}
            step={0.1}
            className={inputCls}
            value={snf || ''}
            onChange={(e) => setSnf(Number(e.target.value))}
          />
        </Field>

        <Field
          label={lang === 'te' ? 'SNF అదనపు ధర (₹, ఐచ్ఛికం)' : 'SNF Bonus Rate (₹, Optional)'}
          hint={lang === 'te' ? 'సాధారణంగా 0' : 'Default 0'}
        >
          <input
            type="number"
            min={0}
            step={0.1}
            className={inputCls}
            value={snfBonusRate}
            onChange={(e) => setSnfBonusRate(Number(e.target.value))}
          />
        </Field>
      </div>

      <HeroResult
        label={lang === 'te' ? 'ఈ ఎంట్రీ పాల బిల్లు' : 'Total Bill for This Entry'}
        value={formatINR(calc.totalAmount, 2)}
        sub={`${lang === 'te' ? 'లీటర్ ధర' : 'Rate per liter'}: ${formatINR(calc.ratePerLiter, 2)} · ${calc.safeLiters} L × ${calc.safeFat}% Fat`}
        accentClass="bg-sky-600 text-white dark:bg-sky-500/20 dark:text-sky-100 dark:border dark:border-sky-500/30"
      />

      <button
        type="button"
        onClick={handleAddEntry}
        className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity active:scale-[0.99]"
      >
        <Plus className="w-4 h-4" />
        {lang === 'te' ? '15 రోజుల లాగ్‌లో చేర్చండి' : 'Add to 15-Day Log'}
      </button>

      {/* Saved 15-Day Log */}
      <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
            {lang === 'te' ? `15 రోజుల పాల లాగ్ (${log.length})` : `15-Day Dairy Log (${log.length})`}
          </h4>
          {log.length > 0 && (
            <button
              type="button"
              onClick={handleClearLog}
              className="text-xs font-medium text-rose-600 dark:text-rose-400 hover:underline min-h-[36px] px-2"
            >
              {lang === 'te' ? 'అన్నీ తీసేయి' : 'Clear All'}
            </button>
          )}
        </div>

        {log.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400 py-6 text-center bg-slate-50 dark:bg-slate-800/40 rounded-xl">
            {lang === 'te'
              ? 'ఇంకా ఎంట్రీలు లేవు. పైన ఉన్న బటన్ నొక్కి రోజువారీ పాల లెక్క సేవ్ చేయండి.'
              : 'No saved entries yet. Add daily milk deliveries to track your 15-day bill.'}
          </p>
        ) : (
          <>
            <div className="divide-y divide-slate-200/70 dark:divide-slate-800 border-t border-b border-slate-200/70 dark:border-slate-800">
              <ResultRow
                label={lang === 'te' ? 'మొత్తం పాలు' : 'Total Milk Quantity'}
                value={`${summary.totalLiters.toFixed(1)} L`}
                sub={`${lang === 'te' ? 'సగటు ఫ్యాట్' : 'Avg Fat'}: ${summary.avgFat.toFixed(2)}%`}
              />
              <ResultRow
                label={lang === 'te' ? 'మొత్తం 15 రోజుల బిల్లు' : 'Cumulative Payout'}
                value={formatINR(summary.totalAmount, 2)}
                highlight
              />
            </div>

            <div className="overflow-x-auto -mx-1 px-1">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-xs text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
                    <th className="py-2 pr-2 font-medium">{lang === 'te' ? 'తేదీ' : 'Date'}</th>
                    <th className="py-2 pr-2 font-medium">{lang === 'te' ? 'లీ.' : 'Qty'}</th>
                    <th className="py-2 pr-2 font-medium">{lang === 'te' ? 'ఫ్యాట్' : 'Fat'}</th>
                    <th className="py-2 pr-2 font-medium text-right">{lang === 'te' ? 'మొత్తం' : 'Amount'}</th>
                    <th className="py-2 w-10" aria-label="Delete" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                  {log.map((entry) => (
                    <tr key={entry.id} className="text-slate-800 dark:text-slate-200">
                      <td className="py-2.5 pr-2 whitespace-nowrap">
                        <div className="font-mono text-xs tabular-nums">{entry.date}</div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {entry.shift === 'morning'
                            ? lang === 'te' ? 'ఉదయం' : 'AM'
                            : lang === 'te' ? 'సాయంత్రం' : 'PM'}
                          {' · '}
                          {entry.animal === 'buffalo'
                            ? lang === 'te' ? 'గేదె' : 'Buff'
                            : lang === 'te' ? 'ఆవు' : 'Cow'}
                        </div>
                      </td>
                      <td className="py-2.5 pr-2 font-mono tabular-nums whitespace-nowrap">{entry.liters}L</td>
                      <td className="py-2.5 pr-2 font-mono tabular-nums whitespace-nowrap">{entry.fat}%</td>
                      <td className="py-2.5 pr-2 font-mono tabular-nums text-right font-medium whitespace-nowrap">
                        {formatINR(entry.amount, 2)}
                      </td>
                      <td className="py-2.5 text-right">
                        <button
                          type="button"
                          onClick={() => handleDelete(entry.id)}
                          aria-label={lang === 'te' ? 'తొలగించు' : 'Delete entry'}
                          className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
