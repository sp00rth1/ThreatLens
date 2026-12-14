import { useState } from 'react';
import { ScanSearch, ArrowRight, Laptop, Smartphone, Globe, UserCircle, Wifi, Loader2, RotateCcw } from 'lucide-react';
import { diagnose, QUESTIONS } from '@/lib/threats';
import type { DiagnosisResult } from '@/lib/types';

const DEVICES = [
  { id: 'computer', label: 'Windows / Mac computer', icon: Laptop },
  { id: 'phone', label: 'Phone or tablet', icon: Smartphone },
  { id: 'browser', label: 'My web browser', icon: Globe },
  { id: 'account', label: 'An online account', icon: UserCircle },
  { id: 'network', label: 'My home network / router', icon: Wifi },
];

interface Props {
  onDiagnosed: (result: DiagnosisResult, description: string, device: string) => void;
}

export function DiagnosisWizard({ onDiagnosed }: Props) {
  const [step, setStep] = useState(0);
  const [description, setDescription] = useState('');
  const [device, setDevice] = useState('');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [error, setError] = useState('');
  const [working, setWorking] = useState(false);

  const totalSteps = 1 + QUESTIONS.length;

  const next = () => {
    if (step === 0) {
      if (description.trim().length < 10) {
        setError('Please describe what is happening in at least a sentence — the more detail, the better the diagnosis.');
        return;
      }
      if (!device) {
        setError('Please tell us what seems to be affected.');
        return;
      }
      setError('');
    } else {
      const q = QUESTIONS[step - 1];
      if (!answers[q.id]) {
        setError('Pick an answer to continue — or write your own.');
        return;
      }
      setError('');
    }
    setStep((s) => s + 1);
  };

  const finish = () => {
    const q = QUESTIONS[QUESTIONS.length - 1];
    if (!answers[q.id]) {
      setError('Pick an answer to continue — or write your own.');
      return;
    }
    setError('');
    setWorking(true);
    setTimeout(() => {
      const result = diagnose(description, device, answers);
      onDiagnosed(result, description.trim(), device);
      setWorking(false);
    }, 900);
  };

  const reset = () => {
    setStep(0);
    setDescription('');
    setDevice('');
    setAnswers({});
    setError('');
  };

  const currentQuestion = step > 0 ? QUESTIONS[step - 1] : null;
  const isLast = step === totalSteps - 1;

  return (
    <div className="mx-auto max-w-2xl animate-fade-up">
      <div className="text-center">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-teal-500/30 bg-teal-500/10 px-4 py-1.5 text-xs font-medium text-teal-300">
          <ScanSearch className="h-3.5 w-3.5" />
          AI-assisted diagnosis
        </div>
        <h1 className="font-display mt-6 text-4xl font-bold leading-tight text-white sm:text-5xl">
          Something feels wrong.
          <br />
          <span className="text-teal-400">Let's figure out what.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl leading-relaxed text-slate-400">
          Describe the strange things happening on your device, browser or accounts. ThreatLens
          identifies the likely threat and gives you an exact recovery plan.
        </p>
      </div>

      <div className="mt-10 rounded-2xl border border-slate-700/60 bg-ink-850 p-6 sm:p-8">
        <div className="mb-6 flex items-center gap-2">
          {Array.from({ length: totalSteps }).map((_, i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full transition-colors duration-500 ${i <= step ? 'bg-teal-400' : 'bg-slate-700'}`}
            />
          ))}
          <span className="ml-2 font-mono text-xs text-slate-500">
            {step + 1}/{totalSteps}
          </span>
        </div>

        {step === 0 && (
          <div className="animate-fade-in">
            <label htmlFor="description" className="font-display text-lg font-semibold text-white">
              Describe what's happening
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              placeholder="e.g. My browser homepage changed by itself and now I get pop-ups everywhere. My laptop is also much slower than usual…"
              className="mt-3 w-full resize-none rounded-xl border border-slate-600 bg-ink-900 px-4 py-3 text-sm leading-relaxed text-white placeholder:text-slate-600 focus:border-teal-400 focus:outline-none focus:ring-1 focus:ring-teal-400/40"
            />
            <p className="mt-4 font-medium text-slate-300">What seems to be affected?</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {DEVICES.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setDevice(id)}
                  className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm transition-colors ${
                    device === id
                      ? 'border-teal-400/60 bg-teal-500/10 text-teal-200'
                      : 'border-slate-700 bg-ink-900 text-slate-300 hover:border-slate-500'
                  }`}
                >
                  <Icon className={`h-4 w-4 flex-none ${device === id ? 'text-teal-400' : 'text-slate-500'}`} />
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}

        {currentQuestion && (
          <div key={currentQuestion.id} className="animate-fade-in">
            <p className="font-display text-lg font-semibold text-white">{currentQuestion.label}</p>
            <div className="mt-4 space-y-2">
              {currentQuestion.options.map((opt) => (
                <button
                  key={opt}
                  onClick={() => setAnswers((a) => ({ ...a, [currentQuestion.id]: opt }))}
                  className={`block w-full rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                    answers[currentQuestion.id] === opt
                      ? 'border-teal-400/60 bg-teal-500/10 text-teal-200'
                      : 'border-slate-700 bg-ink-900 text-slate-300 hover:border-slate-500'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}

        {error && <p className="mt-4 text-sm text-red-400">{error}</p>}

        <div className="mt-8 flex items-center justify-between">
          <button
            onClick={reset}
            className="inline-flex items-center gap-1.5 text-sm text-slate-500 transition-colors hover:text-slate-300"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
          {isLast ? (
            <button
              onClick={finish}
              disabled={working}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-6 py-3 font-semibold text-ink-950 transition hover:bg-teal-400 disabled:opacity-60"
            >
              {working ? <Loader2 className="h-5 w-5 animate-spin" /> : <ScanSearch className="h-5 w-5" />}
              {working ? 'Analysing…' : 'Analyse my situation'}
            </button>
          ) : (
            <button
              onClick={next}
              className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-6 py-3 font-semibold text-ink-950 transition hover:bg-teal-400"
            >
              Next <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {[
          { title: 'Explain in plain words', text: 'No jargon, no blame — just what is going on.' },
          { title: 'Act fast, safely', text: 'The first hour matters. You get the exact steps.' },
          { title: 'Recover fully', text: 'A complete cleanup and prevention checklist.' },
        ].map((c) => (
          <div key={c.title} className="rounded-xl border border-slate-800 bg-ink-900 p-4">
            <p className="text-sm font-semibold text-teal-300">{c.title}</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">{c.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
