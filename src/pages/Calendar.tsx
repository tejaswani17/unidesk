import { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, Calendar as CalendarIcon, Clock, MapPin, Users, X } from 'lucide-react';
import { MOCK_EVENTS } from '../constants';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, addMonths, subMonths } from 'date-fns';
import { clsx } from 'clsx';
import { motion, AnimatePresence } from 'motion/react';

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [events, setEvents] = useState(MOCK_EVENTS);
  const [selectedEventId, setSelectedEventId] = useState(MOCK_EVENTS[0]?.id);
  const [isAddEventOpen, setIsAddEventOpen] = useState(false);
  const [newEvent, setNewEvent] = useState({ title: '', start: '', end: '', location: '' });

  const days = eachDayOfInterval({
    start: startOfMonth(currentDate),
    end: endOfMonth(currentDate),
  });

  const nextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const prevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  const selectedEvent = events.find(e => e.id === selectedEventId);

  const handleAddEvent = () => {
    const event = {
      id: Math.random().toString(36).substr(2, 9),
      title: newEvent.title || 'New Event',
      start: newEvent.start || new Date().toISOString(),
      end: newEvent.end || new Date(Date.now() + 3600000).toISOString(),
      location: newEvent.location
    };
    setEvents([...events, event]);
    setIsAddEventOpen(false);
    setNewEvent({ title: '', start: '', end: '', location: '' });
  };

  const handleJoinMeeting = () => {
    alert(`Joining meeting: ${selectedEvent?.title}`);
  };

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">{format(currentDate, 'MMMM yyyy')}</h2>
          <p className="text-slate-500 mt-1">Your schedule and meeting overview.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center bg-white border border-slate-200 rounded-xl p-1 shadow-sm">
            <button onClick={prevMonth} className="p-2 hover:bg-slate-100 rounded-lg transition-colors"><ChevronLeft size={20} /></button>
            <button onClick={() => setCurrentDate(new Date())} className="px-4 py-2 text-sm font-bold hover:bg-slate-100 rounded-lg transition-colors">Today</button>
            <button onClick={nextMonth} className="p-2 hover:bg-slate-100 rounded-lg transition-colors"><ChevronRight size={20} /></button>
          </div>
          <button 
            onClick={() => setIsAddEventOpen(true)}
            className="flex items-center gap-2 px-6 py-3 bg-brand-primary text-white rounded-2xl text-sm font-bold shadow-lg hover:bg-slate-800 transition-all"
          >
            <Plus size={18} /> Add Event
          </button>
        </div>
      </div>

      <div className="flex-1 flex gap-8 min-h-0">
        {/* Calendar Grid */}
        <div className="flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="grid grid-cols-7 border-b border-slate-100 bg-slate-50/50">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="py-3 text-center text-xs font-bold text-slate-400 uppercase tracking-widest">{day}</div>
            ))}
          </div>
          <div className="flex-1 grid grid-cols-7 grid-rows-5 overflow-y-auto no-scrollbar">
            {days.map((day, i) => {
              const dayEvents = events.filter(e => isSameDay(new Date(e.start), day));
              return (
                <div key={i} className="border-r border-b border-slate-50 p-2 min-h-[100px] hover:bg-slate-50/50 transition-colors">
                  <span className={clsx(
                    "text-sm font-medium w-7 h-7 flex items-center justify-center rounded-full mb-1",
                    isSameDay(day, new Date()) ? "bg-brand-accent text-white" : "text-slate-600"
                  )}>
                    {format(day, 'd')}
                  </span>
                  <div className="space-y-1">
                    {dayEvents.map(event => (
                      <div 
                        key={event.id}
                        onClick={() => setSelectedEventId(event.id)}
                        className="text-[10px] font-bold p-1.5 bg-indigo-50 text-indigo-700 rounded border border-indigo-100 truncate cursor-pointer hover:bg-indigo-100 transition-colors"
                      >
                        {event.title}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Event Details Sidebar */}
        <div className="w-80 space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">Event Details</h3>
            {selectedEvent ? (
              <div className="space-y-6">
                <div>
                  <h4 className="text-xl font-bold text-slate-900">{selectedEvent.title}</h4>
                  <p className="text-sm text-slate-500 mt-1">Team Meeting</p>
                </div>
                
                <div className="space-y-4">
                  <DetailItem icon={<Clock size={18} />} label="Time" value={`${format(new Date(selectedEvent.start), 'h:mm a')} - ${format(new Date(selectedEvent.end), 'h:mm a')}`} />
                  <DetailItem icon={<CalendarIcon size={18} />} label="Date" value={format(new Date(selectedEvent.start), 'MMMM d, yyyy')} />
                  {selectedEvent.location && <DetailItem icon={<MapPin size={18} />} label="Location" value={selectedEvent.location} />}
                  <DetailItem icon={<Users size={18} />} label="Attendees" value="3 people" />
                </div>

                <div className="pt-6 border-t border-slate-100">
                  <button 
                    onClick={handleJoinMeeting}
                    className="w-full py-3 bg-brand-primary text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-all"
                  >
                    Join Meeting
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-slate-400">
                <CalendarIcon size={48} className="mx-auto mb-4 opacity-20" />
                <p>Select an event to view details</p>
              </div>
            )}
          </div>

          <div className="bg-slate-900 rounded-2xl p-6 text-white">
            <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-4">AI Insight</h4>
            <p className="text-sm leading-relaxed italic">
              "You have a 2-hour gap between your lunch and deep work session. This is a great time to clear your inbox."
            </p>
          </div>
        </div>
      </div>

      {/* Add Event Modal */}
      <AnimatePresence>
        {isAddEventOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col"
            >
              <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
                <h3 className="text-sm font-bold">New Event</h3>
                <button onClick={() => setIsAddEventOpen(false)} className="p-1 hover:bg-white/10 rounded-lg transition-colors">
                  <X size={18} />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Title</label>
                  <input 
                    type="text" 
                    placeholder="Event Title" 
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-accent outline-none"
                    value={newEvent.title}
                    onChange={e => setNewEvent({ ...newEvent, title: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Start Time</label>
                    <input 
                      type="datetime-local" 
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-accent outline-none"
                      value={newEvent.start}
                      onChange={e => setNewEvent({ ...newEvent, start: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">End Time</label>
                    <input 
                      type="datetime-local" 
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-accent outline-none"
                      value={newEvent.end}
                      onChange={e => setNewEvent({ ...newEvent, end: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Location</label>
                  <input 
                    type="text" 
                    placeholder="Location (optional)" 
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-brand-accent outline-none"
                    value={newEvent.location}
                    onChange={e => setNewEvent({ ...newEvent, location: e.target.value })}
                  />
                </div>
              </div>
              <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end">
                <button 
                  onClick={handleAddEvent}
                  className="flex items-center gap-2 px-6 py-2 bg-brand-primary text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-all shadow-md"
                >
                  <Plus size={16} /> Create Event
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}


function DetailItem({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="p-2 bg-slate-100 rounded-lg text-slate-500">{icon}</div>
      <div>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{label}</p>
        <p className="text-sm font-bold text-slate-900">{value}</p>
      </div>
    </div>
  );
}
