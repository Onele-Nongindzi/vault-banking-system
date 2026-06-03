import React from 'react';

// Stat Card Component
const StatCard = ({ title, value, subtitle, type = 'default', accentColor = 'violet' }) => {
  const gradients = {
    violet: 'from-violet-600/20 to-purple-600/20 border-violet-500/20',
    emerald: 'from-emerald-600/20 to-teal-600/20 border-emerald-500/20',
    rose: 'from-rose-600/20 to-pink-600/20 border-rose-500/20',
  };

  const textColors = {
    violet: 'text-violet-400',
    emerald: 'text-emerald-400',
    rose: 'text-rose-400',
  };

  return (
    <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${gradients[accentColor]} border p-6`}>
      <div className="relative z-10">
        <p className="text-sm text-slate-400 mb-2">{title}</p>
        <h3 className={`text-3xl font-bold ${textColors[accentColor]}`}>{value}</h3>
        {subtitle && (
          <p className={`text-sm mt-2 ${type === 'positive' ? 'text-emerald-400' : type === 'negative' ? 'text-rose-400' : 'text-slate-400'}`}>
            {subtitle}
          </p>
        )}
      </div>
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/5 to-transparent rounded-bl-full" />
    </div>
  );
};

// Transaction Item Component
const TransactionItem = ({ transaction }) => {
  const isIncome = transaction.type === 'income';
  
  return (
    <div className="flex items-center justify-between py-4 px-2 hover:bg-slate-800/30 rounded-xl transition-colors group">
      <div className="flex items-center gap-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${
          isIncome ? 'bg-emerald-500/10' : 'bg-rose-500/10'
        }`}>
          {transaction.icon}
        </div>
        <div>
          <h4 className="font-semibold text-slate-200 group-hover:text-white transition-colors">
            {transaction.title}
          </h4>
          <p className="text-sm text-slate-500">{transaction.date}</p>
        </div>
      </div>
      <span className={`font-semibold ${isIncome ? 'text-emerald-400' : 'text-slate-300'}`}>
        {isIncome ? '+' : '-'}R{transaction.amount.toFixed(2)}
      </span>
    </div>
  );
};

// Main Overview Component
export default function Overview() {
  const balance = 45250.75; // Updated to realistic ZAR amount
  
  const transactions = [
    { id: 1, title: 'Initial deposit', date: 'May 28, 2026', amount: 55000.00, type: 'income', icon: '💰' },
    { id: 2, title: 'Grocery store', date: 'May 30, 2026', amount: 850.50, type: 'expense', icon: '🛒' },
    { id: 3, title: 'Electric bill', date: 'Jun 1, 2026', amount: 2200.00, type: 'expense', icon: '⚡' },
  ];

  return (
    <>
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h2 className="text-4xl font-bold text-white mb-2">Overview</h2>
          <p className="text-slate-400">Hi, Onele.</p>
        </div>
        <div className="bg-slate-900/50 border border-slate-800 rounded-2xl px-6 py-3">
          <p className="text-sm text-slate-500 mb-1">BALANCE</p>
          <p className="text-2xl font-bold text-white">R{balance.toFixed(2)}</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard
          title="AVAILABLE"
          value={`R${balance.toFixed(2)}`}
          subtitle="**** 4582"
          accentColor="violet"
        />
        <StatCard
          title="INCOME"
          value="+R55,000"
          subtitle="This month"
          type="positive"
          accentColor="emerald"
        />
        <StatCard
          title="EXPENSES"
          value="-R3,050.50"
          subtitle="This month"
          type="negative"
          accentColor="rose"
        />
      </div>

      {/* Recent Activity */}
      <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-white">Recent activity</h3>
          <button className="text-violet-400 hover:text-violet-300 text-sm font-medium">
            See all
          </button>
        </div>
        <div className="divide-y divide-slate-800/50">
          {transactions.map((tx) => (
            <TransactionItem key={tx.id} transaction={tx} />
          ))}
        </div>
      </div>
    </>
  );
}