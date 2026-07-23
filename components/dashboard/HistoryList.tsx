'use client';

import { useEffect, useState } from 'react';
import type { Analysis } from '@/lib/supabase/types';

export default function HistoryList() {
  const [analyses, setAnalyses] = useState<Analysis[]>([]);
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/analyses')
      .then((r) => r.json())
      .then((d) => setAnalyses(d.analyses ?? []));
  }, []);

  async function handleDelete(id: string) {
    await fetch('/api/analyses', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    setAnalyses((prev) => prev.filter((a) => a.id !== id));
  }

  const filtered = analyses.filter((a) =>
    a.raw_input.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <input
        placeholder="Cerca nello storico..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="mb-4 w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white"
      />
      <div className="space-y-2">
        {filtered.map((a) => (
          <div key={a.id} className="rounded-lg border border-slate-800 bg-slate-900 p-3">
            <div className="flex items-center justify-between">
              <p
                className="cursor-pointer text-sm text-slate-200"
                onClick={() => setExpanded(expanded === a.id ? null : a.id)}
              >
                {a.raw_input}
              </p>
              <button onClick={() => handleDelete(a.id)} className="text-xs text-red-400">
                Elimina
              </button>
            </div>
            <div className="mt-1 flex gap-2 text-xs">
              <span className="rounded bg-slate-700 px-2 py-0.5 text-slate-300">{a.sentiment}</span>
              <span className="rounded bg-slate-700 px-2 py-0.5 text-slate-300">{a.risk_level}</span>
            </div>
            {expanded === a.id && (
              <div className="mt-2 grid grid-cols-3 gap-2 text-xs text-slate-300">
                <div><b className="text-indigo-400">Situation</b><p>{a.sbi_situation}</p></div>
                <div><b className="text-indigo-400">Behavior</b><p>{a.sbi_behavior}</p></div>
                <div><b className="text-indigo-400">Impact</b><p>{a.sbi_impact}</p></div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
