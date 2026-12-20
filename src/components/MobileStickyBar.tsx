import { Bookmark, ChevronUp } from 'lucide-react';

interface MobileStickyBarProps {
  shortlistCount: number;
  onOpenShortlist: () => void;
}

export function MobileStickyBar({ shortlistCount, onOpenShortlist }: MobileStickyBarProps) {
  if (shortlistCount === 0) return null;

  return (
    <div className="no-print lg:hidden fixed bottom-0 inset-x-0 z-40 px-4 pt-2 pb-safe pointer-events-none">
      <div className="max-w-md mx-auto pointer-events-auto">
        <button
          type="button"
          onClick={onOpenShortlist}
          className="w-full min-h-[46px] px-4 bg-[#1F2937] text-white rounded-full shadow-lg flex items-center justify-between gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
        >
          <span className="inline-flex items-center gap-2 text-sm font-medium">
            <Bookmark className="w-4 h-4 text-[#86EFAC]" aria-hidden="true" />
            <span>
              <span className="tabular-nums">{shortlistCount}</span>{' '}
              {shortlistCount === 1 ? 'name saved' : 'names saved'}
            </span>
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#D1FAE5]">
            <span>Open Shortlist</span>
            <ChevronUp className="w-4 h-4" aria-hidden="true" />
          </span>
        </button>
      </div>
    </div>
  );
}
