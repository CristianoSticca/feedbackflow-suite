'use client';

import { useState } from 'react';
import type { Analysis, VersionType } from '@/lib/supabase/types';
import VersionTabs from './VersionTabs';
import SendEmailModal from './SendEmailModal';

const sentimentColor: Record<string, string> = {
  positivo: 'bg-emerald-900 text-emerald-300',
  neutro: 'bg-slate-700 text-slate-300',
  negativo: 'bg-red-900 text-red-300',
};

const riskColor: Record<string, string> = {
  basso: 'bg-emerald-900 text-emerald-300',
  medio: 'bg-amber-900 text-amber-300',
  alto: 'bg-red-900 text-red-300',
};

export default function AnalysisResult({ analysis }: { analysis: Analysis }) {
  const [modal, setModal] = useState<{ versionType: VersionType; content: string } | null>(null);

  return (
    <div className="rounded-lg border border-slate-800 bg-slate-900 p-4">
      <div className="mb-3 flex gap-2">
        <span className={`rounded px-2 py-0.5 text-xs ${sentimentColor[analysis.sentiment]}`}>
          Sentiment: {analysis.sentiment}
        </span>
        <span className={`rounded px-2 py-0.5 text-xs ${riskColor[analysis.risk_level]}`}>
          Rischio: {analysis.risk_level}
        </span>
      </div>

      <div className="mb-3 grid grid-cols-3 gap-2 text-xs text-slate-300">
        <div><b className="text-indigo-400">Situation</b><p>{analysis.sbi_situation}</p></div>
        <div><b className="text-indigo-400">Behavior</b><p>{analysis.sbi_behavior}</p></div>
        <div><b className="text-indigo-400">Impact</b><p>{analysis.sbi_impact}</p></div>
      </div>

      <p className="mb-3 text-sm text-slate-200">{analysis.rewritten_text}</p>
      <p className="mb-3 text-xs italic text-slate-500">Suggerimenti: {analysis.suggestions}</p>

      <VersionTabs
        versions={analysis.versions}
        onSend={(versionType, content) => setModal({ versionType, content })}
      />

      {modal && (
        <SendEmailModal
          versionType={modal.versionType}
          content={modal.content}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}
