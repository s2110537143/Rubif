import React, { useState } from 'react';
import { Mail, Phone, MapPin, Search, Send, Clock, ThumbsUp } from 'lucide-react';

export default function ContactView() {
  const [inquiry, setInquiry] = useState({
    name: '',
    email: '',
    subject: 'General Question',
    message: ''
  });
  const [success, setSuccess] = useState(false);

  const stats = [
    { label: 'Campus Office', value: 'Room 312, Rabindra Bhaban', icon: MapPin, text: 'Rajshahi University, 6205 Bangladesh' },
    { label: 'Official Helpline', value: '+880-1712-345678', icon: Phone, text: 'Active 10:00 AM - 05:00 PM (Sun-Thu)' },
    { label: 'Official Email', value: 'rubif@ru.ac.bd', icon: Mail, text: 'Direct admissions, sponsor, and audit inquiries' }
  ];

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiry.name || !inquiry.email || !inquiry.message) {
      alert('Inquiry cannot have blank fields.');
      return;
    }
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      setInquiry({
        name: '',
        email: '',
        subject: 'General Question',
        message: ''
      });
    }, 4000);
  };

  return (
    <div className="space-y-16 py-4">
      {/* Intro section */}
      <section className="space-y-4 max-w-2xl">
        <span className="text-[10px] font-bold text-blue-600 bg-blue-50 border border-blue-105 px-3 py-1 rounded-full uppercase tracking-wider">
          Connecting Stakeholders
        </span>
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-950 font-display uppercase leading-tight">Connect with the Auditor & Executive Team</h2>
        <p className="text-slate-600 text-xs md:text-sm leading-relaxed font-medium">
          Whether you are an alumnus willing to sponsor welfare scholarships, a financial institution looking to host banking micro-competitions, or a student facing urgent academic crises, we are here to support you.
        </p>
      </section>

      {/* Grid of contact information cards */}
      <section className="grid md:grid-cols-3 gap-6">
        {stats.map((item, idx) => (
          <div key={idx} className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="p-3 bg-slate-50 border border-slate-150 rounded-xl text-blue-600 w-fit">
                <item.icon className="h-5 w-5" />
              </div>
              <div>
                <span className="text-slate-400 text-[10px] font-bold uppercase tracking-wider block">{item.label}</span>
                <span className="text-slate-900 font-extrabold text-sm tracking-tight">{item.value}</span>
              </div>
            </div>
            <p className="text-slate-500 text-xs leading-relaxed font-sans">{item.text}</p>
          </div>
        ))}
      </section>

      {/* Map simulator and inquiry form */}
      <section className="grid lg:grid-cols-5 gap-8 items-start">
        {/* Form panel */}
        <div className="lg:col-span-3 bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xs space-y-6">
          <div className="border-b border-slate-150 pb-4">
            <h3 className="text-2.5xl font-extrabold text-slate-900 uppercase font-display tracking-tight">Direct Message Registry</h3>
            <p className="text-slate-500 text-xs font-semibold">For quick questions or to arrange executive meetings with advisor panels.</p>
          </div>

          {success ? (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-950 p-4 rounded-xl flex items-start gap-3">
              <ThumbsUp className="text-emerald-600 h-5 w-5 shrink-0" />
              <div>
                <strong className="block font-bold text-sm">Message Cataloged!</strong>
                <span className="text-xs font-medium">Your inquiry was cached. One of our executive support volunteers will follow up on your academic email inbox shortly.</span>
              </div>
            </div>
          ) : (
            <form onSubmit={handleInquirySubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6 font-sans">
                <div className="space-y-1">
                  <label htmlFor="conName" className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Your Full Name</label>
                  <input
                    id="conName"
                    type="text"
                    placeholder="e.g. Dr. Kabir"
                    value={inquiry.name}
                    onChange={(e) => setInquiry({ ...inquiry, name: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-hidden focus:border-blue-600 focus:ring-1 focus:ring-blue-500 transition"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="conEmail" className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Email Address</label>
                  <input
                    id="conEmail"
                    type="email"
                    placeholder="e.g. user@domain.com"
                    value={inquiry.email}
                    onChange={(e) => setInquiry({ ...inquiry, email: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-hidden focus:border-blue-600 focus:ring-1 focus:ring-blue-500 transition"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="conSubject" className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Inquiry Priority Subject</label>
                <select
                  id="conSubject"
                  value={inquiry.subject}
                  onChange={(e) => setInquiry({ ...inquiry, subject: e.target.value })}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-extrabold focus:outline-hidden focus:border-blue-600 focus:ring-1 focus:ring-blue-500"
                >
                  <option value="General Question">General Forum Question</option>
                  <option value="Welfare & Sponsorship">Welfare Support & Sponsorship Proposals</option>
                  <option value="Event Planning & Partnering">Event Partnerships & Corporate Recruitment</option>
                  <option value="Alumni Registration">Alumni Networking Hub Sign up</option>
                </select>
              </div>

              <div className="space-y-1">
                <label htmlFor="conMessage" className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Your Explanation</label>
                <textarea
                  id="conMessage"
                  rows={4}
                  placeholder="Enter comments or suggestions here..."
                  value={inquiry.message}
                  onChange={(e) => setInquiry({ ...inquiry, message: e.target.value })}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-hidden focus:border-blue-600 focus:ring-1 focus:ring-blue-500 resize-none font-sans"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 text-white rounded-full text-xs font-bold uppercase tracking-wider shadow-sm transition cursor-pointer"
              >
                Send Inquiry File
              </button>
            </form>
          )}
        </div>

        {/* Corporate office map visualization (beautifully designed mockup) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 text-white rounded-3xl p-6 space-y-4">
            <h4 className="text-base font-bold flex items-center gap-1.5 text-blue-400 font-display uppercase tracking-tight">
              <Clock className="h-5 w-5" /> Visit Guidelines
            </h4>
            <div className="space-y-3 text-xs text-slate-300 leading-relaxed font-sans">
              <p>
                <strong>Academic Framework:</strong> The office is located in Rabindra Bhaban (Room 312) which houses the Department of Banking and Insurance.
              </p>
              <p>
                <strong>Executive Panels Hours:</strong> Core officers are available during teaching intervals and tutoring sessions on Sundays and Tuesdays, 12:00 PM to 02:00 PM.
              </p>
            </div>
          </div>

          <div className="bg-slate-950 text-white p-6 rounded-3xl border border-slate-800 shadow-md space-y-4">
            <span className="text-[9px] uppercase font-mono tracking-widest text-blue-400 font-bold">RU Map Locator</span>
            <div className="border border-slate-800 h-40 bg-slate-900 rounded-2xl p-4 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute inset-0 bg-radial from-transparent to-black/30" />
              <div className="space-y-1 relative z-10">
                <p className="text-xs font-bold text-slate-100 flex items-center gap-1">
                  <MapPin className="text-blue-500 h-4 w-4" /> Rabindra Bhaban Building
                </p>
                <p className="text-[10px] text-slate-400">Rajshahi University Main Campus, East Gate Bypass Rd, 6205</p>
              </div>
              <div className="flex gap-2 relative z-10 font-mono">
                <span className="text-[9px] bg-slate-850 px-2 py-0.5 rounded text-slate-300 font-semibold">Lat: 24.369B</span>
                <span className="text-[9px] bg-slate-850 px-2 py-0.5 rounded text-slate-300 font-semibold">Lon: 88.636E</span>
              </div>
            </div>
            <p className="text-slate-400 text-[10px] uppercase font-mono font-bold tracking-wider text-center">Department of Banking & Insurance</p>
          </div>
        </div>
      </section>
    </div>
  );
}
