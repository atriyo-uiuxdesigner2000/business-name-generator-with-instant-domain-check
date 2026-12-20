import { useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, Heart, Search } from 'lucide-react';
import type { DomainAvailabilityStatus, TldOption } from '../types/naming';
import { ALL_TLDS, getRegistrarUrl, normalizeBrandSlug } from '../utils/dnsChecker';
import { DomainStatusBadge } from './DomainStatusBadge';

interface DirectCheckPanelProps {
  directBrandInput: string;
  onDirectBrandChange: (value: string) => void;
  domainStatuses: Record<string, DomainAvailabilityStatus>;
  isCheckingAll: boolean;
  onCheckSingle: (domain: string) => void;
  onCheckAllTlds: (slug: string) => void;
  savedDomains: Set<string>;
  onToggleSaveDirect: (
    displayName: string,
    domain: string,
    tld: TldOption,
    status: DomainAvailabilityStatus
  ) => void;
}

export function DirectCheckPanel({
  directBrandInput,
  onDirectBrandChange,
  domainStatuses,
  isCheckingAll,
  onCheckSingle,
  onCheckAllTlds,
  savedDomains,
  onToggleSaveDirect,
}: DirectCheckPanelProps) {
  const [copiedDomain, setCopiedDomain] = useState<string | null>(null);
  const slug = normalizeBrandSlug(directBrandInput) || 'namemint';
  const displayTitle = directBrandInput.trim()
    ? directBrandInput.trim().replace(/\.[a-z]{2,10}$/i, '')
    : 'NameMint';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const targetSlug = normalizeBrandSlug(directBrandInput);
    if (targetSlug) {
      onCheckAllTlds(targetSlug);
    }
  };

  const handleCopy = async (domain: string) => {
    try {
      await navigator.clipboard.writeText(domain);
      setCopiedDomain(domain);
      window.setTimeout(() => setCopiedDomain(null), 1500);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <label htmlFor="direct-brand-input" className="block text-xs font-medium text-[#525A65] mb-1.5">
            Exact brand name to check
          </label>
          <input
            id="direct-brand-input"
            type="text"
            value={directBrandInput}
            onChange={(e) => onDirectBrandChange(e.target.value)}
            placeholder="e.g. clearbrew or velvetoak"
            className="w-full h-12 px-4 text-base bg-[#F8F7F4] border border-[#E5E3DC] rounded-xl text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none focus:bg-white focus:border-[#0F766E] transition-colors"
          />
        </div>

        <div className="flex items-end">
          <button
            type="submit"
            disabled={isCheckingAll || !normalizeBrandSlug(directBrandInput)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 h-12 text-sm font-medium text-white bg-[#0F766E] hover:bg-[#0D645D] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F766E]"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
            <span>{isCheckingAll ? 'Checking 6 TLDs...' : 'Check All 6 TLDs'}</span>
          </button>
        </div>
      </form>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {ALL_TLDS.map((tld) => {
          const domain = `${slug}${tld}`;
          const status = domainStatuses[domain] ?? 'idle';
          const isSaved = savedDomains.has(domain);
          const isChecked = status === 'available' || status === 'taken' || status === 'manual';

          return (
            <div
              key={tld}
              className="bg-white border border-[#E5E3DC] rounded-xl p-4 flex flex-col justify-between gap-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-sm font-medium text-[#1F2937] truncate tabular-nums">
                  {domain}
                </span>
                <DomainStatusBadge status={status} />
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#F1EFEA]">
                <div className="flex items-center gap-1.5">
                  {!isChecked ? (
                    <button
                      type="button"
                      disabled={status === 'checking'}
                      onClick={() => onCheckSingle(domain)}
                      className="inline-flex items-center gap-1.5 px-3 min-h-[44px] sm:min-h-[36px] text-xs font-medium text-[#0F766E] bg-[#EDF4F0] hover:bg-[#DFECE5] rounded-lg transition-colors whitespace-nowrap cursor-pointer disabled:opacity-60"
                    >
                      <Search className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{status === 'checking' ? 'Checking...' : 'Check'}</span>
                    </button>
                  ) : (
                    <a
                      href={getRegistrarUrl(domain)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 min-h-[44px] sm:min-h-[36px] text-xs font-medium text-[#0F766E] bg-[#EDF4F0] hover:bg-[#DFECE5] rounded-lg transition-colors whitespace-nowrap"
                    >
                      <span>Verify &amp; Register</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleCopy(domain)}
                    aria-label={`Copy ${domain}`}
                    className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] text-[#525A65] hover:text-[#1F2937] hover:bg-[#F8F7F4] rounded-lg transition-colors cursor-pointer"
                  >
                    {copiedDomain === domain ? (
                      <Check className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
                    ) : (
                      <Copy className="w-4 h-4" aria-hidden="true" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleSaveDirect(displayTitle, domain, tld, status)}
                    aria-label={isSaved ? `Remove ${domain} from shortlist` : `Save ${domain} to shortlist`}
                    aria-pressed={isSaved}
                    className={`inline-flex items-center justify-center min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] rounded-lg transition-colors cursor-pointer ${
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
              </div>
            </div>
          );
        })}
      </div>

      <p className="text-xs text-[#6B7280]">
        DNS checks estimate availability; confirm final pricing at a registrar.
      </p>
    </div>
  );
}
