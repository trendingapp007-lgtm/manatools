import React from 'react';

interface FieldProps {
  label: string;
  hint?: string;
  prefix?: string;
  suffix?: string;
  children: React.ReactNode;
}

export function Field({ label, hint, children }: FieldProps) {
  return (
    <label className="block space-y-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{label}</span>
        {hint && <span className="text-xs text-slate-500 dark:text-slate-400">{hint}</span>}
      </div>
      {children}
    </label>
  );
}

export const inputCls =
  'w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm font-medium tabular-nums focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-600 dark:focus:ring-teal-400/30 dark:focus:border-teal-400 transition-colors';

export const selectCls =
  'w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-600 dark:focus:ring-teal-400/30 dark:focus:border-teal-400 transition-colors';

export function ResultRow({
  label,
  value,
  sub,
  highlight = false,
}: {
  label: string;
  value: string;
  sub?: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`flex items-center justify-between gap-4 py-2.5 ${
        highlight
          ? 'text-slate-900 dark:text-white font-semibold'
          : 'text-slate-700 dark:text-slate-300'
      }`}
    >
      <div className="min-w-0">
        <div className={`text-sm ${highlight ? 'font-semibold' : ''}`}>{label}</div>
        {sub && <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{sub}</div>}
      </div>
      <div
        className={`text-right font-mono tabular-nums shrink-0 ${
          highlight ? 'text-base sm:text-lg font-semibold text-teal-700 dark:text-teal-300' : 'text-sm font-medium'
        }`}
      >
        {value}
      </div>
    </div>
  );
}

export function HeroResult({
  label,
  value,
  sub,
  accentClass = 'bg-teal-600 text-white dark:bg-teal-500/20 dark:text-teal-100 dark:border dark:border-teal-500/30',
}: {
  label: string;
  value: string;
  sub?: string;
  accentClass?: string;
}) {
  return (
    <div className={`rounded-2xl p-4 sm:p-5 ${accentClass}`}>
      <div className="text-xs font-medium opacity-85">{label}</div>
      <div className="mt-1 text-2xl sm:text-3xl font-bold font-mono tabular-nums tracking-tight">
        {value}
      </div>
      {sub && <div className="mt-1.5 text-xs opacity-85">{sub}</div>}
    </div>
  );
}

export function SegmentedTabs<T extends string>({
  tabs,
  value,
  onChange,
}: {
  tabs: { id: T; label: string }[];
  value: T;
  onChange: (id: T) => void;
}) {
  return (
    <div className="grid grid-flow-col auto-cols-fr gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80">
      {tabs.map((tab) => {
        const active = value === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={`min-h-[40px] px-3 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${
              active
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
