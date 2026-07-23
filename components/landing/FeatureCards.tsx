const features = [
  { title: 'Analisi AI', desc: 'Sentiment, rischio conflitto e struttura SBI in automatico.' },
  { title: '4 toni pronti', desc: 'Empatica, Assertiva, Manageriale, Peer-to-peer.' },
  { title: 'Invio diretto', desc: 'Copia o invia via email in un click.' },
  { title: 'Trend nel tempo', desc: 'Grafici su sentiment e rischio del team.' },
];

export default function FeatureCards() {
  return (
    <section className="mx-auto grid max-w-6xl grid-cols-1 gap-4 px-6 py-10 md:grid-cols-4">
      {features.map((f) => (
        <div key={f.title} className="rounded-xl border border-slate-800 bg-slate-900 p-5">
          <h3 className="mb-1 text-sm font-semibold text-indigo-400">{f.title}</h3>
          <p className="text-xs text-slate-400">{f.desc}</p>
        </div>
      ))}
    </section>
  );
}
