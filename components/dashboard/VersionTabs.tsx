'use client';

import { useState } from 'react';
import type { Versions, VersionType } from '@/lib/supabase/types';

const tabs: { key: VersionType; label: string }[] = [
  { key: 'empatica', label: 'Empatica' },
  { key: 'assertiva', label: 'Assertiva' },
  { key: 'manageriale', label: 'Manageriale' },
  { key: 'peer', label: 'Peer-to-peer' },
];

export default function VersionTabs({
  versions,
  onSend,
}: {
  versions: Versions;
  onSend: (versionType: VersionType, content: string) => void;
}) {
  const [active, setActive] = useState<VersionType>('empatica');

  return (
    <div>
      <div className="mb-3 flex gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActive(tab.key)}
            className={`rounded-md px-3 py-1.5 text-xs font-medium ${
              active === tab.key
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="rounded-lg border border-slate-800 bg-slate-900 p-3 text-sm text-slate-200">
        {versions[active]}
      </div>
      <div className="mt-3 flex gap-2">
        <button
          onClick={() => navigator.clipboard.writeText(versions[active])}
          className="rounded-md bg-slate-700 px-3 py-1.5 text-xs text-white hover:bg-slate-600"
        >
          Copia
        </button>
        <button
          onClick={() => onSend(active, versions[active])}
          className="rounded-md bg-indigo-600 px-3 py-1.5 text-xs text-white hover:bg-indigo-500"
        >
          Invia via email
        </button>
      </div>
    </div>
  );
}
