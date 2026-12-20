import { Check, HelpCircle, Loader2, X } from 'lucide-react';
import type { DomainAvailabilityStatus } from '../types/naming';

interface DomainStatusBadgeProps {
  status: DomainAvailabilityStatus;
}

export function DomainStatusBadge({ status }: DomainStatusBadgeProps) {
  if (status === 'checking') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium bg-[#F3F2EE] text-[#525A65] border border-[#E5E3DC] whitespace-nowrap shrink-0">
        <Loader2 className="w-3 h-3 animate-spin" aria-hidden="true" />
        <span>Checking</span>
      </span>
    );
  }

  if (status === 'available') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium bg-[#EDF4F0] text-[#0F766E] border border-[#CBE0D6] whitespace-nowrap shrink-0">
        <Check className="w-3 h-3" aria-hidden="true" />
        <span>Likely Available</span>
      </span>
    );
  }

  if (status === 'taken') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium bg-[#F3F2EE] text-[#6B7280] border border-[#E5E3DC] whitespace-nowrap shrink-0">
        <X className="w-3 h-3" aria-hidden="true" />
        <span>Taken</span>
      </span>
    );
  }

  if (status === 'manual') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium bg-[#FBF8F1] text-[#6B7280] border border-[#E5E3DC] whitespace-nowrap shrink-0">
        <HelpCircle className="w-3 h-3" aria-hidden="true" />
        <span>Verify Manually</span>
      </span>
    );
  }

  return (
    <span className="text-xs text-[#6B7280] whitespace-nowrap shrink-0">
      Not checked
    </span>
  );
}
