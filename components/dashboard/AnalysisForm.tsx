'use client';

import { useState } from 'react';
import type { Analysis } from '@/lib/supabase/types';
import AnalysisResult from './AnalysisResult';

export default function AnalysisForm() {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Analysis | null>(null);

  async function handleAnalyze() {
    setLoading(true);
    const res = await fetch('/api/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ rawInput: input }),
    });
    const data = await res.json();
    setLoading(false);
    if (res.ok) setResult(data.analysis);
  }

  return (
    <div className="space-y-4">
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder='Es. "Marco consegna sempre in ritardo"'
        rows={4}
        className="w-full rounded-lg border border-slate-700 bg-slate-900 p-3 text-sm text-white"
      />
      <button
        onClick={handleAnalyze}
        disabled={loading || !input.trim()}
        className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
      >
        {loading ? 'Analisi in corso...' : 'Analizza con AI'}
      </button>

      {result && <AnalysisResult analysis={result} />}
    </div>
  );
}
