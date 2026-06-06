import { ExecCommitteeMember, ForumEvent, DonationCampaign, BlogPost, ResourceItem, Notice, Donation, SupportRequest } from './types';

export const initialCommittee: ExecCommitteeMember[] = [
  {
    id: 'c1',
    name: 'Dr. Md. Humayun Kabir',
    position: 'Chief Advisor & Professor',
    email: 'hkabir.bi@ru.ac.bd',
    bio: 'Dedicated to teaching banking regulations and credit management. Has over 18 years of academic excellence and guides the student forum in all strategic endeavors.',
    category: 'advisory',
    imagePlaceholderColor: 'from-blue-600 to-indigo-700'
  },
  {
    id: 'c2',
    name: 'Prof. Dr. Abu Sadeque Shamim',
    position: 'Advisory Panelist & Associate Professor',
    email: 'sadeq.shamim@ru.ac.bd',
    bio: 'Specialist in risk modeling and corporate insurance systems. Enthusiastic supporter of student-led financial educational workshops.',
    category: 'advisory',
    imagePlaceholderColor: 'from-teal-600 to-cyan-700'
  },
  {
    id: 'c3',
    name: 'Ariful Islam',
    position: 'President (Session 2019-20)',
    email: 'arif.rubif@gmail.com',
    bio: 'FinTech enthusiast, leading student welfare campaigns, organizing industry seminars, and streamlining forum student-support networks.',
    category: 'executive',
    imagePlaceholderColor: 'from-amber-600 to-orange-700'
  },
  {
    id: 'c4',
    name: 'Sumaiya Akter',
    position: 'Vice President',
    email: 'sumaiya.rubif@gmail.com',
    bio: 'Passionate about insurance product design and gender-inclusive financial education. Manages external relations with financial institutes.',
    category: 'executive',
    imagePlaceholderColor: 'from-purple-600 to-indigo-700'
  },
  {
    id: 'c5',
    name: 'Tanvir Rahman',
    position: 'General Secretary',
    email: 'tanvir.rubif@gmail.com',
    bio: 'Coordinates operational projects, supports active volunteers, and guarantees institutional compliance across departmental initiatives.',
    category: 'executive',
    imagePlaceholderColor: 'from-rose-600 to-pink-700'
  },
  {
    id: 'c6',
    name: 'Fahim Faisal',
    position: 'Treasurer',
    email: 'fahim.rubif@gmail.com',
    bio: 'Accounting & finance specialist. Controls support-disbursements, audits welfare accounts, and issues transaction transparency papers.',
    category: 'executive',
    imagePlaceholderColor: 'from-emerald-600 to-green-700'
  },
  {
    id: 'c7',
    name: 'Nusrat Jahan',
    position: 'Organizing Secretary',
    email: 'nusrat.rubif@gmail.com',
    bio: 'Event architect behind national-level career talks and the upcoming inter-district banking regulatory challenge.',
    category: 'executive',
    imagePlaceholderColor: 'from-violet-600 to-fuchsia-700'
  },
  {
    id: 'c8',
    name: 'Tahmid Hasan',
    position: 'Department Coordinator (3rd Year)',
    email: 'tahmid.rubif@gmail.com',
    bio: 'Connecting prospective students to RUBIF mentorship pools. Handles on-ground newcomer outreach and volunteer allocation.',
    category: 'coordinators',
    imagePlaceholderColor: 'from-sky-600 to-indigo-700'
  }
];

export const initialEvents: ForumEvent[] = [
  {
    id: 'e1',
    title: 'Future of Digital Banking & FinTech in Bangladesh',
    date: '2026-06-20',
    time: '10:00 AM - 01:00 PM',
    location: 'Senate Bhaban, Rajshahi University',
    description: 'A premium seminar on retail banking digitalization, mobile financial services (MFS) disruption, and the career outlook for business graduates.',
    type: 'seminar',
    status: 'upcoming',
    imagePlaceholderColor: 'from-indigo-900 to-slate-900'
  },
  {
    id: 'e2',
    title: 'Underwriting Basics & Modern Risk Assessment',
    date: '2026-07-05',
    time: '02:00 PM - 05:00 PM',
    location: 'Gallery Room 204, Dept. of Banking & Insurance',
    description: 'An interactive workshop hosted by chief underwriters from top insurance companies, explaining mortality modeling and practical actuarial techniques.',
    type: 'workshop',
    status: 'upcoming',
    imagePlaceholderColor: 'from-cyan-950 to-slate-900'
  },
  {
    id: 'e3',
    title: 'Inter-University Case Study Challenge: The Banking Crisis Resolve',
    date: '2026-08-15',
    time: '09:00 AM - 06:00 PM',
    location: 'Deans Complex Auditorium, RU',
    description: 'National banking strategy competition centering around bad-loan reduction policies, liquidity management, and capital adequacy ratio structures.',
    type: 'competition',
    status: 'upcoming',
    imagePlaceholderColor: 'from-rose-950 to-slate-900'
  },
  {
    id: 'e4',
    title: 'Insurance Sector Reforms and Macro Stability',
    date: '2026-05-10',
    time: '11:00 AM - 01:30 PM',
    location: 'Department Seminar Room, RU',
    description: 'Invites eminent policy makers to share views about systemic risks, regulatory compliance under the IDRA, and consumer protection.',
    type: 'seminar',
    status: 'past',
    imagePlaceholderColor: 'from-emerald-950 to-slate-900'
  },
  {
    id: 'e5',
    title: 'Corporate Networking & Mentorship Meet up',
    date: '2026-04-18',
    time: '04:00 PM - 07:00 PM',
    location: 'VIP Lounge, RU Cafeteria',
    description: 'Connecting top performers of the department with notable career alumni in multinational banks, financial consultancies, and underwriting firms.',
    type: 'networking',
    status: 'past',
    imagePlaceholderColor: 'from-purple-950 to-slate-900'
  }
];

export const initialCampaigns: DonationCampaign[] = [
  {
    id: 'camp_1',
    title: 'Siddique Welfare Medical Treatment Fund',
    targetAmount: 120000,
    raisedAmount: 94500,
    description: 'Helping an outstanding 3rd-year student with emergency cardiac surgery. All proceeds transparently updated twice on RUBIF channels.',
    endDate: '2026-06-30',
    status: 'active'
  },
  {
    id: 'camp_2',
    title: 'Annual Academic Relief Loan & Tuition Aid',
    targetAmount: 80000,
    raisedAmount: 42000,
    description: 'Interest-free micro-assistance program for outstanding students facing sudden family budget constraints to cover university enrollment costs.',
    endDate: '2026-06-25',
    status: 'active'
  },
  {
    id: 'camp_3',
    title: 'Winter Disaster Support 2026',
    targetAmount: 50000,
    raisedAmount: 50000,
    description: 'Emergency warm-clothes distribution for marginalized neighborhoods surrounding Rajshahi district, conducted by our volunteer group.',
    endDate: '2026-02-10',
    status: 'completed'
  }
];

export const initialResources: ResourceItem[] = [
  {
    id: 'r1',
    title: 'Commercial Banking Regulations under Bank Company Act 1991',
    subject: 'Commercial Banking (BI-302)',
    category: 'Banking Notes',
    fileType: 'PDF',
    url: '#download-regulatory-framework',
    downloadCount: 142,
    uploadedAt: '2026-03-12'
  },
  {
    id: 'r2',
    title: 'Actuarial Tables & Survival Risk Estimators Formula Sheet',
    subject: 'Life Insurance (BI-401)',
    category: 'Insurance Notes',
    fileType: 'PDF',
    url: '#download-actuarial-notes',
    downloadCount: 98,
    uploadedAt: '2026-04-01'
  },
  {
    id: 'r3',
    title: 'A Critical Analysis of Non-Performing Loans (NPL) in Bangladeshi Banks',
    subject: 'Financial Research Methods (BI-501)',
    category: 'Research Papers',
    fileType: 'PDF',
    url: '#download-research-npl',
    downloadCount: 215,
    uploadedAt: '2026-05-15'
  },
  {
    id: 'r4',
    title: 'Standard Internship Interview Prep kit for Prime Bank & IDLC Finance',
    subject: 'Career & Industry Placement',
    category: 'Internship Banks',
    fileType: 'DOCX',
    url: '#download-interview-prep',
    downloadCount: 304,
    uploadedAt: '2026-01-20'
  },
  {
    id: 'r5',
    title: 'Eastern Bank Trainee Assistant Officer (TAO) Live Job Application Guidelines',
    subject: 'Recruitment Notices',
    category: 'Job Circulars',
    fileType: 'PDF',
    url: '#download-ebl-circular',
    downloadCount: 187,
    uploadedAt: '2026-06-02'
  },
  {
    id: 'r6',
    title: 'Principles of Risk Management & Insurance Lecture Summaries',
    subject: 'Risk Management (BI-204)',
    category: 'Insurance Notes',
    fileType: 'XLSX',
    url: '#download-risk-excel',
    downloadCount: 121,
    uploadedAt: '2026-04-20'
  }
];

export const initialNotices: Notice[] = [
  {
    id: 'n1',
    title: 'Academic Relief Loan Applications Invited for July-Dec Semester',
    content: 'Students enrolled in the Department of Banking & Insurance facing financial constraints can apply for interest-free academic aid via the RUBIF Support Portal. Please submit applications before June 25, 2026, alongside semester fee structures.',
    date: '2026-06-05',
    isImportant: true
  },
  {
    id: 'n2',
    title: 'Recruitment Drive: Fall Volunteer Groups Allocation',
    content: 'RUBIF is calling for enthusiastic first and second-year forum candidates. Work fields include Event Management, Logistics Coordination, and Emergency Support Unit. Apply on the Membership page under interest areas.',
    date: '2026-06-01',
    isImportant: false
  },
  {
    id: 'n3',
    title: 'Monthly Banking Careers Forum Workshop Rescheduled',
    content: 'The upcoming workshop "Underwriting Basics & Risk Assessment" has been rescheduled to July 5, 2026. Registered students please update your dashboards.',
    date: '2026-05-28',
    isImportant: false
  }
];

export const initialBlogPosts: BlogPost[] = [
  {
    id: 'b1',
    title: 'Decentralized Finance (DeFi) vs Standard Retail Systems',
    excerpt: 'An investigation into blockchain banking models, liquidity vaults, and why central banks are pivoting to CBDCs.',
    content: 'The debate between Decentralized Finance (DeFi) and traditional retail banking has intensified over the last half-decade. In legacy commercial banking systems, trust is fully centralized within monetary authorities like the central bank of Bangladesh. In contrast, DeFi utilizes autonomous pre-audited smart contracts to arrange lending, payments, and risk management.\n\nFor students of Banking and Insurance, this represents a massive paradigm shift. Traditional actuarial science is being integrated into smart contract insurance policies that automatically disburse claims to farmers based on verified meteorological API weather telemetry data (parametric insurance). This resolves moral hazards and claims validation bottlenecks instantly, showing where the future of our industry lies.',
    category: 'Fintech',
    author: 'Prof. Dr. Abu Sadeque Shamim',
    date: '2026-05-20',
    readTime: '6 mins',
    imagePlaceholderColor: 'from-blue-900 to-indigo-950'
  },
  {
    id: 'b2',
    title: 'Surviving Your First Bank Internship: 5 Invaluable Alumni Hacks',
    excerpt: 'Key strategies from Rajshahi University alumni settled in EBL, Prime Bank, and HSBC to ace your placement year.',
    content: 'Securing an internship in a prominent commercial bank is only the first step of your finance journey. To convert this 3-month trial into a full-time management trainee role, graduates must balance operational execution with strategic knowledge.\n\nFirst, master local credit policy documentation. Second, show proactiveness by understanding systemic risk parameters rather than just simple loan documentation. Third, leverage the Rajshahi University network—our alumni occupy leadership positions in top-tier banks and are always open to mentorship. Always ask clarifying questions on risk compliance guidelines, and keep a meticulous log of all your administrative accomplishments.',
    category: 'Career Advice',
    author: 'Anisul Islam (Alumnus, Senior Officer, Prime Bank)',
    date: '2026-06-01',
    readTime: '5 mins',
    imagePlaceholderColor: 'from-amber-950 to-orange-950'
  },
  {
    id: 'b3',
    title: 'Actuarial Opportunities in the Bangladeshi Life Insurance Landscape',
    excerpt: 'Demystifying the high-status profession of actuarial mathematics, risk analysis, and local licensing models.',
    content: 'The life insurance industry in Bangladesh is experiencing rapid growth, yet there is a significant shortage of locally certified Actuarial Scientists. Actuarial science requires rigorous training in statistics, risk factors, life expectancy modeling, and capital management.\n\nFor banking and insurance students, starting this path early while in university gives an unmatched career leverage. Actuarial roles in corporations like MetLife or Jiban Bima Corporation offer some of the highest salaries and deep intellectual engagement in risk management. This guide outlines which professional exams to take during your third and fourth years to stay ahead of the curve.',
    category: 'Insurance',
    author: 'Tasnim Jahan (Research Associate, RUBIF)',
    date: '2026-05-12',
    readTime: '8 mins',
    imagePlaceholderColor: 'from-teal-900 to-emerald-950'
  }
];

export const initialDonations: Donation[] = [
  {
    id: 'd1',
    donorName: 'Mahmudur Rahman (Batch 11 Alumni)',
    amount: 15000,
    paymentMethod: 'Bank Transfer',
    trxId: 'TRX_DE9281',
    campaignId: 'camp_1',
    date: '2026-06-04',
    isAnonymous: false
  },
  {
    id: 'd2',
    donorName: 'Anonymous Student Group',
    amount: 5000,
    paymentMethod: 'bKash',
    trxId: 'BK_90218A',
    campaignId: 'camp_1',
    date: '2026-06-05',
    isAnonymous: true
  },
  {
    id: 'd3',
    donorName: 'Saima Chowdury',
    amount: 10000,
    paymentMethod: 'Nagad',
    trxId: 'NG_81726C',
    campaignId: 'camp_2',
    date: '2026-06-02',
    isAnonymous: false
  }
];

export const initialSupportRequests: SupportRequest[] = [
  {
    id: 'sr1',
    studentName: 'Zahid Hossain',
    studentId: '21102931',
    session: '2021-22',
    phone: '01712345678',
    email: 'zahid.ru@gmail.com',
    supportType: 'financial',
    description: 'Seeking urgent credit assistance of 12,000 BDT to cover 4th semester tuition fees. Supporting documents of family income attached.',
    status: 'approved',
    submittedAt: '2026-05-28',
    documentName: 'Income_Certificate.pdf'
  },
  {
    id: 'sr2',
    studentName: 'Maliha Tabassum',
    studentId: '22108742',
    session: '2022-23',
    phone: '01898765432',
    email: 'maliha.tab@gmail.com',
    supportType: 'emergency',
    description: 'Emergency medicine grant request for immediate recovery from viral hospitalization during final exam terms.',
    status: 'pending',
    submittedAt: '2026-06-04',
    documentName: 'Hospital_Slip.pdf'
  }
];
