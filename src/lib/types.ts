export type Severity = 'low' | 'medium' | 'high' | 'critical';

export interface RecoveryStep {
  title: string;
  detail: string;
}

export interface Threat {
  id: string;
  name: string;
  category: string;
  severity: Severity;
  summary: string;
  explanation: string;
  immediateActions: string[];
  recoverySteps: RecoveryStep[];
  prevention: string[];
  symptoms: string[];
  whatItSteals: string;
}

export interface DiagnosisResult {
  threat: Threat;
  confidence: number;
  matchedSymptoms: string[];
}

export interface SavedReport {
  id: string;
  description: string;
  device: string;
  threat_id: string;
  threat_name: string;
  severity: string;
  confidence: number;
  matched_symptoms: string[];
  created_at: string;
}
