import React, { useEffect, useMemo, useState } from 'react';
import { Download, Plus, Search, Trash2 } from 'lucide-react';
import { ChadhivimpuEntry, ToolHandleProps } from '../../types';
import { createId, downloadCSV, formatINR, getTodayISO, loadStorage, saveStorage } from '../../utils/format';
import { Field, HeroResult, inputCls, selectCls } from '../ToolUI';

const STORAGE_KEY = 'manatools_chadhivimpulu';

const EVENT_PRESETS = [
  { te: 'పెళ్లి (వివాహం)', en: 'Marriage' },
  { te: 'గృహప్రవేశం', en: 'Housewarming' },
  { te: 'నామకరణం', en: 'Naming Ceremony' },
  { te: 'పుట్టినరోజు / శుభకార్యం', en: 'Family Function' },
];

export default function ChadhivimpuluTool({
  lang,
  onShareTextChange,
  onRegisterReset,
  onToast,
}: ToolHandleProps) {
  const [entries, setEntries] = useState<ChadhivimpuEntry[]>(() =>
    loadStorage<ChadhivimpuEntry[]>(STORAGE_KEY, [])
  );
  const [eventName, setEventName] = useState(EVENT_PRESETS[0].te);
  const [guestName, setGuestName] = useState('');
  const [village, setVillage] = useState('');
  const [amount, setAmount] = useState('');
  const [relation, setRelation] = useState('');

  const [searchQuery, setSearchQuery] = useState('');
  const [eventFilter, setEventFilter] = useState('all');
  const [sortBy, setSortBy] = useState<'newest' | 'highest'>('newest');
  const [confirmClear, setConfirmClear] = useState(false);

  useEffect(() => {
    saveStorage(STORAGE_KEY, entries);
  }, [entries]);

  useEffect(() => {
    onRegisterReset(() => {
      setGuestName('');
      setVillage('');
      setAmount('');
      setRelation('');
      setSearchQuery('');
      setEventFilter('all');
      setConfirmClear(false);
    });
  }, [onRegisterReset]);

  const uniqueEvents = useMemo(() => {
    const set = new Set<string>();
    entries.forEach((e) => {
      if (e.eventName.trim()) set.add(e.eventName.trim());
    });
    return Array.from(set);
  }, [entries]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = entries.filter((e) => {
      const matchEvent = eventFilter === 'all' || e.eventName === eventFilter;
      const matchSearch =
        !q ||
        e.guestName.toLowerCase().includes(q) ||
        e.village.toLowerCase().includes(q) ||
        (e.relation ?? '').toLowerCase().includes(q);
      return matchEvent && matchSearch;
    });
    if (sortBy === 'highest') {
      return [...list].sort((a, b) => b.amount - a.amount);
    }
    return list;
  }, [entries, searchQuery, eventFilter, sortBy]);

  const totalCollected = useMemo(
    () => filtered.reduce((sum, e) => sum + e.amount, 0),
    [filtered]
  );

  const avgAmount = filtered.length > 0 ? totalCollected / filtered.length : 0;

  useEffect(() => {
    const lines = [
      lang === 'te'
        ? `శుభకార్యాల చదివింపుల పుస్తకం - ManaTools`
        : `Digital Chadhivimpulu Book - ManaTools`,
      eventFilter !== 'all' ? `${lang === 'te' ? 'వేడుక' : 'Event'}: ${eventFilter}` : `${lang === 'te' ? 'అన్ని వేడుకలు' : 'All Events'}`,
      `-------------------------`,
    ];

    if (filtered.length === 0) {
      lines.push(lang === 'te' ? 'ఇంకా నమోదులు లేవు.' : 'No entries recorded yet.');
    } else {
      filtered.slice(0, 60).forEach((e, idx) => {
        const meta = [e.village, e.relation].filter(Boolean).join(', ');
        lines.push(`${idx + 1}. ${e.guestName}${meta ? ` (${meta})` : ''} — ${formatINR(e.amount)}`);
      });
      if (filtered.length > 60) {
        lines.push(`... +${filtered.length - 60} more`);
      }
      lines.push(
        `-------------------------`,
        `${lang === 'te' ? 'మొత్తం అతిథులు' : 'Total Guests'}: ${filtered.length}`,
        `${lang === 'te' ? 'మొత్తం చదివింపులు' : 'Total Collected'}: ${formatINR(totalCollected)}`
      );
    }
    onShareTextChange(lines.join('\n'));
  }, [filtered, totalCollected, eventFilter, lang, onShareTextChange]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const numAmt = Number(amount);
    if (!guestName.trim()) {
      onToast(lang === 'te' ? 'దయచేసి అతిథి పేరు నమోదు చేయండి' : 'Please enter guest name');
      return;
    }
    if (!Number.isFinite(numAmt) || numAmt <= 0) {
      onToast(lang === 'te' ? 'సరైన చదివింపు మొత్తం నమోదు చేయండి' : 'Please enter a valid gift amount');
      return;
    }

    const newEntry: ChadhivimpuEntry = {
      id: createId(),
      eventName: eventName.trim() || (lang === 'te' ? 'శుభకార్యం' : 'Function'),
      guestName: guestName.trim(),
      village: village.trim(),
      amount: Math.round(numAmt),
      relation: relation.trim(),
      createdAt: getTodayISO(),
    };
    setEntries((prev) => [newEntry, ...prev]);
    setGuestName('');
    setVillage('');
    setAmount('');
    setRelation('');
    onToast(lang === 'te' ? `${newEntry.guestName} నమోదు చేయబడింది` : `Saved entry for ${newEntry.guestName}`);
  };

  const handleDelete = (id: string) => {
    setEntries((prev) => prev.filter((item) => item.id !== id));
    onToast(lang === 'te' ? 'ఎంట్రీ తొలగించబడింది' : 'Entry removed');
  };

  const handleExportCSV = () => {
    if (filtered.length === 0) {
      onToast(lang === 'te' ? 'ఎగుమతి చేయడానికి ఎంట్రీలు లేవు' : 'No entries to export');
      return;
    }
    const rows = [
      ['Date', 'Event', 'Guest Name', 'Village/City', 'Relation/Note', 'Amount (INR)'],
      ...filtered.map((e) => [e.createdAt, e.eventName, e.guestName, e.village, e.relation ?? '', String(e.amount)]),
    ];
    downloadCSV(`chadhivimpulu-${getTodayISO()}.csv`, rows);
    onToast(lang === 'te' ? 'CSV ఫైల్ డౌన్‌లోడ్ అయింది' : 'CSV file downloaded');
  };

  return (
    <div className="space-y-6">
      {/* Live Total Counter */}
      <HeroResult
        label={
          eventFilter === 'all'
            ? lang === 'te' ? 'మొత్తం వసూలైన చదివింపులు' : 'Total Chadhivimpulu Collected'
            : eventFilter
        }
        value={formatINR(totalCollected)}
        sub={`${filtered.length} ${lang === 'te' ? 'మంది అతిథులు' : 'guests'} · ${lang === 'te' ? 'సగటు' : 'Avg'}: ${formatINR(Math.round(avgAmount))}`}
        accentClass="bg-indigo-600 text-white dark:bg-indigo-500/20 dark:text-indigo-100 dark:border dark:border-indigo-500/30"
      />

      {/* Add Entry Form */}
      <form onSubmit={handleAdd} className="space-y-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap gap-1.5">
          {EVENT_PRESETS.map((preset) => {
            const label = lang === 'te' ? preset.te : preset.en;
            const active = eventName === preset.te || eventName === preset.en;
            return (
              <button
                key={preset.en}
                type="button"
                onClick={() => setEventName(label)}
                className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                  active
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <Field label={lang === 'te' ? 'వేడుక పేరు' : 'Event Name'}>
            <input
              type="text"
              className={inputCls}
              placeholder={lang === 'te' ? 'ఉదా: రమేష్ పెళ్లి' : 'e.g. Ramesh Wedding'}
              value={eventName}
              onChange={(e) => setEventName(e.target.value)}
            />
          </Field>
          <Field label={lang === 'te' ? 'అతిథి పేరు *' : 'Guest Name *'}>
            <input
              type="text"
              className={inputCls}
              placeholder={lang === 'te' ? 'ఉదా: శ్రీనివాస రావు గారు' : 'e.g. Srinivasa Rao'}
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
            />
          </Field>
          <Field label={lang === 'te' ? 'గ్రామం / నగరం' : 'Village / City'}>
            <input
              type="text"
              className={inputCls}
              placeholder={lang === 'te' ? 'ఉదా: విజయవాడ' : 'e.g. Vijayawada'}
              value={village}
              onChange={(e) => setVillage(e.target.value)}
            />
          </Field>
          <Field label={lang === 'te' ? 'చదివింపు మొత్తం (₹) *' : 'Gift Amount (₹) *'}>
            <input
              type="number"
              min={1}
              className={inputCls}
              placeholder="1001"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </Field>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 items-end">
          <Field label={lang === 'te' ? 'బంధం / గమనిక (ఐచ్ఛికం)' : 'Relation / Note (Optional)'}>
            <input
              type="text"
              className={inputCls}
              placeholder={lang === 'te' ? 'ఉదా: మేనమామ / స్నేహితుడు' : 'e.g. Uncle / Friend'}
              value={relation}
              onChange={(e) => setRelation(e.target.value)}
            />
          </Field>
          <button
            type="submit"
            className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity active:scale-[0.99]"
          >
            <Plus className="w-4 h-4" />
            {lang === 'te' ? 'పుస్తకంలో నమోదు చేయి' : 'Save Entry'}
          </button>
        </div>
      </form>

      {/* Search, Filter & Actions */}
      <div className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div className="sm:col-span-2 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              className={`${inputCls} pl-10`}
              placeholder={lang === 'te' ? 'పేరు లేదా గ్రామం ద్వారా వెతకండి...' : 'Search by guest name or village...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <select
            className={selectCls}
            value={eventFilter}
            onChange={(e) => setEventFilter(e.target.value)}
            aria-label={lang === 'te' ? 'వేడుక ఫిల్టర్' : 'Filter by event'}
          >
            <option value="all">{lang === 'te' ? 'అన్ని వేడుకలు' : 'All Events'}</option>
            {uniqueEvents.map((ev) => (
              <option key={ev} value={ev}>
                {ev}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSortBy('newest')}
              className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-medium ${
                sortBy === 'newest'
                  ? 'bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {lang === 'te' ? 'తాజావి ముందు' : 'Newest'}
            </button>
            <button
              type="button"
              onClick={() => setSortBy('highest')}
              className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-medium ${
                sortBy === 'highest'
                  ? 'bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {lang === 'te' ? 'పెద్ద మొత్తం ముందు' : 'Highest ₹'}
            </button>
          </div>
          <div className="flex items-center gap-2">
            {entries.length > 0 && (
              <button
                type="button"
                onClick={handleExportCSV}
                className="min-h-[34px] px-3 py-1 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              >
                <Download className="w-3.5 h-3.5" />
                CSV
              </button>
            )}
            {entries.length > 0 && !confirmClear && (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10"
              >
                {lang === 'te' ? 'అన్నీ తీసేయి' : 'Clear All'}
              </button>
            )}
            {confirmClear && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setEntries([]);
                    setConfirmClear(false);
                    onToast(lang === 'te' ? 'పుస్తకం క్లియర్ చేయబడింది' : 'Ledger cleared');
                  }}
                  className="min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-semibold bg-rose-600 text-white"
                >
                  {lang === 'te' ? 'నిర్ధారించు' : 'Confirm'}
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="min-h-[34px] px-2.5 py-1 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-400"
                >
                  {lang === 'te' ? 'రద్దు' : 'Cancel'}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Ledger Rows */}
        {filtered.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400 py-8 text-center bg-slate-50 dark:bg-slate-800/40 rounded-xl">
            {entries.length === 0
              ? lang === 'te'
                ? 'ఇంకా చదివింపుల వివరాలు లేవు. మీ ఫోన్‌లోనే సురక్షితంగా నమోదు చేసుకోండి.'
                : 'No entries yet. Everything stays 100% private in your browser.'
              : lang === 'te'
              ? 'మీ సెర్చ్‌కు సరిపోయే పేర్లు లేవు.'
              : 'No guests match your search.'}
          </p>
        ) : (
          <div className="divide-y divide-slate-200/70 dark:divide-slate-800 border-t border-b border-slate-200/70 dark:border-slate-800">
            {filtered.map((entry) => (
              <div
                key={entry.id}
                className="py-3 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                    {entry.guestName}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                    {[entry.village, entry.relation, entry.eventName, entry.createdAt]
                      .filter(Boolean)
                      .join(' · ')}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-mono tabular-nums text-sm sm:text-base font-semibold text-indigo-700 dark:text-indigo-300">
                    {formatINR(entry.amount)}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleDelete(entry.id)}
                    aria-label={lang === 'te' ? 'తొలగించు' : 'Delete entry'}
                    className="min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
