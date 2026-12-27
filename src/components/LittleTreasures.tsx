import { useState } from 'react';
import { AppData, SavingsJar, LittleTreasuresTransaction, SadaqahRecord, SadaqahIdea, MoneyTransaction, MoneyBudget, SavingChallengeWeek, WishFundItem } from '../types';
import { PiggyBank, HeartHandshake, MapPin, Target, Sparkles, Plus, Trash2, ArrowUpRight, ArrowDownRight, Check, Download, Upload, Coins } from 'lucide-react';

interface LittleTreasuresProps {
  appData: AppData;
  setAppData: (data: AppData) => void;
}

export default function LittleTreasures({ appData, setAppData }: LittleTreasuresProps) {
  const [activeTab, setActiveTab] = useState<'bank' | 'sadaqah' | 'map' | 'challenge' | 'wish'>('bank');

  const treasures = appData.littleTreasures || {
    jars: [],
    jarTransactions: [],
    sadaqahRecords: [],
    sadaqahMonthlyGoal: 300,
    sadaqahIdeas: [],
    moneyTransactions: [],
    moneyBudgets: [],
    savingChallengeWeeks: [],
    wishFunds: [],
    wishFundTransactions: []
  };

  const updateTreasures = (updated: typeof treasures) => {
    setAppData({
      ...appData,
      littleTreasures: updated
    });
  };

  // State for modals / forms
  const [showJarModal, setShowJarModal] = useState(false);
  const [newJarName, setNewJarName] = useState('');
  const [newJarTarget, setNewJarTarget] = useState('');
  const [newJarTheme] = useState('royal');

  const [showTransactionModal, setShowTransactionModal] = useState(false);
  const [txTargetId, setTxTargetId] = useState(''); // jarId or fundId
  const [txType, setTxType] = useState<'deposit' | 'withdrawal'>('deposit');
  const [txAmount, setTxAmount] = useState('');
  const [txCategory, setTxCategory] = useState('General');
  const [txNotes, setTxNotes] = useState('');
  const [txTargetMode, setTxTargetMode] = useState<'jar' | 'fund'>('jar');

  // Sadaqah state
  const [showSadaqahModal, setShowSadaqahModal] = useState(false);
  const [sadaqahAmount, setSadaqahAmount] = useState('');
  const [sadaqahCategory, setSadaqahCategory] = useState('Orphan Support');
  const [sadaqahNotes, setSadaqahNotes] = useState('');
  const [newIdeaText, setNewIdeaText] = useState('');

  // Money Map state
  const [showMoneyModal, setShowMoneyModal] = useState(false);
  const [moneyType, setMoneyType] = useState<'income' | 'expense'>('expense');
  const [moneyAmount, setMoneyAmount] = useState('');
  const [moneyCategory, setMoneyCategory] = useState('Living & Sanctuary');
  const [moneyNotes, setMoneyNotes] = useState('');

  // Wish Fund state
  const [showWishModal, setShowWishModal] = useState(false);
  const [wishName, setWishName] = useState('');
  const [wishTarget, setWishTarget] = useState('');
  const [wishCategory, setWishCategory] = useState('Workspace');
  const [wishItemName, setWishItemName] = useState('');
  const [wishUrl, setWishUrl] = useState('');

  // JSON Backup / Restore handlers
  const exportData = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(treasures, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `little_treasures_backup_2027.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const importData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileReader = new FileReader();
    if (e.target.files && e.target.files[0]) {
      fileReader.readAsText(e.target.files[0], "UTF-8");
      fileReader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target?.result as string);
          if (parsed && parsed.jars) {
            updateTreasures(parsed);
            alert('Little Treasures data imported successfully!');
          }
        } catch (err) {
          alert('Invalid JSON file format.');
        }
      };
    }
  };

  // Handlers for My Little Bank
  const handleCreateJar = () => {
    const target = parseFloat(newJarTarget);
    if (!newJarName.trim() || isNaN(target) || target <= 0) {
      alert('Please enter a valid jar name and target amount (> 0).');
      return;
    }
    const newJar: SavingsJar = {
      id: 'jar_' + Date.now(),
      name: newJarName,
      targetAmount: target,
      currentBalance: 0,
      colorTheme: newJarTheme,
      createdAt: new Date().toISOString().split('T')[0]
    };
    updateTreasures({
      ...treasures,
      jars: [...treasures.jars, newJar]
    });
    setNewJarName('');
    setNewJarTarget('');
    setShowJarModal(false);
  };

  const handleDeleteJar = (jarId: string) => {
    if (confirm('Delete this savings jar and its history?')) {
      updateTreasures({
        ...treasures,
        jars: treasures.jars.filter(j => j.id !== jarId),
        jarTransactions: treasures.jarTransactions.filter(t => t.jarId !== jarId)
      });
    }
  };

  const handleJarTransaction = () => {
    const amount = parseFloat(txAmount);
    if (isNaN(amount) || amount <= 0) {
      alert('Please enter a valid positive amount.');
      return;
    }

    if (txTargetMode === 'jar') {
      const jar = treasures.jars.find(j => j.id === txTargetId);
      if (!jar) return;
      if (txType === 'withdrawal' && amount > jar.currentBalance) {
        alert('Insufficient funds in jar for this withdrawal.');
        return;
      }

      const newBalance = txType === 'deposit' ? jar.currentBalance + amount : jar.currentBalance - amount;
      const updatedJars = treasures.jars.map(j => j.id === jar.id ? { ...j, currentBalance: newBalance } : j);
      const newTx: LittleTreasuresTransaction = {
        id: 'jt_' + Date.now(),
        jarId: jar.id,
        type: txType,
        amount,
        category: txCategory,
        date: new Date().toISOString().split('T')[0],
        notes: txNotes
      };

      updateTreasures({
        ...treasures,
        jars: updatedJars,
        jarTransactions: [newTx, ...treasures.jarTransactions]
      });
    } else {
      // Wish fund transaction
      const fund = treasures.wishFunds.find(f => f.id === txTargetId);
      if (!fund) return;
      if (txType === 'withdrawal' && amount > fund.currentBalance) {
        alert('Insufficient funds in wish fund for this withdrawal.');
        return;
      }

      const newBalance = txType === 'deposit' ? fund.currentBalance + amount : fund.currentBalance - amount;
      const updatedFunds = treasures.wishFunds.map(f => f.id === fund.id ? { ...f, currentBalance: newBalance } : f);
      const newTx: LittleTreasuresTransaction = {
        id: 'wft_' + Date.now(),
        fundId: fund.id,
        type: txType,
        amount,
        category: txCategory,
        date: new Date().toISOString().split('T')[0],
        notes: txNotes
      };

      updateTreasures({
        ...treasures,
        wishFunds: updatedFunds,
        wishFundTransactions: [newTx, ...treasures.wishFundTransactions]
      });
    }

    setShowTransactionModal(false);
    setTxAmount('');
    setTxNotes('');
  };

  // Sadaqah Box handlers
  const handleAddSadaqah = () => {
    const amount = parseFloat(sadaqahAmount);
    if (isNaN(amount) || amount <= 0) {
      alert('Please enter a valid donation amount.');
      return;
    }
    const record: SadaqahRecord = {
      id: 'sad_' + Date.now(),
      date: new Date().toISOString().split('T')[0],
      amount,
      category: sadaqahCategory,
      notes: sadaqahNotes
    };
    updateTreasures({
      ...treasures,
      sadaqahRecords: [record, ...treasures.sadaqahRecords]
    });
    setSadaqahAmount('');
    setSadaqahNotes('');
    setShowSadaqahModal(false);
  };

  const handleDeleteSadaqah = (id: string) => {
    if (confirm('Delete this Sadaqah record?')) {
      updateTreasures({
        ...treasures,
        sadaqahRecords: treasures.sadaqahRecords.filter(r => r.id !== id)
      });
    }
  };

  const toggleSadaqahIdea = (id: string) => {
    const updatedIdeas = treasures.sadaqahIdeas.map(i => i.id === id ? { ...i, completed: !i.completed } : i);
    updateTreasures({ ...treasures, sadaqahIdeas: updatedIdeas });
  };

  const handleAddIdea = () => {
    if (!newIdeaText.trim()) return;
    const idea: SadaqahIdea = {
      id: 'si_' + Date.now(),
      title: newIdeaText,
      completed: false
    };
    updateTreasures({ ...treasures, sadaqahIdeas: [...treasures.sadaqahIdeas, idea] });
    setNewIdeaText('');
  };

  // Money Map handlers
  const handleAddMoneyTransaction = () => {
    const amount = parseFloat(moneyAmount);
    if (isNaN(amount) || amount <= 0) {
      alert('Please enter a valid positive amount.');
      return;
    }
    const tx: MoneyTransaction = {
      id: 'mt_' + Date.now(),
      type: moneyType,
      amount,
      category: moneyCategory,
      date: new Date().toISOString().split('T')[0],
      notes: moneyNotes
    };
    updateTreasures({
      ...treasures,
      moneyTransactions: [tx, ...treasures.moneyTransactions]
    });
    setMoneyAmount('');
    setMoneyNotes('');
    setShowMoneyModal(false);
  };

  const handleDeleteMoneyTx = (id: string) => {
    if (confirm('Delete this transaction?')) {
      updateTreasures({
        ...treasures,
        moneyTransactions: treasures.moneyTransactions.filter(t => t.id !== id)
      });
    }
  };

  // 52-Week Challenge handlers
  const toggleWeekSaved = (weekNum: number) => {
    const updatedWeeks = treasures.savingChallengeWeeks.map(w => {
      if (w.weekNumber === weekNum) {
        const nextSaved = !w.saved;
        return { ...w, saved: nextSaved, date: nextSaved ? new Date().toISOString().split('T')[0] : undefined };
      }
      return w;
    });
    updateTreasures({ ...treasures, savingChallengeWeeks: updatedWeeks });
  };

  // Wish Fund handlers
  const handleCreateWishFund = () => {
    const target = parseFloat(wishTarget);
    if (!wishName.trim() || isNaN(target) || target <= 0) {
      alert('Please enter a valid wish fund name and target amount.');
      return;
    }
    const fund: WishFundItem = {
      id: 'wf_' + Date.now(),
      name: wishName,
      targetAmount: target,
      currentBalance: 0,
      category: wishCategory,
      wishlistName: wishItemName,
      wishlistUrl: wishUrl,
      createdAt: new Date().toISOString().split('T')[0]
    };
    updateTreasures({
      ...treasures,
      wishFunds: [...treasures.wishFunds, fund]
    });
    setWishName('');
    setWishTarget('');
    setWishItemName('');
    setWishUrl('');
    setShowWishModal(false);
  };

  const handleDeleteWishFund = (id: string) => {
    if (confirm('Delete this wish fund?')) {
      updateTreasures({
        ...treasures,
        wishFunds: treasures.wishFunds.filter(f => f.id !== id),
        wishFundTransactions: treasures.wishFundTransactions.filter(t => t.fundId !== id)
      });
    }
  };

  // Statistics Calculations
  const totalJarSavings = treasures.jars.reduce((acc, j) => acc + j.currentBalance, 0);
  const totalSadaqahGiven = treasures.sadaqahRecords.reduce((acc, r) => acc + r.amount, 0);
  const totalIncome = treasures.moneyTransactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
  const totalExpense = treasures.moneyTransactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
  const netBalance = totalIncome - totalExpense;
  const challengeSavedTotal = treasures.savingChallengeWeeks.filter(w => w.saved).reduce((acc, w) => acc + w.targetAmount, 0);
  const challengeTotalTarget = treasures.savingChallengeWeeks.reduce((acc, w) => acc + w.targetAmount, 0);

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-20">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-royal via-pink to-royal-light p-10 rounded-3xl text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-1/4 -translate-y-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-3xl space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold uppercase tracking-wider">
            <Coins size={14} /> Financial Sanctuary & Giving
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight">LITTLE TREASURES — Money & Giving | الكنوز الصغيرة</h1>
          <p className="text-white/90 text-base leading-relaxed">
            Manage your savings jars, Sadaqah giving, budget mapping, 52-week savings challenge, and wish funds offline with complete privacy.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={exportData}
              className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white rounded-xl text-xs font-semibold transition-all"
            >
              <Download size={16} /> Export Backup (.json)
            </button>
            <label className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white rounded-xl text-xs font-semibold cursor-pointer transition-all">
              <Upload size={16} /> Import Backup
              <input type="file" accept=".json" onChange={importData} className="hidden" />
            </label>
          </div>
        </div>
      </div>

      {/* Summary KPI Ribbon */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-navy p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light flex items-center gap-4">
          <div className="p-4 rounded-2xl bg-royal/10 text-royal">
            <PiggyBank size={28} />
          </div>
          <div>
            <div className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Total Savings Jars</div>
            <div className="text-2xl font-bold text-navy dark:text-white">${totalJarSavings.toLocaleString()}</div>
          </div>
        </div>

        <div className="bg-white dark:bg-navy p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light flex items-center gap-4">
          <div className="p-4 rounded-2xl bg-pink/10 text-pink">
            <HeartHandshake size={28} />
          </div>
          <div>
            <div className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Total Sadaqah Given</div>
            <div className="text-2xl font-bold text-navy dark:text-white">${totalSadaqahGiven.toLocaleString()}</div>
          </div>
        </div>

        <div className="bg-white dark:bg-navy p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light flex items-center gap-4">
          <div className="p-4 rounded-2xl bg-green-500/10 text-green-500">
            <ArrowUpRight size={28} />
          </div>
          <div>
            <div className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Net Balance (Map)</div>
            <div className="text-2xl font-bold text-navy dark:text-white">${netBalance.toLocaleString()}</div>
          </div>
        </div>

        <div className="bg-white dark:bg-navy p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light flex items-center gap-4">
          <div className="p-4 rounded-2xl bg-purple-500/10 text-purple-500">
            <Target size={28} />
          </div>
          <div>
            <div className="text-xs text-gray-400 uppercase tracking-wider font-semibold">52-Wk Challenge</div>
            <div className="text-2xl font-bold text-navy dark:text-white">${challengeSavedTotal.toLocaleString()}</div>
          </div>
        </div>
      </div>

      {/* Sub-Module Navigation Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 border-b border-gray-200 dark:border-navy-light">
        {[
          { id: 'bank', label: '1. My Little Bank', icon: PiggyBank },
          { id: 'sadaqah', label: '2. Sadaqah Box', icon: HeartHandshake },
          { id: 'map', label: '3. Money Map', icon: MapPin },
          { id: 'challenge', label: '4. 52-Week Challenge', icon: Target },
          { id: 'wish', label: '5. Wish Fund', icon: Sparkles }
        ].map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-bold whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-royal text-white shadow-md'
                  : 'bg-white dark:bg-navy text-gray-600 dark:text-gray-300 hover:bg-baby/20 dark:hover:bg-navy-light border border-gray-100 dark:border-navy-light'
              }`}
            >
              <Icon size={18} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: MY LITTLE BANK */}
      {activeTab === 'bank' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-navy dark:text-white">Interactive Savings Jars</h2>
              <p className="text-sm text-gray-600 dark:text-gray-300">Watch your jars fill up as your savings grow with animated liquid levels.</p>
            </div>
            <button
              onClick={() => setShowJarModal(true)}
              className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-royal to-pink text-white rounded-2xl font-medium shadow-md hover:shadow-lg transition-all"
            >
              <Plus size={18} /> New Savings Jar
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {treasures.jars.map(jar => {
              const progress = Math.min(100, Math.round((jar.currentBalance / jar.targetAmount) * 100));
              return (
                <div key={jar.id} className="bg-white dark:bg-navy p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light flex flex-col justify-between space-y-6 relative overflow-hidden group">
                  <div>
                    <div className="flex items-start justify-between">
                      <h3 className="text-xl font-bold text-navy dark:text-white">{jar.name}</h3>
                      <button
                        onClick={() => handleDeleteJar(jar.id)}
                        className="p-2 text-gray-400 hover:text-red-500 rounded-xl transition-colors"
                        title="Delete Jar"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <div className="flex items-baseline gap-2 mt-2">
                      <span className="text-3xl font-extrabold text-royal">${jar.currentBalance.toLocaleString()}</span>
                      <span className="text-xs text-gray-400">/ target ${jar.targetAmount.toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Animated Visual Jar with Liquid Fill */}
                  <div className="w-full h-36 bg-gray-100 dark:bg-navy-light rounded-2xl relative overflow-hidden border border-gray-200 dark:border-navy-light flex items-end">
                    <div
                      className="w-full bg-gradient-to-t from-royal to-pink transition-all duration-700 ease-out opacity-80 relative flex items-center justify-center"
                      style={{ height: `${progress}%` }}
                    >
                      <div className="absolute inset-x-0 top-0 h-2 bg-white/40 animate-pulse" />
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-sm font-extrabold px-3 py-1 bg-white/80 dark:bg-navy/80 backdrop-blur-md rounded-full shadow-sm text-navy dark:text-white">
                        {progress}% Completed
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setTxTargetId(jar.id);
                        setTxTargetMode('jar');
                        setTxType('deposit');
                        setShowTransactionModal(true);
                      }}
                      className="flex-1 py-2.5 bg-royal/10 hover:bg-royal hover:text-white text-royal rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1"
                    >
                      <ArrowUpRight size={16} /> Deposit
                    </button>
                    <button
                      onClick={() => {
                        setTxTargetId(jar.id);
                        setTxTargetMode('jar');
                        setTxType('withdrawal');
                        setShowTransactionModal(true);
                      }}
                      className="flex-1 py-2.5 bg-pink/10 hover:bg-pink hover:text-white text-pink rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1"
                    >
                      <ArrowDownRight size={16} /> Withdraw
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Transaction History per Jar */}
          <div className="bg-white dark:bg-navy p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light space-y-4">
            <h3 className="text-lg font-bold text-navy dark:text-white">Savings Transaction History</h3>
            <div className="space-y-3">
              {treasures.jarTransactions.length === 0 ? (
                <p className="text-sm text-gray-400">No transactions recorded yet.</p>
              ) : (
                treasures.jarTransactions.map(tx => {
                  const jar = treasures.jars.find(j => j.id === tx.jarId);
                  return (
                    <div key={tx.id} className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 dark:bg-navy-light/40 border border-gray-100 dark:border-navy-light">
                      <div className="flex items-center gap-3">
                        <div className={`p-2.5 rounded-xl ${tx.type === 'deposit' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                          {tx.type === 'deposit' ? <ArrowUpRight size={18} /> : <ArrowDownRight size={18} />}
                        </div>
                        <div>
                          <div className="text-sm font-bold text-navy dark:text-white">{jar ? jar.name : 'Savings Jar'} — {tx.category}</div>
                          <div className="text-xs text-gray-400">{tx.date} {tx.notes && `• ${tx.notes}`}</div>
                        </div>
                      </div>
                      <div className={`text-sm font-bold ${tx.type === 'deposit' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                        {tx.type === 'deposit' ? '+' : '-'}${tx.amount.toLocaleString()}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: SADAQAH BOX */}
      {activeTab === 'sadaqah' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-navy dark:text-white flex items-center gap-2">
                <HeartHandshake className="text-pink" size={24} /> Sadaqah Box | صندوق الصدقات
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-300">Private charity tracker, monthly giving goals, and non-financial acts of kindness. Kept strictly private and respectful.</p>
            </div>
            <button
              onClick={() => setShowSadaqahModal(true)}
              className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-royal to-pink text-white rounded-2xl font-medium shadow-md hover:shadow-lg transition-all"
            >
              <Plus size={18} /> Record Donation
            </button>
          </div>

          {/* Monthly Giving Goal Progress */}
          <div className="bg-white dark:bg-navy p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-navy dark:text-white">Monthly Giving Goal</h3>
                <p className="text-xs text-gray-400">Target: ${treasures.sadaqahMonthlyGoal} / month</p>
              </div>
              <span className="text-lg font-extrabold text-pink">
                ${totalSadaqahGiven.toLocaleString()} total given
              </span>
            </div>
            <div className="w-full h-4 bg-gray-100 dark:bg-navy-light rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-royal to-pink rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, Math.round((totalSadaqahGiven / (treasures.sadaqahMonthlyGoal * 3)) * 100))}%` }}
              />
            </div>
          </div>

          {/* Sadaqah Ideas: Non-Financial Acts of Kindness */}
          <div className="bg-white dark:bg-navy p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light space-y-4">
            <h3 className="text-lg font-bold text-navy dark:text-white">Sadaqah Ideas: Non-Financial Acts of Kindness</h3>
            <p className="text-xs text-gray-400">The Prophet (ﷺ) said: "Every good act is charity." (Bukhari)</p>

            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Add a new act of kindness..."
                value={newIdeaText}
                onChange={e => setNewIdeaText(e.target.value)}
                className="flex-1 px-4 py-2.5 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
              />
              <button
                onClick={handleAddIdea}
                className="px-5 py-2.5 bg-royal text-white rounded-2xl text-sm font-bold shadow-md hover:bg-royal-light"
              >
                Add Idea
              </button>
            </div>

            <div className="space-y-2.5 pt-2">
              {treasures.sadaqahIdeas.map(idea => (
                <div
                  key={idea.id}
                  onClick={() => toggleSadaqahIdea(idea.id)}
                  className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition-all ${
                    idea.completed
                      ? 'bg-green-500/5 border-green-500/30 text-gray-400 line-through'
                      : 'bg-gray-50 dark:bg-navy-light/30 border-gray-100 dark:border-navy-light text-navy dark:text-white hover:border-royal'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-lg flex items-center justify-center border ${idea.completed ? 'bg-green-500 border-green-500 text-white' : 'border-gray-300 dark:border-gray-600'}`}>
                      {idea.completed && <Check size={14} />}
                    </div>
                    <span className="text-sm font-medium">{idea.title}</span>
                  </div>
                  <span className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Kindness Act</span>
                </div>
              ))}
            </div>
          </div>

          {/* Donation History */}
          <div className="bg-white dark:bg-navy p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light space-y-4">
            <h3 className="text-lg font-bold text-navy dark:text-white">Donation Records</h3>
            <div className="space-y-3">
              {treasures.sadaqahRecords.length === 0 ? (
                <p className="text-sm text-gray-400">No donation records found.</p>
              ) : (
                treasures.sadaqahRecords.map(rec => (
                  <div key={rec.id} className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 dark:bg-navy-light/40 border border-gray-100 dark:border-navy-light">
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-pink/10 text-pink">
                        <HeartHandshake size={18} />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-navy dark:text-white">{rec.category}</div>
                        <div className="text-xs text-gray-400">{rec.date} {rec.notes && `• ${rec.notes}`}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-bold text-pink">${rec.amount.toLocaleString()}</span>
                      <button
                        onClick={() => handleDeleteSadaqah(rec.id)}
                        className="p-1 text-gray-400 hover:text-red-500 rounded"
                        title="Delete Record"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: MONEY MAP */}
      {activeTab === 'map' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-navy dark:text-white flex items-center gap-2">
                <MapPin className="text-royal" size={24} /> Money Map | خريطة الأموال
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-300">Manual income and expense tracking, monthly budgets, and spending summaries.</p>
            </div>
            <button
              onClick={() => setShowMoneyModal(true)}
              className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-royal to-pink text-white rounded-2xl font-medium shadow-md hover:shadow-lg transition-all"
            >
              <Plus size={18} /> Add Transaction
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-navy p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light">
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Total Income</div>
              <div className="text-3xl font-extrabold text-green-600 dark:text-green-400 mt-2">${totalIncome.toLocaleString()}</div>
            </div>
            <div className="bg-white dark:bg-navy p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light">
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Total Expenses</div>
              <div className="text-3xl font-extrabold text-red-600 dark:text-red-400 mt-2">${totalExpense.toLocaleString()}</div>
            </div>
            <div className="bg-white dark:bg-navy p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light">
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Net Savings</div>
              <div className={`text-3xl font-extrabold mt-2 ${netBalance >= 0 ? 'text-royal' : 'text-red-500'}`}>${netBalance.toLocaleString()}</div>
            </div>
          </div>

          {/* Monthly Budgets Progress */}
          <div className="bg-white dark:bg-navy p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light space-y-4">
            <h3 className="text-lg font-bold text-navy dark:text-white">Monthly Budgets per Category</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {treasures.moneyBudgets.map(budget => {
                const spent = treasures.moneyTransactions
                  .filter(t => t.type === 'expense' && t.category === budget.category)
                  .reduce((acc, t) => acc + t.amount, 0);
                const pct = Math.min(100, Math.round((spent / budget.monthlyLimit) * 100));
                return (
                  <div key={budget.category} className="p-4 rounded-2xl bg-gray-50 dark:bg-navy-light/40 border border-gray-100 dark:border-navy-light space-y-2">
                    <div className="flex items-center justify-between text-sm font-bold">
                      <span>{budget.category}</span>
                      <span className="text-xs text-gray-500">${spent} / ${budget.monthlyLimit}</span>
                    </div>
                    <div className="w-full h-2.5 bg-gray-200 dark:bg-navy rounded-full overflow-hidden">
                      <div className={`h-full rounded-full ${pct > 90 ? 'bg-red-500' : 'bg-royal'}`} style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Transactions List */}
          <div className="bg-white dark:bg-navy p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light space-y-4">
            <h3 className="text-lg font-bold text-navy dark:text-white">Transaction Log</h3>
            <div className="space-y-3">
              {treasures.moneyTransactions.length === 0 ? (
                <p className="text-sm text-gray-400">No transactions found.</p>
              ) : (
                treasures.moneyTransactions.map(tx => (
                  <div key={tx.id} className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 dark:bg-navy-light/40 border border-gray-100 dark:border-navy-light">
                    <div className="flex items-center gap-3">
                      <div className={`p-2.5 rounded-xl ${tx.type === 'income' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                        {tx.type === 'income' ? <ArrowUpRight size={18} /> : <ArrowDownRight size={18} />}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-navy dark:text-white">{tx.category}</div>
                        <div className="text-xs text-gray-400">{tx.date} {tx.notes && `• ${tx.notes}`}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={`text-sm font-bold ${tx.type === 'income' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                        {tx.type === 'income' ? '+' : '-'}${tx.amount.toLocaleString()}
                      </span>
                      <button
                        onClick={() => handleDeleteMoneyTx(tx.id)}
                        className="p-1 text-gray-400 hover:text-red-500 rounded"
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: 52-WEEK SAVING CHALLENGE */}
      {activeTab === 'challenge' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-navy p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-navy dark:text-white flex items-center gap-2">
                  <Target className="text-royal" size={24} /> 52-Week Saving Challenge
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-300">Build disciplined saving habits week by week throughout 2027.</p>
              </div>
              <div className="flex items-center gap-4 bg-royal/10 px-6 py-3 rounded-2xl">
                <div>
                  <div className="text-xs text-gray-500 font-bold uppercase">Total Saved</div>
                  <div className="text-xl font-extrabold text-royal">${challengeSavedTotal.toLocaleString()} / ${challengeTotalTarget.toLocaleString()}</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-4 md:grid-cols-13 gap-2 pt-4">
              {treasures.savingChallengeWeeks.map(week => (
                <div
                  key={week.weekNumber}
                  onClick={() => toggleWeekSaved(week.weekNumber)}
                  className={`p-3 rounded-2xl border text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-1 ${
                    week.saved
                      ? 'bg-royal text-white border-royal shadow-sm'
                      : 'bg-gray-50 dark:bg-navy-light/40 text-navy dark:text-white border-gray-200 dark:border-navy-light hover:border-royal'
                  }`}
                >
                  <span className="text-[10px] font-semibold opacity-80">Wk {week.weekNumber}</span>
                  <span className="text-xs font-bold">${week.targetAmount}</span>
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center ${week.saved ? 'bg-white text-royal' : 'border border-gray-300'}`}>
                    {week.saved && <Check size={10} />}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: WISH FUND */}
      {activeTab === 'wish' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-navy dark:text-white flex items-center gap-2">
                <Sparkles className="text-pink" size={24} /> Wish Fund | صندوق الأمنيات
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-300">Dedicated savings goals for purchases, courses, equipment, and personal ambitions.</p>
            </div>
            <button
              onClick={() => setShowWishModal(true)}
              className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-royal to-pink text-white rounded-2xl font-medium shadow-md hover:shadow-lg transition-all"
            >
              <Plus size={18} /> New Wish Fund
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {treasures.wishFunds.map(fund => {
              const progress = Math.min(100, Math.round((fund.currentBalance / fund.targetAmount) * 100));
              return (
                <div key={fund.id} className="bg-white dark:bg-navy p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-navy-light flex flex-col justify-between space-y-6 relative overflow-hidden group">
                  <div>
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-xs font-semibold px-2.5 py-0.5 bg-royal/10 text-royal rounded-full">{fund.category}</span>
                        <h3 className="text-xl font-bold text-navy dark:text-white mt-2">{fund.name}</h3>
                      </div>
                      <button
                        onClick={() => handleDeleteWishFund(fund.id)}
                        className="p-2 text-gray-400 hover:text-red-500 rounded-xl transition-colors"
                        title="Delete Wish Fund"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <div className="flex items-baseline gap-2 mt-3">
                      <span className="text-3xl font-extrabold text-pink">${fund.currentBalance.toLocaleString()}</span>
                      <span className="text-xs text-gray-400">/ target ${fund.targetAmount.toLocaleString()}</span>
                    </div>
                    {fund.wishlistName && (
                      <div className="text-xs text-gray-500 mt-2">
                        Wishlist Item: <a href={fund.wishlistUrl || '#'} target="_blank" rel="noreferrer" className="text-royal underline font-medium">{fund.wishlistName}</a>
                      </div>
                    )}
                  </div>

                  {/* Liquid fill progress indicator */}
                  <div className="w-full h-28 bg-gray-100 dark:bg-navy-light rounded-2xl relative overflow-hidden border border-gray-200 dark:border-navy-light flex items-end">
                    <div
                      className="w-full bg-gradient-to-t from-pink to-royal transition-all duration-700 ease-out opacity-80 relative flex items-center justify-center"
                      style={{ height: `${progress}%` }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-sm font-extrabold px-3 py-1 bg-white/80 dark:bg-navy/80 backdrop-blur-md rounded-full shadow-sm text-navy dark:text-white">
                        {progress}% Funded
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setTxTargetId(fund.id);
                        setTxTargetMode('fund');
                        setTxType('deposit');
                        setShowTransactionModal(true);
                      }}
                      className="flex-1 py-2.5 bg-royal/10 hover:bg-royal hover:text-white text-royal rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1"
                    >
                      <ArrowUpRight size={16} /> Deposit
                    </button>
                    <button
                      onClick={() => {
                        setTxTargetId(fund.id);
                        setTxTargetMode('fund');
                        setTxType('withdrawal');
                        setShowTransactionModal(true);
                      }}
                      className="flex-1 py-2.5 bg-pink/10 hover:bg-pink hover:text-white text-pink rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1"
                    >
                      <ArrowDownRight size={16} /> Withdraw
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* MODAL: NEW SAVINGS JAR */}
      {showJarModal && (
        <div className="fixed inset-0 bg-navy/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-navy max-w-md w-full rounded-3xl shadow-2xl border border-gray-100 dark:border-navy-light p-6 space-y-5">
            <h3 className="text-xl font-bold text-navy dark:text-white">Create Savings Jar</h3>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Jar Name</label>
              <input
                type="text"
                placeholder="e.g. Emergency Reserve"
                value={newJarName}
                onChange={e => setNewJarName(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Target Amount ($)</label>
              <input
                type="number"
                placeholder="2000"
                value={newJarTarget}
                onChange={e => setNewJarTarget(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
              />
            </div>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button onClick={() => setShowJarModal(false)} className="px-4 py-2 bg-gray-100 dark:bg-navy-light rounded-xl text-sm font-medium text-gray-600">Cancel</button>
              <button onClick={handleCreateJar} className="px-5 py-2 bg-royal text-white rounded-xl text-sm font-bold shadow-md">Create Jar</button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: TRANSACTION (DEPOSIT / WITHDRAWAL) */}
      {showTransactionModal && (
        <div className="fixed inset-0 bg-navy/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-navy max-w-md w-full rounded-3xl shadow-2xl border border-gray-100 dark:border-navy-light p-6 space-y-5">
            <h3 className="text-xl font-bold text-navy dark:text-white capitalize">{txType} to {txTargetMode === 'jar' ? 'Savings Jar' : 'Wish Fund'}</h3>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Amount ($)</label>
              <input
                type="number"
                placeholder="100"
                value={txAmount}
                onChange={e => setTxAmount(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Category</label>
              <input
                type="text"
                value={txCategory}
                onChange={e => setTxCategory(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Notes (Optional)</label>
              <input
                type="text"
                placeholder="Monthly allocation..."
                value={txNotes}
                onChange={e => setTxNotes(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
              />
            </div>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button onClick={() => setShowTransactionModal(false)} className="px-4 py-2 bg-gray-100 dark:bg-navy-light rounded-xl text-sm font-medium text-gray-600">Cancel</button>
              <button onClick={handleJarTransaction} className="px-5 py-2 bg-royal text-white rounded-xl text-sm font-bold shadow-md">Confirm {txType}</button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: SADAQAH RECORD */}
      {showSadaqahModal && (
        <div className="fixed inset-0 bg-navy/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-navy max-w-md w-full rounded-3xl shadow-2xl border border-gray-100 dark:border-navy-light p-6 space-y-5">
            <h3 className="text-xl font-bold text-navy dark:text-white">Record Sadaqah Donation</h3>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Amount ($)</label>
              <input
                type="number"
                placeholder="50"
                value={sadaqahAmount}
                onChange={e => setSadaqahAmount(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Category</label>
              <select
                value={sadaqahCategory}
                onChange={e => setSadaqahCategory(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-bold text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
              >
                <option value="Orphan Support">Orphan Support</option>
                <option value="Water Well Project">Water Well Project</option>
                <option value="Food Box / Meals">Food Box / Meals</option>
                <option value="General Charity">General Charity</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Notes (Optional)</label>
              <input
                type="text"
                placeholder="For community outreach..."
                value={sadaqahNotes}
                onChange={e => setSadaqahNotes(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
              />
            </div>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button onClick={() => setShowSadaqahModal(false)} className="px-4 py-2 bg-gray-100 dark:bg-navy-light rounded-xl text-sm font-medium text-gray-600">Cancel</button>
              <button onClick={handleAddSadaqah} className="px-5 py-2 bg-pink text-white rounded-xl text-sm font-bold shadow-md">Record Donation</button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: MONEY TRANSACTION */}
      {showMoneyModal && (
        <div className="fixed inset-0 bg-navy/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-navy max-w-md w-full rounded-3xl shadow-2xl border border-gray-100 dark:border-navy-light p-6 space-y-5">
            <h3 className="text-xl font-bold text-navy dark:text-white">Add Money Transaction</h3>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Type</label>
              <select
                value={moneyType}
                onChange={e => setMoneyType(e.target.value as any)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-bold text-navy dark:text-white"
              >
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Amount ($)</label>
              <input
                type="number"
                placeholder="150"
                value={moneyAmount}
                onChange={e => setMoneyAmount(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Category</label>
              <input
                type="text"
                value={moneyCategory}
                onChange={e => setMoneyCategory(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Notes (Optional)</label>
              <input
                type="text"
                placeholder="Groceries..."
                value={moneyNotes}
                onChange={e => setMoneyNotes(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
              />
            </div>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button onClick={() => setShowMoneyModal(false)} className="px-4 py-2 bg-gray-100 dark:bg-navy-light rounded-xl text-sm font-medium text-gray-600">Cancel</button>
              <button onClick={handleAddMoneyTransaction} className="px-5 py-2 bg-royal text-white rounded-xl text-sm font-bold shadow-md">Add Transaction</button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: WISH FUND */}
      {showWishModal && (
        <div className="fixed inset-0 bg-navy/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-navy max-w-md w-full rounded-3xl shadow-2xl border border-gray-100 dark:border-navy-light p-6 space-y-5">
            <h3 className="text-xl font-bold text-navy dark:text-white">Create Wish Fund</h3>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Fund Name</label>
              <input
                type="text"
                placeholder="e.g. Ergonomic Desk"
                value={wishName}
                onChange={e => setWishName(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Target Amount ($)</label>
              <input
                type="number"
                placeholder="450"
                value={wishTarget}
                onChange={e => setWishTarget(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Category</label>
              <input
                type="text"
                value={wishCategory}
                onChange={e => setWishCategory(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Wishlist Item Name (Optional)</label>
              <input
                type="text"
                placeholder="Standing Desk Pro"
                value={wishItemName}
                onChange={e => setWishItemName(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Wishlist URL (Optional)</label>
              <input
                type="text"
                placeholder="https://..."
                value={wishUrl}
                onChange={e => setWishUrl(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-navy-light border border-gray-200 dark:border-navy-light rounded-2xl text-sm font-medium text-navy dark:text-white focus:outline-none focus:ring-2 focus:ring-royal"
              />
            </div>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button onClick={() => setShowWishModal(false)} className="px-4 py-2 bg-gray-100 dark:bg-navy-light rounded-xl text-sm font-medium text-gray-600">Cancel</button>
              <button onClick={handleCreateWishFund} className="px-5 py-2 bg-royal text-white rounded-xl text-sm font-bold shadow-md">Create Wish Fund</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
