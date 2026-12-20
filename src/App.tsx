import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import { Globe, RefreshCw, Sparkles } from 'lucide-react';
import { AdPlaceholder } from './components/AdPlaceholder';
import { DirectCheckPanel } from './components/DirectCheckPanel';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { LegalModal, type LegalDocType } from './components/LegalModal';
import { MobileStickyBar } from './components/MobileStickyBar';
import { NameCard } from './components/NameCard';
import { Navbar } from './components/Navbar';
import { PseoGrid } from './components/PseoGrid';
import { ShortlistDrawer } from './components/ShortlistDrawer';
import { DEFAULT_FAQS, DEFAULT_HERO, PSEO_SCENARIOS } from './data/pseoScenarios';
import type {
  DomainAvailabilityStatus,
  GeneratedName,
  IndustryVibe,
  LengthFilter,
  PseoScenario,
  ShortlistItem,
  StyleFilter,
  TldOption,
} from './types/naming';
import {
  ALL_TLDS,
  checkDomainAvailability,
  checkDomainsInBatches,
  normalizeBrandSlug,
} from './utils/dnsChecker';
import { triggerPrintWithIframeFallback } from './utils/exportShortlist';
import { generateBrandNames } from './utils/namingEngine';

const STORAGE_KEYS = {
  shortlist: 'namemint_shortlist_v1',
  keyword: 'namemint_keyword_v1',
  tld: 'namemint_tld_v1',
};

const INDUSTRIES: IndustryVibe[] = [
  'Tech & SaaS',
  'E-Commerce & D2C',
  'Agency & Studio',
  'Finance',
  'Food & Cafe',
  'Health & Wellness',
];

const LENGTH_OPTIONS: Array<{ value: LengthFilter; label: string }> = [
  { value: 'any', label: 'Any length' },
  { value: 'short', label: 'Short (5–8)' },
  { value: 'medium', label: 'Medium (9–12)' },
];

const STYLE_OPTIONS: Array<{ value: StyleFilter; label: string }> = [
  { value: 'all', label: 'All styles' },
  { value: 'prefix_suffix', label: 'Prefix / Suffix' },
  { value: 'blended', label: 'Blended' },
  { value: 'two_word', label: 'Two-Word' },
];

function safeReadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeReadStringStorage(key: string, fallback: string): string {
  try {
    return window.localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
}

function getInitialScenario(): PseoScenario | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const planSlug = params.get('plan');
    if (!planSlug) return null;
    return PSEO_SCENARIOS.find((s) => s.slug === planSlug) ?? null;
  } catch {
    return null;
  }
}

export default function App() {
  const initialScenario = useMemo(() => getInitialScenario(), []);

  const [activeScenario, setActiveScenario] = useState<PseoScenario | null>(initialScenario);
  const [mode, setMode] = useState<'generate' | 'direct'>('generate');

  const [keyword, setKeyword] = useState<string>(() => {
    if (initialScenario) return initialScenario.defaultKeyword;
    return safeReadStringStorage(STORAGE_KEYS.keyword, 'ledger');
  });

  const [industry, setIndustry] = useState<IndustryVibe>(() =>
    initialScenario ? initialScenario.industry : 'Tech & SaaS'
  );

  const [lengthFilter, setLengthFilter] = useState<LengthFilter>('any');
  const [styleFilter, setStyleFilter] = useState<StyleFilter>('all');

  const [tld, setTld] = useState<TldOption>(() => {
    if (initialScenario) return initialScenario.defaultTld;
    const saved = safeReadStringStorage(STORAGE_KEYS.tld, '.com') as TldOption;
    return ALL_TLDS.includes(saved) ? saved : '.com';
  });

  const [seed, setSeed] = useState<number>(0);

  const [directBrandInput, setDirectBrandInput] = useState<string>(() =>
    initialScenario ? initialScenario.defaultKeyword : 'clearmint'
  );

  const [domainStatuses, setDomainStatuses] = useState<
    Record<string, DomainAvailabilityStatus>
  >({});

  const [isCheckingVisible, setIsCheckingVisible] = useState<boolean>(false);
  const [isCheckingDirectAll, setIsCheckingDirectAll] = useState<boolean>(false);

  const [shortlist, setShortlist] = useState<ShortlistItem[]>(() =>
    safeReadStorage<ShortlistItem[]>(STORAGE_KEYS.shortlist, [])
  );

  const [isShortlistOpen, setIsShortlistOpen] = useState<boolean>(false);
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const generatedNames = useMemo(
    () =>
      generateBrandNames({
        keywordInput: keyword,
        industry,
        lengthFilter,
        styleFilter,
        seed,
        count: 27,
      }),
    [keyword, industry, lengthFilter, styleFilter, seed]
  );

  // Sync preferences & shortlist to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.shortlist, JSON.stringify(shortlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [shortlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.keyword, keyword);
    } catch {
      // Ignore storage errors
    }
  }, [keyword]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.tld, tld);
    } catch {
      // Ignore storage errors
    }
  }, [tld]);

  // Keep shortlist domain status synced when domainStatuses updates
  useEffect(() => {
    setShortlist((prev) => {
      let changed = false;
      const next = prev.map((item) => {
        const live = domainStatuses[item.domain];
        if (live && live !== 'idle' && live !== 'checking' && live !== item.status) {
          changed = true;
          return { ...item, status: live };
        }
        return item;
      });
      return changed ? next : prev;
    });
  }, [domainStatuses]);

  const savedDomainsSet = useMemo(
    () => new Set(shortlist.map((item) => item.domain)),
    [shortlist]
  );

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 3500);
  }, []);

  const handleCheckSingleDomain = useCallback(async (domain: string) => {
    setDomainStatuses((prev) => ({ ...prev, [domain]: 'checking' }));
    const status = await checkDomainAvailability(domain);
    setDomainStatuses((prev) => ({ ...prev, [domain]: status }));
  }, []);

  const handleCheckVisibleDomains = useCallback(async () => {
    if (isCheckingVisible) return;
    const domainsToCheck = generatedNames
      .map((n) => `${n.slug}${tld}`)
      .filter((d) => {
        const st = domainStatuses[d];
        return !st || st === 'idle' || st === 'manual';
      });

    if (domainsToCheck.length === 0) return;

    setIsCheckingVisible(true);
    setDomainStatuses((prev) => {
      const next = { ...prev };
      for (const d of domainsToCheck) {
        next[d] = 'checking';
      }
      return next;
    });

    await checkDomainsInBatches(
      domainsToCheck,
      (domain, status) => {
        setDomainStatuses((prev) => ({ ...prev, [domain]: status }));
      },
      4
    );
    setIsCheckingVisible(false);
  }, [domainStatuses, generatedNames, isCheckingVisible, tld]);

  const handleCheckAllDirectTlds = useCallback(
    async (slug: string) => {
      const clean = normalizeBrandSlug(slug);
      if (!clean || isCheckingDirectAll) return;

      const targets = ALL_TLDS.map((ext) => `${clean}${ext}`);
      setIsCheckingDirectAll(true);
      setDomainStatuses((prev) => {
        const next = { ...prev };
        for (const d of targets) {
          next[d] = 'checking';
        }
        return next;
      });

      await checkDomainsInBatches(
        targets,
        (domain, status) => {
          setDomainStatuses((prev) => ({ ...prev, [domain]: status }));
        },
        4
      );
      setIsCheckingDirectAll(false);
    },
    [isCheckingDirectAll]
  );

  const handleToggleSaveGenerated = useCallback(
    (item: GeneratedName, domain: string, status: DomainAvailabilityStatus) => {
      setShortlist((prev) => {
        const exists = prev.some((s) => s.domain === domain);
        if (exists) {
          return prev.filter((s) => s.domain !== domain);
        }
        const entry: ShortlistItem = {
          id: item.id,
          displayName: item.displayName,
          domain,
          tld,
          status,
          qualityTag: item.qualityTag,
          wordmarkStyle: item.wordmarkStyle,
          savedAt: Date.now(),
        };
        return [entry, ...prev];
      });
    },
    [tld]
  );

  const handleToggleSaveDirect = useCallback(
    (
      displayName: string,
      domain: string,
      itemTld: TldOption,
      status: DomainAvailabilityStatus
    ) => {
      setShortlist((prev) => {
        const exists = prev.some((s) => s.domain === domain);
        if (exists) {
          return prev.filter((s) => s.domain !== domain);
        }
        const entry: ShortlistItem = {
          id: `direct-${domain}`,
          displayName,
          domain,
          tld: itemTld,
          status,
          qualityTag: 'Direct check',
          wordmarkStyle: 'sans',
          savedAt: Date.now(),
        };
        return [entry, ...prev];
      });
    },
    []
  );

  const handleSelectScenario = useCallback((scenario: PseoScenario) => {
    setActiveScenario(scenario);
    setMode('generate');
    setKeyword(scenario.defaultKeyword);
    setIndustry(scenario.industry);
    setTld(scenario.defaultTld);
    setLengthFilter('any');
    setStyleFilter('all');
    setSeed((s) => s + 1);

    try {
      const url = new URL(window.location.href);
      url.searchParams.set('plan', scenario.slug);
      window.history.replaceState({}, '', url.toString());
    } catch {
      // Ignore history API restrictions in sandboxed iframes
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleResetScenario = useCallback(() => {
    setActiveScenario(null);
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('plan');
      window.history.replaceState({}, '', url.toString());
    } catch {
      // Ignore history restrictions
    }
  }, []);

  const handleGenerateSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSeed((s) => s + 1);
  };

  const scrollToWorkspace = (targetMode: 'generate' | 'direct') => {
    setMode(targetMode);
    const el = document.getElementById('workspace');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const printableItems: ShortlistItem[] = useMemo(() => {
    if (shortlist.length > 0) return shortlist;
    return generatedNames.slice(0, 12).map((n) => {
      const domain = `${n.slug}${tld}`;
      return {
        id: n.id,
        displayName: n.displayName,
        domain,
        tld,
        status: domainStatuses[domain] ?? 'idle',
        qualityTag: n.qualityTag,
        wordmarkStyle: n.wordmarkStyle,
        savedAt: Date.now(),
      };
    });
  }, [domainStatuses, generatedNames, shortlist, tld]);

  const handlePrintShortlist = useCallback(() => {
    triggerPrintWithIframeFallback(printableItems, () => {
      showToast('Saved namemint-shortlist.html for printing or PDF export.');
    });
  }, [printableItems, showToast]);

  const heroTitle = activeScenario ? activeScenario.h1 : DEFAULT_HERO.h1;
  const heroIntro = activeScenario ? activeScenario.heroIntro : DEFAULT_HERO.intro;
  const activeFaqs = activeScenario ? activeScenario.faqs : DEFAULT_FAQS;

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#1F2937] overflow-x-hidden">
      <Navbar
        shortlistCount={shortlist.length}
        onSelectGenerator={() => scrollToWorkspace('generate')}
        onSelectDirectCheck={() => scrollToWorkspace('direct')}
        onOpenShortlist={() => setIsShortlistOpen(true)}
        onPrintShortlist={handlePrintShortlist}
      />

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-20 lg:pb-12">
        {/* Hero Header */}
        <section className="no-print max-w-3xl mb-8 sm:mb-10">
          {activeScenario && (
            <div className="flex items-center flex-wrap gap-x-2 gap-y-1 text-xs text-[#525A65] mb-3">
              {activeScenario.tags.map((tag, idx) => (
                <span key={tag} className="inline-flex items-center gap-2">
                  {idx > 0 && <span aria-hidden="true">·</span>}
                  <span>{tag}</span>
                </span>
              ))}
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={handleResetScenario}
                className="text-[#0F766E] hover:underline underline-offset-2 font-medium cursor-pointer"
              >
                All generators
              </button>
            </div>
          )}

          <h1
            className="font-bold tracking-tight text-[#1F2937] leading-[1.15]"
            style={{
              fontSize: 'clamp(1.85rem, 3.6vw, 2.75rem)',
              textWrap: 'balance',
            }}
          >
            {heroTitle}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#525A65] leading-relaxed max-w-2xl">
            {heroIntro}
          </p>
        </section>

        {/* Primary Naming & Domain Workspace */}
        <section
          id="workspace"
          className="no-print bg-white border border-[#E5E3DC] rounded-2xl p-4 sm:p-6 mb-8"
        >
          {/* Dual Mode Toggle */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 mb-5 border-b border-[#F1EFEA]">
            <div
              role="tablist"
              aria-label="Workspace mode"
              className="inline-flex p-1 bg-[#F3F2EE] rounded-xl self-start"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'generate'}
                onClick={() => setMode('generate')}
                className={`inline-flex items-center gap-2 px-4 min-h-[40px] text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  mode === 'generate'
                    ? 'bg-white text-[#1F2937] shadow-xs'
                    : 'text-[#525A65] hover:text-[#1F2937]'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                <span>Generate Names</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={mode === 'direct'}
                onClick={() => setMode('direct')}
                className={`inline-flex items-center gap-2 px-4 min-h-[40px] text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  mode === 'direct'
                    ? 'bg-white text-[#1F2937] shadow-xs'
                    : 'text-[#525A65] hover:text-[#1F2937]'
                }`}
              >
                <Globe className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
                <span>Direct Domain Check</span>
              </button>
            </div>

            <span className="text-xs text-[#6B7280]">
              Zero-login browser check via Google Public DNS
            </span>
          </div>

          {mode === 'generate' ? (
            <div className="space-y-5">
              {/* Keyword & Primary Actions */}
              <form onSubmit={handleGenerateSubmit} className="flex flex-col lg:flex-row gap-3">
                <div className="flex-1">
                  <label
                    htmlFor="keyword-input"
                    className="block text-xs font-medium text-[#525A65] mb-1.5"
                  >
                    Enter 1–2 core keywords
                  </label>
                  <input
                    id="keyword-input"
                    type="text"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    placeholder="e.g. coffee, ledger, fit"
                    className="w-full h-12 px-4 text-base bg-[#F8F7F4] border border-[#E5E3DC] rounded-xl text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none focus:bg-white focus:border-[#0F766E] transition-colors"
                  />
                </div>

                <div className="flex flex-col sm:flex-row lg:items-end gap-2.5">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 h-12 text-sm font-medium text-white bg-[#0F766E] hover:bg-[#0D645D] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F766E]"
                  >
                    <span>Generate Names</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSeed((s) => s + 1)}
                    className="inline-flex items-center justify-center gap-2 px-4 h-12 text-sm font-medium text-[#1F2937] bg-[#F8F7F4] hover:bg-[#EDF4F0] border border-[#E5E3DC] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
                  >
                    <RefreshCw className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
                    <span>Shuffle / Generate More</span>
                  </button>
                </div>
              </form>

              {/* Clean Filters Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
                <div>
                  <label
                    htmlFor="filter-industry"
                    className="block text-xs font-medium text-[#525A65] mb-1.5"
                  >
                    Industry vibe
                  </label>
                  <select
                    id="filter-industry"
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value as IndustryVibe)}
                    className="w-full h-11 px-3 text-base sm:text-sm bg-[#F8F7F4] border border-[#E5E3DC] rounded-xl text-[#1F2937] focus:outline-none focus:bg-white focus:border-[#0F766E]"
                  >
                    {INDUSTRIES.map((ind) => (
                      <option key={ind} value={ind}>
                        {ind}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="filter-length"
                    className="block text-xs font-medium text-[#525A65] mb-1.5"
                  >
                    Name length
                  </label>
                  <select
                    id="filter-length"
                    value={lengthFilter}
                    onChange={(e) => setLengthFilter(e.target.value as LengthFilter)}
                    className="w-full h-11 px-3 text-base sm:text-sm bg-[#F8F7F4] border border-[#E5E3DC] rounded-xl text-[#1F2937] focus:outline-none focus:bg-white focus:border-[#0F766E]"
                  >
                    {LENGTH_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="filter-style"
                    className="block text-xs font-medium text-[#525A65] mb-1.5"
                  >
                    Naming style
                  </label>
                  <select
                    id="filter-style"
                    value={styleFilter}
                    onChange={(e) => setStyleFilter(e.target.value as StyleFilter)}
                    className="w-full h-11 px-3 text-base sm:text-sm bg-[#F8F7F4] border border-[#E5E3DC] rounded-xl text-[#1F2937] focus:outline-none focus:bg-white focus:border-[#0F766E]"
                  >
                    {STYLE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="filter-tld"
                    className="block text-xs font-medium text-[#525A65] mb-1.5"
                  >
                    Preferred domain extension
                  </label>
                  <select
                    id="filter-tld"
                    value={tld}
                    onChange={(e) => setTld(e.target.value as TldOption)}
                    className="w-full h-11 px-3 text-base sm:text-sm bg-[#F8F7F4] border border-[#E5E3DC] rounded-xl text-[#1F2937] font-mono focus:outline-none focus:bg-white focus:border-[#0F766E]"
                  >
                    {ALL_TLDS.map((ext) => (
                      <option key={ext} value={ext}>
                        {ext}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          ) : (
            <DirectCheckPanel
              directBrandInput={directBrandInput}
              onDirectBrandChange={setDirectBrandInput}
              domainStatuses={domainStatuses}
              isCheckingAll={isCheckingDirectAll}
              onCheckSingle={handleCheckSingleDomain}
              onCheckAllTlds={handleCheckAllDirectTlds}
              savedDomains={savedDomainsSet}
              onToggleSaveDirect={handleToggleSaveDirect}
            />
          )}
        </section>

        {/* Results Grid (Generate Mode) */}
        {mode === 'generate' && (
          <section aria-label="Generated business names" className="no-print">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div>
                <h2 className="text-base sm:text-lg font-semibold text-[#1F2937]">
                  <span className="tabular-nums">{generatedNames.length}</span> brandable ideas
                </h2>
                <p className="text-xs text-[#6B7280] mt-0.5">
                  DNS checks estimate availability; confirm final pricing at a registrar.
                </p>
              </div>

              <button
                type="button"
                disabled={isCheckingVisible}
                onClick={handleCheckVisibleDomains}
                className="self-start sm:self-auto inline-flex items-center justify-center gap-2 px-4 min-h-[44px] sm:min-h-[40px] text-xs sm:text-sm font-medium text-[#0F766E] bg-[#EDF4F0] hover:bg-[#DFECE5] border border-[#CBE0D6] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
              >
                <Globe className="w-4 h-4" aria-hidden="true" />
                <span>
                  {isCheckingVisible ? 'Checking Visible Domains...' : 'Check Visible Domains'}
                </span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {generatedNames.map((item) => {
                const domain = `${item.slug}${tld}`;
                const status = domainStatuses[domain] ?? 'idle';
                return (
                  <NameCard
                    key={item.id}
                    item={item}
                    tld={tld}
                    status={status}
                    isSaved={savedDomainsSet.has(domain)}
                    onCheckDomain={handleCheckSingleDomain}
                    onToggleSave={handleToggleSaveGenerated}
                  />
                );
              })}
            </div>
          </section>
        )}

        {/* Ad Slot 1: Below Name Results Grid */}
        <AdPlaceholder label="Ad Space (Responsive)" />

        {/* FAQ Section */}
        <FaqSection faqs={activeFaqs} scenarioTitle={activeScenario?.title} />

        {/* Ad Slot 2: Between FAQ and Popular Industry Generators */}
        <AdPlaceholder label="Ad Space (Responsive)" />

        {/* Programmatic SEO Scenarios Grid */}
        <PseoGrid
          activeSlug={activeScenario?.slug ?? null}
          onSelectScenario={handleSelectScenario}
        />

        {/* Print-only Shortlist View */}
        <section className="hidden print-only py-4">
          <div className="flex items-baseline justify-between border-b border-[#E5E3DC] pb-4 mb-6">
            <div>
              <h1 className="text-2xl font-bold text-[#0F766E]">NameMint Shortlist</h1>
              <p className="text-xs text-[#6B7280] mt-1">
                {shortlist.length > 0
                  ? `${shortlist.length} saved brand candidates`
                  : `Top ${printableItems.length} generated candidates`}
              </p>
            </div>
            <span className="text-xs text-[#6B7280]">
              {new Date().toLocaleDateString()}
            </span>
          </div>

          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[#E5E3DC] text-xs font-semibold text-[#525A65]">
                <th className="py-2 pr-3">#</th>
                <th className="py-2 pr-3">Brand Name</th>
                <th className="py-2 pr-3">Domain</th>
                <th className="py-2">DNS Estimate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1EFEA] text-sm">
              {printableItems.map((item, idx) => (
                <tr key={item.domain}>
                  <td className="py-2.5 pr-3 tabular-nums text-[#6B7280]">{idx + 1}</td>
                  <td className="py-2.5 pr-3 font-semibold text-[#1F2937]">{item.displayName}</td>
                  <td className="py-2.5 pr-3 font-mono text-xs text-[#1F2937]">{item.domain}</td>
                  <td className="py-2.5 text-xs text-[#525A65]">
                    {item.status === 'available'
                      ? 'Likely Available'
                      : item.status === 'taken'
                        ? 'Taken'
                        : item.status === 'manual'
                          ? 'Verify Manually'
                          : 'Not Checked'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="mt-6 text-xs text-[#6B7280]">
            DNS checks estimate availability; confirm final pricing and trademark status at a registrar before purchase.
          </p>
        </section>
      </main>

      <Footer onOpenLegal={setLegalDoc} />

      <MobileStickyBar
        shortlistCount={shortlist.length}
        onOpenShortlist={() => setIsShortlistOpen(true)}
      />

      <ShortlistDrawer
        isOpen={isShortlistOpen}
        items={shortlist}
        onClose={() => setIsShortlistOpen(false)}
        onRemoveItem={(domain) =>
          setShortlist((prev) => prev.filter((item) => item.domain !== domain))
        }
        onClearAll={() => setShortlist([])}
        onPrint={handlePrintShortlist}
      />

      <LegalModal docType={legalDoc} onClose={() => setLegalDoc(null)} />

      {/* Subtle Toast for Print HTML Export Fallback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-50 bg-[#1F2937] text-white text-xs sm:text-sm px-4 py-3 rounded-xl shadow-lg max-w-xs"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
