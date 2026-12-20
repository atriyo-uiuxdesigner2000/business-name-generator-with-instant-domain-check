import { Bookmark, Printer } from 'lucide-react';

interface NavbarProps {
  shortlistCount: number;
  onSelectGenerator: () => void;
  onSelectDirectCheck: () => void;
  onOpenShortlist: () => void;
  onPrintShortlist: () => void;
}

export function Navbar({
  shortlistCount,
  onSelectGenerator,
  onSelectDirectCheck,
  onOpenShortlist,
  onPrintShortlist,
}: NavbarProps) {
  return (
    <header className="no-print w-full pt-3 sm:pt-5 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white border border-[#E5E3DC] rounded-2xl sm:rounded-full px-4 sm:px-6 py-2 min-h-14 flex items-center justify-between gap-3 lg:gap-6">
          {/* Zone 1: Clean wordmark & tagline */}
          <a
            href="#top"
            title="NameMint — Business name generator with instant domain check"
            aria-label="NameMint — Business name generator with instant domain check"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2.5 min-w-0 text-[#1F2937] hover:text-[#0F766E] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] rounded-lg px-1 py-0.5"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="shrink-0 text-[#0F766E]"
            >
              <rect width="24" height="24" rx="7" fill="#EDF4F0" stroke="#CBE0D6" />
              <path
                d="M7.5 12.5L10.5 15.5L16.5 9"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-lg font-bold tracking-tight text-[#1F2937] whitespace-nowrap">
              NameMint
            </span>
          </a>

          {/* Zone 2: Clean typographic anchor links (hidden below lg to prevent header wrapping) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-6 text-sm font-medium text-[#525A65]"
          >
            <a
              href="#workspace"
              onClick={(e) => {
                e.preventDefault();
                onSelectGenerator();
              }}
              className="hover:text-[#0F766E] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Generator
            </a>
            <a
              href="#workspace"
              onClick={(e) => {
                e.preventDefault();
                onSelectDirectCheck();
              }}
              className="hover:text-[#0F766E] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Direct Check
            </a>
            <a
              href="#faq"
              className="hover:text-[#0F766E] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              FAQ
            </a>
            <a
              href="#industries"
              className="hover:text-[#0F766E] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Industries
            </a>
          </nav>

          {/* Zone 3: Compact Shortlist & Print/PDF actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenShortlist}
              className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 min-h-[44px] md:min-h-[36px] text-xs sm:text-sm font-medium text-[#1F2937] bg-[#F8F7F4] hover:bg-[#EDF4F0] hover:text-[#0F766E] border border-[#E5E3DC] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
            >
              <Bookmark className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
              <span>Shortlist</span>
              <span className="tabular-nums text-[#525A65]">({shortlistCount})</span>
            </button>

            <button
              type="button"
              onClick={onPrintShortlist}
              className="inline-flex items-center gap-1.5 px-3.5 md:px-4 min-h-[44px] md:min-h-[36px] text-xs sm:text-sm font-medium text-white bg-[#0F766E] hover:bg-[#0D645D] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F766E]"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden md:inline">Print / Save as PDF</span>
              <span className="md:hidden">PDF</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
