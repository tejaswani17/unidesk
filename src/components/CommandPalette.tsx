import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Command, X, ArrowRight, Zap, Calendar, Mail, CheckSquare, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function CommandPalette({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onClose(); // Toggle logic would be in parent, but for now just close if open
      }
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!isOpen) return null;

  const commands = [
    { icon: <LayoutDashboardIcon />, label: 'Go to Dashboard', action: () => navigate('/') },
    { icon: <Mail size={18} />, label: 'Open Mail', action: () => navigate('/mail') },
    { icon: <Calendar size={18} />, label: 'View Calendar', action: () => navigate('/calendar') },
    { icon: <CheckSquare size={18} />, label: 'Manage Tasks', action: () => navigate('/tasks') },
    { icon: <User size={18} />, label: 'View Profile', action: () => navigate('/profile') },
    { icon: <Zap size={18} className="text-amber-500" />, label: 'AI Analysis', action: () => console.log('AI Analysis') },
  ];

  const filteredCommands = commands.filter(c => c.label.toLowerCase().includes(query.toLowerCase()));

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
        />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden"
        >
          <div className="p-4 border-b border-slate-100 flex items-center gap-3">
            <Search className="text-slate-400" size={20} />
            <input 
              autoFocus
              type="text" 
              placeholder="Type a command or search..." 
              className="flex-1 bg-transparent border-none outline-none text-lg text-slate-900 placeholder:text-slate-400"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <div className="flex items-center gap-1 px-2 py-1 bg-slate-100 rounded text-[10px] font-bold text-slate-500">
              <Command size={10} /> K
            </div>
            <button onClick={onClose} className="p-1 hover:bg-slate-100 rounded text-slate-400"><X size={18} /></button>
          </div>

          <div className="p-2 max-h-[60vh] overflow-y-auto no-scrollbar">
            {filteredCommands.length > 0 ? (
              <div className="space-y-1">
                {filteredCommands.map((cmd, i) => (
                  <button 
                    key={i}
                    onClick={() => { cmd.action(); onClose(); }}
                    className="w-full flex items-center justify-between px-4 py-3 rounded-xl hover:bg-slate-50 transition-colors group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="text-slate-400 group-hover:text-brand-accent transition-colors">{cmd.icon}</div>
                      <span className="text-sm font-medium text-slate-700">{cmd.label}</span>
                    </div>
                    <ArrowRight size={14} className="text-slate-300 opacity-0 group-hover:opacity-100 transition-all" />
                  </button>
                ))}
              </div>
            ) : (
              <div className="py-12 text-center text-slate-400">
                <p>No results found for "{query}"</p>
              </div>
            )}
          </div>

          <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            <span>UniDesk Command Palette</span>
            <div className="flex gap-4">
              <span>↑↓ to navigate</span>
              <span>↵ to select</span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

function LayoutDashboardIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="7" height="9" x="3" y="3" rx="1" />
      <rect width="7" height="5" x="14" y="3" rx="1" />
      <rect width="7" height="9" x="14" y="12" rx="1" />
      <rect width="7" height="5" x="3" y="16" rx="1" />
    </svg>
  );
}
