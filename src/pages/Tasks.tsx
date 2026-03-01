import { useState } from 'react';
import { Plus, Filter, MoreVertical, Calendar as CalendarIcon, CheckCircle2, Circle, Clock, Tag, X } from 'lucide-react';
import { MOCK_TASKS } from '../constants';
import { format } from 'date-fns';
import { clsx } from 'clsx';
import { motion, AnimatePresence } from 'motion/react';

export default function Tasks() {
  const [tasks, setTasks] = useState(MOCK_TASKS);
  const [filter, setFilter] = useState('all');
  const [isNewTaskOpen, setIsNewTaskOpen] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', category: 'Work', priority: 'medium' as 'low' | 'medium' | 'high' });

  const filteredTasks = tasks.filter(t => {
    if (filter === 'completed') return t.completed;
    if (filter === 'pending') return !t.completed;
    return true;
  });

  const toggleTask = (id: string) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const handleAddTask = () => {
    const task = {
      id: Math.random().toString(36).substr(2, 9),
      title: newTask.title || 'New Task',
      completed: false,
      priority: newTask.priority,
      category: newTask.category,
      dueDate: new Date().toISOString()
    };
    setTasks([task, ...tasks]);
    setIsNewTaskOpen(false);
    setNewTask({ title: '', category: 'Work', priority: 'medium' });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Task Execution</h2>
          <p className="text-slate-500 mt-1">Manage your daily priorities and execution plan.</p>
        </div>
        <button 
          onClick={() => setIsNewTaskOpen(true)}
          className="flex items-center gap-2 px-6 py-3 bg-brand-primary text-white rounded-2xl text-sm font-bold shadow-lg hover:bg-slate-800 transition-all"
        >
          <Plus size={18} /> New Task
        </button>
      </div>

      <div className="flex items-center gap-4 border-b border-slate-200 pb-4">
        <FilterTab active={filter === 'all'} onClick={() => setFilter('all')} label="All Tasks" count={tasks.length} />
        <FilterTab active={filter === 'pending'} onClick={() => setFilter('pending')} label="Pending" count={tasks.filter(t => !t.completed).length} />
        <FilterTab active={filter === 'completed'} onClick={() => setFilter('completed')} label="Completed" count={tasks.filter(t => t.completed).length} />
      </div>

      <div className="space-y-4">
        {filteredTasks.map((task) => (
          <div 
            key={task.id} 
            className={clsx(
              "bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4 transition-all hover:shadow-md group",
              task.completed && "opacity-60"
            )}
          >
            <button 
              onClick={() => toggleTask(task.id)}
              className={clsx(
                "transition-colors",
                task.completed ? "text-emerald-500" : "text-slate-300 hover:text-slate-400"
              )}
            >
              {task.completed ? <CheckCircle2 size={24} /> : <Circle size={24} />}
            </button>
            
            <div className="flex-1">
              <h4 className={clsx("font-bold text-slate-900", task.completed && "line-through")}>{task.title}</h4>
              <div className="flex items-center gap-4 mt-2">
                <span className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                  <Tag size={14} className="text-brand-accent" /> {task.category}
                </span>
                {task.dueDate && (
                  <span className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                    <CalendarIcon size={14} /> {format(new Date(task.dueDate), 'MMM d')}
                  </span>
                )}
                <span className={clsx(
                  "text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded",
                  task.priority === 'high' ? "bg-red-100 text-red-700" : 
                  task.priority === 'medium' ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-700"
                )}>
                  {task.priority}
                </span>
              </div>
            </div>

            <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg opacity-0 group-hover:opacity-100 transition-all">
              <MoreVertical size={18} />
            </button>
          </div>
        ))}
      </div>

      {/* New Task Modal */}
      <AnimatePresence>
        {isNewTaskOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col"
            >
              <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
                <h3 className="text-sm font-bold">New Task</h3>
                <button onClick={() => setIsNewTaskOpen(false)} className="p-1 hover:bg-white/10 rounded-lg transition-colors">
                  <X size={18} />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Task Title</label>
                  <input 
                    type="text" 
                    placeholder="What needs to be done?" 
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-accent outline-none"
                    value={newTask.title}
                    onChange={e => setNewTask({ ...newTask, title: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Category</label>
                    <select 
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-accent outline-none"
                      value={newTask.category}
                      onChange={e => setNewTask({ ...newTask, category: e.target.value })}
                    >
                      <option>Work</option>
                      <option>Personal</option>
                      <option>Team</option>
                      <option>Product</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Priority</label>
                    <select 
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-accent outline-none"
                      value={newTask.priority}
                      onChange={e => setNewTask({ ...newTask, priority: e.target.value as any })}
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end">
                <button 
                  onClick={handleAddTask}
                  className="flex items-center gap-2 px-6 py-2 bg-brand-primary text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-all shadow-md"
                >
                  <Plus size={16} /> Create Task
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}


function FilterTab({ active, onClick, label, count }: { active: boolean; onClick: () => void; label: string; count: number }) {
  return (
    <button 
      onClick={onClick}
      className={clsx(
        "px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-2",
        active ? "bg-slate-900 text-white" : "text-slate-500 hover:bg-slate-100"
      )}
    >
      {label}
      <span className={clsx(
        "text-[10px] px-1.5 py-0.5 rounded-full",
        active ? "bg-white/20" : "bg-slate-100"
      )}>{count}</span>
    </button>
  );
}
