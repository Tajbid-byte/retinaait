// ── API Response Types ──────────────────────────────────────────────
export interface AnalysisResult {
  grade: number;
  grade_name: string;
  confidence: number;
  probabilities: number[];
  model_scores: Record<string, number>;
  findings: string;
  recommendation: string;
  urgency: 'routine' | 'moderate' | 'urgent' | 'emergency';
  disclaimer: string;
  lime_weights: Record<string, number>;
}

export interface HealthResponse {
  status: string;
  mode: string;
}

// ── Component Props Types ──────────────────────────────────────────────
export interface GradeInfo {
  grade: number;
  name: string;
  tag: string;
  color: string;
  bgColor: string;
  borderColor: string;
}

export interface ModelInfo {
  name: string;
  icon: string;
  type: string;
  description: string;
}

export interface PipelineStep {
  name: string;
  description: string;
}

export interface PipelinePhase {
  number: string;
  title: string;
  color: string;
  steps: PipelineStep[];
}

export interface ArchBlock {
  label: string;
  sublabel: string;
  variant: 'input' | 'pretrained' | 'feature' | 'dropout' | 'dense' | 'output';
}

export type AnalysisStep = {
  id: string;
  label: string;
  status: 'pending' | 'active' | 'done';
};
