import { ArrowUpRight } from 'lucide-react';
import { PSEO_SCENARIOS } from '../data/pseoScenarios';
import type { PseoScenario } from '../types/naming';

interface PseoGridProps {
  activeSlug: string | null;
  onSelectScenario: (scenario: PseoScenario) => void;
}

export function PseoGrid({ activeSlug, onSelectScenario }: PseoGridProps) {
  return (
    <section id="industries" className="no-print py-8 sm:py-10">
      <div className="mb-6">
        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1F2937]">
          Popular Industry Generators
        </h2>
        <p className="text-sm text-[#525A65] mt-1">
          Load tailored keywords, industry wordbanks, and regional domain extensions in one click.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {PSEO_SCENARIOS.map((scenario) => {
          const isActive = activeSlug === scenario.slug;
          return (
            <button
              key={scenario.slug}
              type="button"
              onClick={() => onSelectScenario(scenario)}
              className={`group text-left bg-white rounded-xl p-5 border transition-colors flex flex-col justify-between gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
                isActive
                  ? 'border-[#0F766E] bg-[#EDF4F0]/40'
                  : 'border-[#E5E3DC] hover:border-[#0F766E]/60'
              }`}
            >
              <div className="space-y-2">
                {/* Quiet unboxed metadata line */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs text-[#525A65]">
                    {scenario.tags.map((tag, idx) => (
                      <span key={tag} className="inline-flex items-center gap-1.5">
                        {idx > 0 && <span aria-hidden="true">·</span>}
                        <span>{tag}</span>
                      </span>
                    ))}
                  </div>
                  <ArrowUpRight
                    className={`w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                      isActive ? 'text-[#0F766E]' : 'text-[#6B7280]'
                    }`}
                    aria-hidden="true"
                  />
                </div>

                <h3 className="text-base font-semibold text-[#1F2937] leading-snug group-hover:text-[#0F766E] transition-colors">
                  {scenario.title}
                </h3>

                <p className="text-sm text-[#525A65] leading-relaxed">
                  {scenario.cardDescription}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
