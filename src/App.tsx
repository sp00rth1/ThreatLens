import { useState } from 'react';
import { Shield, ScanSearch, BookLock, History } from 'lucide-react';
import { DiagnosisWizard } from '@/components/DiagnosisWizard';
import { ReportView } from '@/components/ReportView';
import { UrlScanner } from '@/components/UrlScanner';
import { ThreatLibrary } from '@/components/ThreatLibrary';
import { HistoryPanel } from '@/components/HistoryPanel';
import { supabase } from '@/lib/supabase';
import type { DiagnosisResult } from '@/lib/types';

type Tab = 'diagnose' | 'scanner' | 'library' | 'history';

const TABS: { id: Tab; label: string; icon: typeof Shield }[] = [
  { id: 'diagnose', label: 'Diagnose', icon: ScanSearch },
  { id: 'scanner', label: 'URL Checker', icon: Shield },
  { id: 'library', label: 'Threat Library', icon: BookLock },
  { id: 'history', label: 'My Reports', icon: History },
];

export default function App() {
  const [tab, setTab] = useState<Tab>('diagnose');
  const [result, setResult] = useState<DiagnosisResult | null>(null);
  const [description, setDescription] = useState('');
  const [device, setDevice] = useState('');
  const [historyKey, setHistoryKey] = useState(0);

  const handleDiagnosed = async (r: DiagnosisResult, desc: string, dev: string) => {
    setResult(r);
    setDescription(desc);
    setDevice(dev);
    const { error } = await supabase.from('diagnosis_reports').insert({
      description: desc,
      device: dev,
      threat_id: r.threat.id,
      threat_name: r.threat.name,
      severity: r.threat.severity,
      confidence: r.confidence,
      matched_symptoms: r.matchedSymptoms,
      answers: {},
    });
    if (!error) setHistoryKey((k) => k + 1);
  };

  return (
    <div className="min-h-screen bg-ink-950 text-slate-200">
      <div
        className="pointer-events-none fixed inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(800px 400px at 20% -10%, rgba(45, 212, 191, 0.08), transparent), radial-gradient(600px 300px at 90% 0%, rgba(59, 130, 246, 0.06), transparent)',
        }}
      />

      <header className="sticky top-0 z-10 border-b border-slate-800/80 bg-ink-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-500/15 ring-1 ring-teal-400/40">
              <Shield className="h-5 w-5 text-teal-400" />
            </div>
            <div>
              <p className="font-display text-lg font-bold leading-tight text-white">ThreatLens</p>
              <p className="text-[11px] leading-tight text-slate-500">Cybersecurity diagnosis &amp; recovery</p>
            </div>
          </div>
          <nav className="flex items-center gap-1">
            {TABS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium transition-colors sm:px-3 sm:text-sm ${
                  tab === id ? 'bg-teal-500/15 text-teal-300' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span className="hidden sm:inline">{label}</span>
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="relative mx-auto max-w-5xl px-4 py-10 sm:px-6">
        {tab === 'diagnose' &&
          (result ? (
            <ReportView
              result={result}
              description={description}
              device={device}
              onReset={() => setResult(null)}
            />
          ) : (
            <DiagnosisWizard onDiagnosed={handleDiagnosed} />
          ))}
        {tab === 'scanner' && <UrlScanner />}
        {tab === 'library' && <ThreatLibrary />}
        {tab === 'history' && <HistoryPanel refreshKey={historyKey} />}
      </main>
    </div>
  );
}
