import React, { useState } from 'react';
import { CheckCircle2, Check, ArrowRight } from 'lucide-react';

export const PricingView: React.FC = () => {
  const [isYearly, setIsYearly] = useState(false);
  const [activePlan, setActivePlan] = useState<'free' | 'pro' | 'team'>('free');
  const [modalMessage, setModalMessage] = useState<string | null>(null);

  const handleUpgrade = (planName: string) => {
    if (planName === 'Pro') {
      setActivePlan('pro');
      setModalMessage('Successfully upgraded to Pro! You now have unlimited scans & full report exports.');
    } else if (planName === 'Team') {
      setModalMessage('Enterprise inquiry submitted! Our team will contact your organization within 24 hours.');
    }
  };

  return (
    <div className="w-full max-w-[1750px] mx-auto px-4 sm:px-8 lg:px-12 py-12 space-y-12 animate-fade-in">
      {/* Header Section */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight">
          Simple, Transparent Pricing
        </h1>
        <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
          Equip yourself with elite resume intelligence. Upgrade or cancel anytime.
        </p>
      </div>

      {/* Toggle Section */}
      <div className="flex justify-center items-center space-x-4">
        <span
          className={`text-sm sm:text-base font-semibold transition-colors ${
            !isYearly ? 'text-white' : 'text-slate-400'
          }`}
        >
          Monthly billing
        </span>

        <button
          onClick={() => setIsYearly(!isYearly)}
          className="relative w-14 h-7 rounded-full bg-slate-800 border border-slate-700 transition-colors duration-200 focus:outline-none p-1 cursor-pointer"
        >
          <span
            className={`block w-5 h-5 rounded-full bg-blue-500 shadow-sm transition-transform duration-200 ease-in-out ${
              isYearly ? 'translate-x-7' : 'translate-x-0'
            }`}
          />
        </button>

        <span
          className={`text-sm sm:text-base font-semibold flex items-center space-x-2 transition-colors ${
            isYearly ? 'text-white' : 'text-slate-400'
          }`}
        >
          <span>Annual billing</span>
          <span className="bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider">
            Save 20%
          </span>
        </span>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
        {/* Free Tier */}
        <div className="glass-card rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden transition-transform duration-200 hover:-translate-y-1">
          <div>
            <div className="mb-6">
              <h3 className="text-2xl font-bold mb-1.5 text-white">Starter</h3>
              <p className="text-sm text-slate-400">Essential diagnostics for occasional job applicants.</p>
            </div>

            <div className="mb-8">
              <span className="text-5xl font-extrabold text-white">$0</span>
              <span className="text-sm text-slate-400"> / month</span>
            </div>

            <button
              disabled={activePlan === 'free'}
              onClick={() => setActivePlan('free')}
              className={`w-full py-3 rounded-xl border text-sm font-semibold mb-8 transition-colors ${
                activePlan === 'free'
                  ? 'border-slate-800 text-slate-400 bg-slate-900/50 cursor-default'
                  : 'border-slate-700 text-slate-200 hover:bg-slate-800 cursor-pointer'
              }`}
            >
              {activePlan === 'free' ? 'Current Plan' : 'Downgrade to Starter'}
            </button>

            <ul className="space-y-4 text-sm text-slate-300">
              <li className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                <span>3 Document scans per month</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                <span>Standard ATS formatting score</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                <span>Basic keyword gap review</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Pro Tier (Highlighted) */}
        <div className="bg-slate-900/95 backdrop-blur-2xl rounded-3xl border-2 border-blue-500/80 p-8 flex flex-col justify-between relative overflow-hidden transform md:scale-105 shadow-2xl shadow-blue-500/15 z-10">
          <div className="absolute top-0 right-0 bg-blue-600 text-white px-3.5 py-1 rounded-bl-xl text-xs uppercase tracking-wider font-extrabold">
            Popular
          </div>

          <div>
            <div className="mb-6">
              <h3 className="text-2xl font-bold mb-1.5 text-white">Professional</h3>
              <p className="text-sm text-slate-300">Full ATS analysis & unlimited exports for active job hunts.</p>
            </div>

            <div className="mb-8">
              <span className="text-5xl font-extrabold text-white">
                ${isYearly ? '9.60' : '12'}
              </span>
              <span className="text-sm text-slate-400"> / month</span>
              <div className="text-xs text-emerald-400 mt-1.5 font-medium">
                {isYearly ? 'Billed annually at $115.20/yr' : 'Flexible monthly billing'}
              </div>
            </div>

            <button
              onClick={() => handleUpgrade('Pro')}
              className={`w-full py-3 rounded-xl font-bold text-sm mb-8 transition-all cursor-pointer shadow-sm ${
                activePlan === 'pro'
                  ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                  : 'bg-blue-600 text-white hover:bg-blue-500'
              }`}
            >
              {activePlan === 'pro' ? 'Current Active Plan' : 'Upgrade to Professional'}
            </button>

            <ul className="space-y-4 text-sm text-slate-200">
              <li className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span className="font-semibold text-white">Unlimited resume scans</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span>Quantifiable action bullet suggestions</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span>Job description matching & skill gap ID</span>
              </li>
              <li className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span>Export detailed PDF audit reports</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Team Tier */}
        <div className="glass-card rounded-2xl p-7 flex flex-col justify-between relative overflow-hidden transition-transform duration-200 hover:-translate-y-1">
          <div>
            <div className="mb-6">
              <h3 className="text-xl font-bold mb-1 text-white">Enterprise / Team</h3>
              <p className="text-xs text-slate-400">Career centers, bootcamps & staffing agencies.</p>
            </div>

            <div className="mb-6">
              <span className="text-4xl font-extrabold text-white">
                ${isYearly ? '39.20' : '49'}
              </span>
              <span className="text-xs text-slate-400"> / month</span>
              <div className="text-[11px] text-emerald-400 mt-1 font-medium">
                {isYearly ? 'Billed annually at $470.40/yr' : 'Flexible seat billing'}
              </div>
            </div>

            <button
              onClick={() => handleUpgrade('Team')}
              className="w-full py-2.5 rounded-xl border border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700 transition-colors text-xs font-semibold mb-6 cursor-pointer"
            >
              Contact Sales
            </button>

            <ul className="space-y-3.5 text-xs text-slate-300">
              <li className="flex items-start space-x-2.5">
                <Check className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>Everything in Professional</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <Check className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>Up to 10 team member seats</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <Check className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>Team cohort benchmarking & analytics</span>
              </li>
              <li className="flex items-start space-x-2.5">
                <Check className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>Dedicated account manager</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Confirmation Toast/Modal */}
      {modalMessage && (
        <div className="fixed bottom-6 right-6 bg-slate-900 border border-slate-700 text-white px-5 py-4 rounded-xl shadow-2xl z-50 flex items-center space-x-3 max-w-md animate-fade-in">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <div className="text-xs">
            <p className="font-bold text-slate-100">Subscription Updated</p>
            <p className="text-slate-400 mt-0.5">{modalMessage}</p>
          </div>
          <button
            onClick={() => setModalMessage(null)}
            className="ml-auto text-slate-400 hover:text-white p-1"
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
};
