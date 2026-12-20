import type { FaqItem } from '../types/naming';

interface FaqSectionProps {
  faqs: FaqItem[];
  scenarioTitle?: string;
}

export function FaqSection({ faqs, scenarioTitle }: FaqSectionProps) {
  return (
    <section id="faq" className="no-print py-8 sm:py-10">
      <div className="mb-6">
        <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#1F2937]">
          Common Naming Questions (FAQ)
        </h2>
        <p className="text-sm text-[#525A65] mt-1">
          {scenarioTitle
            ? `Practical answers for ${scenarioTitle.toLowerCase()}.`
            : 'Quick answers on domain checks, privacy, and brand naming.'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {faqs.map((faq) => (
          <div
            key={faq.question}
            className="bg-white border border-[#E5E3DC] rounded-xl p-5 space-y-2"
          >
            <h3 className="text-sm font-semibold text-[#1F2937] leading-snug">
              {faq.question}
            </h3>
            <p className="text-sm text-[#525A65] leading-relaxed">
              {faq.answer}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
