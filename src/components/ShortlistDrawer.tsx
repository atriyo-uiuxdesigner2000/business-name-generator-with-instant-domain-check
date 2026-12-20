import { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, Printer, Trash2, X } from 'lucide-react';
import type { ShortlistItem } from '../types/naming';
import { getRegistrarUrl } from '../utils/dnsChecker';
import { formatShortlistPlainText } from '../utils/exportShortlist';
import { DomainStatusBadge } from './DomainStatusBadge';

interface ShortlistDrawerProps {
  isOpen: boolean;
  items: ShortlistItem[];
  onClose: () => void;
  onRemoveItem: (domain: string) => void;
  onClearAll: () => void;
  onPrint: () => void;
}

export function ShortlistDrawer({
  isOpen,
  items,
  onClose,
  onRemoveItem,
  onClearAll,
  onPrint,
}: ShortlistDrawerProps) {
  const [copiedAll, setCopiedAll] = useState(false);
  const [copiedDomain, setCopiedDomain] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyAll = async () => {
    const text = formatShortlistPlainText(items);
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedAll(true);
      window.setTimeout(() => setCopiedAll(false), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const handleCopyOne = async (domain: string) => {
    try {
      await navigator.clipboard.writeText(domain);
      setCopiedDomain(domain);
      window.setTimeout(() => setCopiedDomain(null), 1500);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex justify-end bg-[#1F2937]/30 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Saved Brand Shortlist"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white h-full border-l border-[#E5E3DC] flex flex-col justify-between shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-[#E5E3DC] flex items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-semibold text-[#1F2937]">
              Saved Shortlist <span className="tabular-nums text-[#525A65]">({items.length})</span>
            </h2>
            <p className="text-xs text-[#6B7280] mt-0.5">Saved privately in your browser</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shortlist"
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] rounded-lg text-[#525A65] hover:text-[#1F2937] hover:bg-[#F8F7F4] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="py-16 text-center space-y-2">
              <p className="text-sm font-medium text-[#1F2937]">No saved names yet</p>
              <p className="text-xs text-[#6B7280] max-w-xs mx-auto">
                Click the heart icon on any name card or domain result to save candidates here.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#F1EFEA]">
              {items.map((item) => (
                <li key={item.domain} className="py-3.5 flex items-start justify-between gap-3">
                  <div className="min-w-0 space-y-1.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-sm text-[#1F2937] truncate">
                        {item.displayName}
                      </span>
                      <DomainStatusBadge status={item.status} />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-[#525A65] truncate tabular-nums">
                        {item.domain}
                      </span>
                      <a
                        href={getRegistrarUrl(item.domain)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 text-xs font-medium text-[#0F766E] hover:underline whitespace-nowrap"
                      >
                        <span>Verify</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleCopyOne(item.domain)}
                      aria-label={`Copy ${item.domain}`}
                      className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] sm:min-w-[34px] sm:min-h-[34px] text-[#525A65] hover:text-[#1F2937] hover:bg-[#F8F7F4] rounded-lg transition-colors cursor-pointer"
                    >
                      {copiedDomain === item.domain ? (
                        <Check className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
                      ) : (
                        <Copy className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.domain)}
                      aria-label={`Remove ${item.domain}`}
                      className="inline-flex items-center justify-center min-w-[40px] min-h-[40px] sm:min-w-[34px] sm:min-h-[34px] text-[#6B7280] hover:text-[#1F2937] hover:bg-[#F8F7F4] rounded-lg transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Actions */}
        {items.length > 0 && (
          <div className="px-5 py-4 border-t border-[#E5E3DC] bg-[#F8F7F4] space-y-3 pb-safe">
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleCopyAll}
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 text-xs sm:text-sm font-medium text-[#1F2937] bg-white hover:bg-[#EDF4F0] border border-[#E5E3DC] rounded-xl transition-colors whitespace-nowrap cursor-pointer"
              >
                {copiedAll ? (
                  <>
                    <Check className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
                    <span className="text-[#0F766E]">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>Copy Shortlist</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onPrint}
                className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 text-xs sm:text-sm font-medium text-white bg-[#0F766E] hover:bg-[#0D645D] rounded-xl transition-colors whitespace-nowrap cursor-pointer"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                <span>Print / Save PDF</span>
              </button>
            </div>

            <div className="flex items-center justify-between text-xs text-[#6B7280]">
              <span>Confirm trademark &amp; registrar status</span>
              <button
                type="button"
                onClick={onClearAll}
                className="text-[#6B7280] hover:text-[#1F2937] underline underline-offset-2 cursor-pointer"
              >
                Clear all
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
