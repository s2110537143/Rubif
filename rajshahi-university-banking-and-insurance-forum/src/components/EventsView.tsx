import React, { useState } from 'react';
import { Calendar, MapPin, Clock, Search, ChevronRight, CheckCircle } from 'lucide-react';
import { ForumEvent } from '../types';

interface EventsViewProps {
  events: ForumEvent[];
}

export default function EventsView({ events }: EventsViewProps) {
  const [filterType, setFilterType] = useState<'all' | 'upcoming' | 'past'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [registeringEvent, setRegisteringEvent] = useState<ForumEvent | null>(null);
  const [registerSuccess, setRegisterSuccess] = useState(false);
  
  const [regForm, setRegForm] = useState({
    name: '',
    studentId: '',
    session: '2023-24',
    phone: ''
  });

  const filteredEvents = events.filter((ev) => {
    const matchesStatus = filterType === 'all' || ev.status === filterType;
    const matchesSearch = ev.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          ev.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          ev.type.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regForm.name || !regForm.studentId || !regForm.phone) {
      alert('Please fill in registration requirements.');
      return;
    }
    setRegisterSuccess(true);
    setTimeout(() => {
      setRegisterSuccess(false);
      setRegisteringEvent(null);
      setRegForm({ name: '', studentId: '', session: '2023-24', phone: '' });
    }, 2500);
  };

  return (
    <div className="space-y-12 py-4">
      {/* Page Heading */}
      <section className="space-y-4 max-w-2xl">
        <span className="text-xs font-bold text-teal-700 bg-teal-50 border border-teal-200 px-3 py-1 rounded-full uppercase tracking-wider">
          Professional development & Networking
        </span>
        <h2 className="text-4xl font-extrabold tracking-tight text-slate-900">Forums, Events & Competitions</h2>
        <p className="text-slate-600 text-sm leading-relaxed">
          From full-day banking case study competitions to deep risk management seminars, RUBIF is committed to equipping students of the department with skills sought by multinational banks and global reinsurers.
        </p>
      </section>

      {/* Control Tools bar */}
      <section className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white border border-slate-100 p-4 rounded-2xl shadow-xs">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search seminars, workshops..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-indigo-600 transition"
          />
        </div>

        <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
          {(['all', 'upcoming', 'past'] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setFilterType(status)}
              className={`px-4 py-1.5 text-xs font-bold rounded-lg uppercase tracking-wider shrink-0 transition cursor-pointer ${
                filterType === status 
                  ? 'bg-slate-900 text-white shadow-xs' 
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {status} Events
            </button>
          ))}
        </div>
      </section>

      {/* Events Grid */}
      <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredEvents.map((ev) => (
          <div 
            key={ev.id} 
            className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              {/* Event Cover Image Overlay */}
              <div className={`h-40 bg-gradient-to-tr ${ev.imagePlaceholderColor} p-6 flex flex-col justify-between text-white relative`}>
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-bold bg-white/20 uppercase tracking-widest px-2.5 py-1 rounded-sm backdrop-blur-xs">
                    {ev.type}
                  </span>
                  <span className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-sm ${
                    ev.status === 'upcoming' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-300'
                  }`}>
                    {ev.status}
                  </span>
                </div>
                <div>
                  <p className="text-white/60 font-mono text-xs">{ev.date}</p>
                </div>
              </div>

              {/* Event info body */}
              <div className="p-6 space-y-4">
                <h4 className="text-lg font-bold text-slate-900 leading-snug hover:text-indigo-600 transition">
                  {ev.title}
                </h4>
                <p className="text-slate-600 text-xs leading-relaxed line-clamp-3">
                  {ev.description}
                </p>
                
                {/* Specifics list */}
                <div className="space-y-2 pt-2 border-t border-slate-100 text-slate-500 text-xs">
                  <div className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 text-slate-400" />
                    <span>{ev.time}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0 mt-0.5" />
                    <span className="line-clamp-1">{ev.location}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA action bottom */}
            <div className="p-6 pt-0">
              {ev.status === 'upcoming' ? (
                <button
                  type="button"
                  onClick={() => setRegisteringEvent(ev)}
                  className="w-full text-center py-2.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition cursor-pointer"
                >
                  Register Seat &rarr;
                </button>
              ) : (
                <button
                  type="button"
                  className="w-full text-center py-2.5 text-xs font-semibold text-slate-400 bg-slate-50 rounded-xl cursor-not-allowed"
                  disabled
                >
                  Event Concluded
                </button>
              )}
            </div>
          </div>
        ))}

        {filteredEvents.length === 0 && (
          <div className="col-span-full text-center py-12 text-slate-500 text-sm">
            No events match your criteria. Try widening your filters.
          </div>
        )}
      </section>

      {/* Corporate Gallery (Static Simulated Section) */}
      <section className="bg-slate-50 rounded-3xl p-8 space-y-6">
        <div>
          <h3 className="text-2xl font-bold text-slate-950">Activities Gallery</h3>
          <p className="text-slate-500 text-xs">Captured moments from our corporate seminars, networking events & guest speakers</p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { tag: 'Interactive Panel', label: 'EBL Placement Session', grad: 'from-blue-600 to-indigo-600' },
            { tag: 'Case Competition', label: 'Championship 2025', grad: 'from-emerald-600 to-teal-600' },
            { tag: 'Workshop Day', label: 'Underwriting Audit Prep', grad: 'from-pink-600 to-rose-600' },
            { tag: 'Welfare Action', label: 'Relief Drive Rajshahi', grad: 'from-amber-600 to-orange-600' }
          ].map((item, index) => (
            <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-xs hover:scale-103 transition duration-150 flex flex-col">
              <div className={`h-28 bg-gradient-to-br ${item.grad} p-4 flex flex-col justify-end text-white`}>
                <span className="text-[9px] font-mono font-bold bg-black/20 uppercase tracking-widest px-2 py-0.5 rounded-sm w-fit">{item.tag}</span>
              </div>
              <div className="p-3">
                <span className="text-xs font-bold text-slate-800">{item.label}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Registration Modal Popup */}
      {registeringEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-200">
            <div className={`h-36 bg-gradient-to-tr ${registeringEvent.imagePlaceholderColor} p-6 flex flex-col justify-between text-white relative`}>
              <button 
                type="button"
                onClick={() => setRegisteringEvent(null)}
                className="absolute top-4 right-4 bg-black/20 hover:bg-black/40 text-white rounded-full p-2 h-8 w-8 flex items-center justify-center font-bold text-sm cursor-pointer"
              >
                &times;
              </button>
              <div>
                <span className="text-[9px] font-bold bg-white/20 px-2 py-0.5 rounded-sm uppercase tracking-widest font-mono">
                  Confirm attendance
                </span>
                <h4 className="text-lg font-bold leading-tight mt-1 line-clamp-2">{registeringEvent.title}</h4>
              </div>
            </div>

            <div className="p-6 space-y-4">
              {registerSuccess ? (
                <div className="text-center py-8 space-y-3 bg-emerald-50 rounded-2xl border border-emerald-100">
                  <CheckCircle className="h-12 w-12 text-emerald-500 mx-auto" />
                  <p className="text-sm font-bold text-emerald-950">Registration Confirmed!</p>
                  <p className="text-xs text-slate-500 max-w-xs mx-auto">Your access code and digital confirmation seat slot were sent to your student profile notifications.</p>
                </div>
              ) : (
                <form onSubmit={handleRegisterSubmit} className="space-y-4">
                  <div className="space-y-1">
                    <label htmlFor="regName" className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Full Name</label>
                    <input
                      id="regName"
                      type="text"
                      placeholder="Your department list name"
                      value={regForm.name}
                      onChange={(e) => setRegForm({ ...regForm, name: e.target.value })}
                      className="w-full px-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-indigo-600 transition"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label htmlFor="regId" className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Student ID</label>
                      <input
                        id="regId"
                        type="text"
                        placeholder="e.g. 21102931"
                        value={regForm.studentId}
                        onChange={(e) => setRegForm({ ...regForm, studentId: e.target.value })}
                        className="w-full px-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-indigo-600 transition"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="regSession" className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Session</label>
                      <select
                        id="regSession"
                        value={regForm.session}
                        onChange={(e) => setRegForm({ ...regForm, session: e.target.value })}
                        className="w-full px-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-indigo-600 transition"
                      >
                        <option value="2024-25">2024-25</option>
                        <option value="2023-24">2023-24</option>
                        <option value="2022-23">2022-23</option>
                        <option value="2021-22">2021-22</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="regPhone" className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Phone Number</label>
                    <input
                      id="regPhone"
                      type="tel"
                      placeholder="e.g. 01712345678"
                      value={regForm.phone}
                      onChange={(e) => setRegForm({ ...regForm, phone: e.target.value })}
                      className="w-full px-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-indigo-600 transition"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-bold transition mt-4 cursor-pointer"
                  >
                    Confirm My Reservation
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
