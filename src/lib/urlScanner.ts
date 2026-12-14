import type { Severity } from './types';

export interface UrlFinding {
  label: string;
  detail: string;
  weight: number;
}

export interface UrlScanResult {
  url: string;
  riskScore: number;
  severity: Severity;
  verdict: string;
  findings: UrlFinding[];
}

const SUSPICIOUS_KEYWORDS = [
  'login', 'verify', 'account', 'secure', 'update', 'confirm', 'banking',
  'paypal', 'appleid', 'amazon', 'netflix', 'wallet', 'recover', 'unlock',
  'gift', 'bonus', 'free', 'urgent', 'support', 'signin', 'webscr',
];

const TRUSTED_DOMAINS = [
  'google.com', 'microsoft.com', 'apple.com', 'amazon.com', 'github.com',
  'wikipedia.org', 'paypal.com', 'netflix.com', 'bbc.co.uk', 'nytimes.com',
  'firefox.com', 'mozilla.org', 'office.com', 'live.com', 'outlook.com',
];

export function scanUrl(rawInput: string): UrlScanResult {
  let input = rawInput.trim();
  if (!input) {
    return { url: '', riskScore: 0, severity: 'low', verdict: 'No address entered', findings: [] };
  }
  const withProtocol = /^https?:\/\//i.test(input) ? input : `http://${input}`;
  let parsed: URL;
  try {
    parsed = new URL(withProtocol);
  } catch {
    return {
      url: input,
      riskScore: 60,
      severity: 'high',
      verdict: 'This is not a valid web address — double-check it, and treat it as suspicious if someone sent it to you.',
      findings: [{ label: 'Not a well-formed URL', detail: 'The text could not be parsed as a web address, which scam messages sometimes exploit.', weight: 10 }],
    };
  }

  const findings: UrlFinding[] = [];
  const host = parsed.hostname.toLowerCase();
  const fullUrl = parsed.href.toLowerCase();
  const path = (parsed.pathname + parsed.search).toLowerCase();

  // IP address host
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) {
    findings.push({
      label: 'Uses a raw IP address instead of a domain name',
      detail: 'Legitimate websites virtually never ask you to visit a bare IP address. This is a common trick to hide who operates the site.',
      weight: 25,
    });
  }

  // Non-HTTPS
  if (parsed.protocol === 'http:') {
    findings.push({
      label: 'No encryption (HTTP, not HTTPS)',
      detail: 'Anything you type on this site travels in plain text and can be intercepted. Most legitimate services use HTTPS everywhere.',
      weight: 15,
    });
  }

  // Trust-brand keywords in domain (typosquatting check)
  const brands = ['paypal', 'apple', 'amazon', 'netflix', 'microsoft', 'google', 'bank', 'appleid', 'outlook', 'facebook', 'instagram'];
  const registeredDomain = host.replace(/^www\./, '');
  for (const brand of brands) {
    if (registeredDomain.includes(brand) && !TRUSTED_DOMAINS.some((d) => registeredDomain === d || registeredDomain.endsWith('.' + d) || registeredDomain === `www.${d}`)) {
      findings.push({
        label: `Imitates a trusted brand ("${brand}") on an unrelated domain`,
        detail: `Scammers register domains like "${brand}-support.example.com" to look official. The real ${brand} site is ${brand}.com — this is not it.`,
        weight: 30,
      });
      break;
    }
  }

  // Excessive subdomains / long host
  const subdomainCount = registeredDomain.split('.').length;
  if (subdomainCount >= 4) {
    findings.push({
      label: 'Unusually long or nested domain name',
      detail: 'Many dots in the address push the REAL domain further right — always read from the last two parts before the first slash.',
      weight: 12,
    });
  }

  // Suspicious keywords in path
  const keywordHits = SUSPICIOUS_KEYWORDS.filter((k) => path.includes(k));
  if (keywordHits.length >= 2) {
    findings.push({
      label: 'Urgency and account keywords packed into the address',
      detail: `Words like "${keywordHits.slice(0, 3).join('", "')}" in the address are classic phishing patterns — real companies do not verify accounts through long convoluted links.`,
      weight: 15,
    });
  }

  // @ trick
  if (fullUrl.includes('@') && !parsed.username) {
    findings.push({
      label: 'Contains an "@" symbol in the address',
      detail: 'In web addresses, everything before @ is ignored — the part after it is where you actually land. Attackers use this to disguise the destination.',
      weight: 25,
    });
  }

  // Punycode / homograph
  if (host.startsWith('xn--') || /[\u0400-\u04FF\u0370-\u03FF]/.test(host)) {
    findings.push({
      label: 'Lookalike characters in the domain',
      detail: 'The address uses non-Latin characters that look identical to English letters (e.g. "аpple" with a Cyrillic а). This is a homograph attack.',
      weight: 30,
    });
  }

  // Uncommon TLD
  if (/\.(zip|top|xyz|click|link|gq|cf|tk|ml|work|rest|country|download)$/.test(registeredDomain)) {
    findings.push({
      label: 'Domain ending commonly abused by scammers',
      detail: 'This ending is cheap to register and heavily used in phishing campaigns. Not always bad, but worth extra caution.',
      weight: 12,
    });
  }

  // Very long URL
  if (fullUrl.length > 100) {
    findings.push({
      label: 'Unusually long address',
      detail: 'Long addresses bury the real domain and are often used to smuggle users past a casual glance.',
      weight: 8,
    });
  }

  // Shortener
  if (/^(bit\.ly|tinyurl\.com|t\.co|goo\.gl|is\.gd|cutt\.ly|shorturl\.at|rb\.gy)$/.test(registeredDomain)) {
    findings.push({
      label: 'Link shortener hides the true destination',
      detail: 'You cannot see where this link really goes. Use a link-expander or the preview feature before trusting it.',
      weight: 15,
    });
  }

  const isKnownGood = TRUSTED_DOMAINS.some((d) => registeredDomain === d || registeredDomain.endsWith('.' + d));

  let riskScore = isKnownGood ? 5 : Math.min(95, 8 + findings.reduce((s, f) => s + f.weight, 0));
  if (isKnownGood && riskScore < 5) riskScore = 5;

  let severity: Severity;
  let verdict: string;
  if (isKnownGood && findings.length === 0) {
    severity = 'low';
    verdict = 'This address belongs to a well-known domain and shows no warning signs. Still, make sure you typed it yourself rather than following a link.';
  } else if (riskScore >= 65) {
    severity = 'critical';
    verdict = 'Strong scam indicators. Do NOT enter any personal details, passwords, or card numbers on this site, and do not download anything from it.';
  } else if (riskScore >= 40) {
    severity = 'high';
    verdict = 'Several warning signs of a phishing or scam page. Avoid signing in, and verify the site through official channels first.';
  } else if (riskScore >= 20) {
    severity = 'medium';
    verdict = 'Some things worth double-checking. Proceed carefully, never enter credentials unless you are sure of the site, and watch for misspellings on the page itself.';
  } else if (riskScore > 8 || findings.length > 0) {
    severity = 'low';
    verdict = 'No major red flags found in the address itself. This is a heuristic check only — always use your browser\'s safe-browsing warnings as a second layer.';
  } else {
    severity = 'low';
    verdict = 'No red flags found in the address itself. This is a heuristic check only — always use your browser\'s safe-browsing warnings as a second layer.';
  }

  return { url: input, riskScore, severity, verdict, findings };
}
