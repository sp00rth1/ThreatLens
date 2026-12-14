import { useState } from 'react';
import { ScanSearch, ShieldAlert, ShieldCheck, AlertTriangle, Loader2 } from 'lucide-react';
import { scanUrl, type UrlScanResult } from '@/lib/urlScanner';
import { severityBarColor, severityStyles } from '@/lib/severityStyles';

export function UrlScanner() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<UrlScanResult | null>(null);
  const [error, setError] = useState('');
  const [scanning, setScanning] = useState(false);

  const handleScan = () => {
    if (!input.trim()) {
      setError('Paste a web address to check.');
      setResult(null);
      return;
    }
    setError('');
    setScanning(true);
    setResult(null);
    // Brief pause so the scan feels deliberate and the result animates in
    setTimeout(() => {
      setResult(scanUrl(input));
      setScanning(false);
    }, 700);
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">Suspicious link checker</h2>
        <p className="mt-2 max-w-2xl text-slate-400">
          Paste a web address that looks off — from an email, a text message, or a pop-up. ThreatLens
          inspects it for classic phishing and scam patterns and tells you what to do.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-700/60 bg-ink-850 p-6 sm:p-8">
        <label htmlFor="url-input" className="text-sm font-medium text-slate-300">
          Web address to check
        </label>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row">
          <input
            id="url-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleScan()}
            placeholder="e.g. paypal-verify-account.top/login"
            className="flex-1 rounded-xl border border-slate-600 bg-ink-900 px-4 py-3 font-mono text-sm text-white placeholder:text-slate-600 focus:border-teal-400 focus:outline-none focus:ring-1 focus:ring-teal-400/40"
          />
          <button
            onClick={handleScan}
            disabled={scanning}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-500 px-6 py-3 font-semibold text-ink-950 transition hover:bg-teal-400 disabled:opacity-60"
          >
            {scanning ? <Loader2 className="h-5 w-5 animate-spin" /> : <ScanSearch className="h-5 w-5" />}
            {scanning ? 'Checking…' : 'Check link'}
          </button>
        </div>
        {error && <p className="mt-3 text-sm text-red-400">{error}</p>}

        <div className="mt-6 flex flex-wrap gap-2">
          <span className="text-xs text-slate-500 self-center">Try an example:</span>
          {['paypal-secure-verify.top/account/login', 'https://bit.ly/3xYZfree-gift', 'http://192.168.4.22:8080/confirm-banking', 'https://www.wikipedia.org'].map((ex) => (
            <button
              key={ex}
              onClick={() => setInput(ex)}
              className="rounded-full border border-slate-700 px-3 py-1 font-mono text-xs text-slate-400 hover:border-teal-400/50 hover:text-teal-300 transition-colors"
            >
              {ex.replace(/^https?:\/\//, '').slice(0, 32)}…
            </button>
          ))}
        </div>
      </div>

      {scanning && (
        <div className="overflow-hidden rounded-2xl border border-teal-500/30 bg-ink-850 p-6">
          <div className="relative h-1 w-full overflow-hidden rounded-full bg-ink-800">
            <div className="absolute inset-y-0 w-1/2 animate-scan rounded-full bg-gradient-to-r from-transparent via-teal-400 to-transparent" />
          </div>
          <p className="mt-4 text-center font-mono text-sm text-teal-300 animate-pulse-soft">
            Analysing address structure, domain and patterns…
          </p>
        </div>
      )}

      {result && (
        <div className="rounded-2xl border border-slate-700/60 bg-ink-850 p-6 sm:p-8 animate-fade-in">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="font-mono text-xs uppercase tracking-widest text-slate-500">Scanned address</p>
              <p className="mt-1 truncate font-mono text-sm text-white">{result.url}</p>
            </div>
            <span
              className={`inline-flex flex-none items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-wide ${severityStyles[result.severity]}`}
            >
              {result.severity === 'critical' || result.severity === 'high' ? (
                <ShieldAlert className="h-3.5 w-3.5" />
              ) : (
                <ShieldCheck className="h-3.5 w-3.5" />
              )}
              Risk: {result.severity}
            </span>
          </div>

          <div className="mt-5">
            <div className="h-2 w-full overflow-hidden rounded-full bg-ink-800">
              <div
                className={`h-full rounded-full transition-all duration-1000 ${severityBarColor[result.severity]}`}
                style={{ width: `${result.riskScore}%` }}
              />
            </div>
            <p className="mt-2 text-right font-mono text-xs text-slate-500">risk score {result.riskScore}/100</p>
          </div>

          <p className="mt-4 rounded-xl border border-slate-700 bg-ink-800 p-4 text-sm leading-relaxed text-slate-200">
            {result.verdict}
          </p>

          {result.findings.length > 0 ? (
            <div className="mt-6">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-amber-400" />
                <h3 className="font-display font-semibold text-white">Warning signs found ({result.findings.length})</h3>
              </div>
              <ul className="mt-3 space-y-3">
                {result.findings.map((f, i) => (
                  <li key={i} className="rounded-xl border border-slate-700/70 bg-ink-900 p-4">
                    <p className="text-sm font-semibold text-amber-200">{f.label}</p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-400">{f.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <p className="mt-4 text-sm text-emerald-300">No warning signs found in this address.</p>
          )}

          <div className="mt-6 rounded-xl border border-slate-700 bg-ink-900 p-4">
            <p className="text-sm font-semibold text-white">What to do next</p>
            <ul className="mt-2 space-y-1.5 text-sm text-slate-400">
              <li>• Never sign in or pay anything from a page you reached through a message link — open the real site by typing its address yourself.</li>
              <li>• If you already entered details there, change that password now and check the account for unfamiliar activity.</li>
              <li>• Report the message as phishing in your email app or phone, then delete it.</li>
            </ul>
          </div>

          <p className="mt-4 text-xs text-slate-600">
            This is a pattern-based check, not a live lookup of the site. A clean result is not a guarantee — when in doubt, do not enter your details.
          </p>
        </div>
      )}
    </div>
  );
}
