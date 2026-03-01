import React from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Mail, 
  Calendar, 
  CheckSquare, 
  Settings, 
  Search, 
  Bell,
  Sparkles,
  Command as CommandIcon,
  Moon,
  Sun,
  User
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import CommandPalette from './CommandPalette';
import AIAssistant from './AIAssistant';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function Layout() {
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = React.useState(false);
  const [isFocusMode, setIsFocusMode] = React.useState(false);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsCommandPaletteOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className={cn(
      "flex h-screen overflow-hidden transition-colors duration-500",
      isFocusMode ? "bg-slate-950" : "bg-slate-50"
    )}>
      {/* Sidebar */}
      <aside className={cn(
        "w-64 glass border-r border-slate-200 flex flex-col z-20 transition-all duration-500",
        isFocusMode && "w-0 opacity-0 -translate-x-full"
      )}>
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center text-white">
            <Sparkles size={20} />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900">UniDesk</h1>
        </div>

        <nav className="flex-1 px-4 space-y-1 mt-4">
          <SidebarLink to="/" icon={<LayoutDashboard size={20} />} label="Dashboard" />
          <SidebarLink to="/mail" icon={<Mail size={20} />} label="Mail" />
          <SidebarLink to="/calendar" icon={<Calendar size={20} />} label="Calendar" />
          <SidebarLink to="/tasks" icon={<CheckSquare size={20} />} label="Tasks" />
        </nav>

        <div className="p-4 border-t border-slate-200">
          <SidebarLink to="/settings" icon={<Settings size={20} />} label="Settings" />
          <div className="mt-4 p-4 bg-slate-900 rounded-xl text-white">
            <p className="text-xs font-medium opacity-70 uppercase tracking-wider">AI Assistant</p>
            <p className="text-sm mt-1 font-medium italic">"Ready for your briefing?"</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className={cn(
          "h-16 border-b border-slate-200 bg-white flex items-center justify-between px-8 z-10 transition-all duration-500",
          isFocusMode && "bg-slate-950 border-slate-800"
        )}>
          <div className="flex items-center gap-4 flex-1 max-w-xl">
            <button 
              onClick={() => setIsCommandPaletteOpen(true)}
              className={cn(
                "relative w-full flex items-center gap-3 px-4 py-2 bg-slate-100 rounded-lg text-sm text-slate-400 hover:bg-slate-200 transition-all group",
                isFocusMode && "bg-slate-900 text-slate-600 hover:bg-slate-800"
              )}
            >
              <Search size={18} />
              <span>Search or type a command...</span>
              <div className="ml-auto flex items-center gap-1 px-1.5 py-0.5 bg-white rounded border border-slate-200 text-[10px] font-bold text-slate-400 group-hover:border-slate-300">
                <CommandIcon size={10} /> K
              </div>
            </button>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsFocusMode(!isFocusMode)}
              className={cn(
                "p-2 rounded-lg transition-all flex items-center gap-2 text-sm font-bold",
                isFocusMode 
                  ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/20" 
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              )}
            >
              {isFocusMode ? <Sun size={18} /> : <Moon size={18} />}
              {isFocusMode ? "Exit Focus" : "Focus Mode"}
            </button>
            <button className={cn(
              "p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors relative",
              isFocusMode && "text-slate-400 hover:bg-slate-800"
            )}>
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <Link to="/profile" className="h-8 w-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 border-2 border-white shadow-sm overflow-hidden hover:scale-110 transition-transform">
              <img src="https://picsum.photos/seed/alex/200/200" alt="Profile" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <div className={cn(
          "flex-1 overflow-y-auto p-8 no-scrollbar transition-all duration-500",
          isFocusMode && "bg-slate-950"
        )}>
          <Outlet />
        </div>
      </main>

      <CommandPalette isOpen={isCommandPaletteOpen} onClose={() => setIsCommandPaletteOpen(false)} />
      <AIAssistant />
    </div>
  );
}

function SidebarLink({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) {
  return (
    <NavLink 
      to={to}
      className={({ isActive }) => cn(
        "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200",
        isActive 
          ? "bg-brand-primary text-white shadow-md" 
          : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
      )}
    >
      {icon}
      {label}
    </NavLink>
  );
}
