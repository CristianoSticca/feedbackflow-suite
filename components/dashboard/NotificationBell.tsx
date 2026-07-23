'use client';

import { useEffect, useState, useCallback } from 'react';
import { Bell } from 'lucide-react';

interface NotificationItem {
  id: string;
  read: boolean;
  created_at: string;
  sent_records: { recipient_name: string; content: string } | null;
}

export default function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  const fetchNotifications = useCallback(async () => {
    const res = await fetch('/api/notifications');
    if (res.ok) {
      const { notifications } = await res.json();
      setNotifications(notifications ?? []);
    }
  }, []);

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 10000);
    return () => clearInterval(interval);
  }, [fetchNotifications]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="relative rounded-full p-2 text-slate-300 hover:bg-slate-800"
      >
        <Bell size={18} />
        {unreadCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-indigo-500 text-[10px] text-white">
            {unreadCount}
          </span>
        )}
      </button>
      {open && (
        <div className="absolute bottom-10 left-0 w-72 rounded-lg border border-slate-800 bg-slate-900 p-2 shadow-xl">
          <div className="mb-1 px-2 text-xs font-semibold text-indigo-400">NOTIFICHE</div>
          {notifications.length === 0 && (
            <div className="px-2 py-3 text-xs text-slate-500">Nessuna notifica</div>
          )}
          {notifications.map((n) => (
            <div key={n.id} className="border-t border-slate-800 px-2 py-2 text-xs text-slate-200">
              Hai ricevuto un feedback ({n.sent_records?.recipient_name ?? 'utente'})
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
