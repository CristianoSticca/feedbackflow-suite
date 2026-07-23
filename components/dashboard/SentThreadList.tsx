'use client';

import { useEffect, useState } from 'react';
import type { SentRecord } from '@/lib/supabase/types';

export default function SentThreadList() {
  const [records, setRecords] = useState<SentRecord[]>([]);

  useEffect(() => {
    fetch('/api/sent-records?mode=sent')
      .then((r) => r.json())
      .then((d) => setRecords(d.sentRecords ?? []));
  }, []);

  const grouped = records.reduce<Record<string, SentRecord[]>>((acc, r) => {
    acc[r.recipient_email] = acc[r.recipient_email] || [];
    acc[r.recipient_email].push(r);
    return acc;
  }, {});

  return (
    <div className="space-y-4">
      {Object.entries(grouped).map(([email, items]) => (
        <div key={email} className="rounded-lg border border-slate-800 bg-slate-900 p-4">
          <p className="mb-2 text-sm font-semibold text-indigo-400">
            {items[0].recipient_name} <span className="text-slate-500">({email})</span>
          </p>
          <div className="space-y-2">
            {items.map((r) => (
              <div key={r.id} className="flex items-center justify-between text-xs text-slate-300">
                <span className="rounded bg-slate-700 px-2 py-0.5">{r.version_type}</span>
                <span className="text-slate-500">{new Date(r.created_at).toLocaleString('it-IT')}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
