import type { AnalysisResult, HealthResponse } from '../types';

export async function testConnection(apiBase: string): Promise<HealthResponse> {
  const response = await fetch(`${apiBase}/health`, {
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`Server returned ${response.status}`);
  return response.json();
}

export async function analyzeImage(apiBase: string, file: File): Promise<AnalysisResult> {
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch(`${apiBase}/analyze`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: 'Server error' }));
    throw new Error(error.detail || `Server error ${response.status}`);
  }

  return response.json();
}
