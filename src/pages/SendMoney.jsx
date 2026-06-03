import React, { useState } from 'react';

// Icons (only the ones needed for this page)
const Icons = {
  Check: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  ),
  AlertCircle: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Clock: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
};

export default function SendMoney() {
  const [balance, setBalance] = useState(45250.75);
  
  // Send Money Form State
  const [sendForm, setSendForm] = useState({
    recipient: '',
    amount: '',
    note: ''
  });
  const [sendStatus, setSendStatus] = useState(null);
  
  // Deposit Form State
  const [depositForm, setDepositForm] = useState({
    amount: '',
    description: ''
  });
  const [depositStatus, setDepositStatus] = useState(null);

  // Transaction History State
  const [sendHistory, setSendHistory] = useState([
    { id: 1, recipient: 'Thabo Mokoena', amount: 500.00, date: '2 hours ago', note: 'Lunch money' },
    { id: 2, recipient: 'Lerato Dlamini', amount: 1200.00, date: 'Yesterday', note: 'Rent share' },
    { id: 3, recipient: 'Sipho Nkosi', amount: 350.00, date: '2 days ago', note: 'Movie tickets' },
  ]);

  const handleSendChange = (e) => {
    const { name, value } = e.target;
    setSendForm(prev => ({ ...prev, [name]: value }));
    setSendStatus(null);
  };

  const handleDepositChange = (e) => {
    const { name, value } = e.target;
    setDepositForm(prev => ({ ...prev, [name]: value }));
    setDepositStatus(null);
  };

  const handleSendMoney = (e) => {
    e.preventDefault();
    
    if (!sendForm.recipient.trim()) {
      setSendStatus({ type: 'error', message: 'Please enter recipient name or account number' });
      return;
    }
    
    const amount = parseFloat(sendForm.amount);
    if (isNaN(amount) || amount <= 0) {
      setSendStatus({ type: 'error', message: 'Please enter a valid amount' });
      return;
    }
    
    if (amount > balance) {
      setSendStatus({ type: 'error', message: 'Insufficient balance' });
      return;
    }
    
    setBalance(prev => prev - amount);
    setSendStatus({ type: 'success', message: `Successfully sent R${amount.toFixed(2)} to ${sendForm.recipient}` });
    
    // Add to history
    const newTransaction = {
      id: Date.now(),
      recipient: sendForm.recipient,
      amount: amount,
      date: 'Just now',
      note: sendForm.note || 'No note'
    };
    setSendHistory([newTransaction, ...sendHistory]);
    
    setSendForm({ recipient: '', amount: '', note: '' });
    setTimeout(() => setSendStatus(null), 3000);
  };

  const handleDeposit = (e) => {
    e.preventDefault();
    
    const amount = parseFloat(depositForm.amount);
    if (isNaN(amount) || amount <= 0) {
      setDepositStatus({ type: 'error', message: 'Please enter a valid amount' });
      return;
    }
    
    setBalance(prev => prev + amount);
    setDepositStatus({ type: 'success', message: `Successfully deposited R${amount.toFixed(2)}` });
    setDepositForm({ amount: '', description: '' });
    setTimeout(() => setDepositStatus(null), 3000);
  };

  const clearSendForm = () => {
    setSendForm({ recipient: '', amount: '', note: '' });
    setSendStatus(null);
  };

  return (
    <>
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h2 className="text-4xl font-bold text-white mb-2">Send money</h2>
          <p className="text-slate-400">Hi, Onele.</p>
        </div>
        <div className="bg-slate-900/50 border border-slate-800 rounded-2xl px-6 py-3">
          <p className="text-sm text-slate-500 mb-1">BALANCE</p>
          <p className="text-2xl font-bold text-white">R{balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
        </div>
      </div>

      {/* Main Grid - Forms and History */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl">
        {/* Left Column - Forms */}
        <div className="lg:col-span-2 space-y-6">
          {/* Send Money Form */}
          <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6">
            <h3 className="text-xl font-semibold text-white mb-6">Send money</h3>
            
            <form onSubmit={handleSendMoney} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">RECIPIENT</label>
                <input
                  type="text"
                  name="recipient"
                  value={sendForm.recipient}
                  onChange={handleSendChange}
                  placeholder="Name or account number"
                  className="w-full px-4 py-3 bg-slate-950/50 border border-slate-800 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-600/50 focus:border-violet-600/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">AMOUNT (R)</label>
                <input
                  type="number"
                  name="amount"
                  value={sendForm.amount}
                  onChange={handleSendChange}
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  className="w-full px-4 py-3 bg-slate-950/50 border border-slate-800 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-600/50 focus:border-violet-600/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">NOTE (OPTIONAL)</label>
                <input
                  type="text"
                  name="note"
                  value={sendForm.note}
                  onChange={handleSendChange}
                  placeholder="What's it for?"
                  className="w-full px-4 py-3 bg-slate-950/50 border border-slate-800 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-600/50 focus:border-violet-600/50 transition-all"
                />
              </div>

              {sendStatus && (
                <div className={`flex items-center gap-2 p-3 rounded-lg ${
                  sendStatus.type === 'success' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'
                }`}>
                  {sendStatus.type === 'success' ? <Icons.Check /> : <Icons.AlertCircle />}
                  <span className="text-sm">{sendStatus.message}</span>
                </div>
              )}

              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  Send
                </button>
                <button
                  type="button"
                  onClick={clearSendForm}
                  className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium rounded-xl transition-all duration-200"
                >
                  Clear
                </button>
              </div>
            </form>
          </div>

          {/* Quick Deposit Form */}
          <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6">
            <h3 className="text-xl font-semibold text-white mb-6">Quick deposit</h3>
            
            <form onSubmit={handleDeposit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">AMOUNT (R)</label>
                <input
                  type="number"
                  name="amount"
                  value={depositForm.amount}
                  onChange={handleDepositChange}
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  className="w-full px-4 py-3 bg-slate-950/50 border border-slate-800 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/50 focus:border-emerald-600/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">DESCRIPTION</label>
                <input
                  type="text"
                  name="description"
                  value={depositForm.description}
                  onChange={handleDepositChange}
                  placeholder="e.g. Salary, Refund"
                  className="w-full px-4 py-3 bg-slate-950/50 border border-slate-800 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/50 focus:border-emerald-600/50 transition-all"
                />
              </div>

              {depositStatus && (
                <div className={`flex items-center gap-2 p-3 rounded-lg ${
                  depositStatus.type === 'success' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'
                }`}>
                  {depositStatus.type === 'success' ? <Icons.Check /> : <Icons.AlertCircle />}
                  <span className="text-sm">{depositStatus.message}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98]"
              >
                Deposit
              </button>

              <div className="pt-4 border-t border-slate-800">
                <p className="text-sm text-slate-500 mb-1">CURRENT BALANCE</p>
                <p className="text-2xl font-bold text-violet-400">
                  R{balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </p>
              </div>
            </form>
          </div>
        </div>

        {/* Right Column - Send History */}
        <div className="lg:col-span-1">
          <div className="bg-slate-900/30 border border-slate-800 rounded-2xl p-6 sticky top-8">
            <div className="flex items-center gap-2 mb-6">
              <Icons.Clock />
              <h3 className="text-xl font-semibold text-white">Recent sends</h3>
            </div>
            
            {sendHistory.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-slate-500 text-sm">No recent transactions</p>
              </div>
            ) : (
              <div className="space-y-4">
                {sendHistory.map((tx) => (
                  <div
                    key={tx.id}
                    className="p-4 bg-slate-950/50 border border-slate-800 rounded-xl hover:border-violet-600/30 transition-all cursor-pointer group"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-semibold text-white group-hover:text-violet-400 transition-colors">
                        {tx.recipient}
                      </h4>
                      <span className="text-emerald-400 font-semibold text-sm">
                        -R{tx.amount.toFixed(2)}
                      </span>
                    </div>
                    <p className="text-sm text-slate-500 mb-1">{tx.note}</p>
                    <p className="text-xs text-slate-600">{tx.date}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}