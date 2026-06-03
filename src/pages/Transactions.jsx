import React, { useState, useMemo } from 'react';

// Icons (only the ones needed for this page)
const Icons = {
  Download: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
  ),
  Search: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  ),
  Check: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  ),
};

// Transaction Categories with icons and colors
const getCategoryConfig = (type, category) => {
  const configs = {
    income: { icon: '💰', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
    grocery: { icon: '🛒', bg: 'bg-rose-500/10', border: 'border-rose-500/20' },
    utilities: { icon: '⚡', bg: 'bg-amber-500/10', border: 'border-amber-500/20' },
    entertainment: { icon: '🎬', bg: 'bg-violet-500/10', border: 'border-violet-500/20' },
    transport: { icon: '🚗', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
    salary: { icon: '💼', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
  };
  return configs[category] || (type === 'income' ? configs.income : configs.utilities);
};

export default function TransactionsPage() {
  const [balance] = useState(45250.75);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [exportSuccess, setExportSuccess] = useState(false);

  const [transactions] = useState([
    { id: 1, title: 'Initial deposit', date: 'May 28, 2026', amount: 55000.00, type: 'income', category: 'income' },
    { id: 2, title: 'Grocery store', date: 'May 30, 2026', amount: 850.50, type: 'expense', category: 'grocery' },
    { id: 3, title: 'Electric bill', date: 'Jun 1, 2026', amount: 2200.00, type: 'expense', category: 'utilities' },
  ]);

  const filteredTransactions = useMemo(() => {
    return transactions.filter((tx) => {
      const matchesSearch = tx.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = filterType === 'all' || tx.type === filterType;
      return matchesSearch && matchesType;
    });
  }, [transactions, searchQuery, filterType]);

  const handleExport = () => {
    const headers = ['Date', 'Description', 'Category', 'Type', 'Amount'];
    const rows = filteredTransactions.map((tx) => [
      tx.date,
      tx.title,
      tx.category,
      tx.type,
      tx.type === 'income' ? tx.amount : -tx.amount,
    ]);

    const csvContent = [headers, ...rows]
      .map((row) => row.join(','))
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `transactions_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);

    setExportSuccess(true);
    setTimeout(() => setExportSuccess(false), 2500);
  };

  const formatAmount = (amount, type) => {
    const formatted = amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    return type === 'income' ? `+R${formatted}` : `-R${formatted}`;
  };

  return (
    <>
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h2 className="text-4xl font-bold text-white mb-2">Transactions</h2>
          <p className="text-slate-400">Hi, Onele.</p>
        </div>
        <div className="bg-slate-900/50 border border-slate-800 rounded-2xl px-6 py-3">
          <p className="text-sm text-slate-500 mb-1 text-right">BALANCE</p>
          <p className="text-2xl font-bold text-white">R{balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
        </div>
      </div>

      {/* Transactions Card */}
      <div className="bg-slate-900/30 border border-slate-800 rounded-2xl max-w-4xl">
        {/* Card Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-800/50">
          <div className="flex items-center gap-3">
            <h3 className="text-xl font-semibold text-white">All transactions</h3>
            <span className="bg-violet-600/20 text-violet-400 text-xs font-semibold px-2.5 py-1 rounded-full border border-violet-600/30">
              {filteredTransactions.length}
            </span>
          </div>
          <button
            onClick={handleExport}
            disabled={filteredTransactions.length === 0}
            className="flex items-center gap-2 px-4 py-2 bg-slate-800/50 hover:bg-slate-800 border border-slate-700 rounded-xl text-slate-300 text-sm font-medium transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {exportSuccess ? (
              <>
                <Icons.Check />
                <span>Exported!</span>
              </>
            ) : (
              <>
                <Icons.Download />
                <span>Export</span>
              </>
            )}
          </button>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-3 p-6 border-b border-slate-800/50">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
              <Icons.Search />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search transactions..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-950/50 border border-slate-800 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-600/50 focus:border-violet-600/50 transition-all text-sm"
            />
          </div>
          <div className="flex gap-2">
            {['all', 'income', 'expense'].map((type) => (
              <button
                key={type}
                onClick={() => setFilterType(type)}
                className={`px-4 py-2 rounded-xl text-sm font-medium capitalize transition-all duration-200 ${
                  filterType === type
                    ? 'bg-violet-600/20 text-violet-400 border border-violet-600/30'
                    : 'bg-slate-950/50 text-slate-400 border border-slate-800 hover:border-slate-700'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Transaction List */}
        <div className="divide-y divide-slate-800/50">
          {filteredTransactions.length === 0 ? (
            <div className="py-16 text-center">
              <div className="text-5xl mb-3">🔍</div>
              <p className="text-slate-400 font-medium">No transactions found</p>
              <p className="text-slate-600 text-sm mt-1">Try adjusting your search or filters</p>
            </div>
          ) : (
            filteredTransactions.map((tx) => {
              const config = getCategoryConfig(tx.type, tx.category);
              const isIncome = tx.type === 'income';

              return (
                <div
                  key={tx.id}
                  className="flex items-center justify-between px-6 py-5 hover:bg-slate-800/20 transition-colors group cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${config.bg} border ${config.border}`}>
                      {config.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-200 group-hover:text-white transition-colors">
                        {tx.title}
                      </h4>
                      <p className="text-sm text-slate-500">{tx.date}</p>
                    </div>
                  </div>
                  <span
                    className={`font-semibold text-lg ${
                      isIncome ? 'text-emerald-400' : 'text-slate-300'
                    }`}
                  >
                    {formatAmount(tx.amount, tx.type)}
                  </span>
                </div>
              );
            })
          )}
        </div>

        {/* Card Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-slate-800/50 text-sm">
          <span className="text-slate-500">
            Showing {filteredTransactions.length} of {transactions.length} transactions
          </span>
          <span className="text-slate-600">
            R{transactions.filter((t) => t.type === 'income').reduce((sum, t) => sum + t.amount, 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}{' '}
            total income
          </span>
        </div>
      </div>
    </>
  );
}