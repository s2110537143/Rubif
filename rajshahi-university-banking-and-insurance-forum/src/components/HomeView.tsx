import React from 'react';
import { ArrowRight, ShieldAlert, Award, FileText, HeartHandshake, Users, Calendar, Banknote } from 'lucide-react';
import { ForumEvent, DonationCampaign, Notice } from '../types';

interface HomeViewProps {
  onNavigate: (tab: string) => void;
  upcomingEvents: ForumEvent[];
  activeCampaigns: DonationCampaign[];
  notices: Notice[];
}

export default function HomeView({ onNavigate, upcomingEvents, activeCampaigns, notices }: HomeViewProps) {
  const stats = [
    { label: 'Students Assisted', value: '350+', icon: HeartHandshake, color: 'text-blue-600 bg-blue-50/50 border-blue-200' },
    { label: 'Active Volunteers', value: '80+', icon: Users, color: 'text-slate-700 bg-slate-50 border-slate-200' },
    { label: 'Welfare Allocated', value: '৳480K+', icon: Banknote, color: 'text-blue-600 bg-blue-50/50 border-blue-200' },
    { label: 'Professional Events', value: '25+', icon: Calendar, color: 'text-slate-700 bg-slate-50 border-slate-200' },
  ];

  const latestNotice = notices && notices.length > 0 ? notices[0] : null;

  return (
    <div className="space-y-16 py-4">
      {/* Dynamic News / Notice Ticker */}
      {latestNotice && (
        <div className="bg-red-50 border border-red-200 p-4 rounded-2xl shadow-xs flex items-center justify-between animate-pulse">
          <div className="flex items-center space-x-3">
            <ShieldAlert className="text-red-600 h-5 w-5 shrink-0" />
            <div>
              <span className="font-mono text-[10px] font-bold uppercase bg-red-100 text-red-800 px-2 py-0.5 rounded mr-2">IMPORTANT NOTICE</span>
              <span className="text-sm font-bold text-red-950">{latestNotice.title}</span>
            </div>
          </div>
          <button 
            type="button"
            onClick={() => onNavigate('dashboard')} 
            className="text-xs text-red-700 hover:text-red-950 underline font-extrabold flex items-center gap-1 cursor-pointer whitespace-nowrap ml-2"
          >
            Read Noticeboard <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Hero Section styled with Bold Typography theme layout */}
      <section className="relative overflow-hidden bg-white border border-slate-200 rounded-3xl p-8 md:p-14 shadow-sm flex flex-col lg:flex-row gap-10 items-stretch font-sans text-slate-900">
        <div className="lg:w-3/5 space-y-6 flex flex-col justify-center">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
            Established at Rajshahi University
          </p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter leading-[1.05] text-slate-950">
            EMPOWERING<br />LEADERS IN<br /><span className="text-blue-600">FINANCE.</span>
          </h1>
          <p className="text-sm md:text-base text-slate-600 max-w-lg leading-relaxed font-medium">
            Official platform for academic enrichment, mutual student welfare aids, emergency relief programs, and professional career transitions in Banking and Insurance.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('membership')}
              className="px-6 py-3 text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white rounded-full uppercase tracking-wider transition duration-155 shadow-sm cursor-pointer"
            >
              Become a Member
            </button>
            <button
              type="button"
              onClick={() => onNavigate('support')}
              className="px-6 py-3 text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-900 rounded-full uppercase tracking-wider border border-slate-200 transition duration-155 cursor-pointer"
            >
              Request Support
            </button>
          </div>
        </div>

        {/* Right column mirroring the exact Welfare progress card from Design HTML */}
        <div className="lg:w-2/5 flex flex-col justify-between bg-slate-900 text-white rounded-2xl p-8 relative overflow-hidden shadow-md">
          <div className="relative z-10 space-y-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Student Welfare Fund</p>
              <p className="text-5xl font-light tracking-tight mt-1 text-white">৳452,500</p>
            </div>
            
            <div className="space-y-2">
              <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden">
                <div className="bg-blue-500 h-full w-3/4 rounded-full"></div>
              </div>
              <div className="flex justify-between text-[11px] text-slate-400 font-bold uppercase font-mono">
                <span>Active Core Reserve Cap</span>
                <span>75% Achieved</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs font-bold uppercase pt-2">
              <div>
                <p className="text-slate-500 tracking-wider text-[10px]">Students Helped</p>
                <p className="text-lg text-white font-extrabold font-display">142+</p>
              </div>
              <div>
                <p className="text-slate-500 tracking-wider text-[10px]">Active Campaigns</p>
                <p className="text-lg text-white font-extrabold font-display">04</p>
              </div>
            </div>
          </div>
          {/* Circular vector decoration */}
          <div className="absolute -bottom-10 -right-10 w-48 h-48 border-[16px] border-blue-500/20 rounded-full shrink-0"></div>
        </div>
      </section>

      {/* Welfare Impact / Statistics */}
      <section className="space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-950">Our Footprint at a Glance</h2>
          <p className="text-slate-600 text-xs font-medium">
            Maintaining absolute structural auditability, helping finance specialists thrive through sudden medical, semester tuition, or family emergencies.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((item, idx) => (
            <div key={idx} className="bg-white border border-slate-200 p-6 rounded-2xl shadow-xs hover:shadow-sm transition flex flex-col items-center text-center">
              <div className={`p-3 rounded-xl border ${item.color} mb-4`}>
                <item.icon className="h-5 w-5" />
              </div>
              <span className="text-3xl font-extrabold text-slate-950 tracking-tight">{item.value}</span>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-2">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Student Support Desk (Extracted arrangement from original design HTML) */}
      <section className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm grid md:grid-cols-3 gap-8 items-center">
        <div className="md:col-span-1 space-y-3">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] uppercase font-bold tracking-widest text-blue-600 bg-blue-50 border border-blue-100 rounded-md px-2 py-0.5">STATUS: FAST DISPATCH</span>
          </div>
          <h3 className="text-2xl font-extrabold text-slate-950 font-display">Student Support Desk</h3>
          <p className="text-slate-500 text-xs leading-relaxed font-medium">
            Immediate assistance programs categorized by situation. Requests are processed in under 24 hours.
          </p>
        </div>
        <div className="md:col-span-2 grid sm:grid-cols-2 gap-4">
          <div className="p-5 border border-slate-200 bg-slate-50 rounded-2xl flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold uppercase text-slate-400 mb-1">Educational Aid</p>
              <p className="text-sm font-bold text-slate-900">Tuition & Scholarship reliefs for final exams & registration</p>
            </div>
            <button 
              type="button" 
              onClick={() => onNavigate('support')}
              className="text-xs text-blue-600 hover:text-blue-800 font-bold flex items-center gap-1 mt-4 hover:underline text-left"
            >
              Submit Aid Request <ArrowRight className="h-3 w-3" />
            </button>
          </div>
          <div className="p-5 border border-slate-200 bg-slate-50 rounded-2xl flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold uppercase text-slate-400 mb-1">Emergency Help</p>
              <p className="text-sm font-bold text-slate-900">Urgent Medical care grant allocations or emergency crisis funds</p>
            </div>
            <button 
              type="button" 
              onClick={() => onNavigate('support')}
              className="text-xs text-blue-600 hover:text-blue-800 font-bold flex items-center gap-1 mt-4 hover:underline text-left"
            >
              Request Emergency Help <ArrowRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      </section>

      {/* Dynamic Twin Cards (Active Campaign & Upcoming Seminar) */}
      <section className="grid md:grid-cols-2 gap-8">
        {/* Welfare Campaigns highlight */}
        <div className="bg-white border border-slate-200 rounded-3xl p-8 flex flex-col justify-between shadow-xs">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-blue-600 bg-blue-50 border border-blue-100 px-2.5 py-1 rounded-full uppercase tracking-wider">
                Welfare Spotlight
              </span>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Current Campaign</span>
            </div>
            {activeCampaigns.length > 0 ? (
              <div className="mt-6 space-y-4">
                <h3 className="text-xl font-bold text-slate-950 font-display">{activeCampaigns[0].title}</h3>
                <p className="text-slate-600 text-xs font-medium leading-relaxed line-clamp-3">
                  {activeCampaigns[0].description}
                </p>
                
                {/* Progress bar info */}
                <div className="space-y-2 pt-2">
                  <div className="flex justify-between text-xs font-bold font-mono">
                    <span className="text-slate-600">Funded: ৳{activeCampaigns[0].raisedAmount.toLocaleString()}</span>
                    <span className="text-blue-600">{Math.round((activeCampaigns[0].raisedAmount / activeCampaigns[0].targetAmount) * 100)}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200/50">
                    <div 
                      className="h-full bg-blue-600 rounded-full transition-all duration-300" 
                      style={{ width: `${(activeCampaigns[0].raisedAmount / activeCampaigns[0].targetAmount) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-slate-500 text-sm mt-6">All active emergency programs successfully funded.</p>
            )}
          </div>
          <div className="pt-6 border-t border-slate-100 flex items-center justify-between mt-6">
            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Total transparency guarantee</div>
            <button
              type="button"
              onClick={() => onNavigate('welfare')}
              className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1 group cursor-pointer uppercase tracking-wider"
            >
              Donate Now <ArrowRight className="h-4 w-4 transform group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Seminars & Events priority */}
        <div className="bg-white border border-slate-200 rounded-3xl p-8 flex flex-col justify-between shadow-xs">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-700 bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-full uppercase tracking-wider">
                Upcoming Academic Activity
              </span>
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Join Us</span>
            </div>
            {upcomingEvents.length > 0 ? (
              <div className="mt-6 flex gap-4">
                <div className="shrink-0 w-14 h-14 bg-blue-50 border border-blue-100 rounded-2xl flex flex-col items-center justify-center text-blue-600 shadow-xs">
                  <span className="text-lg font-black font-display leading-none">
                    {upcomingEvents[0].date ? upcomingEvents[0].date.split('-')[2] || 'RU' : 'RU'}
                  </span>
                  <span className="text-[9px] font-extrabold uppercase tracking-wider leading-none mt-1">
                    {upcomingEvents[0].date ? new Date(upcomingEvents[0].date).toLocaleString('default', { month: 'short' }).toUpperCase() : 'OCT'}
                  </span>
                </div>
                <div className="space-y-1.5 flex-1">
                  <h3 className="text-base font-bold text-slate-950 font-display leading-tight">{upcomingEvents[0].title}</h3>
                  <p className="text-slate-600 text-xs font-medium line-clamp-2 leading-relaxed">{upcomingEvents[0].description}</p>
                  <div className="pt-1 text-[11px] text-slate-500 font-mono flex flex-wrap gap-x-4">
                    <span><strong>Room:</strong> {upcomingEvents[0].location}</span>
                    <span><strong>At:</strong> {upcomingEvents[0].time}</span>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-slate-500 text-sm mt-6">No scheduled event for the week. Announcements coming soon.</p>
            )}
          </div>
          <div className="pt-6 border-t border-slate-100 flex items-center justify-between mt-6">
            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Free admission for all finance students</div>
            <button
              type="button"
              onClick={() => onNavigate('events')}
              className="text-xs font-bold text-slate-900 hover:text-blue-600 flex items-center gap-1 group cursor-pointer uppercase tracking-wider"
            >
              All Events <ArrowRight className="h-4 w-4 transform group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Primary Message / Introducing the Department Vision */}
      <section className="bg-slate-900 text-white rounded-3xl p-8 md:p-12 shadow-md space-y-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="flex flex-col md:flex-row gap-8 items-stretch relative z-10">
          <div className="md:w-1/3 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-slate-800 pb-6 md:pb-0 md:pr-8">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 p-0.5 flex items-center justify-center shadow-md">
              <span className="text-white text-3xl font-black tracking-tighter select-none font-display">RUBIF</span>
            </div>
            <h4 className="text-base font-extrabold text-white mt-4 text-center">RUBIF Forum Council</h4>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest text-center mt-1">Rajshahi University</p>
            <div className="mt-4 flex items-center gap-1.5 bg-slate-800 border border-slate-705 text-slate-300 text-[10px] uppercase tracking-wider py-1 px-3 rounded-full font-bold">
              <Award className="h-3.5 w-3.5 text-blue-400" /> Established 2013
            </div>
          </div>
          <div className="md:w-2/3 space-y-5 flex flex-col justify-center">
            <h3 className="text-2xl font-extrabold text-white font-display">Welcome to Rajshahi University Banking & Insurance Forum</h3>
            <p className="text-slate-350 text-xs font-medium leading-relaxed">
              The Rajshahi University Banking and Insurance Forum (RUBIF) is a non-political student organization established under the faculty guidelines of the Department of Banking and Insurance. The forum functions as a unified supportive chassis aiding student cohorts throughout their academic cycle.
            </p>
            <p className="text-slate-350 text-xs font-medium leading-relaxed">
              We focus heavily on academic empowerment via shared reference files, sudden microfinance support to navigate semester tuition, medical aid networks, and intensive career support sessions through alumni mock boards.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <button 
                type="button"
                onClick={() => onNavigate('about')} 
                className="text-xs font-bold text-blue-400 hover:text-blue-300 uppercase tracking-widest flex items-center gap-1.5"
              >
                Learn More About Vision & Mission <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Decorative Ticker Footer as requested by design HTML */}
      <footer className="h-12 bg-blue-600 text-white flex items-center overflow-hidden shrink-0 whitespace-nowrap rounded-2xl shadow-sm">
        <div className="flex gap-10 px-6 items-center animate-none w-full justify-between">
          <span className="text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 shrink-0 bg-blue-700/80 px-2.5 py-1 rounded-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
            ● LATEST UPDATES
          </span>
          <div className="flex gap-8 text-xs font-bold tracking-tight text-white overflow-hidden uppercase truncate">
            <span className="shrink-0">RUBIF expands internship partner networks to 12 national banks</span>
            <span className="text-blue-200 shrink-0">•</span>
            <span className="shrink-0">New academic references uploaded for Monetary Economics</span>
            <span className="text-blue-200 shrink-0">•</span>
            <span className="shrink-0">Financial literacy workshop scheduled for first-year intake</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

