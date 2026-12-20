import type { LegalDocType } from './LegalModal';

interface FooterProps {
  onOpenLegal: (doc: LegalDocType) => void;
}

export function Footer({ onOpenLegal }: FooterProps) {
  return (
    <footer className="no-print border-t border-[#E5E3DC] bg-white/60 mt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-2xl">
          <div className="text-sm font-semibold text-[#1F2937]">NameMint</div>
          <p className="text-xs sm:text-sm text-[#525A65] leading-relaxed">
            100% private client-side generator—your searches are never logged or stored on any server. Always verify trademark and registrar availability before buying.
          </p>
        </div>

        <nav aria-label="Legal and info" className="flex items-center gap-5 text-xs sm:text-sm font-medium text-[#525A65] shrink-0">
          <button
            type="button"
            onClick={() => onOpenLegal('about')}
            className="hover:text-[#0F766E] hover:underline underline-offset-4 cursor-pointer min-h-[44px] sm:min-h-[32px] whitespace-nowrap"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => onOpenLegal('privacy')}
            className="hover:text-[#0F766E] hover:underline underline-offset-4 cursor-pointer min-h-[44px] sm:min-h-[32px] whitespace-nowrap"
          >
            Privacy Policy
          </button>
          <button
            type="button"
            onClick={() => onOpenLegal('disclaimer')}
            className="hover:text-[#0F766E] hover:underline underline-offset-4 cursor-pointer min-h-[44px] sm:min-h-[32px] whitespace-nowrap"
          >
            Disclaimer
          </button>
        </nav>
      </div>
    </footer>
  );
}
