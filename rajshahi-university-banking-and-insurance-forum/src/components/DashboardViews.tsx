import React, { useState } from 'react';
import { 
  Users, HeartHandshake, Eye, Calendar, Sparkles, BookOpen, 
  UserCheck, ClipboardList, CheckCircle, XCircle, Bell, PlusCircle, AlertCircle
} from 'lucide-react';
import { 
  SupportRequest, Member, Donation, DonationCampaign, Notice, ForumEvent, UserSession 
} from '../types';

interface DashboardViewsProps {
  session: UserSession;
  onLogout: () => void;
  // State elements
  requests: SupportRequest[];
  members: Member[];
  donations: Donation[];
  campaigns: DonationCampaign[];
  notices: Notice[];
  events: ForumEvent[];
  // Handlers for Admin actions
  onApproveRequest: (id: string) => void;
  onRejectRequest: (id: string) => void;
  onApproveMember: (id: string) => void;
  onRejectMember: (id: string) => void;
  onCreateEvent: (ev: ForumEvent) => void;
  onCreateNotice: (not: Notice) => void;
}

export default function DashboardViews({
  session,
  onLogout,
  requests,
  members,
  donations,
  campaigns,
  notices,
  events,
  onApproveRequest,
  onRejectRequest,
  onApproveMember,
  onRejectMember,
  onCreateEvent,
  onCreateNotice
}: DashboardViewsProps) {
  
  // Dashboard view toggle or sub-tabs
  const [adminTab, setAdminTab] = useState<'requests' | 'members' | 'add_event' | 'donations' | 'add_notice'>('requests');
  const [memberTab, setMemberTab] = useState<'status' | 'notices' | 'account'>('status');

  // Event creation form state
  const [eventForm, setEventForm] = useState({
    title: '',
    date: '',
    time: '',
    location: '',
    description: '',
    type: 'seminar' as ForumEvent['type'],
  });

  // Notice creation form state
  const [noticeForm, setNoticeForm] = useState({
    title: '',
    content: '',
    isImportant: false
  });

  const handleCreateEventSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventForm.title || !eventForm.date || !eventForm.location || !eventForm.description) {
      alert('Please fill out all event fields.');
      return;
    }
    onCreateEvent({
      id: `e_${Date.now()}`,
      title: eventForm.title,
      date: eventForm.date,
      time: eventForm.time || '10:00 AM - 01:00 PM',
      location: eventForm.location,
      description: eventForm.description,
      type: eventForm.type,
      status: 'upcoming',
      imagePlaceholderColor: 'from-slate-900 to-indigo-950'
    });
    setEventForm({
      title: '',
      date: '',
      time: '',
      location: '',
      description: '',
      type: 'seminar'
    });
    alert('Event published successfully!');
  };

  const handleCreateNoticeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noticeForm.title || !noticeForm.content) {
      alert('Please fill out notice titles and content fields.');
      return;
    }
    onCreateNotice({
      id: `n_${Date.now()}`,
      title: noticeForm.title,
      content: noticeForm.content,
      date: new Date().toISOString().split('T')[0],
      isImportant: noticeForm.isImportant
    });
    setNoticeForm({
      title: '',
      content: '',
      isImportant: false
    });
    alert('Notice broadcasted successfully!');
  };

  // Helper metrics for Admin dashboard
  const pendingRequestsCount = requests.filter(r => r.status === 'pending').length;
  const pendingMembersCount = members.filter(m => m.status === 'pending').length;
  const totalDonationValue = donations.reduce((sum, d) => sum + d.amount, 0);

  // Filter requests corresponding to logged-in user if they are a member
  const userRequests = requests.filter(r => r.email === session.email || r.studentId === session.studentId);

  return (
    <div className="space-y-8 py-4">
      
      {/* Shared Portal Welcomer Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 text-white rounded-3xl p-6 md:p-8 shadow-xl">
        <div className="space-y-1">
          <span className="text-[10px] font-bold text-teal-400 uppercase tracking-widest font-mono">Secure Session Gate</span>
          <h2 className="text-2xl font-black">Welcome, {session.name}</h2>
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
            <span className="capitalize bg-slate-800 px-2.5 py-0.5 rounded font-bold border border-slate-750">{session.role} Portal</span>
            <span>Email: {session.email}</span>
            {session.studentId && <span>ID: {session.studentId}</span>}
          </div>
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="px-5 py-2 text-xs font-bold bg-white/10 hover:bg-white/15 hover:text-white border border-rose-500/20 text-rose-300 rounded-xl transition cursor-pointer"
        >
          Sign off Session &times;
        </button>
      </div>

      {/* ----------------- ADMIN DASHBOARD WINDOW ----------------- */}
      {session.role === 'admin' && (
        <div className="space-y-8 animate-in fade-in duration-300">
          
          {/* Quick numbers statistics dashboard widgets */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-xs">
              <span className="text-xs font-bold text-slate-400 uppercase block tracking-wider">Pending Supports</span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-3xl font-extrabold text-slate-900">{pendingRequestsCount}</span>
                <span className="text-xs text-amber-500 font-semibold">Review needed</span>
              </div>
            </div>
            <div className="bg-white border border-slate-200 p-5 rounded-2xl shadow-xs">
              <span className="text-xs font-bold text-slate-400 uppercase block tracking-wider">Pending Registries</span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-3xl font-extrabold text-slate-900">{pendingMembersCount}</span>
                <span className="text-xs text-blue-600 font-bold uppercase tracking-wider font-mono">To verify</span>
              </div>
            </div>
            <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-xs">
              <span className="text-xs font-bold text-slate-400 uppercase block tracking-wider">Total Crowdsourced</span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-3xl font-extrabold text-teal-650">৳{totalDonationValue.toLocaleString()}</span>
                <span className="text-xs text-slate-400">All campaigns</span>
              </div>
            </div>
            <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-xs">
              <span className="text-xs font-bold text-slate-400 uppercase block tracking-wider">Broadcasting Notices</span>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="text-3xl font-extrabold text-slate-900">{notices.length}</span>
                <span className="text-xs text-slate-400">Notices live</span>
              </div>
            </div>
          </div>

          {/* Admin Section Tabs Navigation & Admin Panel Content */}
          <div className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-sm">
            <div className="border-b border-slate-100 bg-slate-50/50 p-4 flex flex-wrap gap-2">
              {[
                { id: 'requests', label: 'Support Queue', icon: HeartHandshake, badge: pendingRequestsCount },
                { id: 'members', label: 'Members Audit', icon: Users, badge: pendingMembersCount },
                { id: 'add_event', label: 'Publish Event', icon: Calendar },
                { id: 'add_notice', label: 'Post Notice', icon: Bell },
                { id: 'donations', label: 'Donations Audit', icon: ClipboardList }
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setAdminTab(tab.id as any)}
                  className={`px-4 py-2 text-xs font-bold rounded-xl transition cursor-pointer flex items-center gap-1.5 ${
                    adminTab === tab.id 
                      ? 'bg-slate-900 text-white' 
                      : 'text-slate-650 hover:bg-slate-100'
                  }`}
                >
                  <tab.icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                  {tab.badge !== undefined && tab.badge > 0 && (
                    <span className="bg-red-500 text-white rounded-full h-4 px-1 text-[9px] flex items-center justify-center font-bold">
                      {tab.badge}
                    </span>
                  )}
                </button>
              ))}
            </div>

            <div className="p-6 md:p-8">
              {/* ADMIN TAB 1: SUPPORT REQUESTS QUEUE */}
              {adminTab === 'requests' && (
                <div className="space-y-6">
                  <div className="border-b border-slate-100 pb-4">
                    <h3 className="text-lg font-bold text-slate-950">Student Support Inbound Auditing Table</h3>
                    <p className="text-xs text-slate-500">Every application requires direct review of university ID structures and supporting notes prior to disbursement approval.</p>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-100">
                          <th className="p-4">Recipients Details</th>
                          <th className="p-4">Assistance Type</th>
                          <th className="p-4">Explanation & Docs</th>
                          <th className="p-4">Awaiting Status</th>
                          <th className="p-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {requests.map((req) => (
                          <tr key={req.id} className="hover:bg-slate-50/50">
                            <td className="p-4 space-y-1">
                              <p className="font-bold text-slate-900">{req.studentName}</p>
                              <p className="text-[10px] text-slate-400 font-mono">ID: {req.studentId} | {req.session}</p>
                              <p className="text-[10px] text-slate-500">Ph: {req.phone}</p>
                            </td>
                            <td className="p-4">
                              <span className="capitalize bg-blue-50 text-blue-600 px-2 py-0.5 rounded text-[10px] uppercase font-bold border border-blue-105">
                                {req.supportType}
                              </span>
                            </td>
                            <td className="p-4 max-w-sm space-y-1.5">
                              <p className="text-slate-600 line-clamp-2 leading-relaxed">{req.description}</p>
                              {req.documentName && (
                                <span className="inline-flex items-center gap-1 text-[10px] text-blue-600 font-semibold bg-blue-50/50 px-2 py-0.5 rounded border border-blue-100">
                                  📄 {req.documentName}
                                </span>
                              )}
                            </td>
                            <td className="p-4">
                              <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold border ${
                                req.status === 'approved' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                                req.status === 'pending' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                                'bg-rose-50 text-rose-700 border-rose-100'
                              }`}>
                                {req.status}
                              </span>
                            </td>
                            <td className="p-4 text-right">
                              {req.status === 'pending' ? (
                                <div className="flex gap-2 justify-end">
                                  <button
                                    type="button"
                                    onClick={() => onApproveRequest(req.id)}
                                    className="p-1 px-2.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded text-[10px] font-bold border border-emerald-200 cursor-pointer"
                                  >
                                    Approve
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => onRejectRequest(req.id)}
                                    className="p-1 px-2.5 bg-red-50 text-red-700 hover:bg-red-100 rounded text-[10px] font-bold border border-red-200 cursor-pointer"
                                  >
                                    Reject
                                  </button>
                                </div>
                              ) : (
                                <span className="text-slate-400 text-[10px] font-semibold italic">Reviewed</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {requests.length === 0 && (
                      <p className="text-center py-6 text-slate-400">Queue is currently clean and empty.</p>
                    )}
                  </div>
                </div>
              )}

              {/* ADMIN TAB 2: MEMBERSHIP SYSTEM LIST */}
              {adminTab === 'members' && (
                <div className="space-y-6">
                  <div className="border-b border-slate-100 pb-4">
                    <h3 className="text-lg font-bold text-slate-950">Active & Pending Registry Audit</h3>
                    <p className="text-xs text-slate-500">Authorize incoming student member registration datasets.</p>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-100">
                          <th className="p-4">Student Particulars</th>
                          <th className="p-4">Contact</th>
                          <th className="p-4">Interest Area</th>
                          <th className="p-4">Verified Status</th>
                          <th className="p-4 text-right">Action Gate</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {members.map((mem) => (
                          <tr key={mem.id} className="hover:bg-slate-50/50">
                            <td className="p-4">
                              <p className="font-bold text-slate-900">{mem.name}</p>
                              <p className="text-[10px] text-slate-400 font-mono">ID: {mem.studentId} | {mem.session}</p>
                            </td>
                            <td className="p-4">
                              <p>{mem.email}</p>
                              <p className="text-[10px] text-slate-400 font-mono">{mem.phone}</p>
                            </td>
                            <td className="p-4 text-slate-500 max-w-xs truncate">
                              {mem.interestArea}
                            </td>
                            <td className="p-4">
                              <span className={`px-2.5 py-0.5 rounded text-[10px] uppercase font-bold border ${
                                mem.status === 'approved' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                                mem.status === 'pending' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                                'bg-rose-50 text-rose-700 border-rose-100'
                              }`}>
                                {mem.status}
                              </span>
                            </td>
                            <td className="p-4 text-right">
                              {mem.status === 'pending' ? (
                                <div className="flex gap-2 justify-end">
                                  <button
                                    type="button"
                                    onClick={() => onApproveMember(mem.id)}
                                    className="p-1 px-2.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded text-[10px] font-bold border border-emerald-200 cursor-pointer"
                                  >
                                    Approve Profile
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => onRejectMember(mem.id)}
                                    className="p-1 px-2.5 bg-red-50 text-red-700 hover:bg-red-100 rounded text-[10px] font-bold border border-red-200 cursor-pointer"
                                  >
                                    Reject
                                  </button>
                                </div>
                              ) : (
                                <span className="text-slate-400 text-[10px] font-semibold italic">Registered</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ADMIN TAB 3: ASSET & EVENT CREATOR FORM */}
              {adminTab === 'add_event' && (
                <div className="space-y-6 max-w-xl">
                  <div className="border-b border-slate-100 pb-4">
                    <h3 className="text-lg font-bold text-slate-950">Add Upcoming Forum Academic Event</h3>
                    <p className="text-xs text-slate-500">Publish interactive competitions or underwriting talks to the public activities page.</p>
                  </div>

                  <form onSubmit={handleCreateEventSubmit} className="space-y-4 text-xs">
                    <div className="space-y-1">
                      <label htmlFor="evtTitle" className="font-bold text-slate-600 uppercase tracking-wider block">Event Title</label>
                      <input
                        id="evtTitle"
                        type="text"
                        placeholder="e.g. Risk Regulatory Actuarial Frameworks Seminar"
                        value={eventForm.title}
                        onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label htmlFor="evtDate" className="font-bold text-slate-600 uppercase tracking-wider block">Date</label>
                        <input
                          id="evtDate"
                          type="date"
                          value={eventForm.date}
                          onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })}
                          className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                          required
                        />
                      </div>
                      <div className="space-y-1">
                        <label htmlFor="evtTime" className="font-bold text-slate-600 uppercase tracking-wider block">Timing / Period</label>
                        <input
                          id="evtTime"
                          type="text"
                          placeholder="e.g. 10:00 AM - 01:00 PM"
                          value={eventForm.time}
                          onChange={(e) => setEventForm({ ...eventForm, time: e.target.value })}
                          className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label htmlFor="evtLocation" className="font-bold text-slate-600 uppercase tracking-wider block">Campus Venue</label>
                        <input
                          id="evtLocation"
                          type="text"
                          placeholder="e.g. Senate Bhaban, RU"
                          value={eventForm.location}
                          onChange={(e) => setEventForm({ ...eventForm, location: e.target.value })}
                          className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                          required
                        />
                      </div>
                      <div className="space-y-1">
                        <label htmlFor="evtType" className="font-bold text-slate-600 uppercase tracking-wider block">Event Category</label>
                        <select
                          id="evtType"
                          value={eventForm.type}
                          onChange={(e) => setEventForm({ ...eventForm, type: e.target.value as any })}
                          className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm animate-none"
                        >
                          <option value="seminar">Seminar Panel</option>
                          <option value="workshop">Technical Workshop</option>
                          <option value="competition">Championship Contest</option>
                          <option value="talk">Career Talk Sessions</option>
                          <option value="networking">Networking Tea Meetup</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="evtDesc" className="font-bold text-slate-600 uppercase tracking-wider block">Description Details</label>
                      <textarea
                        id="evtDesc"
                        rows={4}
                        placeholder="Provide details about session outlines, eligibility, and benefits of participating..."
                        value={eventForm.description}
                        onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })}
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm resize-none font-sans"
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-sm cursor-pointer"
                    >
                      Publish Event Live
                    </button>
                  </form>
                </div>
              )}

              {/* ADMIN TAB 4: BROADCAST NOTICE PANEL */}
              {adminTab === 'add_notice' && (
                <div className="space-y-6 max-w-xl">
                  <div className="border-b border-slate-100 pb-4">
                    <h3 className="text-lg font-bold text-slate-950">Post Urgencies Notice Board Directives</h3>
                    <p className="text-xs text-slate-500">Communicate urgent alerts or academic reliefs loops directly inside student consoles.</p>
                  </div>

                  <form onSubmit={handleCreateNoticeSubmit} className="space-y-4 text-xs">
                    <div className="space-y-1">
                      <label htmlFor="notTitle" className="font-bold text-slate-600 uppercase tracking-wider block">Notice Heading</label>
                      <input
                        id="notTitle"
                        type="text"
                        placeholder="e.g. Welfare Application Cycle Extension June 2026"
                        value={noticeForm.title}
                        onChange={(e) => setNoticeForm({ ...noticeForm, title: e.target.value })}
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                        required
                      />
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="notContent" className="font-bold text-slate-600 uppercase tracking-wider block">Body / Directives Information</label>
                      <textarea
                        id="notContent"
                        rows={4}
                        placeholder="Draft official notification instructions..."
                        value={noticeForm.content}
                        onChange={(e) => setNoticeForm({ ...noticeForm, content: e.target.value })}
                        className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm resize-none font-sans"
                        required
                      />
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="notImportant"
                        checked={noticeForm.isImportant}
                        onChange={(e) => setNoticeForm({ ...noticeForm, isImportant: e.target.checked })}
                        className="rounded text-blue-600 h-4 w-4"
                      />
                      <label htmlFor="notImportant" className="font-bold text-slate-600 select-none">Mark as Critical / Priority Highlight Notice</label>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-sm cursor-pointer"
                    >
                      Broadcast Notice Live
                    </button>
                  </form>
                </div>
              )}

              {/* ADMIN TAB 5: DONATIONS FLOW SUMMARY */}
              {adminTab === 'donations' && (
                <div className="space-y-6">
                  <div className="border-b border-slate-100 pb-4">
                    <h3 className="text-lg font-bold text-slate-950">Sponsorship Transactions Ledger Streams</h3>
                    <p className="text-xs text-slate-500 font-sans">Verification log for Mobile clearing funds (bKash/Nagad trx records).</p>
                  </div>

                  <div className="overflow-x-auto text-xs">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-100">
                          <th className="p-4">Donor Identification</th>
                          <th className="p-4">Target campaign</th>
                          <th className="p-4">Payment Node</th>
                          <th className="p-4">Reference Trx Token</th>
                          <th className="p-4">Fund Transfer Volume</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 font-sans">
                        {donations.map((d) => {
                          const campaignObj = campaigns.find(c => c.id === d.campaignId);
                          return (
                            <tr key={d.id} className="hover:bg-slate-50/50">
                              <td className="p-4 font-bold text-slate-900">
                                {d.isAnonymous ? 'Anonymous Donor' : d.donorName}
                              </td>
                              <td className="p-4 text-slate-500">
                                {campaignObj ? campaignObj.title : 'General Relief'}
                              </td>
                              <td className="p-4">
                                <span className="bg-slate-100 text-slate-800 px-2.0 py-0.5 rounded text-[10px] font-semibold border">{d.paymentMethod}</span>
                              </td>
                              <td className="p-4 font-mono text-slate-600 font-semibold">{d.trxId}</td>
                              <td className="p-4 text-blue-600 font-black">৳{d.amount.toLocaleString()}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}


      {/* ----------------- MEMBER / STUDENT DASHBOARD WINDOW ----------------- */}
      {session.role === 'member' && (
        <div className="grid lg:grid-cols-4 gap-8 animate-in fade-in duration-300">
          
          {/* Member sidebar guides */}
          <div className="space-y-6 lg:col-span-1">
            <div className="bg-white border border-slate-100 p-5 rounded-3xl space-y-4">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400 block">Actions center</span>
              <div className="flex flex-col gap-2">
                {[
                  { id: 'status', label: 'My Support Requests', icon: HeartHandshake },
                  { id: 'notices', label: 'Directives Notices', icon: Bell },
                  { id: 'account', label: 'My Registry Settings', icon: Users }
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setMemberTab(item.id as any)}
                    className={`w-full text-left px-4 py-2 text-xs font-bold rounded-xl transition cursor-pointer flex items-center gap-2 ${
                      memberTab === item.id 
                        ? 'bg-blue-600 text-white shadow-xs' 
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-slate-900 text-slate-300 rounded-3xl p-5 text-xs inline-block space-y-3 font-sans">
              <strong className="text-teal-400 font-extrabold block text-sm">Need Special Verification?</strong>
              <p className="leading-relaxed">
                If your tuition relief is authorized, you must sign physical vouchers in Rabindra Bhaban (Room 312) in front of the executive treasurer before fund clearing.
              </p>
            </div>
          </div>

          {/* Member core view details */}
          <div className="lg:col-span-3 bg-white border border-slate-100 rounded-3xl p-6 md:p-8 shadow-sm">
            
            {/* MEMBER TAB 1: SUPPORT STATUS TRACKER */}
            {memberTab === 'status' && (
              <div className="space-y-6">
                <div className="border-b border-slate-100 pb-4">
                  <h3 className="text-lg font-bold text-slate-950">My Relief Requests status logs</h3>
                  <p className="text-xs text-slate-500 font-sans">Check verification logs and active feedback from the departmental auditing desk.</p>
                </div>

                {userRequests.length > 0 ? (
                  <div className="space-y-4">
                    {userRequests.map((req) => (
                      <div key={req.id} className="p-5 bg-slate-50 rounded-2xl border border-slate-150 relative overflow-hidden flex flex-col justify-between space-y-4">
                        <div className="flex justify-between items-start gap-4">
                          <div>
                            <span className="text-[10px] font-mono bg-blue-50 text-blue-600 font-bold uppercase tracking-widest px-2.5 py-0.5 rounded border border-blue-105">
                              {req.supportType} relief
                            </span>
                            <h4 className="text-sm font-bold text-slate-900 mt-2">Submitted: {req.submittedAt}</h4>
                          </div>
                          
                          <span className={`px-3 py-1 rounded text-xs font-bold uppercase border ${
                            req.status === 'approved' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' :
                            req.status === 'pending' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                            'bg-rose-50 text-rose-700 border-rose-200'
                          }`}>
                            {req.status}
                          </span>
                        </div>

                        <div className="text-xs text-slate-650 leading-relaxed max-w-xl">
                          <p>{req.description}</p>
                          {req.documentName && (
                            <p className="mt-2 text-[10px] text-slate-400 font-mono">Attachment verified: '{req.documentName}'</p>
                          )}
                        </div>

                        {req.status === 'approved' && (
                          <div className="bg-emerald-50 border border-emerald-100 text-emerald-990 text-[11px] p-3 rounded-xl flex items-start gap-2 max-w-lg">
                            <CheckCircle className="text-emerald-500 h-4.5 w-4.5 shrink-0 mt-0.5 animate-none" />
                            <span>
                              <strong>Approved:</strong> Disbursement tokens issued. Contact executive treasurer Tanvir Rahman with your studentship card references for immediate payment processing.
                            </span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 text-slate-500 text-sm space-y-2">
                    <AlertCircle className="h-8 w-8 text-slate-350 mx-auto" />
                    <p>No active welfare requests are registered under your portal.</p>
                  </div>
                )}
              </div>
            )}

            {/* MEMBER TAB 2: GENERAL NOTICEBOARD */}
            {memberTab === 'notices' && (
              <div className="space-y-6">
                <div className="border-b border-slate-100 pb-4">
                  <h3 className="text-lg font-bold text-slate-950">Official Directives Board</h3>
                  <p className="text-xs text-slate-500 text-left">Academic reliefs, recruitment deadlines, and advisory circulars.</p>
                </div>

                <div className="space-y-6">
                  {notices.map((n) => (
                    <div key={n.id} className={`p-5 rounded-2xl border ${
                      n.isImportant ? 'bg-red-50/50 border-red-150' : 'bg-slate-50 border-slate-150'
                    } space-y-2`}>
                      <div className="flex justify-between items-baseline">
                        <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1">
                          {n.isImportant && <span className="bg-red-500 text-white text-[9px] px-1.5 py-0.5 rounded font-bold mr-1">CRITICAL</span>}
                          {n.title}
                        </h4>
                        <span className="text-[10px] text-slate-400 font-mono">{n.date}</span>
                      </div>
                      <p className="text-xs text-slate-650 leading-relaxed font-sans">{n.content}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* MEMBER TAB 3: ACCOUNT / REGISTRY VALUES */}
            {memberTab === 'account' && (
              <div className="space-y-6 max-w-md">
                <div className="border-b border-slate-100 pb-4">
                  <h3 className="text-lg font-bold text-slate-950">Profile Registry Coordinates</h3>
                  <p className="text-xs text-slate-500">Edit fields registered inside our central departmental spreadsheets.</p>
                </div>

                <div className="space-y-4 text-xs font-sans">
                  <div className="space-y-1">
                    <span className="font-bold text-slate-500 uppercase tracking-wider block">ID Name references</span>
                    <input
                      type="text"
                      className="w-full px-4 py-2 bg-slate-100 border border-slate-200 rounded-xl cursor-not-allowed text-slate-500"
                      value={session.name}
                      disabled
                    />
                  </div>
                  <div className="space-y-1">
                    <span className="font-bold text-slate-500 uppercase tracking-wider block">Department Sector</span>
                    <input
                      type="text"
                      className="w-full px-4 py-2 bg-slate-100 border border-slate-200 rounded-xl cursor-not-allowed text-slate-500"
                      value="Banking & Insurance, RU"
                      disabled
                    />
                  </div>
                  <div className="space-y-1">
                    <span className="font-bold text-slate-500 uppercase tracking-wider block">Forum Active Interest Area</span>
                    <select
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                      defaultValue="Investment Banking & Corporate Finance"
                    >
                      <option value="Investment Banking & Corporate Finance">Investment Banking & Corporate Finance</option>
                      <option value="Risk Assessment & Underwriting">Risk Assessment & Underwriting</option>
                      <option value="Volunteering & Welfare Aids Management">Volunteering & Welfare Aids Management</option>
                    </select>
                  </div>
                  <button
                    type="button"
                    onClick={() => alert('Registry credentials updated safely.')}
                    className="w-full py-2 bg-slate-900 hover:bg-slate-850 text-white rounded-xl font-bold cursor-pointer transition"
                  >
                    Save Changes
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
