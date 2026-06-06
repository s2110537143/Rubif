import React, { useState } from 'react';
import { ShieldCheck, BookOpen, UserPlus, Brain, Star, CheckCircle } from 'lucide-react';
import { Member } from '../types';

interface MembershipViewProps {
  onSubmitApplication: (app: Omit<Member, 'id' | 'status' | 'joinedAt'>) => void;
}

export default function MembershipView({ onSubmitApplication }: MembershipViewProps) {
  const [formData, setFormData] = useState({
    name: '',
    studentId: '',
    session: '2023-24',
    email: '',
    phone: '',
    interestArea: 'Investment Banking & Corporate Finance',
  });

  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const benefits = [
    { title: 'Global Alumni Networks', desc: 'Secure direct mentors settled in Bangladesh Central Bank, MetLife, IDLC, and HSBC.', icon: ShieldCheck, color: 'text-indigo-600 bg-indigo-50 border-indigo-100' },
    { title: 'Dynamic Certifications', desc: 'Participate in premium, certified risk underwriting and quantitative modeling workshops.', icon: Brain, color: 'text-rose-600 bg-rose-50 border-rose-100' },
    { title: 'Leadership Experience', desc: 'Manage operations, coordinate massive case competitions, and coordinate rescue-disbursement projects.', icon: Star, color: 'text-amber-600 bg-amber-50 border-amber-100' },
    { title: 'Community Welbeing', desc: 'Gain community volunteering points by reviewing student applications and leading transparent welfare initiatives.', icon: BookOpen, color: 'text-teal-600 bg-teal-50 border-teal-100' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.studentId || !formData.email || !formData.phone) {
      alert('Please fill out all registration fields correctly.');
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      onSubmitApplication({
        name: formData.name,
        studentId: formData.studentId,
        session: formData.session,
        email: formData.email,
        phone: formData.phone,
        interestArea: formData.interestArea,
      });
      setSubmitting(false);
      setSuccess(true);
      setFormData({
        name: '',
        studentId: '',
        session: '2023-24',
        email: '',
        phone: '',
        interestArea: 'Investment Banking & Corporate Finance',
      });
    }, 1500);
  };

  return (
    <div className="space-y-16 py-4">
      {/* Intro section */}
      <section className="space-y-4 max-w-2xl">
        <span className="text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-full uppercase tracking-wider">
          Student Registration Protocol
        </span>
        <h2 className="text-4xl font-extrabold tracking-tight text-slate-1000">Join the RUBIF Student Forum</h2>
        <p className="text-slate-600 text-sm leading-relaxed">
          Membership at Rajshahi University Banking and Insurance Forum (RUBIF) is open to all students of the Department of Banking and Insurance. Build a robust, highly competitive portfolio, lead high-impact welfare projects, and stand out in the finance market.
        </p>
      </section>

      {/* Grid of Benefits */}
      <section className="space-y-6">
        <h3 className="text-2xl font-bold text-slate-900">Why Apply for Membership?</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((ben, idx) => (
            <div key={idx} className="bg-white border border-slate-100 p-6 rounded-2xl flex flex-col justify-between hover:shadow-md transition">
              <div className="space-y-4">
                <div className={`p-3 rounded-lg border w-fit ${ben.color}`}>
                  <ben.icon className="h-5 w-5" />
                </div>
                <h4 className="text-base font-bold text-slate-900">{ben.title}</h4>
                <p className="text-slate-500 text-xs leading-relaxed">{ben.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Two column Form and Rules */}
      <section className="grid lg:grid-cols-5 gap-8 items-start">
        {/* Form container */}
        <div className="lg:col-span-3 bg-white border border-slate-100 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="text-2xl font-bold text-slate-900">New Membership Form</h3>
            <p className="text-slate-500 text-xs">Verify your academic profile to authorize instant membership approval procedures.</p>
          </div>

          {success ? (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-950 p-6 rounded-2xl space-y-3">
              <CheckCircle className="h-10 w-10 text-emerald-500" />
              <div className="space-y-1">
                <h4 className="font-bold text-base">Application Successfully Submitted!</h4>
                <p className="text-xs text-slate-600">
                  Your registration is in our pending audit queue. Once verified by the executive general secretary under student records, you will be added to the registry and gain full member dashboard controls.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSuccess(false)}
                className="px-4 py-1.5 text-xs font-semibold bg-white border border-slate-200 text-slate-800 rounded-md hover:bg-slate-50 cursor-pointer"
              >
                Apply Another Profile
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label htmlFor="memName" className="text-xs font-bold text-slate-600 uppercase tracking-wider block">Student Full Name</label>
                  <input
                    id="memName"
                    type="text"
                    placeholder="e.g. Ariful Islam"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-indigo-600 transition"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="memId" className="text-xs font-bold text-slate-600 uppercase tracking-wider block">Student ID Number</label>
                  <input
                    id="memId"
                    type="text"
                    placeholder="e.g. 21102931"
                    value={formData.studentId}
                    onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                    className="w-full px-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-indigo-600 transition"
                    required
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-6">
                <div className="space-y-1 sm:col-span-1">
                  <label htmlFor="memSession" className="text-xs font-bold text-slate-600 uppercase tracking-wider block">Session</label>
                  <select
                    id="memSession"
                    value={formData.session}
                    onChange={(e) => setFormData({ ...formData, session: e.target.value })}
                    className="w-full px-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-indigo-600 transition animate-none"
                  >
                    <option value="2024-25">2024-25 (1st Year)</option>
                    <option value="2023-24">2023-24 (2nd Year)</option>
                    <option value="2022-23">2022-23 (3rd Year)</option>
                    <option value="2021-22">2021-22 (4th Year)</option>
                    <option value="2020-21">2020-21 (Master's)</option>
                  </select>
                </div>

                <div className="space-y-1 sm:col-span-2">
                  <label htmlFor="memEmail" className="text-xs font-bold text-slate-600 uppercase tracking-wider block">Email Address</label>
                  <input
                    id="memEmail"
                    type="email"
                    placeholder="e.g. arif.ru@gmail.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-indigo-600 transition"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="memPhone" className="text-xs font-bold text-slate-600 uppercase tracking-wider block">Phone Number</label>
                <input
                  id="memPhone"
                  type="tel"
                  placeholder="e.g. 01712345678"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-indigo-600 transition"
                  required
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="memInterest" className="text-xs font-bold text-slate-600 uppercase tracking-wider block">Special Interest Area</label>
                <select
                  id="memInterest"
                  value={formData.interestArea}
                  onChange={(e) => setFormData({ ...formData, interestArea: e.target.value })}
                  className="w-full px-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-indigo-600 transition"
                >
                  <option value="Investment Banking & Corporate Finance">Investment Banking & Corporate Finance</option>
                  <option value="Risk Assessment & Insurance Underwriting">Risk Assessment & Insurance Underwriting</option>
                  <option value="Social Outreach, Charity & Welfare Management">Social Outreach, Charity & Welfare Management</option>
                  <option value="Fintech Solutions & Database Administration">Fintech Solutions & Database Administration</option>
                  <option value="Event Coordination & Corporate Relations">Event Coordination & Corporate Relations</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full text-center py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-bold shadow-md transition cursor-pointer"
                disabled={submitting}
              >
                {submitting ? 'Auditing details...' : 'Submit Enrollment Profile'}
              </button>
            </form>
          )}
        </div>

        {/* Member rules panel */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-xs space-y-4">
            <h4 className="text-base font-bold flex items-center gap-2 text-indigo-400">
              <UserPlus className="h-5 w-5" /> Regulations & Conducts
            </h4>
            <div className="space-y-3 text-xs text-slate-300 leading-relaxed font-sans">
              <p>
                <strong>Academic Enrollment:</strong> Applicants must be actively enrolled students in the Department of Banking and Insurance of Rajshahi University.
              </p>
              <p>
                <strong>Non-Political Mandate:</strong> The forum functions entirely as a collaborative welfare, academic and career platform. Involving external political propaganda or unauthorized lobbying inside forum platforms leads to immediate suspension.
              </p>
              <p>
                <strong>Audit Compliance:</strong> Members are expected to support volunteer welfare groups and transparency reviews whenever sudden student disaster initiatives are launched.
              </p>
            </div>
          </div>

          <div className="bg-teal-50 border border-teal-100 rounded-2xl p-5 text-xs text-teal-900 space-y-2">
            <span className="font-bold block text-sm">Need Volunteer Credits?</span>
            <p className="leading-relaxed">
              If you have experience in emergency logistics, medical aid facilitation, or social media management, please highlight this in your contact inquiries. Top performing members get recommendations and priority corporate interview slots.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
