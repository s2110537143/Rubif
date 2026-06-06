import React, { useState, useEffect } from 'react';
import { 
  Menu, X, Lock, User, ShieldCheck, HeartHandshake, GraduationCap, 
  Calendar, Award, BookOpen, Mail, FileText, ChevronRight, HelpCircle
} from 'lucide-react';

// Models & initial datasets
import { 
  SupportRequest, Member, Donation, DonationCampaign, BlogPost, ResourceItem, Notice, ForumEvent, UserSession 
} from './types';
import { 
  initialEvents, initialCampaigns, initialResources, initialNotices, initialBlogPosts, initialDonations, initialSupportRequests 
} from './data';

// Custom subcomponents
import HomeView from './components/HomeView';
import AboutView from './components/AboutView';
import SupportCenterView from './components/SupportCenterView';
import EventsView from './components/EventsView';
import MembershipView from './components/MembershipView';
import WelfareView from './components/WelfareView';
import ResourcesView from './components/ResourcesView';
import NewsBlogView from './components/NewsBlogView';
import ContactView from './components/ContactView';
import DashboardViews from './components/DashboardViews';

export default function App() {
  // Global Navigation layout Tab state
  const [activeTab, setActiveTab] = useState<string>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Authentication State
  const [session, setSession] = useState<UserSession | null>(() => {
    const saved = localStorage.getItem('rubif_session');
    return saved ? JSON.parse(saved) : null;
  });
  const [showLoginModal, setShowLoginModal] = useState<boolean>(false);
  
  // Login form details
  const [loginEmail, setLoginEmail] = useState('');
  const [loginRole, setLoginRole] = useState<'member' | 'admin'>('member');

  // Unified Reactive Databases (Simulating Backend DB triggers linked with localStorage)
  const [requests, setRequests] = useState<SupportRequest[]>(() => {
    const saved = localStorage.getItem('rubif_requests');
    return saved ? JSON.parse(saved) : initialSupportRequests;
  });

  const [members, setMembers] = useState<Member[]>(() => {
    const saved = localStorage.getItem('rubif_members');
    return saved ? JSON.parse(saved) : [
      { id: 'm1', name: 'Zahid Hossain', studentId: '21102931', session: '2021-22', email: 'zahid.ru@gmail.com', phone: '01712345678', interestArea: 'Investment Banking & Corporate Finance', joinedAt: '2026-05-10', status: 'approved' },
      { id: 'm2', name: 'Tasnim Sultana', studentId: '22108745', session: '2022-23', email: 'tasnim@gmail.com', phone: '01898711122', interestArea: 'Risk Assessment & Insurance Underwriting', joinedAt: '2026-05-18', status: 'pending' }
    ];
  });

  const [donations, setDonations] = useState<Donation[]>(() => {
    const saved = localStorage.getItem('rubif_donations');
    return saved ? JSON.parse(saved) : initialDonations;
  });

  const [campaigns, setCampaigns] = useState<DonationCampaign[]>(() => {
    const saved = localStorage.getItem('rubif_campaigns');
    return saved ? JSON.parse(saved) : initialCampaigns;
  });

  const [resources, setResources] = useState<ResourceItem[]>(() => {
    const saved = localStorage.getItem('rubif_resources');
    return saved ? JSON.parse(saved) : initialResources;
  });

  const [notices, setNotices] = useState<Notice[]>(() => {
    const saved = localStorage.getItem('rubif_notices');
    return saved ? JSON.parse(saved) : initialNotices;
  });

  const [events, setEvents] = useState<ForumEvent[]>(() => {
    const saved = localStorage.getItem('rubif_events');
    return saved ? JSON.parse(saved) : initialEvents;
  });

  const [posts, setPosts] = useState<BlogPost[]>(() => {
    return initialBlogPosts; // Static blog files represent verified articles
  });

  // State synchronization across localStorage reload boundaries
  useEffect(() => {
    localStorage.setItem('rubif_requests', JSON.stringify(requests));
  }, [requests]);

  useEffect(() => {
    localStorage.setItem('rubif_members', JSON.stringify(members));
  }, [members]);

  useEffect(() => {
    localStorage.setItem('rubif_donations', JSON.stringify(donations));
  }, [donations]);

  useEffect(() => {
    localStorage.setItem('rubif_campaigns', JSON.stringify(campaigns));
  }, [campaigns]);

  useEffect(() => {
    localStorage.setItem('rubif_resources', JSON.stringify(resources));
  }, [resources]);

  useEffect(() => {
    localStorage.setItem('rubif_notices', JSON.stringify(notices));
  }, [notices]);

  useEffect(() => {
    localStorage.setItem('rubif_events', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    if (session) {
      localStorage.setItem('rubif_session', JSON.stringify(session));
    } else {
      localStorage.removeItem('rubif_session');
    }
  }, [session]);

  // Handle support requests submitted by users
  const handleAddSupportRequest = (req: Omit<SupportRequest, 'id' | 'status' | 'submittedAt'>, docName?: string) => {
    const newRequest: SupportRequest = {
      ...req,
      id: `sr_${Date.now()}`,
      status: 'pending',
      submittedAt: new Date().toISOString().split('T')[0],
      documentName: docName
    };
    setRequests(prev => [newRequest, ...prev]);
  };

  // Handle membership applications submitted by users
  const handleAddNewApplication = (app: Omit<Member, 'id' | 'status' | 'joinedAt'>) => {
    const newMember: Member = {
      ...app,
      id: `m_${Date.now()}`,
      status: 'pending',
      joinedAt: new Date().toISOString().split('T')[0]
    };
    setMembers(prev => [newMember, ...prev]);
  };

  // Handle donations checkout simulations
  const handleRegisterDonation = (don: Omit<Donation, 'id' | 'date'>) => {
    const newDonation: Donation = {
      ...don,
      id: `d_${Date.now()}`,
      date: new Date().toISOString().split('T')[0]
    };

    setDonations(prev => [newDonation, ...prev]);

    // Fast progress updates linked with campaigns
    setCampaigns(prevCamps => 
      prevCamps.map(camp => 
        camp.id === don.campaignId 
          ? { ...camp, raisedAmount: camp.raisedAmount + don.amount }
          : camp
      )
    );
  };

  // Handle resource academic download incremental value updates
  const handleDownloadResource = (id: string) => {
    setResources(prev => 
      prev.map(res => 
        res.id === id 
          ? { ...res, downloadCount: res.downloadCount + 1 } 
          : res
      )
    );
  };

  const handleCreateResource = (res: Omit<ResourceItem, 'id' | 'downloadCount' | 'uploadedAt'>) => {
    const newItem: ResourceItem = {
      ...res,
      id: `r_${Date.now()}`,
      downloadCount: 0,
      uploadedAt: new Date().toISOString().split('T')[0]
    };
    setResources(prev => [newItem, ...prev]);
  };

  // Handle Administrative portal updates (Approve / Deny requests)
  const handleApproveRequest = (id: string) => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'approved' } : r));
  };

  const handleRejectRequest = (id: string) => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'rejected' } : r));
  };

  const handleApproveMember = (id: string) => {
    setMembers(prev => prev.map(m => m.id === id ? { ...m, status: 'approved' } : m));
  };

  const handleRejectMember = (id: string) => {
    setMembers(prev => prev.map(m => m.id === id ? { ...m, status: 'rejected' } : m));
  };

  // Admin creations
  const handleCreateEvent = (ev: ForumEvent) => {
    setEvents(prev => [ev, ...prev]);
  };

  const handleCreateNotice = (not: Notice) => {
    setNotices(prev => [not, ...prev]);
  };

  // Handle quick demo log-in presets (highly useful for reviewers)
  const handleShortcutLogin = (role: 'admin' | 'member') => {
    if (role === 'admin') {
      const adminSession: UserSession = {
        role: 'admin',
        email: 'kabir.advisor@ru.ac.bd',
        name: 'Dr. Md. Humayun Kabir'
      };
      setSession(adminSession);
    } else {
      const memberSession: UserSession = {
        role: 'member',
        email: 'zahid.ru@gmail.com',
        name: 'Zahid Hossain',
        studentId: '21102931',
        session: '2021-22'
      };
      setSession(memberSession);
    }
    setShowLoginModal(false);
    setActiveTab('dashboard');
  };

  const handleManualLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail) {
      alert('Email field is required.');
      return;
    }
    
    // Simple authentication simulator
    if (loginEmail === 'admin@rubif.org' || loginEmail.includes('admin')) {
      setSession({
        role: 'admin',
        email: loginEmail,
        name: 'Dean Panel Advisor'
      });
    } else {
      setSession({
        role: 'member',
        email: loginEmail,
        name: loginEmail.split('@')[0].toUpperCase(),
        studentId: '211000' + Math.floor(10 + Math.random() * 89),
        session: '2022-23'
      });
    }
    setLoginEmail('');
    setShowLoginModal(false);
    setActiveTab('dashboard');
  };

  const menuItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About RUBIF' },
    { id: 'support', label: 'Welfare Help' },
    { id: 'events', label: 'Events' },
    { id: 'membership', label: 'Membership' },
    { id: 'welfare', label: 'Transparency Fund' },
    { id: 'resources', label: 'Academic Files' },
    { id: 'blog', label: 'News & Blog' },
    { id: 'contact', label: 'Contact Office' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans antialiased text-slate-900">
      
      {/* Dynamic Nav Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            
            {/* Logo elements matched with Bold Typography Design HTML */}
            <div 
              onClick={() => { setActiveTab('home'); setMobileMenuOpen(false); }} 
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center text-white font-extrabold text-xl font-display transition group-hover:scale-105">
                R
              </div>
              <span className="font-extrabold text-base tracking-tight uppercase text-slate-950 block">
                RUBIF <span className="text-slate-400 font-medium">/ Banking & Insurance</span>
              </span>
            </div>

            {/* Desktop Navbar Navigation Links and high-contrast styling */}
            <nav className="hidden lg:flex space-x-1">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`px-3 py-1.5 text-[11px] font-extrabold rounded-full uppercase tracking-wider transition duration-155 cursor-pointer ${
                    activeTab === item.id 
                      ? 'bg-slate-100 text-blue-600 font-extrabold' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Session Controller / Sign-in */}
            <div className="hidden lg:flex items-center space-x-3">
              {session ? (
                <button
                  type="button"
                  onClick={() => setActiveTab('dashboard')}
                  className={`px-5 py-2 text-xs font-bold rounded-full transition cursor-pointer flex items-center gap-1.5 ${
                    activeTab === 'dashboard' 
                      ? 'bg-blue-600 text-white shadow-md' 
                      : 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                  }`}
                >
                  <ShieldCheck className="h-4 w-4" />
                  <span>My Dashboard</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowLoginModal(true)}
                  className="px-5 py-2 text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white rounded-full transition shadow-sm cursor-pointer flex items-center gap-1.5"
                >
                  <Lock className="h-3.5 w-3.5" />
                  <span>Student Portal</span>
                </button>
              )}
            </div>

            {/* Mobile design toggler */}
            <div className="lg:hidden">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-slate-600 hover:text-slate-950 hover:bg-slate-100 rounded-lg cursor-pointer h-10 w-10 flex items-center justify-center font-bold"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-100 bg-white shadow-xl animate-in fade-in slide-in-from-top-4 duration-200">
            <div className="px-4 py-3 space-y-1">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2.5 text-xs font-extrabold rounded-full uppercase tracking-wider block ${
                    activeTab === item.id 
                      ? 'bg-blue-50 text-blue-600' 
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              
              <div className="pt-4 border-t border-slate-100">
                {session ? (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('dashboard');
                      setMobileMenuOpen(false);
                    }}
                    className="w-full text-center py-2.5 text-xs font-bold bg-blue-600 text-white rounded-full flex items-center justify-center gap-2"
                  >
                    <ShieldCheck className="h-4 w-4" /> Go to Dashboard
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setShowLoginModal(true);
                      setMobileMenuOpen(false);
                    }}
                    className="w-full text-center py-2.5 text-xs font-bold bg-slate-900 text-white rounded-full flex items-center justify-center gap-2"
                  >
                    <Lock className="h-4 w-4" /> Guest / Student Portal
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Views Router Stage */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {activeTab === 'home' && (
          <HomeView 
            onNavigate={(tab) => setActiveTab(tab)} 
            upcomingEvents={events.filter(e => e.status === 'upcoming')}
            activeCampaigns={campaigns.filter(c => c.status === 'active')}
            notices={notices}
          />
        )}

        {activeTab === 'about' && <AboutView />}

        {activeTab === 'support' && (
          <SupportCenterView 
            onSubmitRequest={handleAddSupportRequest} 
            recentRequests={requests}
          />
        )}

        {activeTab === 'events' && <EventsView events={events} />}

        {activeTab === 'membership' && (
          <MembershipView onSubmitApplication={handleAddNewApplication} />
        )}

        {activeTab === 'welfare' && (
          <WelfareView 
            campaigns={campaigns} 
            donations={donations} 
            onDonate={handleRegisterDonation}
          />
        )}

        {activeTab === 'resources' && (
          <ResourcesView 
            resources={resources} 
            onDownloadResource={handleDownloadResource}
            onAddResource={handleCreateResource}
          />
        )}

        {activeTab === 'blog' && <NewsBlogView posts={posts} />}

        {activeTab === 'contact' && <ContactView />}

        {activeTab === 'dashboard' && (
          session ? (
            <DashboardViews 
              session={session} 
              onLogout={() => { setSession(null); setActiveTab('home'); }} 
              requests={requests}
              members={members}
              donations={donations}
              campaigns={campaigns}
              notices={notices}
              events={events}
              onApproveRequest={handleApproveRequest}
              onRejectRequest={handleRejectRequest}
              onApproveMember={handleApproveMember}
              onRejectMember={handleRejectMember}
              onCreateEvent={handleCreateEvent}
              onCreateNotice={handleCreateNotice}
            />
          ) : (
            <div className="max-w-md mx-auto text-center py-12 space-y-6">
              <div className="p-4 bg-slate-100 rounded-full w-fit mx-auto text-slate-500">
                <Lock className="h-8 w-8" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-slate-900">Protected Portal Acess</h3>
                <p className="text-xs text-slate-500">Authenticated dashboard area. Students must login to check emergency allocation status or update notices boards.</p>
              </div>
              <button
                type="button"
                onClick={() => setShowLoginModal(true)}
                className="px-6 py-2.5 bg-slate-950 text-white text-xs font-bold rounded-xl hover:bg-slate-800 transition"
              >
                Sign in to Proceed
              </button>
            </div>
          )
        )}

      </main>

      {/* Structured Footer */}
      <footer className="bg-slate-950 text-white pt-16 pb-8 border-t border-slate-900 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white text-slate-950 font-black font-mono rounded-lg flex items-center justify-center">
                  R
                </div>
                <div className="leading-tight">
                  <span className="font-display font-black text-sm tracking-widest block uppercase text-white">RUBIF</span>
                  <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider block">Rajshahi University</span>
                </div>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">
                Non-political student support organ dedicated to fostering academic excellence, emergency student relief, and corporate financial networks.
              </p>
            </div>

            <div className="space-y-3">
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#38bdf8] block font-mono">Welfare Portals</span>
              <ul className="space-y-2 text-xs text-slate-400 font-sans">
                <li><button type="button" onClick={() => setActiveTab('support')} className="hover:text-white cursor-pointer hover:underline text-left">Academic reliefs</button></li>
                <li><button type="button" onClick={() => setActiveTab('welfare')} className="hover:text-white cursor-pointer hover:underline text-left">Transparency check</button></li>
                <li><button type="button" onClick={() => setActiveTab('membership')} className="hover:text-white cursor-pointer hover:underline text-left">Apply for membership</button></li>
              </ul>
            </div>

            <div className="space-y-3">
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#38bdf8] block font-mono">Knowledge Base</span>
              <ul className="space-y-2 text-xs text-slate-400 font-sans">
                <li><button type="button" onClick={() => setActiveTab('resources')} className="hover:text-white cursor-pointer hover:underline text-left">Banking notes bank</button></li>
                <li><button type="button" onClick={() => setActiveTab('resources')} className="hover:text-white cursor-pointer hover:underline text-left">Underwriting references</button></li>
                <li><button type="button" onClick={() => setActiveTab('blog')} className="hover:text-white cursor-pointer hover:underline text-left">Finance sector news</button></li>
              </ul>
            </div>

            <div className="space-y-3">
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#38bdf8] block font-mono">Institutional Info</span>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">
                Department of Banking & Insurance<br />
                Rabindra Bhaban (Room 312)<br />
                Rajshahi University, Bangladesh
              </p>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center text-[10px] text-slate-500 gap-4">
            <p>&copy; 2026 Rajshahi University Banking and Insurance Forum. All rights preserved.</p>
            <div className="flex gap-4">
              <span>Classed as Academic Welfare Program</span>
              <span>•</span>
              <button 
                type="button"
                onClick={() => {
                  setSession({
                    role: 'admin',
                    email: 'admin@rubif.org',
                    name: 'Super Admin User'
                  });
                  setActiveTab('dashboard');
                }} 
                className="hover:text-slate-350 cursor-pointer font-bold text-slate-400"
              >
                Direct Admin Override (Sign-In)
              </button>
            </div>
          </div>

        </div>
      </footer>

      {/* SIGN IN ACCESS DIALOG MODAL PANEL */}
      {showLoginModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-200">
            <div className="p-6 bg-slate-900 text-white flex justify-between items-start">
              <div>
                <span className="text-[10px] font-mono font-bold uppercase text-teal-400 tracking-widest block">Authorization requested</span>
                <h4 className="text-lg font-black mt-1">Sign-In Department Portal</h4>
              </div>
              <button 
                type="button"
                onClick={() => setShowLoginModal(false)} 
                className="text-slate-400 hover:text-white font-bold h-8 w-8 flex items-center justify-center rounded-full bg-slate-800/80 cursor-pointer"
              >
                &times;
              </button>
            </div>

            <div className="p-6 space-y-6">
              
              {/* Shortcut Instant Login Preset Buttons (Highly helpful) */}
              <div className="space-y-2.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">One-Click Instant Portals (Demo review)</span>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => handleShortcutLogin('admin')}
                    className="p-3 rounded-2xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-900 font-extrabold text-xs text-center transition flex flex-col justify-center items-center shadow-xs cursor-pointer"
                  >
                    <ShieldCheck className="h-5 w-5 mb-1 text-indigo-700" />
                    <span>Login as Admin Advisor</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleShortcutLogin('member')}
                    className="p-3 rounded-2xl bg-teal-50 hover:bg-teal-100 border border-teal-200 text-teal-900 font-extrabold text-xs text-center transition flex flex-col justify-center items-center shadow-xs cursor-pointer"
                  >
                    <User className="h-5 w-5 mb-1 text-teal-700" />
                    <span>Login as Student Member</span>
                  </button>
                </div>
              </div>

              <div className="relative flex py-2 items-center">
                <div className="flex-grow border-t border-slate-150"></div>
                <span className="flex-shrink mx-4 text-[10px] text-slate-400 font-bold uppercase tracking-wider font-mono">Or Manual Credentials</span>
                <div className="flex-grow border-t border-slate-150"></div>
              </div>

              {/* Standard login form */}
              <form onSubmit={handleManualLogin} className="space-y-4 text-xs font-sans">
                <div className="space-y-1">
                  <label htmlFor="logEmail" className="font-bold text-slate-600 uppercase tracking-wider block">Email Address</label>
                  <input
                    id="logEmail"
                    type="email"
                    placeholder="e.g. zahid.ru@gmail.com"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm"
                    required
                  />
                </div>

                <div className="p-3 bg-slate-100 rounded-xl text-[10px] text-slate-500 font-sans leading-relaxed flex items-start gap-2">
                  <HelpCircle className="h-4.5 w-4.5 text-slate-400 shrink-0 mt-0.5" />
                  <span>
                    Note: Any email with keyword <strong>admin</strong> logs in instantly with Advisor credentials. Other emails register new reactive student credentials.
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-sm transition tracking-tight cursor-pointer"
                >
                  Verify Portal Connection
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
