import React, { useState } from 'react';
import { Banknote, ShieldCheck, HeartHandshake, Calendar, Sparkles, Send, CheckCircle, Activity } from 'lucide-react';
import { DonationCampaign, Donation } from '../types';

interface WelfareViewProps {
  campaigns: DonationCampaign[];
  donations: Donation[];
  onDonate: (donation: Omit<Donation, 'id' | 'date'>) => void;
}

export default function WelfareView({ campaigns, donations, onDonate }: WelfareViewProps) {
  const [selectedCampaign, setSelectedCampaign] = useState<string>(campaigns[0]?.id || 'camp_1');
  const [amount, setAmount] = useState('2000');
  const [donorName, setDonorName] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'bKash' | 'Nagad' | 'Bank Transfer'>('bKash');
  
  const [paymentStep, setPaymentStep] = useState<'inputs' | 'pin_processing' | 'success'>('inputs');
  const [errorMessage, setErrorMessage] = useState('');
  const [simulatedTrxId, setSimulatedTrxId] = useState('');

  // Calculations
  const currentTotalReserve = 145000; // Simulated constant department core reserve
  const totalStudentsHelpedSum = 350;
  
  const selectedCampObj = campaigns.find(c => c.id === selectedCampaign);

  const startDonationSimulation = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = parseFloat(amount);
    if (!parsedAmount || parsedAmount <= 0) {
      setErrorMessage('Please enter a positive donation amount.');
      return;
    }
    setErrorMessage('');
    
    // Simulate payment loading
    setPaymentStep('pin_processing');
    
    setTimeout(() => {
      const generatedTrx = `${paymentMethod === 'bKash' ? 'BK' : paymentMethod === 'Nagad' ? 'NG' : 'BANK'}_${Math.floor(100000 + Math.random() * 900000)}Y`;
      setSimulatedTrxId(generatedTrx);
      
      // Save
      onDonate({
        donorName: isAnonymous ? 'Anonymous Donor' : (donorName || 'Generous Supporter'),
        amount: parsedAmount,
        paymentMethod,
        trxId: generatedTrx,
        campaignId: selectedCampaign,
        isAnonymous
      });
      
      setPaymentStep('success');
    }, 2000);
  };

  const resetForm = () => {
    setPaymentStep('inputs');
    setAmount('2000');
    setDonorName('');
    setIsAnonymous(false);
    setSimulatedTrxId('');
  };

  return (
    <div className="space-y-16 py-4">
      {/* Page header and ledger stats heading */}
      <section className="grid lg:grid-cols-3 gap-8 items-center">
        <div className="lg:col-span-2 space-y-4">
          <span className="text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-full uppercase tracking-wider">
            Transparency LEDGER
          </span>
          <h2 className="text-4xl font-extrabold tracking-tight text-slate-1000">Student Welfare & Crowdsourcing</h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            The welfare office of RUBIF audits every transaction with professional ledger standards. We manage a Core Student Welfare Fund for unexpected academic setbacks, paired with emergency crowdsourcing campaigns for major student health medical operations.
          </p>
        </div>

        {/* Ledger board */}
        <div className="bg-slate-950 text-white rounded-3xl p-6 shadow-xl relative overflow-hidden space-y-4">
          <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 rounded-full blur-xl" />
          <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
            <Activity className="h-3.5 w-3.5 text-teal-400" /> Active Welfare Ledger status
          </h4>
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div>
              <p className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Department Reserve</p>
              <p className="text-lg font-black text-white">৳145,000</p>
            </div>
            <div>
              <p className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Total beneficiaries</p>
              <p className="text-lg font-black text-teal-400">{totalStudentsHelpedSum}+ Helped</p>
            </div>
          </div>
          <div className="pt-3 border-t border-slate-800 flex justify-between items-center text-[10px] text-slate-400">
            <span>Last audit run: Today</span>
            <span className="text-emerald-400 font-bold uppercase tracking-wider">● Confirmed Transparent</span>
          </div>
        </div>
      </section>

      {/* Welfare Campaigns status progress grids */}
      <section className="space-y-8">
        <div className="space-y-2">
          <h3 className="text-2xl font-bold text-slate-900">Active Welfare Campaigns</h3>
          <p className="text-slate-500 text-xs text-left">Every taka collected is allocated directly to student relief, with complete transparency reports published on completion.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {campaigns.map((camp) => (
            <div key={camp.id} className="bg-white border border-slate-200 rounded-3xl p-6 flex flex-col justify-between hover:shadow-xs transition">
              <div className="space-y-4">
                <div className="flex justify-between items-start gap-2">
                  <span className={`px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest ${
                    camp.status === 'active' ? 'bg-blue-50 text-blue-600 border border-blue-105' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {camp.status} campaign
                  </span>
                  <span className="text-[10px] text-slate-400 font-bold flex items-center gap-1 uppercase tracking-wider font-mono">
                    <Calendar className="h-3.5 w-3.5 text-slate-350" /> End: {camp.endDate}
                  </span>
                </div>
                
                <h4 className="text-lg font-extrabold text-slate-900 leading-snug tracking-tight font-display">{camp.title}</h4>
                <p className="text-slate-500 text-xs leading-relaxed line-clamp-3 font-sans">{camp.description}</p>
                
                {/* Progress elements */}
                <div className="space-y-2 pt-2">
                  <div className="flex justify-between text-xs font-bold font-mono">
                    <span className="text-slate-500">Raised: ৳{camp.raisedAmount.toLocaleString()}</span>
                    <span className="text-slate-900">Target: ৳{camp.targetAmount.toLocaleString()}</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 border border-slate-200/55 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-600 rounded-full transition-all duration-300" 
                      style={{ width: `${Math.min(100, (camp.raisedAmount / camp.targetAmount) * 100)}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-right font-extrabold text-blue-600 block uppercase font-mono tracking-wider">
                    {Math.round((camp.raisedAmount / camp.targetAmount) * 100)}% Complete
                  </span>
                </div>
              </div>

              {camp.status === 'active' && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCampaign(camp.id);
                    // scroll to donation form
                    document.getElementById('donation-center')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full text-center py-2.5 text-xs font-bold text-blue-600 bg-blue-50 rounded-full hover:bg-blue-100 transition mt-6 cursor-pointer animate-none uppercase tracking-wider"
                >
                  Select Campaign & Donate
                </button>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Donation Center widget (Interactive form) & Recent transactions */}
      <section className="grid lg:grid-cols-5 gap-8 items-start" id="donation-center">
        
        {/* Donation checkout form */}
        <div className="lg:col-span-3 bg-white border border-slate-200 rounded-3xl p-6 md:p-8 shadow-xs space-y-6">
          <div className="border-b border-slate-150 pb-4">
            <h3 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2 font-display uppercase tracking-tight">
              <Sparkles className="h-6 w-6 text-blue-600" /> Digital Donation Gateway
            </h3>
            <p className="text-slate-500 text-xs font-medium">Simulated secure checkout for alumni, student organizations, and sponsors.</p>
          </div>

          {paymentStep === 'inputs' && (
            <form onSubmit={startDonationSimulation} className="space-y-6">
              {errorMessage && (
                <div className="p-3 text-xs bg-red-50 text-red-700 border border-red-200 rounded-xl font-bold">
                  {errorMessage}
                </div>
              )}

              <div className="space-y-1.5">
                <label htmlFor="campaignSelect" className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Target Campaign Relief</label>
                <select
                  id="campaignSelect"
                  value={selectedCampaign}
                  onChange={(e) => setSelectedCampaign(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-250 rounded-xl text-xs font-bold focus:outline-hidden focus:border-blue-600 focus:ring-1 focus:ring-blue-500"
                >
                  {campaigns.filter(c => c.status === 'active').map(c => (
                    <option key={c.id} value={c.id}>{c.title}</option>
                  ))}
                </select>
              </div>

              {/* Payment Methods */}
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Choose Payment Method</span>
                <div className="grid grid-cols-3 gap-4 font-sans">
                  {[
                    { id: 'bKash', label: 'bKash Digital', bg: 'hover:border-pink-300 bg-pink-50/20 text-pink-750 border-pink-200' },
                    { id: 'Nagad', label: 'Nagad Wallet', bg: 'hover:border-orange-300 bg-orange-50/20 text-orange-750 border-orange-200' },
                    { id: 'Bank Transfer', label: 'Bank Transfer', bg: 'hover:border-slate-300 bg-slate-50/20 text-slate-750 border-slate-200' }
                  ].map((pay) => (
                    <button
                      key={pay.id}
                      type="button"
                      onClick={() => setPaymentMethod(pay.id as any)}
                      className={`p-3 rounded-xl border text-center transition cursor-pointer flex flex-col justify-center items-center ${
                        paymentMethod === pay.id 
                          ? 'border-blue-600 bg-blue-50/40 text-blue-900 font-extrabold ring-1 ring-blue-500' 
                          : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      <span className="text-xs font-bold">{pay.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label htmlFor="donateAmount" className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Donation Amount (BDT)</label>
                  <div className="relative">
                    <span className="absolute left-4 top-2 text-slate-500 font-bold">&#2547;</span>
                    <input
                      id="donateAmount"
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full pl-8 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold focus:outline-hidden focus:border-blue-600 focus:ring-1 focus:ring-blue-500"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="donorName" className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Your Name (Optional)</label>
                  <input
                    id="donorName"
                    type="text"
                    placeholder="e.g. Alumnus Batch 11"
                    value={donorName}
                    disabled={isAnonymous}
                    onChange={(e) => setDonorName(e.target.value)}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-hidden focus:border-blue-600 focus:ring-1 focus:ring-blue-500 disabled:opacity-55"
                  />
                </div>
              </div>

              {/* Quick helper selection */}
              <div className="flex flex-wrap gap-2 pt-1">
                {['500', '1000', '2500', '5000', '10000'].map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setAmount(chip)}
                    className="text-xs font-extrabold px-3 py-1.5 bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-slate-600 rounded-lg transition"
                  >
                    +৳{chip}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="anonCheck"
                  checked={isAnonymous}
                  onChange={(e) => setIsAnonymous(e.target.checked)}
                  className="rounded text-blue-600 focus:ring-blue-600 h-4 w-4"
                />
                <label htmlFor="anonCheck" className="text-xs font-bold text-slate-650 select-none">Donate Confidential / Anonymously</label>
              </div>

              <button
                type="submit"
                className="w-full text-center py-3.5 bg-slate-900 hover:bg-slate-800 text-white rounded-full text-xs font-bold uppercase tracking-wider shadow-sm transition cursor-pointer"
              >
                Proceed Secure Transfer
              </button>
            </form>
          )}

          {paymentStep === 'pin_processing' && (
            <div className="text-center py-12 space-y-6">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto" />
              <div>
                <p className="text-sm font-bold text-slate-800 uppercase tracking-tight">Processing Digital Voucher Transfer...</p>
                <p className="text-xs text-slate-400 mt-1 font-sans">Interfacing with mobile finance clearing databases.</p>
              </div>
            </div>
          )}

          {paymentStep === 'success' && (
            <div className="text-center py-12 bg-emerald-50 rounded-3xl border border-emerald-100 space-y-6">
              <CheckCircle className="h-16 w-16 text-emerald-500 mx-auto" />
              <div className="space-y-2">
                <h4 className="text-2xl font-bold text-emerald-950">Alhamdulillah! Thank You</h4>
                <p className="text-xs text-slate-600 max-w-sm mx-auto">
                  Your generous transaction has been logged in real-time. The campaign status and welfare ledger counts have adjusted instantly.
                </p>
                <div className="p-4 bg-white/70 border border-emerald-100 rounded-xl max-w-xs mx-auto text-left text-xs font-mono space-y-1 text-slate-700">
                  <p><strong>Campaign:</strong> {selectedCampObj?.title}</p>
                  <p><strong>Donated:</strong> ৳{parseFloat(amount).toLocaleString()}</p>
                  <p><strong>Ref Code:</strong> {simulatedTrxId}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={resetForm}
                className="px-6 py-2 bg-slate-900 text-white text-xs font-semibold rounded-xl hover:bg-slate-800"
              >
                Make Another Contribution
              </button>
            </div>
          )}
        </div>

        {/* Recent Transactions Transparent Stream */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-xs space-y-4">
            <h4 className="text-base font-bold flex items-center gap-2">
              <ShieldCheck className="text-emerald-400 h-5 w-5" /> Transparency Promise
            </h4>
            <div className="space-y-3 text-xs text-slate-300 leading-relaxed">
              <p>
                <strong>Double Signature Audit:</strong> Every month we release audited disbursement logs detailing student recipients and exact expenses.
              </p>
              <p>
                <strong>Zero Administrative Leakage:</strong> 100% of the funds generated through public/alumni crowdsourcing are routed directly to the recipient students, without operational overhead subtractions.
              </p>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4">
            <h4 className="text-sm font-bold text-slate-900 border-b border-slate-150 pb-2 flex items-center gap-2">
              <HeartHandshake className="text-blue-600 h-4.5 w-4.5" /> Recent Transparent Stream
            </h4>
            <div className="space-y-4 max-h-80 overflow-y-auto pr-1">
              {donations.map((d) => {
                const camp = campaigns.find(c => c.id === d.campaignId);
                return (
                  <div key={d.id} className="text-xs space-y-1.5 border-b border-slate-50 pb-3 last:border-0 last:pb-0">
                    <div className="flex justify-between font-bold text-slate-800">
                      <span className="truncate max-w-36">{d.isAnonymous ? 'Anonymous Supporter' : d.donorName}</span>
                      <span className="text-blue-600 font-extrabold">+৳{d.amount.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-[10px] text-slate-400">
                      <span className="truncate max-w-40">{camp ? camp.title : 'Welfare general fund'}</span>
                      <span className="font-mono text-[9px]">{d.trxId}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </section>
    </div>
  );
}
