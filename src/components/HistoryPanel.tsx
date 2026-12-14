import { useEffect, useState } from 'react';
import { History, Trash2, ChevronDown } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import type { SavedReport } from '@/lib/types';
import { severityStyles } from '@/lib/severityStyles';

interface Props {
  refreshKey: number;
}

export function HistoryPanel({ refreshKey }: Props) {
  const [reports, setReports] = useState<SavedReport[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    supabase
      .from('diagnosis_reports')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(25)
      .then(({ data, error }) => {
        if (cancelled) return;
        if (!error && data) setReports(data as SavedReport[]);
        setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [refreshKey]);

  const remove = async (id: string) => {
    setReports((prev) => prev.filter((r) => r.id !== id));
    const { error } = await supabase.from('diagnosis_reports').delete().eq('id', id);
    if (error) {
      // Failed server-side; re-fetch to restore accurate state
      const { data } = await supabase.from('diagnosis_reports').select('*').order('created_at', { ascending: false }).limit(25);
      if (data) setReports(data as SavedReport[]);
    }
  };

  return (
    <div className="space-y-6 animate-fade-up">
      <div>
        <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">Saved reports</h2>
        <p className="mt-2 max-w-2xl text-slate-400">
          Diagnoses you have run, so you can pick up a recovery plan where you left it.
        </p>
      </div>

      {loading ? (
        <p className="text-sm text-slate-500">Loading…</p>
      ) : reports.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-700 p-10 text-center">
          <History className="mx-auto h-8 w-8 text-slate-600" />
          <p className="mt-3 text-sm text-slate-500">No saved reports yet. Run a diagnosis and it will appear here.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {reports.map((r) => {
            const open = expandedId === r.id;
            const sev = r.severity as keyof typeof severityStyles;
            return (
              <div key={r.id} className="overflow-hidden rounded-2xl border border-slate-700/60 bg-ink-850">
                <div className="flex items-center gap-3 p-5">
                  <button
                    onClick={() => setExpandedId(open ? null : r.id)}
                    className="flex min-w-0 flex-1 items-center gap-3 text-left"
                  >
                    <ChevronDown className={`h-4 w-4 flex-none text-slate-500 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-semibold text-white">{r.threat_name}</p>
                        <span className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase ${severityStyles[sev] ?? severityStyles.low}`}>
                          {r.severity}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-sm text-slate-500">
                        {new Date(r.created_at).toLocaleString()} — {r.device}
                      </p>
                    </div>
                  </button>
                  <button
                    onClick={() => remove(r.id)}
                    aria-label="Delete report"
                    className="flex-none rounded-lg p-2 text-slate-600 transition-colors hover:bg-red-500/10 hover:text-red-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                {open && (
                  <div className="border-t border-slate-700/60 p-5 animate-fade-in">
                    <p className="text-xs uppercase tracking-wide text-slate-500">Your description</p>
                    <p className="mt-1 text-sm text-slate-300">{r.description}</p>
                    <p className="mt-4 text-xs uppercase tracking-wide text-slate-500">Confidence</p>
                    <p className="mt-1 font-mono text-sm text-teal-300">{r.confidence}%</p>
                    {r.matched_symptoms?.length > 0 && (
                      <>
                        <p className="mt-4 text-xs uppercase tracking-wide text-slate-500">Matched warning signs</p>
                        <ul className="mt-1 flex flex-wrap gap-1.5">
                          {r.matched_symptoms.map((s) => (
                            <li key={s} className="rounded-full bg-ink-700 px-2.5 py-0.5 text-xs text-slate-300 capitalize">{s}</li>
                          ))}
                        </ul>
                      </>
                    )}
                    <p className="mt-4 text-xs text-slate-600">
                      To see the full recovery plan again, run a new diagnosis — the threat library also contains the complete guide for {r.threat_name}.
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
