import type { ShortlistItem } from '../types/naming';

function statusText(status: ShortlistItem['status']): string {
  switch (status) {
    case 'available':
      return 'Likely Available';
    case 'taken':
      return 'Taken';
    case 'manual':
      return 'Verify Manually';
    default:
      return 'Not Checked';
  }
}

export function formatShortlistPlainText(items: ShortlistItem[]): string {
  if (items.length === 0) return '';
  const header = `NameMint Brand Shortlist (${items.length})`;
  const divider = '—'.repeat(32);
  const rows = items.map(
    (item, idx) =>
      `${idx + 1}. ${item.displayName} — ${item.domain} (${statusText(item.status)})`
  );
  return `${header}\n${divider}\n${rows.join('\n')}\n\nNote: DNS checks estimate availability. Verify final trademark & registrar availability before purchase.`;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function buildPrintableHtml(items: ShortlistItem[]): string {
  const dateStr = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  const rowsHtml = items
    .map(
      (item, idx) => `
      <tr>
        <td class="num">${idx + 1}</td>
        <td class="brand">${escapeHtml(item.displayName)}</td>
        <td class="domain">${escapeHtml(item.domain)}</td>
        <td class="status">${escapeHtml(statusText(item.status))}</td>
      </tr>`
    )
    .join('');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>NameMint Shortlist</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      color: #1F2937;
      background: #FFFFFF;
      max-width: 760px;
      margin: 40px auto;
      padding: 0 24px;
      line-height: 1.5;
    }
    header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      border-bottom: 1px solid #E5E3DC;
      padding-bottom: 16px;
      margin-bottom: 24px;
    }
    h1 { font-size: 22px; margin: 0; font-weight: 600; color: #0F766E; }
    .meta { font-size: 13px; color: #6B7280; }
    table { width: 100%; border-collapse: collapse; margin-top: 8px; }
    th {
      text-align: left;
      font-size: 12px;
      font-weight: 600;
      color: #6B7280;
      border-bottom: 1px solid #E5E3DC;
      padding: 10px 8px;
    }
    td { padding: 12px 8px; border-bottom: 1px solid #F1F0EC; font-size: 14px; }
    .num { width: 32px; color: #6B7280; font-variant-numeric: tabular-nums; }
    .brand { font-weight: 600; }
    .domain { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 13px; }
    .status { color: #374151; }
    .note {
      margin-top: 28px;
      font-size: 12px;
      color: #6B7280;
    }
    .print-btn {
      margin-top: 20px;
      background: #0F766E;
      color: #FFFFFF;
      border: none;
      padding: 10px 18px;
      border-radius: 8px;
      font-size: 14px;
      cursor: pointer;
    }
    @media print {
      .print-btn { display: none; }
      body { margin: 0; }
    }
  </style>
</head>
<body>
  <header>
    <h1>NameMint Shortlist</h1>
    <span class="meta">${items.length} saved · ${escapeHtml(dateStr)}</span>
  </header>
  <table>
    <thead>
      <tr>
        <th>#</th>
        <th>Brand Name</th>
        <th>Domain</th>
        <th>DNS Estimate</th>
      </tr>
    </thead>
    <tbody>
      ${rowsHtml || '<tr><td colspan="4">No saved names yet.</td></tr>'}
    </tbody>
  </table>
  <p class="note">DNS checks estimate availability; confirm final pricing and trademark status before registration.</p>
  <button class="print-btn" onclick="window.print()">Print / Save as PDF</button>
</body>
</html>`;
}

export function downloadPrintableHtml(items: ShortlistItem[]): void {
  const html = buildPrintableHtml(items);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'namemint-shortlist.html';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Attempts native window.print(). If blocked in a preview iframe
 * (detected when beforeprint never fires or window.print throws),
 * automatically downloads namemint-shortlist.html as a fallback.
 */
export function triggerPrintWithIframeFallback(
  items: ShortlistItem[],
  onFallbackDownloaded: () => void
): void {
  let beforePrintFired = false;
  const onBeforePrint = () => {
    beforePrintFired = true;
  };

  window.addEventListener('beforeprint', onBeforePrint, { once: true });

  const inIframe = (() => {
    try {
      return window.self !== window.top;
    } catch {
      return true;
    }
  })();

  try {
    window.print();
  } catch {
    window.removeEventListener('beforeprint', onBeforePrint);
    downloadPrintableHtml(items);
    onFallbackDownloaded();
    return;
  }

  window.setTimeout(() => {
    window.removeEventListener('beforeprint', onBeforePrint);
    if (!beforePrintFired && inIframe) {
      downloadPrintableHtml(items);
      onFallbackDownloaded();
    }
  }, 180);
}
