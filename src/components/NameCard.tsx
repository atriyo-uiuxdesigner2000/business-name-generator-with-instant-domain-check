import { useState } from 'react';
import { Check, Copy, ExternalLink, Heart, Search } from 'lucide-react';
import type {
  DomainAvailabilityStatus,
  GeneratedName,
  TldOption,
} from '../types/naming';
import { getRegistrarUrl } from '../utils/dnsChecker';
import { DomainStatusBadge } from './DomainStatusBadge';

interface NameCardProps {
  item: GeneratedName;
  tld: TldOption;
  status: DomainAvailabilityStatus;
  isSaved: boolean;
  onCheckDomain: (domain: string) => void;
  onToggleSave: (item: GeneratedName, domain: string, status: DomainAvailabilityStatus) => void;
}

export function NameCard({
  item,
  tld,
  status,
  isSaved,
  onCheckDomain,
  onToggleSave,
}: NameCardProps) {
  const [copied, setCopied] = useState(false);
  const fullDomain = `${item.slug}${tld}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullDomain);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard fallback ignored silently if blocked
    }
  };

  const wordmarkClass =
    item.wordmarkStyle === 'serif'
      ? 'font-serif font-semibold tracking-tight text-2xl text-[#1F2937]'
      : item.wordmarkStyle === 'tracked'
        ? 'font-sans font-semibold tracking-[0.16em] uppercase text-base sm:text-lg text-[#1F2937]'
        : 'font-sans font-bold tracking-tight text-2xl text-[#1F2937]';

  const isChecked = status === 'available' || status === 'taken' || status === 'manual';

  return (
    <article className="bg-white border border-[#E5E3DC] rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-4 transition-colors hover:border-[#C5D4CC]">
      {/* Quiet unboxed metadata + Save button */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs text-[#6B7280] min-w-0">
          <span className="truncate">{item.techniqueLabel}</span>
          <span aria-hidden="true">·</span>
          <span className="whitespace-nowrap shrink-0 text-[#525A65] font-medium">
            {item.qualityTag}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onToggleSave(item, fullDomain, status)}
          aria-label={isSaved ? `Remove ${item.displayName} from shortlist` : `Save ${item.displayName} to shortlist`}
          aria-pressed={isSaved}
          className={`inline-flex items-center justify-center min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] -mr-2 rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
            isSaved
              ? 'text-[#0F766E] bg-[#EDF4F0]'
              : 'text-[#6B7280] hover:text-[#1F2937] hover:bg-[#F8F7F4]'
          }`}
        >
          <Heart
            className="w-4 h-4"
            fill={isSaved ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Mini visual wordmark preview */}
      <div className="bg-[#F8F7F4] border border-[#EFECE6] rounded-lg px-4 py-5 flex items-center justify-center min-h-[76px]">
        <span className={`${wordmarkClass} text-center break-words leading-snug`}>
          {item.displayName}
        </span>
      </div>

      {/* Domain preview + honest DNS badge */}
      <div className="flex items-center justify-between gap-2 pt-0.5">
        <span className="font-mono text-sm text-[#1F2937] tabular-nums truncate">
          {fullDomain}
        </span>
        <DomainStatusBadge status={status} />
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#F1EFEA]">
        <div className="flex items-center gap-2 min-w-0">
          {!isChecked ? (
            <button
              type="button"
              disabled={status === 'checking'}
              onClick={() => onCheckDomain(fullDomain)}
              className="inline-flex items-center gap-1.5 px-3 min-h-[44px] sm:min-h-[36px] text-xs font-medium text-[#0F766E] bg-[#EDF4F0] hover:bg-[#DFECE5] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
            >
              <Search className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{status === 'checking' ? 'Checking...' : 'Check'}</span>
            </button>
          ) : (
            <a
              href={getRegistrarUrl(fullDomain)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 min-h-[44px] sm:min-h-[36px] text-xs font-medium text-[#0F766E] bg-[#EDF4F0] hover:bg-[#DFECE5] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
            >
              <span>Verify &amp; Register</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          )}
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy ${fullDomain}`}
          className="inline-flex items-center gap-1.5 px-3 min-h-[44px] sm:min-h-[36px] text-xs font-medium text-[#525A65] hover:text-[#1F2937] hover:bg-[#F8F7F4] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
              <span className="text-[#0F766E]">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}
