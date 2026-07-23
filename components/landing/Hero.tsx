import { SignInButton } from '@clerk/nextjs';

export default function Hero() {
  return (
    <section className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-6 py-20 md:flex-row">
      <div className="flex-1">
        <h1 className="text-4xl font-extrabold leading-tight text-slate-100 md:text-5xl">
          Trasforma ogni <span className="text-indigo-400">feedback grezzo</span> in
          comunicazione professionale
        </h1>
        <p className="mt-4 text-slate-400">
          L&apos;AI che riscrive, struttura e propone toni diversi in pochi secondi.
        </p>
        <div className="mt-6">
          <SignInButton forceRedirectUrl="/dashboard">
            <button className="rounded-md bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-500">
              Prova ora →
            </button>
          </SignInButton>
        </div>
      </div>
      <div className="flex-1 rounded-xl border border-slate-800 bg-slate-900 p-4">
        <p className="text-xs text-slate-500">Input grezzo</p>
        <div className="my-2 rounded-md bg-slate-800 p-3 text-sm text-slate-300">
          &quot;Marco consegna sempre in ritardo&quot;
        </div>
        <p className="text-xs text-indigo-400">✦ Riscritto (Assertiva)</p>
        <div className="my-2 rounded-md bg-slate-800 p-3 text-sm text-slate-100">
          &quot;Ho notato ritardi ricorrenti nelle consegne di Marco negli ultimi progetti,
          e vorrei parlarne per capire come possiamo affrontarlo insieme.&quot;
        </div>
      </div>
    </section>
  );
}
