import React, { useState, useRef } from 'react';
import { ShieldAlert, BookOpen, HeartPulse, Scale, GraduationCap, ChevronRight, Upload, CheckCircle } from 'lucide-react';
import { SupportRequest } from '../types';

interface SupportCenterViewProps {
  onSubmitRequest: (request: Omit<SupportRequest, 'id' | 'status' | 'submittedAt'>, docName?: string) => void;
  recentRequests: SupportRequest[];
}

export default function SupportCenterView({ onSubmitRequest, recentRequests }: SupportCenterViewProps) {
  const [formData, setFormData] = useState({
    studentName: '',
    studentId: '',
    phone: '',
    email: '',
    supportType: 'educational' as SupportRequest['supportType'],
    description: '',
  });

  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const services = [
    { title: 'Educational Aid', desc: 'Semester fee waivers, textbook sponsorships, and one-on-one exam mentorship blocks.', icon: BookOpen, color: 'text-indigo-600 bg-indigo-50 border-indigo-100' },
    { title: 'Emergency Assistance', desc: 'Financial relief during health emergencies, family medical needs, or extreme weather distress.', icon: HeartPulse, color: 'text-rose-600 bg-rose-50 border-rose-100' },
    { title: 'Welfare Funds', desc: 'Monthly stipends or emergency crowd grants for students supporting high living constraints.', icon: GraduationCap, color: 'text-amber-600 bg-amber-50 border-amber-100' },
    { title: 'Rights & Legal Advice', desc: 'Confidential structural guidance regarding university rules, accommodation disputes, and legal resources.', icon: Scale, color: 'text-teal-600 bg-teal-50 border-teal-100' },
  ];

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setUploadedFile(e.dataTransfer.files[0].name);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFile(e.target.files[0].name);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.studentName || !formData.studentId || !formData.phone || !formData.email || !formData.description) {
      alert('Please fill out all the fields in the assistance application.');
      return;
    }

    onSubmitRequest({
      studentName: formData.studentName,
      studentId: formData.studentId,
      session: 'Session 2024-25', // Prefilled or session logic
      phone: formData.phone,
      email: formData.email,
      supportType: formData.supportType,
      description: formData.description,
    }, uploadedFile || undefined);

    setFormData({
      studentName: '',
      studentId: '',
      phone: '',
      email: '',
      supportType: 'educational',
      description: '',
    });
    setUploadedFile(null);
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
    }, 5000);
  };

  return (
    <div className="space-y-16 py-4">
      {/* Intro banner */}
      <section className="space-y-4 max-w-3xl">
        <span className="text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-full uppercase tracking-wider">
          Student Welfare & Assistance
        </span>
        <h2 className="text-4xl font-extrabold tracking-tight text-slate-1000">How Can RUBIF Support You?</h2>
        <p className="text-slate-600 text-sm leading-relaxed">
          No student should compromise their studies due to sudden health crises, tuition backlogs, or social hardship. Our committee maintains verified channels to assess your needs with absolute confidentiality, mobilizing emergency funds and corporate mentors promptly.
        </p>
      </section>

      {/* Grid of Support Services */}
      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((serv, index) => (
          <div key={index} className="bg-white border border-slate-100 p-6 rounded-2xl flex flex-col justify-between">
            <div className="space-y-4">
              <div className={`p-3 rounded-lg border w-fit ${serv.color}`}>
                <serv.icon className="h-5 w-5" />
              </div>
              <h4 className="text-base font-bold text-slate-900">{serv.title}</h4>
              <p className="text-slate-500 text-xs leading-relaxed">{serv.desc}</p>
            </div>
            <div className="pt-4 flex items-center gap-1 text-slate-400 text-xs font-semibold">
              Welfare Division Support <ChevronRight className="h-3.5 w-3.5" />
            </div>
          </div>
        ))}
      </section>

      {/* Form application & Side Info panel */}
      <section className="grid lg:grid-cols-3 gap-8">
        
        {/* Main form */}
        <div className="lg:col-span-2 bg-white border border-slate-100 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="text-2xl font-bold text-slate-900">Request Financial or Academic Support</h3>
            <p className="text-slate-500 text-xs">Fill out individual identifiers accurately so the auditing desk can verify your enrollment.</p>
          </div>

          {showSuccess && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 p-4 rounded-xl flex items-start gap-3">
              <CheckCircle className="text-emerald-500 h-5 w-5 shrink-0" />
              <div>
                <strong className="block font-bold text-sm">Submission Status: Received</strong>
                <span className="text-xs">Your request was logged. Login to the student dashboard anytime to check administrative feedback and approval stages.</span>
              </div>
            </div>
          )}

          <form onSubmit={handleFormSubmit} className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label htmlFor="studentName" className="text-xs font-bold text-slate-600 uppercase tracking-wider">Full Student Name</label>
                <input
                  id="studentName"
                  type="text"
                  placeholder="e.g. Zahid Hossain"
                  value={formData.studentName}
                  onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                  className="w-full px-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-indigo-600 transition"
                  required
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="studentId" className="text-xs font-bold text-slate-600 uppercase tracking-wider">Student ID Number</label>
                <input
                  id="studentId"
                  type="text"
                  placeholder="e.g. 21102931"
                  value={formData.studentId}
                  onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                  className="w-full px-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-indigo-600 transition"
                  required
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label htmlFor="phone" className="text-xs font-bold text-slate-600 uppercase tracking-wider">Active Phone Number</label>
                <input
                  id="phone"
                  type="tel"
                  placeholder="e.g. 01712345678"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-indigo-600 transition"
                  required
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="email" className="text-xs font-bold text-slate-600 uppercase tracking-wider">Academic Email Address</label>
                <input
                  id="email"
                  type="email"
                  placeholder="e.g. zahid.ru@gmail.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-indigo-600 transition"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label htmlFor="supportType" className="text-xs font-bold text-slate-600 uppercase tracking-wider">Type of Support Required</label>
              <select
                id="supportType"
                value={formData.supportType}
                onChange={(e) => setFormData({ ...formData, supportType: e.target.value as SupportRequest['supportType'] })}
                className="w-full px-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-indigo-600 transition"
              >
                <option value="educational">Educational Support (Tuition aid, study materials)</option>
                <option value="emergency">Emergency Support (Medical clinic costs, sudden crisis)</option>
                <option value="financial">Financial Assistance (Welfare grants, crowdfunding support)</option>
                <option value="legal">Legal & Accommodation Rights (Referral, campus regulations)</option>
                <option value="mentorship">Executive Mentorship (Career placement prep)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label htmlFor="description" className="text-xs font-bold text-slate-600 uppercase tracking-wider">Describe Your Request</label>
              <textarea
                id="description"
                rows={4}
                placeholder="Write a brief explanation of what you need. Mention key sums requested (if financial) or emergency circumstances. This info remains confidential and is reviewed only by authorized executive audit panels."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-hidden focus:border-indigo-600 transition resize-none"
                required
              />
            </div>

            {/* Drag & Drop File Upload */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-600 uppercase tracking-wider block">Submit Supporting Documentation</span>
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition ${
                  isDragOver ? 'border-indigo-600 bg-indigo-50/50' : 'border-slate-200 hover:border-indigo-400 bg-slate-50'
                }`}
              >
                <input
                  type="file"
                  id="supportingDoc"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  className="hidden"
                />
                <Upload className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                {uploadedFile ? (
                  <div className="text-sm font-semibold text-indigo-700">
                    Selected file: <span className="underline">{uploadedFile}</span>
                  </div>
                ) : (
                  <div className="space-y-1">
                    <p className="text-sm text-slate-700"><span className="font-bold text-indigo-600">Click to upload</span> or drag and drop</p>
                    <p className="text-xs text-slate-400">PDF, JPG, PNG or DOC (Max 5MB)</p>
                  </div>
                )}
              </div>
            </div>

            <button
              type="submit"
              className="w-full text-center py-3 text-sm font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-md transition cursor-pointer"
            >
              Submit Assistance Request
            </button>
          </form>
        </div>

        {/* Side guidelines */}
        <div className="space-y-6">
          <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-sm space-y-4">
            <h4 className="text-base font-bold flex items-center gap-2 text-rose-400">
              <ShieldAlert className="h-5 w-5 shrink-0" /> Urgent Disclaimers
            </h4>
            <div className="space-y-3 text-xs text-slate-300 leading-relaxed">
              <p>
                <strong>Confidential Evaluation:</strong> All submitted details are audited strictly under student records guidelines. Your personal data is never shared with third parties or published publicly.
              </p>
              <p>
                <strong>Supporting Receipts:</strong> Upload medical slips, college bills, or credit slips when possible, to fast-track verification.
              </p>
              <p>
                <strong>Process Timeline:</strong> Average review periods range from 24 to 72 hours. In critical situations, contact the chief coordinator of your batch directly.
              </p>
            </div>
          </div>

          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xs space-y-4">
            <h4 className="text-base font-bold text-slate-900">Recent Applications Status</h4>
            {recentRequests && recentRequests.length > 0 ? (
              <div className="space-y-3">
                {recentRequests.slice(0, 3).map((req, i) => (
                  <div key={i} className="text-xs p-3.5 bg-slate-50 rounded-xl border border-slate-150 space-y-2">
                    <div className="flex justify-between font-semibold">
                      <span className="text-slate-800 capitalize">{req.supportType} Assistance</span>
                      <span className={`px-2 py-0.5 rounded text-[10px] uppercase ${
                        req.status === 'approved' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                        req.status === 'pending' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                        'bg-rose-50 text-rose-700 border border-rose-100'
                      }`}>
                        {req.status}
                      </span>
                    </div>
                    <p className="text-slate-500 font-mono text-[10px]">Recipient ID: **{req.studentId.slice(-4)}</p>
                    <p className="text-slate-400 text-[10px]">Submitted {req.submittedAt}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-500">No recent open requests registered inside your current view.</p>
            )}
          </div>
        </div>

      </section>
    </div>
  );
}
