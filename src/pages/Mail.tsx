import { useState, useMemo } from 'react';
import { Mail as MailIcon, Star, Inbox, Send, Archive, Trash2, Tag, Search, Filter, X, Send as SendIcon } from 'lucide-react';
import { MOCK_EMAILS } from '../constants';
import { Email } from '../types';
import { format } from 'date-fns';
import { clsx } from 'clsx';
import { motion, AnimatePresence } from 'motion/react';

export default function Mail() {
  const [emails, setEmails] = useState(MOCK_EMAILS);
  const [selectedEmailId, setSelectedEmailId] = useState(MOCK_EMAILS[0]?.id);
  const [activeFolder, setActiveFolder] = useState<'inbox' | 'starred' | 'sent' | 'archive' | 'trash'>('inbox');
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [composeData, setComposeData] = useState({ to: '', subject: '', body: '' });

  const filteredEmails = useMemo(() => {
    return emails.filter(email => {
      if (activeFolder === 'inbox') return email.folder === 'inbox';
      if (activeFolder === 'starred') return email.isStarred;
      if (activeFolder === 'sent') return email.folder === 'sent';
      if (activeFolder === 'archive') return email.folder === 'archive';
      if (activeFolder === 'trash') return email.folder === 'trash';
      return true;
    });
  }, [emails, activeFolder]);

  const selectedEmail = useMemo(() => 
    emails.find(e => e.id === selectedEmailId) || filteredEmails[0], 
    [emails, selectedEmailId, filteredEmails]
  );

  const handleAction = (id: string, action: 'star' | 'archive' | 'trash') => {
    setEmails(prev => prev.map(email => {
      if (email.id === id) {
        if (action === 'star') return { ...email, isStarred: !email.isStarred };
        if (action === 'archive') return { ...email, folder: 'archive' };
        if (action === 'trash') return { ...email, folder: 'trash' };
      }
      return email;
    }));
  };

  const handleCompose = () => {
    const newEmail: Email = {
      id: Math.random().toString(36).substr(2, 9),
      subject: composeData.subject || '(No Subject)',
      from: 'me@unidesk.ai',
      snippet: composeData.body.substring(0, 50),
      date: new Date().toISOString(),
      isRead: true,
      priority: false,
      folder: 'sent',
      isStarred: false
    };
    setEmails([newEmail, ...emails]);
    setIsComposeOpen(false);
    setComposeData({ to: '', subject: '', body: '' });
    setActiveFolder('sent');
  };

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900 capitalize">{activeFolder}</h2>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setIsComposeOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-brand-primary text-white rounded-xl text-sm font-bold shadow-sm hover:bg-slate-800 transition-all"
          >
            Compose
          </button>
        </div>
      </div>

      <div className="flex-1 flex gap-6 min-h-0">
        {/* Sidebar Nav */}
        <div className="w-48 space-y-1">
          <MailNavItem 
            icon={<Inbox size={18} />} 
            label="Inbox" 
            count={emails.filter(e => !e.isRead && e.folder === 'inbox').length} 
            active={activeFolder === 'inbox'} 
            onClick={() => setActiveFolder('inbox')}
          />
          <MailNavItem 
            icon={<Star size={18} />} 
            label="Starred" 
            active={activeFolder === 'starred'} 
            onClick={() => setActiveFolder('starred')}
          />
          <MailNavItem 
            icon={<Send size={18} />} 
            label="Sent" 
            active={activeFolder === 'sent'} 
            onClick={() => setActiveFolder('sent')}
          />
          <MailNavItem 
            icon={<Archive size={18} />} 
            label="Archive" 
            active={activeFolder === 'archive'} 
            onClick={() => setActiveFolder('archive')}
          />
          <MailNavItem 
            icon={<Trash2 size={18} />} 
            label="Trash" 
            active={activeFolder === 'trash'} 
            onClick={() => setActiveFolder('trash')}
          />
        </div>

        {/* Email List */}
        <div className="flex-1 bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col shadow-sm">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-slate-200 rounded-lg text-slate-500"><Filter size={18} /></button>
              <span className="text-sm font-medium text-slate-600">Sort by: Date</span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto no-scrollbar">
            {filteredEmails.length > 0 ? filteredEmails.map((email) => (
              <div 
                key={email.id} 
                onClick={() => setSelectedEmailId(email.id)}
                className={clsx(
                  "p-4 border-b border-slate-50 cursor-pointer transition-all hover:bg-slate-50",
                  selectedEmail?.id === email.id ? "bg-slate-50 border-l-4 border-l-brand-accent" : "border-l-4 border-l-transparent"
                )}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-slate-900 text-sm">{email.from}</span>
                  <span className="text-xs text-slate-400">{format(new Date(email.date), 'MMM d')}</span>
                </div>
                <h4 className={clsx("text-sm mb-1 truncate", !email.isRead && "font-bold")}>{email.subject}</h4>
                <p className="text-xs text-slate-500 truncate">{email.snippet}</p>
              </div>
            )) : (
              <div className="flex flex-col items-center justify-center h-full text-slate-400 p-8 text-center">
                <MailIcon size={48} className="mb-4 opacity-20" />
                <p>No emails in this folder</p>
              </div>
            )}
          </div>
        </div>

        {/* Email Detail */}
        <div className="flex-[1.5] bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
          {selectedEmail ? (
            <>
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{selectedEmail.subject}</h3>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-bold text-xs uppercase">
                      {selectedEmail.from[0]}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-900">{selectedEmail.from}</p>
                      <p className="text-xs text-slate-500">To: me@unidesk.ai</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => handleAction(selectedEmail.id, 'star')}
                    className={clsx("p-2 hover:bg-slate-100 rounded-lg", selectedEmail.isStarred ? "text-amber-500" : "text-slate-500")}
                  >
                    <Star size={20} fill={selectedEmail.isStarred ? "currentColor" : "none"} />
                  </button>
                  <button 
                    onClick={() => handleAction(selectedEmail.id, 'archive')}
                    className="p-2 hover:bg-slate-100 rounded-lg text-slate-500"
                  >
                    <Archive size={20} />
                  </button>
                  <button 
                    onClick={() => handleAction(selectedEmail.id, 'trash')}
                    className="p-2 hover:bg-slate-100 rounded-lg text-slate-500"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
              <div className="p-8 flex-1 overflow-y-auto text-slate-700 leading-relaxed">
                <p className="mb-4">Hi Alex,</p>
                <p className="mb-4">{selectedEmail.snippet} This is a placeholder for the full email content.</p>
                <p>Best regards,<br />{selectedEmail.from}</p>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-400 p-8 text-center">
              <MailIcon size={48} className="mb-4 opacity-20" />
              <p>Select an email to read</p>
            </div>
          )}
        </div>
      </div>

      {/* Compose Modal */}
      <AnimatePresence>
        {isComposeOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col"
            >
              <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
                <h3 className="text-sm font-bold">New Message</h3>
                <button onClick={() => setIsComposeOpen(false)} className="p-1 hover:bg-white/10 rounded-lg transition-colors">
                  <X size={18} />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <input 
                  type="text" 
                  placeholder="To" 
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-accent outline-none"
                  value={composeData.to}
                  onChange={e => setComposeData({ ...composeData, to: e.target.value })}
                />
                <input 
                  type="text" 
                  placeholder="Subject" 
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-accent outline-none"
                  value={composeData.subject}
                  onChange={e => setComposeData({ ...composeData, subject: e.target.value })}
                />
                <textarea 
                  rows={8}
                  placeholder="Write your message..." 
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-accent outline-none resize-none"
                  value={composeData.body}
                  onChange={e => setComposeData({ ...composeData, body: e.target.value })}
                />
              </div>
              <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end">
                <button 
                  onClick={handleCompose}
                  className="flex items-center gap-2 px-6 py-2 bg-brand-primary text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-all shadow-md"
                >
                  <SendIcon size={16} /> Send
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MailNavItem({ icon, label, count, active, onClick }: { icon: React.ReactNode; label: string; count?: number; active?: boolean; onClick: () => void }) {
  return (
    <div 
      onClick={onClick}
      className={clsx(
        "flex items-center justify-between px-4 py-2 rounded-xl text-sm font-medium cursor-pointer transition-all",
        active ? "bg-slate-200 text-slate-900" : "text-slate-600 hover:bg-slate-100"
      )}
    >
      <div className="flex items-center gap-3">
        {icon}
        {label}
      </div>
      {count !== undefined && count > 0 && <span className="text-[10px] font-bold bg-slate-900 text-white px-1.5 py-0.5 rounded-full">{count}</span>}
    </div>
  );
}
