import React, { useState, useEffect } from 'react';
import { FinanceProvider, useFinance } from './context/FinanceContext';
import Sidebar from './components/layout/Sidebar';
import Navbar from './components/layout/Navbar';
import StatCard from './components/dashboard/StatCard';
import { MainChart, CategoryChart } from './components/dashboard/ExpenseChart';
import AIInput from './components/ai/AIInput';
import AIChatbot from './components/ai/AIChatbot';
import { 
  Wallet, 
  TrendingUp, 
  CreditCard, 
  Zap, 
  ArrowUpRight, 
  Calendar,
  Filter,
  Download,
  AlertCircle,
  Plus,
  Trash2,
  Sparkles,
  Search,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { formatCurrency, cn } from './lib/utils';
import { getFinancialAdvice } from './services/geminiService';
import jsPDF from 'jspdf';

function DashboardView() {
  const { state, dispatch } = useFinance();
  const [advice, setAdvice] = useState('');
  const [isLoadingAdvice, setIsLoadingAdvice] = useState(false);

  useEffect(() => {
    const fetchAdvice = async () => {
      setIsLoadingAdvice(true);
      const res = await getFinancialAdvice(state.expenses, state.budget);
      setAdvice(res);
      setIsLoadingAdvice(false);
    };
    if (state.expenses.length > 0) fetchAdvice();
  }, [state.expenses.length, state.budget]);

  const totalSpent = state.expenses.reduce((acc, curr) => acc + (curr.currency === 'USD' ? curr.amount : curr.amount / 12500), 0);
  const remainingBudget = state.budget - totalSpent;
  const healthScore = Math.max(0, Math.min(100, (remainingBudget / state.budget) * 100));

  const chartData = [
    { name: 'Dush', value: 400 },
    { name: 'Sesh', value: 700 },
    { name: 'Chor', value: 500 },
    { name: 'Pay', value: 900 },
    { name: 'Jum', value: 1200 },
    { name: 'Shan', value: 1500 },
    { name: 'Yak', value: 1100 },
  ];

  const categoryData = state.expenses.reduce((acc, curr) => {
    const existing = acc.find(a => a.name === curr.category);
    const usdVal = curr.currency === 'USD' ? curr.amount : curr.amount / 12500;
    if (existing) existing.value += usdVal;
    else acc.push({ name: curr.category, value: usdVal });
    return acc;
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header Info */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-slate-100">Xush kelibsiz, {state.user.name}!</h1>
          <p className="text-slate-500 font-medium">Sizning moliyaviy holatingiz bugun a'lo darajada.</p>
        </div>
        <div className="flex gap-3">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-slate-300 text-sm font-bold"
          >
            <Calendar className="w-4 h-4 text-cyan-400" />
            May 2026
          </motion.button>
          <motion.button 
             whileHover={{ scale: 1.05 }}
             className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-slate-300 text-sm font-bold"
          >
            <Download className="w-4 h-4 text-cyan-400" />
            Hisobot
          </motion.button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          label="Jami Balans" 
          value={formatCurrency(state.budget, 'USD')} 
          trend={12.5} 
          icon={Wallet} 
          color="cyan" 
        />
        <StatCard 
          label="Sarflandi" 
          value={formatCurrency(totalSpent, 'USD')} 
          trend={-4.2} 
          icon={TrendingUp} 
          color="violet" 
        />
        <StatCard 
          label="Qoldi" 
          value={formatCurrency(remainingBudget, 'USD')} 
          trend={5.1} 
          icon={CreditCard} 
          color="green" 
        />
        <StatCard 
          label="Moliyaviy Salomatlik" 
          value={`${healthScore.toFixed(0)}%`} 
          trend={2} 
          icon={Zap} 
          color="orange" 
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Analytics */}
        <div className="lg:col-span-2 space-y-8">
          <div className="p-8 rounded-[2.5rem] bg-[#111318] border border-white/5 shadow-xl">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-xl font-bold text-slate-100">Haftalik Dinamika</h3>
                <p className="text-xs text-slate-500">Xarajatlarning o'zgarish grafigi</p>
              </div>
              <div className="flex gap-2">
                {['Hafta', 'Oy', 'Yil'].map((t) => (
                  <button key={t} className={cn("px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all", t === 'Hafta' ? "bg-cyan-500 text-white shadow-lg shadow-cyan-500/20" : "bg-white/5 text-slate-500 hover:text-slate-300")}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <MainChart data={chartData} />
          </div>

          <div className="p-8 rounded-[2.5rem] bg-[#111318] border border-white/5 shadow-xl">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-bold text-slate-100">Oxirgi Amallar</h3>
              <button className="text-xs font-bold text-cyan-400 hover:underline">Hammasini ko'rish</button>
            </div>
            <div className="space-y-4">
              {state.expenses.slice(0, 5).map((exp) => (
                <div key={exp.id} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-all group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-200">{exp.description}</p>
                      <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{exp.category} • {new Date(exp.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-black text-rose-400">-{formatCurrency(exp.amount, exp.currency)}</p>
                    <p className="text-[10px] text-slate-600 font-bold uppercase tracking-widest">Muvaffaqiyatli</p>
                  </div>
                </div>
              ))}
              {state.expenses.length === 0 && (
                <div className="text-center py-10 opacity-50">
                  <AlertCircle className="w-10 h-10 mx-auto mb-2 text-slate-600" />
                  <p className="text-sm font-medium">Hozircha amallar yo'q</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-8">
          <div className="p-8 rounded-[2.5rem] bg-gradient-to-br from-cyan-600 to-blue-700 shadow-2xl relative overflow-hidden group">
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-cyan-200" />
                <h3 className="font-bold text-white uppercase tracking-widest text-xs">AI Maslahatchi</h3>
              </div>
              <div className="text-cyan-50 text-sm leading-relaxed mb-6 italic">
                {isLoadingAdvice ? (
                  <div className="space-y-2">
                    <div className="h-4 bg-white/20 rounded w-full animate-pulse"></div>
                    <div className="h-4 bg-white/20 rounded w-5/6 animate-pulse"></div>
                    <div className="h-4 bg-white/20 rounded w-4/6 animate-pulse"></div>
                  </div>
                ) : advice ? (
                  advice
                ) : (
                  "Xarajatlaringizni qo'shing va men sizga aqlli maslahatlar beraman."
                )}
              </div>
              <button className="w-full py-3 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-xl text-white text-xs font-bold transition-all border border-white/20">
                BATAFSIL TAHLIL
              </button>
            </div>
          </div>

          <div className="p-8 rounded-[2.5rem] bg-[#111318] border border-white/5 shadow-xl">
             <div className="flex items-center justify-between mb-4">
               <h3 className="text-sm font-bold text-slate-100 uppercase tracking-widest">Budjet Maqsadi</h3>
               <span className="text-xs font-black text-cyan-400">{healthScore.toFixed(0)}%</span>
             </div>
             <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden mb-4">
               <motion.div 
                 initial={{ width: 0 }}
                 animate={{ width: `${healthScore}%` }}
                 transition={{ duration: 1.5, ease: "easeOut" }}
                 className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 shadow-[0_0_10px_rgba(34,211,238,0.5)]"
               />
             </div>
             <p className="text-[10px] text-slate-500 font-medium">Siz o'z budjetingizning {healthScore.toFixed(0)}% qismini saqlab qoldingiz. Yaxshi natija!</p>
          </div>

          <div className="p-8 rounded-[2.5rem] bg-[#111318] border border-white/5 shadow-xl">
             <h3 className="text-xl font-bold text-slate-100 mb-6 text-center">Kategoriyalar</h3>
             <CategoryChart data={categoryData.length > 0 ? categoryData : [{name: 'Bo\'sh', value: 1}]} />
             <div className="mt-6 space-y-3">
               {categoryData.map((cat, i) => (
                 <div key={i} className="flex items-center justify-between">
                   <div className="flex items-center gap-2">
                     <div className="w-2 h-2 rounded-full" style={{ backgroundColor: ['#22d3ee', '#8b5cf6', '#10b981', '#f59e0b'][i % 4] }}></div>
                     <span className="text-xs text-slate-400 font-medium">{cat.name}</span>
                   </div>
                   <span className="text-xs font-bold text-slate-200">{formatCurrency(cat.value, 'USD')}</span>
                 </div>
               ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HistoryView() {
  const { state, dispatch } = useFinance();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredExpenses = state.expenses.filter(e => 
    e.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-slate-100">Xarajatlar Tarixi</h1>
          <p className="text-slate-500 font-medium">Barcha o'tgan amallaringiz ro'yxati.</p>
        </div>
        <div className="relative group w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
          <input 
            type="text" 
            placeholder="Tarixdan qidirish..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm text-slate-200 outline-none focus:border-cyan-500/50 transition-all"
          />
        </div>
      </div>

      <div className="bg-[#111318] border border-white/5 rounded-[2.5rem] overflow-hidden shadow-xl">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/5 bg-white/2">
              <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-slate-500">Sana</th>
              <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-slate-500">Tavsif</th>
              <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-slate-500">Kategoriya</th>
              <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-slate-500">Miqdor</th>
              <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-widest text-slate-500">Amal</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {filteredExpenses.map((exp) => (
              <tr key={exp.id} className="hover:bg-white/2 transition-colors">
                <td className="px-8 py-6 text-sm text-slate-400 font-medium">{new Date(exp.createdAt).toLocaleDateString()}</td>
                <td className="px-8 py-6 text-sm text-slate-200 font-bold">{exp.description}</td>
                <td className="px-8 py-6">
                  <span className="px-3 py-1 rounded-lg bg-cyan-500/10 text-cyan-400 text-[10px] font-bold uppercase tracking-widest border border-cyan-500/20">
                    {exp.category}
                  </span>
                </td>
                <td className="px-8 py-6 text-sm font-black text-rose-400">-{formatCurrency(exp.amount, exp.currency)}</td>
                <td className="px-8 py-6">
                   <button 
                    onClick={() => dispatch({ type: 'DELETE_EXPENSE', payload: exp.id })}
                    className="p-2 rounded-lg hover:bg-rose-500/10 text-slate-600 hover:text-rose-400 transition-all"
                   >
                     <Trash2 className="w-4 h-4" />
                   </button>
                </td>
              </tr>
            ))}
            {filteredExpenses.length === 0 && (
              <tr>
                <td colSpan="5" className="px-8 py-20 text-center text-slate-600 font-bold">
                  Hech qanday natija topilmadi.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function MainLayout({ children, activeTab, setActiveTab, onAddClick }) {
  return (
    <div className="flex min-h-screen bg-[#0a0c10] text-slate-200 selection:bg-cyan-500/30 selection:text-cyan-200">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="flex-1 flex flex-col max-h-screen overflow-hidden">
        <Navbar onAddClick={onAddClick} />
        <main className="flex-1 overflow-y-auto p-12 custom-scrollbar">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
      <AIChatbot />
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardView />;
      case 'history': return <HistoryView />;
      case 'assistant': return (
        <div className="h-full flex items-center justify-center p-20">
          <div className="text-center">
             <div className="w-24 h-24 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-3xl mx-auto flex items-center justify-center shadow-2xl mb-6">
                <Sparkles className="w-12 h-12 text-white" />
             </div>
             <h2 className="text-3xl font-black mb-4">AI Moliyaviy Yordamchi</h2>
             <p className="text-slate-500 mb-8 max-w-md mx-auto">O'ng pastki burchakdagi tugmani bosib, AI bilan moliya haqida istalgan mavzuda suhbatlashing.</p>
          </div>
        </div>
      );
      default: return <DashboardView />;
    }
  };

  return (
    <FinanceProvider>
      <MainLayout 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        onAddClick={() => setIsAddModalOpen(true)}
      >
        {renderContent()}
      </MainLayout>

      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            ></motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative z-10 w-full max-w-2xl"
            >
              <AIInput onComplete={() => setIsAddModalOpen(false)} />
              <button 
                onClick={() => setIsAddModalOpen(false)}
                className="absolute -top-4 -right-4 w-10 h-10 bg-white/10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all"
              >
                <X className="w-6 h-6" />
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </FinanceProvider>
  );
}

// Minimal global scrollbar style
const styles = `
  .custom-scrollbar::-webkit-scrollbar {
    width: 6px;
  }
  .custom-scrollbar::-webkit-scrollbar-track {
    background: transparent;
  }
  .custom-scrollbar::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.05);
    border-radius: 10px;
  }
  .custom-scrollbar::-webkit-scrollbar-thumb:hover {
    background: rgba(255, 255, 255, 0.1);
  }
`;

if (typeof document !== 'undefined') {
  const styleSheet = document.createElement("style");
  styleSheet.innerText = styles;
  document.head.appendChild(styleSheet);
}
