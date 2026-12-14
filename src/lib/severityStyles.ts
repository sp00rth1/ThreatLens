import type { Severity } from '@/lib/types';

export const severityStyles: Record<Severity, string> = {
  low: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300',
  medium: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
  high: 'border-orange-500/40 bg-orange-500/10 text-orange-300',
  critical: 'border-red-500/40 bg-red-500/10 text-red-300',
};

export const severityBarColor: Record<Severity, string> = {
  low: 'bg-emerald-500',
  medium: 'bg-amber-500',
  high: 'bg-orange-500',
  critical: 'bg-red-500',
};
