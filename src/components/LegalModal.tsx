import { useEffect } from 'react';
import { X } from 'lucide-react';

export type LegalDocType = 'about' | 'privacy' | 'disclaimer' | null;

interface LegalModalProps {
  docType: LegalDocType;
  onClose: () => void;
}

const CONTENT: Record<
  Exclude<LegalDocType, null>,
  { title: string; paragraphs: string[] }
> = {
  about: {
    title: 'About NameMint',
    paragraphs: [
      'NameMint is a calm, client-side business naming studio built for founders, makers, and independent teams.',
      'All name generation—prefix/suffix pairing, smart blending, vowel-drop variations, two-word pairings, and pronounceability filtering—runs directly in your browser without paid AI APIs or tracking.',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    paragraphs: [
      'NameMint does not run user accounts, server-side search logs, or analytics databases. Your keywords, industry filters, and saved shortlist stay locally in your browser localStorage.',
      'When you click Check or Check Visible Domains, your browser sends a standard DNS-over-HTTPS query directly to Google Public DNS (dns.google) to estimate whether name server records exist.',
    ],
  },
  disclaimer: {
    title: 'Accuracy & Trademark Disclaimer',
    paragraphs: [
      'DNS checks estimate domain availability by checking for active NS records. Newly registered, parked, or registry-reserved domains may occasionally return NXDOMAIN despite being unavailable for purchase.',
      'Always verify final domain pricing, registration eligibility, and regional trademark status through an accredited registrar and official trademark office before launching.',
    ],
  },
};

export function LegalModal({ docType, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!docType) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [docType, onClose]);

  if (!docType) return null;

  const doc = CONTENT[docType];

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1F2937]/30 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={doc.title}
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white border border-[#E5E3DC] rounded-2xl p-6 space-y-4 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold text-[#1F2937]">{doc.title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] rounded-lg text-[#525A65] hover:text-[#1F2937] hover:bg-[#F8F7F4] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-3">
          {doc.paragraphs.map((p) => (
            <p key={p} className="text-sm text-[#525A65] leading-relaxed">
              {p}
            </p>
          ))}
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 min-h-[44px] sm:min-h-[38px] text-sm font-medium text-white bg-[#0F766E] hover:bg-[#0D645D] rounded-xl transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
