import type { DomainAvailabilityStatus, TldOption } from '../types/naming';

export const ALL_TLDS: TldOption[] = ['.com', '.ai', '.io', '.co', '.in', '.uk'];

interface DnsGoogleResponse {
  Status: number;
  Answer?: Array<{ name: string; type: number; data: string }>;
  Authority?: Array<{ name: string; type: number; data: string }>;
}

/**
 * Queries Google Public DNS-over-HTTPS for NS records directly from the browser.
 * - Status 3 (NXDOMAIN) -> 'available' ("Likely Available")
 * - Status 0 with Answer or Authority -> 'taken' ("Taken")
 * - Network / iframe / ambiguous errors -> 'manual' ("Verify Manually")
 */
export async function checkDomainAvailability(
  domain: string,
  timeoutMs = 5500
): Promise<DomainAvailabilityStatus> {
  const normalized = domain.trim().toLowerCase();
  if (!normalized || !normalized.includes('.')) return 'manual';

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const url = `https://dns.google/resolve?name=${encodeURIComponent(normalized)}&type=NS`;
    const response = await fetch(url, {
      method: 'GET',
      headers: { Accept: 'application/dns-json' },
      signal: controller.signal,
    });

    if (!response.ok) {
      return 'manual';
    }

    const data = (await response.json()) as DnsGoogleResponse;

    if (data.Status === 3) {
      return 'available';
    }

    if (data.Status === 0 && ((data.Answer && data.Answer.length > 0) || (data.Authority && data.Authority.length > 0))) {
      return 'taken';
    }

    return 'manual';
  } catch {
    return 'manual';
  } finally {
    window.clearTimeout(timer);
  }
}

/**
 * Checks multiple domains in small polite batches of 4-5 concurrent requests.
 */
export async function checkDomainsInBatches(
  domains: string[],
  onResult: (domain: string, status: DomainAvailabilityStatus) => void,
  batchSize = 4
): Promise<void> {
  for (let i = 0; i < domains.length; i += batchSize) {
    const batch = domains.slice(i, i + batchSize);
    await Promise.all(
      batch.map(async (domain) => {
        const status = await checkDomainAvailability(domain);
        onResult(domain, status);
      })
    );
  }
}

export function getRegistrarUrl(domain: string): string {
  return `https://www.namecheap.com/domains/registration/results/?domain=${encodeURIComponent(domain)}`;
}

export function normalizeBrandSlug(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/\.[a-z]{2,10}$/, '')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/^-+|-+$/g, '');
}
