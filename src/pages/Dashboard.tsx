import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { 
  Calendar as CalendarIcon, 
  CheckSquare, 
  Mail as MailIcon, 
  ArrowRight, 
  Clock,
  Sparkles,
  TrendingUp,
  RefreshCw
} from 'lucide-react';
import { MOCK_TASKS, MOCK_EVENTS, MOCK_EMAILS } from '../constants';
import { generateDailyBriefing } from '../services/geminiService';
import { DailyBriefing } from '../types';
import { format } from 'date-fns';

export default function Dashboard() {
  const navigate = useNavigate();
  const [briefing, setBriefing] = useState<DailyBriefing | null>(null);
  const [loading, setLoading] = useState(true);

  const loadBriefing = async () => {
    setLoading(true);
    try {
      const data = await generateDailyBriefing(MOCK_TASKS, MOCK_EVENTS, MOCK_EMAILS);
      setBriefing(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBriefing();
  }, []);

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      {/* Welcome Section */}
      <section className="flex items-end justify-between">
        <div>
          <h2 className="text-4xl font-bold text-slate-900 tracking-tight dark:text-white">Good morning, Alex.</h2>
          <p className="text-slate-500 mt-2 font-medium">Here's what's happening today, {format(new Date(), 'MMMM do, yyyy')}.</p>
        </div>
        <div className="hidden md:flex items-center gap-4">
          <button 
            onClick={loadBriefing}
            disabled={loading}
            className="p-2 text-slate-400 hover:text-brand-accent hover:bg-slate-100 rounded-xl transition-all disabled:opacity-50"
            title="Refresh AI Briefing"
          >
            <RefreshCw size={20} className={loading ? "animate-spin" : ""} />
          </button>
          <div className="text-right">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Local Time</p>
            <p className="text-lg font-mono font-bold text-slate-900 dark:text-white">{format(new Date(), 'HH:mm')}</p>
          </div>
        </div>
      </section>

      {/* AI Briefing Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-slate-900 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden group"
      >
        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
          <Sparkles size={120} />
        </div>
        
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-indigo-400">
              <Sparkles size={20} />
              <span className="text-sm font-semibold uppercase tracking-wider">AI Daily Briefing</span>
            </div>
            {!loading && (
              <button 
                onClick={loadBriefing}
                className="text-xs font-bold text-white/40 hover:text-white/80 flex items-center gap-1 transition-colors"
              >
                <RefreshCw size={12} /> Regenerate
              </button>
            )}
          </div>

          {loading ? (
            <div className="animate-pulse space-y-4">
              <div className="h-4 bg-white/10 rounded w-3/4"></div>
              <div className="h-4 bg-white/10 rounded w-1/2"></div>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <p className="text-xl font-medium leading-relaxed">
                  {briefing?.summary}
                </p>
                <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                  <p className="text-sm text-indigo-300 font-semibold mb-2 flex items-center gap-2">
                    <TrendingUp size={16} /> AI Nudge
                  </p>
                  <p className="text-sm italic">"{briefing?.aiNudge}"</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="text-xs font-bold text-white/50 uppercase tracking-widest mb-3">Top Priorities</h4>
                  <ul className="space-y-2">
                    {briefing?.topPriorities.map((p, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-indigo-500"></div>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </motion.div>

      {/* Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Calendar Widget */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <CalendarIcon size={20} className="text-brand-accent" />
                Upcoming Schedule
              </h3>
              <button 
                onClick={() => navigate('/calendar')}
                className="text-sm text-brand-accent font-medium hover:underline"
              >
                View Calendar
              </button>
            </div>
            
            <div className="space-y-4">
              {MOCK_EVENTS.map((event) => (
                <div 
                  key={event.id} 
                  onClick={() => navigate('/calendar')}
                  className="flex items-start gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors group cursor-pointer"
                >
                  <div className="w-16 text-center">
                    <p className="text-xs font-bold text-slate-400 uppercase">{format(new Date(event.start), 'HH:mm')}</p>
                    <div className="w-px h-8 bg-slate-200 mx-auto my-1"></div>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-slate-900">{event.title}</h4>
                    <p className="text-sm text-slate-500 flex items-center gap-1 mt-1">
                      <Clock size={14} /> {format(new Date(event.start), 'h:mm a')} - {format(new Date(event.end), 'h:mm a')}
                      {event.location && ` • ${event.location}`}
                    </p>
                  </div>
                  <button className="opacity-0 group-hover:opacity-100 p-2 text-slate-400 hover:text-brand-accent transition-all">
                    <ArrowRight size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             {/* Tasks Quick View */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <CheckSquare size={20} className="text-emerald-500" />
                  Tasks
                </h3>
                <button 
                  onClick={() => navigate('/tasks')}
                  className="text-xs text-slate-400 hover:text-emerald-500 font-bold uppercase tracking-wider transition-colors"
                >
                  View All
                </button>
              </div>
              <div className="space-y-3">
                {MOCK_TASKS.filter(t => !t.completed).slice(0, 3).map(task => (
                  <div 
                    key={task.id} 
                    onClick={() => navigate('/tasks')}
                    className="flex items-center gap-3 p-2 hover:bg-slate-50 rounded-lg cursor-pointer transition-colors"
                  >
                    <div className="w-5 h-5 rounded border-2 border-slate-300"></div>
                    <span className="text-sm text-slate-700 font-medium">{task.title}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Mail Quick View */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <MailIcon size={20} className="text-amber-500" />
                  Recent Mail
                </h3>
                <button 
                  onClick={() => navigate('/mail')}
                  className="text-xs text-slate-400 hover:text-amber-500 font-bold uppercase tracking-wider transition-colors"
                >
                  View All
                </button>
              </div>
              <div className="space-y-4">
                {MOCK_EMAILS.slice(0, 2).map(email => (
                  <div 
                    key={email.id} 
                    onClick={() => navigate('/mail')}
                    className="space-y-1 p-2 hover:bg-slate-50 rounded-lg cursor-pointer transition-colors"
                  >
                    <p className="text-sm font-bold text-slate-900 truncate">{email.subject}</p>
                    <p className="text-xs text-slate-500 truncate">{email.snippet}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Widgets */}
        <div className="space-y-8">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Activity Insights</h3>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-600">Focus Time</span>
                  <span className="font-bold">72%</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-accent w-[72%]"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-600">Meeting Load</span>
                  <span className="font-bold">28%</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-purple-500 w-[28%]"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-6 text-white shadow-lg">
            <h3 className="font-bold mb-2">Upgrade to Pro</h3>
            <p className="text-sm text-white/80 mb-4">Get advanced AI analytics and unlimited integrations.</p>
            <button 
              onClick={() => alert('UniDesk Pro features coming soon!')}
              className="w-full py-2 bg-white text-indigo-600 rounded-xl font-bold text-sm hover:bg-indigo-50 transition-colors"
            >
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

