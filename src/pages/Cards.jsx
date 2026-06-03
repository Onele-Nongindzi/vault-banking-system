import React, { useState } from 'react';

// Icons (only the ones needed for this page)
const Icons = {
  Lock: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
  ),
  Settings: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  Copy: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
  ),
  Check: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  ),
};

// Credit Card Component
const CreditCard = ({ cardNumber, holder, expires }) => {
  const [copied, setCopied] = useState(false);
  
  const maskNumber = (number) => {
    const digits = number.replace(/\s/g, '');
    return `${digits.slice(0, 4)} •••• •••• ${digits.slice(-4)}`;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(cardNumber.replace(/\s/g, ''));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-violet-950 to-slate-900 border border-violet-500/20 p-8 h-72 shadow-2xl">
      {/* Decorative glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-600/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
      
      {/* Card content */}
      <div className="relative z-10 h-full flex flex-col justify-between">
        {/* Top row - Logo & Copy */}
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center font-bold text-white text-sm">
              V
            </div>
            <span className="text-white font-semibold text-lg">Vault</span>
          </div>
          <button
            onClick={handleCopy}
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all"
            title="Copy card number"
          >
            {copied ? <Icons.Check /> : <Icons.Copy />}
          </button>
        </div>

        {/* Card number */}
        <div className="mt-auto">
          <p className="text-slate-400 text-xs mb-2 tracking-wider">CARD NUMBER</p>
          <p className="text-white text-2xl font-mono tracking-widest">
            {maskNumber(cardNumber)}
          </p>
        </div>

        {/* Bottom row - Holder & Expiry */}
        <div className="flex justify-between items-end">
          <div>
            <p className="text-slate-400 text-xs mb-1 tracking-wider">CARD HOLDER</p>
            <p className="text-white font-semibold">{holder}</p>
          </div>
          <div>
            <p className="text-slate-400 text-xs mb-1 tracking-wider">EXPIRES</p>
            <p className="text-white font-semibold">{expires}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Progress Bar Component
const ProgressBar = ({ current, max, color = 'violet' }) => {
  const percentage = (current / max) * 100;
  
  const colorClasses = {
    violet: 'from-violet-500 to-purple-500',
    emerald: 'from-emerald-500 to-teal-500',
    amber: 'from-amber-500 to-orange-500',
    rose: 'from-rose-500 to-pink-500',
  };

  return (
    <div className="w-full">
      <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
        <div
          className={`h-full bg-gradient-to-r ${colorClasses[color]} rounded-full transition-all duration-500`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default function CardsPage() {
  const balance = 45250.75;
  const spendingLimit = 50000;
  const used = balance;

  return (
    <>
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h2 className="text-4xl font-bold text-white mb-2">My card</h2>
          <p className="text-slate-400">Hi, Onele.</p>
        </div>
        <div className="bg-slate-900/50 border border-slate-800 rounded-2xl px-6 py-3">
          <p className="text-sm text-slate-500 mb-1 text-right">BALANCE</p>
          <p className="text-2xl font-bold text-white">R{balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-5xl">
        {/* Main Credit Card */}
        <div className="lg:col-span-2">
          <CreditCard
            cardNumber="4582 0000 0000 7812"
            holder="Onele Nongindzi"
            expires="09/29"
          />
        </div>

        {/* Right Side Info Cards */}
        <div className="space-y-6">
          {/* Spending Limit Card */}
          <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6">
            <p className="text-sm text-slate-500 mb-2 tracking-wider">SPENDING LIMIT</p>
            <h3 className="text-3xl font-bold text-white mb-4">R{spendingLimit.toLocaleString()}</h3>
            <ProgressBar current={used} max={spendingLimit} color="violet" />
            <p className="text-sm text-slate-400 mt-3">
              <span className="text-white font-semibold">R{used.toLocaleString()}</span> of R{spendingLimit.toLocaleString()} used
            </p>
          </div>

          {/* Card Status Card */}
          <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6">
            <p className="text-sm text-slate-500 mb-4 tracking-wider">CARD STATUS</p>
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-3 h-3 bg-emerald-400 rounded-full" />
                <div className="absolute inset-0 w-3 h-3 bg-emerald-400 rounded-full animate-ping opacity-75" />
              </div>
              <span className="text-xl font-semibold text-white">Active</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-8 flex flex-wrap gap-3 max-w-5xl">
        <button className="flex items-center gap-2 px-5 py-3 bg-slate-900/50 border border-slate-800 rounded-xl text-slate-300 hover:text-white hover:border-slate-700 transition-all duration-200">
          <Icons.Lock />
          <span className="font-medium">Freeze card</span>
        </button>
        <button className="flex items-center gap-2 px-5 py-3 bg-slate-900/50 border border-slate-800 rounded-xl text-slate-300 hover:text-white hover:border-slate-700 transition-all duration-200">
          <Icons.Settings />
          <span className="font-medium">Card settings</span>
        </button>
      </div>
    </>
  );
}