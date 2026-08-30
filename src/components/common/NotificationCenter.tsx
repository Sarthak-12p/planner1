import React, { useState } from 'react';
import { Bell, Check, AlertTriangle, Calendar, BookOpen } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const NotificationCenter: React.FC = () => {
  const { notifications, markNotificationRead } = useApp();
  const [isOpen, setIsOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const getIcon = (type: string) => {
    switch (type) {
      case 'review': return <BookOpen className="w-4 h-4 text-accent-indigo" />;
      case 'academic': return <Calendar className="w-4 h-4 text-accent-purple" />;
      case 'deadline': return <AlertTriangle className="w-4 h-4 text-accent-amber" />;
      default: return <Bell className="w-4 h-4 text-gray-400" />;
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-lg text-gray-400 hover:text-white hover:bg-bg-hover transition-colors"
        title="Notifications"
      >
        <Bell className="w-4 h-4" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-accent-rose animate-ping" />
        )}
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-accent-rose" />
        )}
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 mt-2 w-80 bg-bg-card border border-bg-border rounded-xl shadow-2xl z-50 overflow-hidden animate-fade-in">
            <div className="p-3 border-b border-bg-border flex items-center justify-between">
              <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-gray-300">
                Notifications ({unreadCount})
              </h4>
              <button
                onClick={() => notifications.forEach(n => markNotificationRead(n.id))}
                className="text-xs text-accent-blue hover:underline"
              >
                Mark all read
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto divide-y divide-bg-border/50">
              {notifications.length === 0 ? (
                <div className="p-4 text-center text-xs text-gray-500">No notifications</div>
              ) : (
                notifications.map(n => (
                  <div
                    key={n.id}
                    onClick={() => markNotificationRead(n.id)}
                    className={`p-3 text-left transition-colors cursor-pointer hover:bg-bg-hover flex items-start gap-3 ${
                      !n.read ? 'bg-bg-subtle/50' : 'opacity-70'
                    }`}
                  >
                    <div className="p-1.5 rounded-md bg-bg-border/50 mt-0.5">
                      {getIcon(n.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-gray-200 truncate">{n.title}</span>
                        <span className="text-[10px] font-mono text-gray-500">{n.timestamp}</span>
                      </div>
                      <p className="text-xs text-gray-400 mt-0.5 line-clamp-2">{n.message}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
