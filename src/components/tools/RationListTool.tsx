import React, { useEffect, useMemo, useState } from 'react';
import { Check, Plus, Trash2 } from 'lucide-react';
import { DEFAULT_RATION_ITEMS } from '../../data/rationDefaults';
import { RationItem, ToolHandleProps } from '../../types';
import { createId, formatINR, loadStorage, saveStorage } from '../../utils/format';
import { HeroResult, inputCls, SegmentedTabs } from '../ToolUI';

const STORAGE_KEY = 'manatools_ration_list';

export default function RationListTool({
  lang,
  onShareTextChange,
  onRegisterReset,
  onToast,
}: ToolHandleProps) {
  const [items, setItems] = useState<RationItem[]>(() => {
    const saved = loadStorage<RationItem[]>(STORAGE_KEY, []);
    return saved.length > 0 ? saved : DEFAULT_RATION_ITEMS;
  });
  const [view, setView] = useState<'all' | 'checked'>('all');
  const [customName, setCustomName] = useState('');
  const [customPrice, setCustomPrice] = useState('');
  const [customQty, setCustomQty] = useState('1');
  const [customUnit, setCustomUnit] = useState('kg');

  useEffect(() => {
    saveStorage(STORAGE_KEY, items);
  }, [items]);

  useEffect(() => {
    onRegisterReset(() => {
      setItems(DEFAULT_RATION_ITEMS);
      setView('all');
      onToast(lang === 'te' ? 'సరుకుల ధరలు & జాబితా రీసెట్ అయింది' : 'Ration list reset to defaults');
    });
  }, [onRegisterReset, lang, onToast]);

  const checkedItems = useMemo(() => items.filter((i) => i.checked), [items]);
  const totalBudget = useMemo(
    () => checkedItems.reduce((sum, i) => sum + i.price * i.qty, 0),
    [checkedItems]
  );

  const visibleItems = view === 'checked' ? checkedItems : items;

  useEffect(() => {
    const lines = [
      lang === 'te' ? `నెలవారీ కిరాణా సరుకుల జాబితా - ManaTools` : `Monthly Ration List - ManaTools`,
      `-------------------------`,
    ];
    if (checkedItems.length === 0) {
      lines.push(lang === 'te' ? 'ఎలాంటి సరుకులు ఎంపిక చేయలేదు.' : 'No items selected.');
    } else {
      checkedItems.forEach((item, idx) => {
        const name = lang === 'te' ? `${item.nameTe}` : item.nameEn;
        const unit = lang === 'te' ? item.unitTe : item.unitEn;
        const sub = item.price * item.qty;
        lines.push(`${idx + 1}. ${name} — ${item.qty} ${unit} (${formatINR(sub)})`);
      });
      lines.push(
        `-------------------------`,
        `${lang === 'te' ? 'మొత్తం సరుకులు' : 'Total Items'}: ${checkedItems.length}`,
        `${lang === 'te' ? 'సుమారు మొత్తం బడ్జెట్' : 'Estimated Total Budget'}: ${formatINR(totalBudget)}`
      );
    }
    onShareTextChange(lines.join('\n'));
  }, [checkedItems, totalBudget, lang, onShareTextChange]);

  const toggleItem = (id: string) => {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, checked: !i.checked } : i))
    );
  };

  const updateItem = (id: string, field: 'qty' | 'price', val: number) => {
    const safe = Number.isFinite(val) && val >= 0 ? val : 0;
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, [field]: safe } : i))
    );
  };

  const removeCustom = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim()) {
      onToast(lang === 'te' ? 'సరుకు పేరు నమోదు చేయండి' : 'Enter item name');
      return;
    }
    const newItem: RationItem = {
      id: createId(),
      nameTe: customName.trim(),
      nameEn: customName.trim(),
      unitTe: customUnit,
      unitEn: customUnit,
      category: 'essentials',
      price: Math.max(0, Number(customPrice) || 0),
      qty: Math.max(0.25, Number(customQty) || 1),
      checked: true,
      isCustom: true,
    };
    setItems((prev) => [newItem, ...prev]);
    setCustomName('');
    setCustomPrice('');
    setCustomQty('1');
    onToast(lang === 'te' ? 'కొత్త సరుకు జోడించబడింది' : 'Custom item added');
  };

  return (
    <div className="space-y-5">
      <HeroResult
        label={lang === 'te' ? 'మొత్తం కిరాణా బడ్జెట్ అంచనా' : 'Live Monthly Grocery Budget'}
        value={formatINR(totalBudget)}
        sub={`${checkedItems.length} / ${items.length} ${lang === 'te' ? 'సరుకులు ఎంపిక చేయబడ్డాయి' : 'items selected'}`}
        accentClass="bg-teal-600 text-white dark:bg-teal-500/20 dark:text-teal-100 dark:border dark:border-teal-500/30"
      />

      {/* Filter & Bulk actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="sm:w-64">
          <SegmentedTabs
            value={view}
            onChange={setView}
            tabs={[
              { id: 'all', label: lang === 'te' ? `అన్నీ (${items.length})` : `All (${items.length})` },
              { id: 'checked', label: lang === 'te' ? `ఎంపిక (${checkedItems.length})` : `Selected (${checkedItems.length})` },
            ]}
          />
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setItems((prev) => prev.map((i) => ({ ...i, checked: true })))}
            className="min-h-[36px] px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
          >
            {lang === 'te' ? 'అన్నీ ఎంచుకో' : 'Select All'}
          </button>
          <button
            type="button"
            onClick={() => setItems((prev) => prev.map((i) => ({ ...i, checked: false })))}
            className="min-h-[36px] px-3 py-1 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {lang === 'te' ? 'అన్నీ తీసేయి' : 'Uncheck All'}
          </button>
        </div>
      </div>

      {/* Add Custom Item */}
      <form
        onSubmit={handleAddCustom}
        className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-700/80 grid grid-cols-2 sm:grid-cols-12 gap-2.5 items-end"
      >
        <div className="col-span-2 sm:col-span-5">
          <label className="block text-xs text-slate-500 dark:text-slate-400 mb-1">
            {lang === 'te' ? 'కొత్త సరుకు పేరు' : 'Add Custom Item'}
          </label>
          <input
            type="text"
            className={inputCls}
            placeholder={lang === 'te' ? 'ఉదా: వెల్లుల్లి / కాఫీ పొడి' : 'e.g. Garlic / Coffee'}
            value={customName}
            onChange={(e) => setCustomName(e.target.value)}
          />
        </div>
        <div className="col-span-1 sm:col-span-2">
          <label className="block text-xs text-slate-500 dark:text-slate-400 mb-1">
            {lang === 'te' ? 'పరిమాణం' : 'Qty'}
          </label>
          <input
            type="number"
            min={0.25}
            step={0.25}
            className={inputCls}
            value={customQty}
            onChange={(e) => setCustomQty(e.target.value)}
          />
        </div>
        <div className="col-span-1 sm:col-span-2">
          <label className="block text-xs text-slate-500 dark:text-slate-400 mb-1">
            {lang === 'te' ? 'ధర (₹)' : 'Price (₹)'}
          </label>
          <input
            type="number"
            min={0}
            className={inputCls}
            placeholder="0"
            value={customPrice}
            onChange={(e) => setCustomPrice(e.target.value)}
          />
        </div>
        <div className="col-span-2 sm:col-span-3 flex gap-2">
          <select
            aria-label="Unit"
            className={`${inputCls} w-20 px-2`}
            value={customUnit}
            onChange={(e) => setCustomUnit(e.target.value)}
          >
            <option value="kg">kg</option>
            <option value="L">L</option>
            <option value="pkt">pkt</option>
            <option value="pc">pc</option>
          </select>
          <button
            type="submit"
            aria-label={lang === 'te' ? 'జోడించు' : 'Add item'}
            className="min-h-[44px] flex-1 px-3 rounded-xl bg-teal-600 text-white text-sm font-semibold inline-flex items-center justify-center gap-1 hover:bg-teal-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span className="sm:hidden">{lang === 'te' ? 'జోడించు' : 'Add'}</span>
          </button>
        </div>
      </form>

      {/* Grocery Items List */}
      {visibleItems.length === 0 ? (
        <p className="text-sm text-slate-500 dark:text-slate-400 py-8 text-center bg-slate-50 dark:bg-slate-800/40 rounded-xl">
          {lang === 'te' ? 'ఎంపిక చేసిన సరుకులు లేవు.' : 'No items selected yet.'}
        </p>
      ) : (
        <div className="divide-y divide-slate-200/70 dark:divide-slate-800 border-t border-b border-slate-200/70 dark:border-slate-800">
          {visibleItems.map((item) => {
            const lineTotal = item.price * item.qty;
            return (
              <div
                key={item.id}
                className={`py-3 transition-opacity ${item.checked ? 'opacity-100' : 'opacity-60'}`}
              >
                <div className="flex items-start gap-3">
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-pressed={item.checked}
                    aria-label={lang === 'te' ? item.nameTe : item.nameEn}
                    className={`mt-0.5 w-6 h-6 min-w-[24px] rounded-lg border flex items-center justify-center transition-colors ${
                      item.checked
                        ? 'bg-teal-600 border-teal-600 text-white'
                        : 'border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800'
                    }`}
                  >
                    {item.checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </button>

                  <div className="flex-1 min-w-0 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => toggleItem(item.id)}
                        className="text-left min-w-0"
                      >
                        <div className="text-sm font-medium text-slate-900 dark:text-white truncate">
                          {lang === 'te' ? item.nameTe : item.nameEn}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                          {lang === 'te' ? item.nameEn : item.nameTe}
                        </div>
                      </button>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="font-mono tabular-nums text-sm font-semibold text-slate-900 dark:text-white">
                          {formatINR(lineTotal)}
                        </span>
                        {item.isCustom && (
                          <button
                            type="button"
                            onClick={() => removeCustom(item.id)}
                            aria-label="Delete item"
                            className="p-1.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Editable Qty & Price */}
                    <div className="grid grid-cols-2 gap-2.5 max-w-xs">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs text-slate-500 dark:text-slate-400 shrink-0">
                          {lang === 'te' ? 'పరిమాణం' : 'Qty'} ({lang === 'te' ? item.unitTe : item.unitEn})
                        </span>
                        <input
                          type="number"
                          min={0}
                          step={0.5}
                          aria-label={`${item.nameEn} quantity`}
                          className="w-16 min-h-[34px] px-2 py-1 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-mono tabular-nums text-slate-900 dark:text-white text-right"
                          value={item.qty}
                          onChange={(e) => updateItem(item.id, 'qty', Number(e.target.value))}
                        />
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs text-slate-500 dark:text-slate-400 shrink-0">₹/{lang === 'te' ? item.unitTe : item.unitEn}</span>
                        <input
                          type="number"
                          min={0}
                          aria-label={`${item.nameEn} price`}
                          className="w-16 min-h-[34px] px-2 py-1 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-mono tabular-nums text-slate-900 dark:text-white text-right"
                          value={item.price}
                          onChange={(e) => updateItem(item.id, 'price', Number(e.target.value))}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
