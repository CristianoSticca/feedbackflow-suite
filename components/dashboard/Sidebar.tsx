'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { UserButton } from '@clerk/nextjs';
import { PlusCircle, History, TrendingUp, Send, Inbox } from 'lucide-react';
import NotificationBell from './NotificationBell';

const items = [
  { href: '/dashboard/nuovo', label: 'Nuovo', icon: PlusCircle },
  { href: '/dashboard/storico', label: 'Storico', icon: History },
  { href: '/dashboard/trend', label: 'Trend', icon: TrendingUp },
  { href: '/dashboard/invii', label: 'Invii', icon: Send },
  { href: '/dashboard/ricevuti', label: 'Ricevuti', icon: Inbox },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-screen w-60 flex-col justify-between border-r border-slate-800 bg-slate-950 p-4">
      <div>
        <div className="mb-6 px-2 text-lg font-bold text-indigo-400">Demo-FeedbackFlowAI</div>
        <nav className="flex flex-col gap-1">
          {items.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${
                pathname === href
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Icon size={16} />
              {label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="flex items-center justify-between px-2">
        <UserButton />
        <NotificationBell />
      </div>
    </aside>
  );
}
