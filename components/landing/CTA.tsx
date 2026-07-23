import { SignInButton } from '@clerk/nextjs';

export default function CTA() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-20 text-center">
      <h2 className="text-2xl font-bold text-slate-100">Pronto a migliorare la comunicazione del tuo team?</h2>
      <div className="mt-6">
        <SignInButton forceRedirectUrl="/dashboard">
          <button className="rounded-md bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-500">
            Inizia gratis
          </button>
        </SignInButton>
      </div>
    </section>
  );
}
