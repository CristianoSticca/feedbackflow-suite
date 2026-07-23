'use client';

import { useEffect, useState } from 'react';
import {
  LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer,
} from 'recharts';
import type { Analysis } from '@/lib/supabase/types';

const COLORS = ['#6366f1', '#f59e0b', '#ef4444', '#10b981'];

export default function TrendCharts() {
  const [analyses, setAnalyses] = useState<Analysis[]>([]);

  useEffect(() => {
    fetch('/api/analyses')
      .then((r) => r.json())
      .then((d) => setAnalyses(d.analyses ?? []));
  }, []);

  const total = analyses.length;
  const negPct = total ? Math.round((analyses.filter((a) => a.sentiment === 'negativo').length / total) * 100) : 0;
  const highRiskPct = total ? Math.round((analyses.filter((a) => a.risk_level === 'alto').length / total) * 100) : 0;

  const sentimentScore = { positivo: 1, neutro: 0, negativo: -1 };
  const lineData = [...analyses]
    .reverse()
    .map((a, i) => ({ index: i + 1, score: sentimentScore[a.sentiment] }));

  const sentimentPie = ['positivo', 'neutro', 'negativo'].map((s) => ({
    name: s,
    value: analyses.filter((a) => a.sentiment === s).length,
  }));

  const riskPie = ['basso', 'medio', 'alto'].map((r) => ({
    name: r,
    value: analyses.filter((a) => a.risk_level === r).length,
  }));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-lg border border-slate-800 bg-slate-900 p-4">
          <p className="text-xs text-slate-400">Totale analisi</p>
          <p className="text-2xl font-bold text-slate-100">{total}</p>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900 p-4">
          <p className="text-xs text-slate-400">% negativi</p>
          <p className="text-2xl font-bold text-red-400">{negPct}%</p>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900 p-4">
          <p className="text-xs text-slate-400">% alto rischio</p>
          <p className="text-2xl font-bold text-amber-400">{highRiskPct}%</p>
        </div>
      </div>

      <div className="rounded-lg border border-slate-800 bg-slate-900 p-4">
        <p className="mb-2 text-sm text-slate-300">Sentiment nel tempo</p>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={lineData}>
            <XAxis dataKey="index" stroke="#9aa0ac" />
            <YAxis domain={[-1, 1]} stroke="#9aa0ac" />
            <Tooltip />
            <Line type="monotone" dataKey="score" stroke="#818cf8" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-lg border border-slate-800 bg-slate-900 p-4">
          <p className="mb-2 text-sm text-slate-300">Distribuzione sentiment</p>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={sentimentPie} dataKey="value" nameKey="name" outerRadius={70}>
                {sentimentPie.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900 p-4">
          <p className="mb-2 text-sm text-slate-300">Rischio conflitto</p>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={riskPie} dataKey="value" nameKey="name" outerRadius={70}>
                {riskPie.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
