import React, { useState } from 'react';
import { initialCommittee } from '../data';
import { Mail, Compass, Award, Heart, ShieldCheck, HelpCircle } from 'lucide-react';
import { ExecCommitteeMember } from '../types';

export default function AboutView() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'advisory' | 'executive' | 'coordinators'>('all');
  const [selectedMember, setSelectedMember] = useState<ExecCommitteeMember | null>(null);

  const filteredCommittee = selectedCategory === 'all' 
    ? initialCommittee 
    : initialCommittee.filter(m => m.category === selectedCategory);

  const values = [
    { title: 'Integrity', desc: 'Sustaining total ethical standards in fund management, student allocations, and organizational decisions.', icon: ShieldCheck, bg: 'bg-blue-50 text-blue-600 border-blue-100' },
    { title: 'Service', desc: 'Committing to immediate, transparent action when students encounter academic or family health crises.', icon: Heart, bg: 'bg-slate-50 text-slate-800 border-slate-205' },
    { title: 'Professionalism', desc: 'Ensuring student workshops, competitions, and alumni engagements align with peak industry practices.', icon: Award, bg: 'bg-blue-50 text-blue-600 border-blue-105' },
    { title: 'Inclusiveness', desc: 'Creating an open growth environment for all students irrespective of session, background, or social tier.', icon: Compass, bg: 'bg-slate-50 text-slate-800 border-slate-205' },
  ];

  return (
    <div className="space-y-16 py-4">
      {/* Intro section */}
      <section className="space-y-6 text-center max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 leading-none">About RUBIF Forum</h2>
        <p className="text-sm md:text-base text-slate-600 leading-relaxed font-medium">
          The Rajshahi University Banking and Insurance Forum is the academic and humanitarian heartbeat of the Department of Banking and Insurance. Established to serve our student cohort, we function as a non-political platform facilitating academic tutoring, welfare support, and direct links to financial executives.
        </p>
      </section>

      {/* Vision & Mission bento grid */}
      <section className="grid md:grid-cols-2 gap-8">
        <div className="bg-slate-900 text-white rounded-3xl p-8 relative overflow-hidden shadow-md">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl" />
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <span className="p-2 rounded-xl bg-white/10 text-blue-400">
              <Compass className="h-5 w-5" />
            </span>
            Our Strategic Vision
          </h3>
          <p className="text-slate-300 text-xs md:text-sm leading-relaxed font-sans">
            To build a supportive, intellectually vibrant, and professionally skilled student community in the fields of banking, insurance, and financial technologies, establishing Rajshahi University as the nation’s primary sourcing hub for banking and underwriting talent.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-xs">
          <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <span className="p-2 rounded-xl bg-blue-50 text-blue-600">
              <Award className="h-5 w-5" />
            </span>
            Our Mission Goals
          </h3>
          <ul className="space-y-3 text-slate-600 text-xs md:text-sm list-disc pl-5 font-medium">
            <li>Direct interest-free microfinance support during sudden semester challenges.</li>
            <li>Promoting modern micro-insurance awareness and fintech development.</li>
            <li>Organizing annual banking simulations, legal advocacy, and actuarial talks.</li>
            <li>Enabling leadership positions through volunteer groups across subcommittees.</li>
          </ul>
        </div>
      </section>

      {/* Core Values */}
      <section className="space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <h3 className="text-2xl font-extrabold tracking-tight text-slate-950 uppercase">Our Operational Pillars</h3>
          <p className="text-slate-600 text-xs">Guidelines driving our administration, welfare approvals, and stakeholder communications</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((val, idx) => (
            <div key={idx} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs hover:shadow-sm transition">
              <div className={`p-2.5 rounded-xl border w-fit ${val.bg} mb-4`}>
                <val.icon className="h-4.5 w-4.5" />
              </div>
              <h4 className="text-base font-extrabold text-slate-900 mb-2 uppercase tracking-tight">{val.title}</h4>
              <p className="text-slate-500 text-xs leading-relaxed font-sans">{val.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Executive Committee Directory */}
      <section className="space-y-8" id="committee">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <h3 className="text-3xl font-extrabold text-slate-950 uppercase tracking-tight">Committee & Mentors Council</h3>
            <p className="text-blue-600 text-xs font-bold uppercase tracking-widest">Session 2026-2027</p>
          </div>
          
          {/* Category Filter tabs */}
          <div className="inline-flex bg-slate-100 p-1 rounded-full border border-slate-200">
            {(['all', 'advisory', 'executive', 'coordinators'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 text-[10px] font-extrabold rounded-full uppercase tracking-wider transition cursor-pointer ${
                  selectedCategory === cat 
                    ? 'bg-slate-900 text-white shadow-xs' 
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Committee list grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredCommittee.map((member) => (
            <div 
              key={member.id} 
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-sm transition-all flex flex-col group"
            >
              <div className={`h-36 bg-gradient-to-br ${member.imagePlaceholderColor} flex items-center justify-center relative`}>
                <span className="text-white/40 text-4xl font-black font-mono select-none">
                  {member.name.split(' ').map(n => n[0]).join('').substring(0, 3)}
                </span>
                <span className="absolute bottom-3 right-3 text-[9px] font-bold text-white/95 bg-black/35 px-2 py-0.5 rounded-sm uppercase tracking-widest font-mono">
                  {member.category}
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h4 className="text-base font-extrabold text-slate-900 group-hover:text-blue-600 transition tracking-tight">{member.name}</h4>
                  <p className="text-xs text-slate-500 font-bold uppercase mt-1 tracking-wider">{member.position}</p>
                </div>
                
                <div className="space-y-3 pt-2">
                  <p className="text-slate-600 text-xs font-sans line-clamp-2 leading-relaxed">{member.bio}</p>
                  <div className="flex items-center gap-1.5 text-slate-500 hover:text-slate-900 text-xs font-semibold">
                    <Mail className="h-3.5 w-3.5" />
                    <span className="truncate">{member.email}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedMember(member)}
                  className="w-full text-center py-2 text-xs font-bold text-blue-600 bg-blue-50 rounded-full hover:bg-blue-100 transition mt-2 cursor-pointer uppercase tracking-wider"
                >
                  View Profile &rarr;
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Member Profile Modal Popup */}
      {selectedMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
            <div className={`h-40 bg-gradient-to-br ${selectedMember.imagePlaceholderColor} p-6 flex flex-col justify-between text-white relative`}>
              <button 
                type="button"
                onClick={() => setSelectedMember(null)}
                className="absolute top-4 right-4 bg-black/25 text-white hover:bg-black/50 p-2 rounded-full cursor-pointer h-8 w-8 flex items-center justify-center font-bold text-sm"
              >
                &times;
              </button>
              <span className="text-white/30 text-5xl font-black font-mono select-none">
                {selectedMember.name.split(' ').map(n => n[0]).join('').substring(0, 3)}
              </span>
              <div>
                <span className="text-[10px] font-bold bg-white/20 px-2 py-0.5 rounded-sm uppercase tracking-widest font-mono">
                  {selectedMember.category} panel
                </span>
              </div>
            </div>
            
            <div className="p-6 space-y-4">
              <div>
                <h4 className="text-xl font-extrabold text-slate-950 uppercase tracking-tight">{selectedMember.name}</h4>
                <p className="text-xs text-blue-600 font-extrabold uppercase mt-1 tracking-wider">{selectedMember.position}</p>
              </div>
              
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Biography</p>
                <p className="text-slate-600 text-xs leading-relaxed font-sans">{selectedMember.bio}</p>
              </div>

              <div className="pt-2 border-t border-slate-150">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Official Contact</span>
                <div className="flex items-center gap-2 mt-1 text-slate-800 text-xs font-semibold hover:underline cursor-pointer">
                  <Mail className="h-4 w-4 text-slate-400" />
                  <a href={`mailto:${selectedMember.email}`}>{selectedMember.email}</a>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                className="w-full py-2.5 text-xs font-bold bg-slate-900 text-white rounded-full hover:bg-slate-800 transition mt-4 cursor-pointer uppercase tracking-wider"
              >
                Close Profile
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
