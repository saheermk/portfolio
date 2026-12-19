'use client';
import React, { useEffect, useState } from 'react';

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  created_at: string;
}

interface AdminMessagesTabProps {
  password: string;
  onToast: (message: string, type: 'success' | 'error') => void;
}

export const AdminMessagesTab: React.FC<AdminMessagesTabProps> = ({ password, onToast }) => {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/messages', {
        headers: { Authorization: `Bearer ${password}` },
      });
      if (res.ok) {
        const data = await res.json();
        setMessages(Array.isArray(data) ? data : []);
      }
    } catch {
      onToast('Failed to load messages', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this message?')) return;
    try {
      const res = await fetch(`/api/admin/messages?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${password}` },
      });
      if (res.ok) {
        onToast('Message deleted', 'success');
        setMessages((prev) => prev.filter((m) => m.id !== id));
      } else {
        onToast('Failed to delete message', 'error');
      }
    } catch {
      onToast('Error deleting message', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-serif text-2xl text-offwhite">Contact Messages</h2>
          <p className="text-xs font-mono text-offwhite/50 mt-1">
            Submissions from the portfolio contact form
          </p>
        </div>
        <button
          type="button"
          onClick={fetchMessages}
          className="px-4 py-2 border border-white/15 text-offwhite/80 font-mono text-xs uppercase tracking-widest rounded-sm hover:border-accent hover:text-accent transition-colors"
        >
          Refresh
        </button>
      </div>

      {loading ? (
        <p className="text-xs font-mono text-offwhite/50">Loading messages...</p>
      ) : messages.length === 0 ? (
        <div className="p-8 border border-white/10 rounded-sm text-center text-sm text-offwhite/60">
          No messages yet.
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className="p-5 border border-white/10 bg-white/[0.02] rounded-sm space-y-3"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h3 className="font-serif text-lg text-offwhite">
                    {msg.subject || 'No Subject'}
                  </h3>
                  <p className="text-xs font-mono text-accent">
                    {msg.name} • {msg.email}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[11px] font-mono text-offwhite/50">
                    {new Date(msg.created_at).toLocaleString()}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleDelete(msg.id)}
                    className="px-3 py-1 text-xs font-mono border border-red-500/30 text-red-400 hover:bg-red-500/10 rounded-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
              <p className="text-sm text-offwhite/80 whitespace-pre-wrap leading-relaxed border-t border-white/5 pt-3">
                {msg.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
