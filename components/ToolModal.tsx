import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Copy, RotateCcw, Share2, X } from 'lucide-react';
import { Lang, ToolId, ToolMeta } from '../types';
import { buildWhatsAppUrl, copyToClipboard } from '../utils/format';
import { ToolIcon } from './ToolIcon';
import ChitFundTool from './tools/ChitFundTool';
import DairyBillTool from './tools/DairyBillTool';
import FarmTractorTool from './tools/FarmTractorTool';
import HouseEstimatorTool from './tools/HouseEstimatorTool';
import InterestGoldTool from './tools/InterestGoldTool';
import NakshatraMatchTool from './tools/NakshatraMatchTool';
import RationListTool from './tools/RationListTool';
import ChadhivimpuluTool from './tools/ChadhivimpuluTool';

interface ToolModalProps {
  tool: ToolMeta;
  lang: Lang;
  onClose: () => void;
  onToast: (message: string) => void;
  onDataChange: () => void;
}

function renderToolContent(
  id: ToolId,
  lang: Lang,
  onShareTextChange: (text: string) => void,
  onRegisterReset: (fn: () => void) => void,
  onToast: (message: string) => void
) {
  const props = { lang, onShareTextChange, onRegisterReset, onToast };
  switch (id) {
    case 'chit-fund':
      return <ChitFundTool {...props} />;
    case 'dairy-bill':
      return <DairyBillTool {...props} />;
    case 'farm-tractor':
      return <FarmTractorTool {...props} />;
    case 'house-estimator':
      return <HouseEstimatorTool {...props} />;
    case 'nakshatra-match':
      return <NakshatraMatchTool {...props} />;
    case 'chadhivimpulu':
      return <ChadhivimpuluTool {...props} />;
    case 'ration-list':
      return <RationListTool {...props} />;
    case 'interest-gold':
      return <InterestGoldTool {...props} />;
  }
}

export default function ToolModal({
  tool,
  lang,
  onClose,
  onToast,
  onDataChange,
}: ToolModalProps) {
  const [shareText, setShareText] = useState('');
  const [copied, setCopied] = useState(false);
  const resetFnRef = useRef<(() => void) | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const handleRegisterReset = useCallback((fn: () => void) => {
    resetFnRef.current = fn;
  }, []);

  const handleShareTextChange = useCallback((text: string) => {
    setShareText(text);
  }, []);

  const handleClose = useCallback(() => {
    onDataChange();
    onClose();
  }, [onClose, onDataChange]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [handleClose]);

  const handleCopy = async () => {
    if (!shareText) return;
    const ok = await copyToClipboard(shareText);
    if (ok) {
      setCopied(true);
      onToast(lang === 'te' ? 'ఫలితం కాపీ చేయబడింది' : 'Result copied to clipboard');
      window.setTimeout(() => setCopied(false), 1800);
    } else {
      onToast(lang === 'te' ? 'కాపీ చేయడం సాధ్యం కాలేదు' : 'Could not copy text');
    }
  };

  const handleReset = () => {
    if (resetFnRef.current) {
      resetFnRef.current();
      if (tool.id !== 'ration-list') {
        onToast(lang === 'te' ? 'విలువలు రీసెట్ చేయబడ్డాయి' : 'Values reset');
      }
    }
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="tool-modal-title"
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/55 dark:bg-slate-950/75 backdrop-blur-[2px] p-0 sm:p-5 animate-modal-fade"
    >
      <div className="relative w-full sm:max-w-2xl max-h-[92dvh] sm:max-h-[88dvh] flex flex-col bg-white dark:bg-[#0F172A] rounded-t-3xl sm:rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xl overflow-hidden animate-sheet-up">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 px-5 pt-5 pb-4 sm:px-6 border-b border-slate-200/80 dark:border-slate-800 shrink-0">
          <div className="flex items-start gap-3.5 min-w-0">
            <div
              className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${tool.accentBg} ${tool.accentText}`}
            >
              <ToolIcon id={tool.id} className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                <span>{tool.categoryLabel[lang]}</span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{tool.subtitle[lang]}</span>
              </div>
              <h2
                id="tool-modal-title"
                className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white tracking-tight leading-snug mt-0.5"
              >
                {tool.title[lang]}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={handleReset}
              title={lang === 'te' ? 'రీసెట్' : 'Reset'}
              aria-label={lang === 'te' ? 'రీసెట్' : 'Reset values'}
              className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-xl text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={handleClose}
              title={lang === 'te' ? 'మూసివేయి' : 'Close'}
              aria-label={lang === 'te' ? 'మూసివేయి' : 'Close modal'}
              className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-xl text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto custom-scroll px-5 py-5 sm:px-6 sm:py-6">
          {renderToolContent(
            tool.id,
            lang,
            handleShareTextChange,
            handleRegisterReset,
            onToast
          )}
        </div>

        {/* Footer Share Actions */}
        <div className="px-5 py-3.5 sm:px-6 border-t border-slate-200/80 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/80 flex items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            onClick={handleCopy}
            className="flex-1 min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600"
          >
            {copied ? (
              <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
            <span>
              {copied
                ? lang === 'te' ? 'కాపీ అయింది' : 'Copied'
                : lang === 'te' ? 'కాపీ చేయి' : 'Copy Text'}
            </span>
          </button>

          <a
            href={buildWhatsAppUrl(shareText)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-h-[44px] px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900"
          >
            <Share2 className="w-4 h-4" />
            <span>{lang === 'te' ? 'WhatsApp లో పంపు' : 'Share WhatsApp'}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
