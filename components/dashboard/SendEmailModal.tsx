'use client';

import { useState } from 'react';
import type { VersionType } from '@/lib/supabase/types';

export default function SendEmailModal({
  versionType,
  content,
  onClose,
}: {
  versionType: VersionType;
  content: string;
  onClose: () => void;
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSend() {
    setSending(true);
    await fetch('/api/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ recipientName: name, recipientEmail: email, versionType, content }),
    });
    setSending(false);
    setSent(true);
    setTimeout(onClose, 1200);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="w-96 rounded-lg border border-slate-800 bg-slate-900 p-5">
        <h3 className="mb-3 text-sm font-semibold text-slate-100">Invia via email</h3>
        {sent ? (
          <p className="text-sm text-emerald-400">Inviato (demo)!</p>
        ) : (
          <>
            <input
              placeholder="Nome destinatario"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mb-2 w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white"
            />
            <input
              placeholder="Email destinatario"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mb-3 w-full rounded-md border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white"
            />
            <div className="flex justify-end gap-2">
              <button onClick={onClose} className="rounded-md px-3 py-1.5 text-xs text-slate-400">
                Annulla
              </button>
              <button
                onClick={handleSend}
                disabled={sending || !name || !email}
                className="rounded-md bg-indigo-600 px-3 py-1.5 text-xs text-white disabled:opacity-50"
              >
                {sending ? 'Invio...' : 'Invia'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
