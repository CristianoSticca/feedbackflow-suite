'use client';

import { useEffect, useState } from 'react';
import type { SentRecord } from '@/lib/supabase/types';

export default function ReceivedList() {
  const [records, setRecords] = useState<SentRecord[]>([]);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/sent-records?mode=received')
      .then((r) => r.json())
      .then((d) => setRecords(d.sentRecords ?? []));
  }, []);

  return (
    <div className="space-y-2">
      {records.map((r) => (
        <div
          key={r.id}
          onClick={() => setExpanded(expanded === r.id ? null : r.id)}
          className="cursor-pointer rounded-lg border border-slate-800 bg-slate-900 p-3"
        >
          <div className="flex items-center justify-between text-sm text-slate-200">
            <span>Versione: {r.version_type}</span>
            <span className="text-xs text-slate-500">{new Date(r.created_at).toLocaleString('it-IT')}</span>
          </div>
          {expanded === r.id && <p className="mt-2 text-xs text-slate-300">{r.content}</p>}
        </div>
      ))}
    </div>
  );
}
