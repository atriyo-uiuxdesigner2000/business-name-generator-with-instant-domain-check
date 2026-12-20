import type {
  GeneratedName,
  IndustryVibe,
  LengthFilter,
  StyleFilter,
  WordmarkStyle,
} from '../types/naming';

interface Wordbank {
  prefixes: string[];
  suffixes: string[];
  blendRoots: string[];
  twoWordAdjectives: string[];
  twoWordNouns: string[];
}

const WORDBANKS: Record<IndustryVibe, Wordbank> = {
  'Tech & SaaS': {
    prefixes: ['Clear', 'Flow', 'Base', 'Sync', 'Mint', 'Open', 'Core', 'True', 'Node', 'Peak', 'Grid', 'Swift'],
    suffixes: ['flow', 'base', 'stack', 'pulse', 'labs', 'ware', 'desk', 'grid', 'loop', 'line', 'ly', 'ify'],
    blendRoots: ['metric', 'logic', 'pilot', 'optic', 'craft', 'nexus', 'scope', 'frame', 'layer', 'spark', 'atlas', 'forma'],
    twoWordAdjectives: ['Clear', 'Quiet', 'Open', 'Steady', 'Bright', 'Direct', 'Solid', 'Crisp'],
    twoWordNouns: ['Stack', 'Signal', 'Harbor', 'Canvas', 'Engine', 'Bridge', 'Beacon', 'Bench'],
  },
  'E-Commerce & D2C': {
    prefixes: ['Pure', 'Kind', 'Oak', 'Loom', 'Moss', 'Fine', 'Good', 'Ever', 'Soft', 'Sun', 'Field', 'Warm'],
    suffixes: ['craft', 'goods', 'nest', 'loom', 'haus', 'folk', 'lane', 'well', 'home', 'fold', 'co', 'supply'],
    blendRoots: ['linen', 'atelier', 'terra', 'flora', 'woven', 'haven', 'grove', 'pearl', 'amber', 'cove', 'velvet', 'cedar'],
    twoWordAdjectives: ['Warm', 'Honest', 'Daily', 'Small', 'Sunlit', 'Simple', 'Quiet', 'Local'],
    twoWordNouns: ['Goods', 'Market', 'Loom', 'Corner', 'Atelier', 'Foundry', 'Pantry', 'Supply'],
  },
  'Agency & Studio': {
    prefixes: ['Mono', 'Form', 'Tone', 'Line', 'Draft', 'Folio', 'Studio', 'North', 'Arch', 'Paper', 'Verve', 'Plain'],
    suffixes: ['form', 'craft', 'works', 'type', 'mark', 'studio', 'house', 'press', 'guild', 'mode', 'ly', 'co'],
    blendRoots: ['folio', 'motif', 'frame', 'canvas', 'format', 'studio', 'sketch', 'tempo', 'prism', 'ratio', 'serif', 'method'],
    twoWordAdjectives: ['North', 'Plain', 'Paper', 'Fine', 'Quiet', 'Modern', 'Second', 'Fifth'],
    twoWordNouns: ['House', 'Press', 'Practice', 'Guild', 'Works', 'Letter', 'Studio', 'Method'],
  },
  Finance: {
    prefixes: ['Clear', 'True', 'Mint', 'Safe', 'Fair', 'Prime', 'Vault', 'Trust', 'Solid', 'Oak', 'Civic', 'Even'],
    suffixes: ['ledger', 'mint', 'vault', 'guard', 'worth', 'mark', 'trust', 'base', 'flow', 'fund', 'ly', 'wise'],
    blendRoots: ['ledger', 'equity', 'anchor', 'harbor', 'summit', 'capital', 'credit', 'tally', 'paragon', 'asset', 'merit', 'vestor'],
    twoWordAdjectives: ['Steady', 'Clear', 'Fair', 'Civic', 'Harbor', 'Common', 'True', 'Sound'],
    twoWordNouns: ['Ledger', 'Trust', 'Harbor', 'Reserve', 'Tally', 'Standard', 'Treasury', 'Anchor'],
  },
  'Food & Cafe': {
    prefixes: ['Roast', 'Crumb', 'Hearth', 'Honey', 'Cedar', 'Oat', 'Sage', 'Warm', 'Grain', 'Morning', 'Sweet', 'Kettle'],
    suffixes: ['roast', 'house', 'table', 'mill', 'oven', 'brew', 'cup', 'spoon', 'barn', 'press', 'ery', 'side'],
    blendRoots: ['espresso', 'aroma', 'bakery', 'bistro', 'barista', 'nectar', 'velvet', 'citrus', 'clover', 'brioche', 'crema', 'harvest'],
    twoWordAdjectives: ['Morning', 'Warm', 'Copper', 'Golden', 'Little', 'Corner', 'Sunday', 'Timber'],
    twoWordNouns: ['Kettle', 'Roast', 'Table', 'Hearth', 'Pantry', 'Press', 'Crumb', 'Cup'],
  },
  'Health & Wellness': {
    prefixes: ['Pure', 'Calm', 'Vital', 'Still', 'Root', 'Breath', 'Sol', 'Aura', 'Ever', 'Mend', 'Well', 'Flora'],
    suffixes: ['well', 'care', 'mind', 'rest', 'bloom', 'path', 'root', 'life', 'space', 'glow', 'ly', 'ify'],
    blendRoots: ['vital', 'serene', 'botanic', 'balance', 'remedy', 'solace', 'haven', 'clarity', 'meadow', 'tempo', 'pulse', 'bloom'],
    twoWordAdjectives: ['Still', 'Gentle', 'Daily', 'Open', 'Clear', 'Wild', 'Whole', 'Calm'],
    twoWordNouns: ['Harbor', 'Meadow', 'Breath', 'Remedy', 'Space', 'Root', 'Balance', 'Haven'],
  },
};

const VALID_THREE_CONSONANT_CLUSTERS = new Set([
  'str', 'spr', 'scr', 'spl', 'thr', 'shr', 'chr', 'sch',
  'nch', 'rch', 'lch', 'rth', 'lth', 'nth', 'ght', 'nds',
  'nts', 'cts', 'mpt', 'mph', 'rst', 'nst', 'cks', 'rks',
  'ngs', 'tch', 'dge', 'rld', 'rms', 'rns', 'lds', 'fts',
  'pts', 'lks', 'sks', 'sts', 'sps', 'mbl', 'ndl', 'ntr',
  'ngr', 'mbr', 'mpl', 'ndr', 'nfl', 'nfr', 'ngl', 'npl',
  'npr', 'nsc', 'nsp', 'rbl', 'rbr', 'rcr', 'rdr', 'rfl',
  'rfr', 'rgl', 'rgr', 'rpl', 'rpr', 'rsl', 'rsm', 'rsp',
  'rtr', 'lbr', 'ldr', 'lfl', 'lfr', 'lgr', 'lpl', 'lpr',
  'lsm', 'lsp', 'lst', 'ltr', 'ftw', 'stm', 'xtr', 'rkw',
  'rsw', 'nsw', 'thw', 'shw', 'chw',
]);

const AWKWARD_DOUBLES = /(jj|kk|qq|vv|ww|xx|yy|zz)/i;
const TRIPLE_LETTER = /([a-z])\1\1/i;

function isVowel(ch: string, allowY = true): boolean {
  return allowY ? /[aeiouy]/i.test(ch) : /[aeiou]/i.test(ch);
}

/**
 * Radio-test pronounceability filter:
 * Rejects unpronounceable consonant stacks, triple letters, awkward doubles,
 * and ensures a balanced vowel structure.
 */
export function passesRadioTest(rawName: string, allowVowelDrop = false): boolean {
  const clean = rawName.toLowerCase().replace(/[^a-z]/g, '');
  if (clean.length < 4 || clean.length > 18) return false;
  if (TRIPLE_LETTER.test(clean)) return false;
  if (AWKWARD_DOUBLES.test(clean)) return false;
  if (/q(?!u)/.test(clean)) return false;
  if (/^[xz]/.test(clean) && !allowVowelDrop) {
    // Allow normal words starting with x/z only if vowel follows immediately
    if (!isVowel(clean[1] ?? '')) return false;
  }

  let vowelCount = 0;
  let consonantRun = 0;

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    if (isVowel(ch, true)) {
      vowelCount++;
      consonantRun = 0;
    } else {
      consonantRun++;
      if (consonantRun === 3) {
        const cluster = clean.slice(i - 2, i + 1);
        if (!VALID_THREE_CONSONANT_CLUSTERS.has(cluster)) {
          return false;
        }
      }
      if (consonantRun >= 4) {
        // Only allow final consonant cluster in rare vowel-drop endings like "ckr" or "str"
        const tail = clean.slice(i - 2, i + 1);
        if (!(allowVowelDrop && i === clean.length - 1 && (ch === 'r' || ch === 'd' || ch === 'l'))) {
          return false;
        }
        if (consonantRun > 4 || !VALID_THREE_CONSONANT_CLUSTERS.has(tail)) {
          return false;
        }
      }
    }
  }

  const ratio = vowelCount / clean.length;
  const minRatio = allowVowelDrop ? 0.14 : 0.23;
  if (ratio < minRatio) return false;

  return true;
}

function capitalize(word: string): string {
  if (!word) return '';
  return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
}

function sanitizeKeyword(raw: string): string[] {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/[\s-]+/)
    .map((w) => w.trim())
    .filter((w) => w.length >= 2 && w.length <= 16);
}

/**
 * Portmanteau / smart blending:
 * Looks for genuine 1–3 letter overlaps between rootA and rootB,
 * or joins clipped stems smoothly at a vowel/consonant seam.
 */
function smartBlend(wordA: string, wordB: string): string[] {
  const a = wordA.toLowerCase();
  const b = wordB.toLowerCase();
  const candidates: string[] = [];

  // 1. Direct character overlap (up to 3 chars)
  for (let len = 3; len >= 1; len--) {
    if (a.length > len && b.length > len) {
      if (a.slice(-len) === b.slice(0, len)) {
        candidates.push(a + b.slice(len));
      }
      if (b.slice(-len) === a.slice(0, len)) {
        candidates.push(b + a.slice(len));
      }
    }
  }

  // 2. Drop trailing silent 'e' or vowel on first word before vowel-starting second word
  if (/[aeiou]$/.test(a) && /^[aeiou]/.test(b)) {
    candidates.push(a.slice(0, -1) + b);
  }
  if (/[aeiou]$/.test(b) && /^[aeiou]/.test(a)) {
    candidates.push(b.slice(0, -1) + a);
  }

  // 3. Syllable-style clipped blend (first 3-4 chars of A + tail of B)
  if (a.length >= 4 && b.length >= 4) {
    const aHead = a.slice(0, isVowel(a[3]) ? 4 : 3);
    const bTail = isVowel(b[1]) ? b.slice(1) : b.slice(2);
    if (aHead !== bTail) {
      candidates.push(aHead + bTail);
    }
    const bHead = b.slice(0, isVowel(b[3]) ? 4 : 3);
    const aTail = isVowel(a[1]) ? a.slice(1) : a.slice(2);
    if (bHead !== aTail) {
      candidates.push(bHead + aTail);
    }
  }

  return candidates
    .map((c) => capitalize(c))
    .filter((c) => c.length >= 5 && c.length <= 12 && c.toLowerCase() !== a && c.toLowerCase() !== b);
}

/**
 * Clean SaaS / vowel-drop variation (e.g., Taskr, Brandr, Ledgr, Brewly).
 */
function makeVowelDropVariants(word: string): string[] {
  const w = word.toLowerCase();
  const variants: string[] = [];

  // Drop vowel before trailing r/l/n/d/s (e.g., ledger -> ledgr, maker -> makr, filter -> filtr)
  if (w.length >= 4 && /[aeiou][rln]$/.test(w)) {
    variants.push(capitalize(w.slice(0, -2) + w.slice(-1)));
  } else if (w.length >= 4 && !/[r]$/.test(w)) {
    // Append 'r' if ends with consonant or silent e (e.g. craft -> craftr, pulse -> pulsr)
    const stem = w.endsWith('e') ? w.slice(0, -1) : w;
    if (stem.length >= 3 && !/[aeiou]$/.test(stem)) {
      variants.push(capitalize(stem + 'r'));
    }
  }

  // Smooth -ly, -ify, -io, -ia endings
  const base = w.endsWith('e') ? w.slice(0, -1) : w;
  if (base.length >= 3 && base.length <= 7) {
    if (!base.endsWith('l')) variants.push(capitalize(base + 'ly'));
    if (!base.endsWith('i') && base.length <= 6) variants.push(capitalize(base + 'ify'));
    if (!base.endsWith('i') && base.length <= 6) variants.push(capitalize(base + 'io'));
    if (!base.endsWith('a') && base.length <= 6) variants.push(capitalize(base + 'a'));
  }

  return variants;
}

function getQualityTag(
  slug: string,
  style: Exclude<StyleFilter, 'all'>
): GeneratedName['qualityTag'] {
  if (slug.length <= 7) return 'Short';
  if (style === 'two_word') return 'Memorable';
  if (style === 'blended') return 'Brandable';
  return 'Easy to spell';
}

function seededShuffle<T>(arr: T[], seed: number): T[] {
  const copy = [...arr];
  let s = seed + 1;
  for (let i = copy.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) % 4294967296;
    const j = s % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const WORDMARK_STYLES: WordmarkStyle[] = ['sans', 'serif', 'tracked'];

export interface GenerateOptions {
  keywordInput: string;
  industry: IndustryVibe;
  lengthFilter: LengthFilter;
  styleFilter: StyleFilter;
  seed?: number;
  count?: number;
}

export function generateBrandNames({
  keywordInput,
  industry,
  lengthFilter,
  styleFilter,
  seed = 0,
  count = 27,
}: GenerateOptions): GeneratedName[] {
  const bank = WORDBANKS[industry];
  const parsed = sanitizeKeyword(keywordInput);
  const primary = parsed[0] || bank.blendRoots[seed % bank.blendRoots.length];
  const secondary = parsed[1] || '';

  const rawPool: Array<{
    displayName: string;
    slug: string;
    style: Exclude<StyleFilter, 'all'>;
    techniqueLabel: string;
    allowVowelDrop?: boolean;
  }> = [];

  const seenSlugs = new Set<string>();

  const pushCandidate = (
    displayName: string,
    style: Exclude<StyleFilter, 'all'>,
    techniqueLabel: string,
    allowVowelDrop = false
  ) => {
    const slug = displayName.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (seenSlugs.has(slug)) return;
    if (!passesRadioTest(slug, allowVowelDrop)) return;
    seenSlugs.add(slug);
    rawPool.push({ displayName, slug, style, techniqueLabel, allowVowelDrop });
  };

  // Technique 1: Curated modern Prefix & Suffix matching
  const prefixes = seededShuffle(bank.prefixes, seed + 3);
  const suffixes = seededShuffle(bank.suffixes, seed + 7);

  for (const pre of prefixes) {
    if (pre.toLowerCase() === primary) continue;
    // Avoid double boundary letter collision (e.g., Clear + roast -> Clearroast)
    const combined =
      pre.toLowerCase().slice(-1) === primary[0]
        ? `${pre}${primary.slice(1)}`
        : `${pre}${primary}`;
    pushCandidate(combined, 'prefix_suffix', 'Prefix match');
  }

  for (const suf of suffixes) {
    if (suf.toLowerCase() === primary) continue;
    const isShortEnding = suf === 'ly' || suf === 'ify' || suf === 'co' || suf === 'ery';
    const stem =
      isShortEnding && primary.endsWith('e') && suf !== 'ly'
        ? primary.slice(0, -1)
        : primary;
    const combined =
      stem.slice(-1) === suf[0]
        ? `${capitalize(stem)}${suf.slice(1)}`
        : `${capitalize(stem)}${suf}`;
    pushCandidate(combined, 'prefix_suffix', isShortEnding ? 'Clean ending' : 'Suffix match');
  }

  if (secondary) {
    for (const pre of prefixes.slice(0, 6)) {
      pushCandidate(`${pre}${secondary}`, 'prefix_suffix', 'Prefix match');
    }
    for (const suf of suffixes.slice(0, 6)) {
      pushCandidate(`${capitalize(secondary)}${suf}`, 'prefix_suffix', 'Suffix match');
    }
  }

  // Technique 2: Portmanteau / Smart Blending
  const blendPartners = seededShuffle(
    secondary ? [secondary, ...bank.blendRoots] : bank.blendRoots,
    seed + 11
  );
  for (const root of blendPartners) {
    const blends = smartBlend(primary, root);
    for (const b of blends) {
      pushCandidate(b, 'blended', 'Smart blend');
    }
  }

  // Technique 3: Clean SaaS / Vowel-drop styles
  const vowelDropWords = [primary, ...(secondary ? [secondary] : []), ...blendPartners.slice(0, 4)];
  for (const vw of vowelDropWords) {
    const variants = makeVowelDropVariants(vw);
    for (const v of variants) {
      pushCandidate(v, 'blended', 'Modern root', true);
    }
  }

  // Technique 4: Memorable 2-Word Brand Combos
  const adjList = seededShuffle(bank.twoWordAdjectives, seed + 17);
  const nounList = seededShuffle(bank.twoWordNouns, seed + 23);

  for (const adj of adjList) {
    if (adj.toLowerCase() !== primary) {
      pushCandidate(`${adj} ${capitalize(primary)}`, 'two_word', 'Two-word brand');
    }
  }
  for (const noun of nounList) {
    if (noun.toLowerCase() !== primary) {
      pushCandidate(`${capitalize(primary)} ${noun}`, 'two_word', 'Two-word brand');
    }
  }
  if (secondary) {
    pushCandidate(`${capitalize(primary)} ${capitalize(secondary)}`, 'two_word', 'Two-word brand');
    pushCandidate(`${capitalize(secondary)} ${capitalize(primary)}`, 'two_word', 'Two-word brand');
  }

  // Apply Length & Style filters
  const filtered = rawPool.filter((item) => {
    if (styleFilter !== 'all' && item.style !== styleFilter) return false;
    const len = item.slug.length;
    if (lengthFilter === 'short') return len >= 4 && len <= 8;
    if (lengthFilter === 'medium') return len >= 9 && len <= 12;
    return len >= 4 && len <= 16;
  });

  // Fallback relaxation if strict length + style yields too few names
  let finalCandidates = filtered;
  if (finalCandidates.length < 12) {
    finalCandidates = rawPool.filter((item) => {
      if (styleFilter !== 'all' && item.style !== styleFilter) return false;
      return item.slug.length >= 4 && item.slug.length <= 16;
    });
  }

  // Balance across styles when styleFilter === 'all' and shuffle with seed
  const shuffled = seededShuffle(finalCandidates, seed + 31);
  const selected = shuffled.slice(0, count);

  return selected.map((item, idx) => ({
    id: `${item.slug}-${idx}`,
    displayName: item.displayName,
    slug: item.slug,
    style: item.style,
    techniqueLabel: item.techniqueLabel,
    qualityTag: getQualityTag(item.slug, item.style),
    wordmarkStyle: WORDMARK_STYLES[(idx + seed) % WORDMARK_STYLES.length],
  }));
}
