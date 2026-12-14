import { useState } from 'react';
import { ShieldAlert, Eye, Wrench, Lock, ChevronDown } from 'lucide-react';
import { THREATS } from '@/lib/threats';
import { severityStyles } from '@/lib/severityStyles';

export function ThreatLibrary() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">Threat library</h2>
        <p className="mt-2 max-w-2xl text-slate-400">
          Plain-language guides to the most common threats people face — what they are, how to get
          rid of them, and how to stop them coming back.
        </p>
      </div>

      <div className="space-y-4">
        {THREATS.map((threat) => {
          const open = openId === threat.id;
          return (
            <div key={threat.id} className="overflow-hidden rounded-2xl border border-slate-700/60 bg-ink-850">
              <button
                onClick={() => setOpenId(open ? null : threat.id)}
                className="flex w-full items-center justify-between gap-4 p-6 text-left transition-colors hover:bg-ink-800"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-display text-lg font-semibold text-white">{threat.name}</h3>
                    <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${severityStyles[threat.severity]}`}>
                      {threat.severity}
                    </span>
                    <span className="rounded-full bg-ink-700 px-2.5 py-0.5 text-[11px] text-slate-300">{threat.category}</span>
                  </div>
                  <p className="mt-1.5 text-sm text-slate-400">{threat.summary}</p>
                </div>
                <ChevronDown
                  className={`h-5 w-5 flex-none text-slate-500 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
                />
              </button>

              {open && (
                <div className="border-t border-slate-700/60 p-6 animate-fade-in">
                  <div className="flex items-start gap-2">
                    <Eye className="mt-0.5 h-4 w-4 flex-none text-teal-400" />
                    <p className="text-sm leading-relaxed text-slate-300">{threat.explanation}</p>
                  </div>

                  <div className="mt-6 grid gap-6 lg:grid-cols-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <ShieldAlert className="h-4 w-4 text-amber-400" />
                        <h4 className="text-sm font-semibold uppercase tracking-wide text-amber-200">Immediate actions</h4>
                      </div>
                      <ul className="mt-3 space-y-2">
                        {threat.immediateActions.map((a, i) => (
                          <li key={i} className="text-sm leading-relaxed text-slate-400">
                            <span className="font-mono text-xs text-amber-400">{i + 1}. </span>
                            {a}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <Wrench className="h-4 w-4 text-teal-400" />
                        <h4 className="text-sm font-semibold uppercase tracking-wide text-teal-200">Recovery steps</h4>
                      </div>
                      <ul className="mt-3 space-y-2">
                        {threat.recoverySteps.map((s, i) => (
                          <li key={i} className="text-sm leading-relaxed text-slate-400">
                            <span className="font-mono text-xs text-teal-400">{i + 1}. </span>
                            <span className="text-slate-300">{s.title}.</span> {s.detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <Lock className="h-4 w-4 text-emerald-400" />
                        <h4 className="text-sm font-semibold uppercase tracking-wide text-emerald-200">Prevention</h4>
                      </div>
                      <ul className="mt-3 space-y-2">
                        {threat.prevention.map((p, i) => (
                          <li key={i} className="text-sm leading-relaxed text-slate-400">
                            <span className="font-mono text-xs text-emerald-400">{i + 1}. </span>
                            {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
