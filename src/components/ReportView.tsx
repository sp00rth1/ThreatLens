import { AlertTriangle, ShieldCheck, Eye, Wrench, Lock, ArrowLeft, Download, CheckCircle2, Gauge } from 'lucide-react';
import type { DiagnosisResult } from '@/lib/types';
import { severityStyles } from '@/lib/severityStyles';

interface Props {
  result: DiagnosisResult;
  description: string;
  device: string;
  onReset: () => void;
}

export function ReportView({ result, description, device, onReset }: Props) {
  const { threat, confidence, matchedSymptoms } = result;

  const downloadReport = () => {
    const lines = [
      'THREATLENS DIAGNOSIS REPORT',
      '===========================',
      `Date: ${new Date().toLocaleString()}`,
      `Device / context: ${device}`,
      `Description: ${description}`,
      '',
      `DIAGNOSIS: ${threat.name} (${threat.category})`,
      `Severity: ${threat.severity.toUpperCase()} — Confidence: ${confidence}%`,
      '',
      'WHAT THIS IS',
      threat.explanation,
      '',
      'DO RIGHT NOW',
      ...threat.immediateActions.map((a, i) => `${i + 1}. ${a}`),
      '',
      'RECOVERY PLAN',
      ...threat.recoverySteps.map((s, i) => `Step ${i + 1}: ${s.title}\n   ${s.detail}`),
      '',
      'AFTER YOU ARE CLEAN — PREVENTION',
      ...threat.prevention.map((p, i) => `${i + 1}. ${p}`),
      '',
      'This report is a self-help guide, not professional security advice.',
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'threatlens-report.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <button
        onClick={onReset}
        className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-teal-300 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" /> Start over
      </button>

      <div className="rounded-2xl border border-slate-700/60 bg-ink-850 p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-teal-400">Diagnosis complete</p>
            <h2 className="font-display mt-2 text-3xl font-bold text-white sm:text-4xl">{threat.name}</h2>
            <p className="mt-1 text-sm text-slate-400">{threat.category}</p>
          </div>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold uppercase tracking-wide ${severityStyles[threat.severity]}`}
          >
            <AlertTriangle className="h-3.5 w-3.5" /> {threat.severity}
          </span>
        </div>

        <p className="mt-4 text-lg text-slate-200">{threat.summary}</p>

        <div className="mt-6 flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-3">
            <Gauge className="h-5 w-5 text-teal-400" />
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-wide">Confidence</p>
              <div className="mt-1 h-1.5 w-36 rounded-full bg-slate-700 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-teal-500 to-teal-300 transition-all duration-1000"
                  style={{ width: `${confidence}%` }}
                />
              </div>
            </div>
            <span className="font-mono text-sm text-teal-300">{confidence}%</span>
          </div>
        </div>
      </div>

      {matchedSymptoms.length > 0 && (
        <div className="rounded-2xl border border-slate-700/60 bg-ink-850 p-6 sm:p-8">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-teal-400" />
            <h3 className="font-display text-lg font-semibold text-white">Warning signs you described</h3>
          </div>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {matchedSymptoms.map((s) => (
              <li key={s} className="flex items-start gap-2 text-sm text-slate-300">
                <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-teal-400" />
                <span className="capitalize">{s}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="rounded-2xl border border-slate-700/60 bg-ink-850 p-6 sm:p-8">
        <div className="flex items-center gap-2">
          <Eye className="h-5 w-5 text-teal-400" />
          <h3 className="font-display text-lg font-semibold text-white">What this actually is</h3>
        </div>
        <p className="mt-4 leading-relaxed text-slate-300">{threat.explanation}</p>
        <p className="mt-4 rounded-xl border border-slate-700 bg-ink-800 p-4 text-sm text-slate-300">
          <span className="font-semibold text-white">What is at stake: </span>
          {threat.whatItSteals}
        </p>
      </div>

      <div className="rounded-2xl border border-amber-500/30 bg-amber-950/20 p-6 sm:p-8">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-amber-400" />
          <h3 className="font-display text-lg font-semibold text-amber-200">Do this right now</h3>
        </div>
        <ul className="mt-4 space-y-3">
          {threat.immediateActions.map((a, i) => (
            <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-amber-100/90">
              <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-amber-500/20 font-mono text-xs text-amber-300">
                {i + 1}
              </span>
              {a}
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-2xl border border-slate-700/60 bg-ink-850 p-6 sm:p-8">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-2">
            <Wrench className="h-5 w-5 text-teal-400" />
            <h3 className="font-display text-lg font-semibold text-white">Step-by-step recovery plan</h3>
          </div>
          <button
            onClick={downloadReport}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-600 px-3 py-1.5 text-sm text-slate-300 hover:border-teal-400 hover:text-teal-300 transition-colors"
          >
            <Download className="h-4 w-4" /> Download report
          </button>
        </div>
        <ol className="mt-6 space-y-0">
          {threat.recoverySteps.map((step, i) => (
            <li key={i} className="relative flex gap-4 pb-6 last:pb-0">
              {i < threat.recoverySteps.length - 1 && (
                <span className="absolute left-[15px] top-8 h-[calc(100%-2rem)] w-px bg-slate-700" />
              )}
              <span className="relative flex h-8 w-8 flex-none items-center justify-center rounded-full border border-teal-400/40 bg-teal-400/10 font-mono text-sm text-teal-300">
                {i + 1}
              </span>
              <div>
                <p className="font-semibold text-white">{step.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-400">{step.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-6 sm:p-8">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-emerald-400" />
          <h3 className="font-display text-lg font-semibold text-emerald-200">After you are clean — stay safe</h3>
        </div>
        <ul className="mt-4 space-y-2">
          {threat.prevention.map((p, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-emerald-100/85">
              <Lock className="mt-0.5 h-3.5 w-3.5 flex-none text-emerald-400" />
              {p}
            </li>
          ))}
        </ul>
      </div>

      <p className="pb-4 text-center text-xs text-slate-600">
        ThreatLens is a self-help guide, not a substitute for professional security assistance.
      </p>
    </div>
  );
}
