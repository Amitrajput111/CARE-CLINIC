import React, { useState, useEffect } from 'react';
import { MessageSquare, Mail, Phone, Clock, CheckCircle2 } from 'lucide-react';
import { adminService } from '../../services/adminService';
import { useToast } from '../../context/ToastContext';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { EmptyState } from '../../components/common/EmptyState';
import { formatDate } from '../../utils/formatters';

export const AdminMessages = () => {
  const { addToast } = useToast();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMessages = async () => {
    try {
      setLoading(true);
      const res = await adminService.getMessages();
      setMessages(res.messages || []);
    } catch (err) {
      addToast('Failed to fetch contact inquiries', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleStatusUpdate = async (id, status) => {
    try {
      await adminService.updateMessageStatus(id, status);
      addToast(`Inquiry marked as ${status}`, 'success');
      fetchMessages();
    } catch (err) {
      addToast('Failed to update status', 'error');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Patient Inquiries & Messages
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Review incoming contact queries and corporate checkup requests.
        </p>
      </div>

      {loading ? (
        <LoadingSpinner text="Fetching inquiries..." />
      ) : messages.length === 0 ? (
        <EmptyState
          icon={MessageSquare}
          title="Inbox Clean"
          description="There are no pending patient inquiries at this time."
        />
      ) : (
        <div className="space-y-4">
          {messages.map((msg) => (
            <Card
              key={msg._id}
              className={`p-5 border transition-all ${
                msg.status === 'unread'
                  ? 'border-teal-300 bg-teal-50/20 shadow-soft'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <h3 className="text-sm font-bold text-slate-900">{msg.name}</h3>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      msg.status === 'unread'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {msg.status}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-xs text-slate-400">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{formatDate(msg.createdAt)}</span>
                </div>
              </div>

              <div className="py-3 space-y-2">
                <h4 className="text-xs font-bold text-teal-900 uppercase tracking-wider">
                  Subject: {msg.subject}
                </h4>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{msg.message}</p>

                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-1">
                  <div className="flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-slate-400" />
                    <span>{msg.email}</span>
                  </div>
                  {msg.phone && (
                    <div className="flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-slate-400" />
                      <span>{msg.phone}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex justify-end gap-2">
                {msg.status !== 'resolved' && (
                  <Button
                    variant="outline"
                    size="sm"
                    icon={CheckCircle2}
                    onClick={() => handleStatusUpdate(msg._id, 'resolved')}
                  >
                    Mark Resolved
                  </Button>
                )}
                <a href={`mailto:${msg.email}?subject=Re: ${encodeURIComponent(msg.subject)}`}>
                  <Button variant="primary" size="sm" icon={Mail}>
                    Reply via Email
                  </Button>
                </a>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
