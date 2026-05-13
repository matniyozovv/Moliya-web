import React from 'react';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  PieChart, 
  MessageSquare, 
  Settings, 
  User, 
  LogOut,
  TrendingUp,
  Wallet,
  History
} from 'lucide-react';
import { cn } from '../../lib/utils';

const MenuItem = ({ icon: Icon, label, active, onClick }) => (
  <motion.button
    whileHover={{ x: 5, backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
    whileTap={{ scale: 0.95 }}
    onClick={onClick}
    className={cn(
      "flex items-center gap-3 w-full p-3 rounded-xl transition-all duration-200 group text-sm font-medium",
      active 
        ? "bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-400 border border-cyan-500/30" 
        : "text-slate-400 hover:text-slate-200"
    )}
  >
    <Icon className={cn("w-5 h-5", active ? "text-cyan-400" : "group-hover:text-slate-200")} />
    <span>{label}</span>
    {active && (
      <motion.div 
        layoutId="active-pill"
        className="ml-auto w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]"
      />
    )}
  </motion.button>
);

export default function Sidebar({ activeTab, setActiveTab }) {
  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'analytics', icon: PieChart, label: 'Analitika' },
    { id: 'history', icon: History, label: 'Tarix' },
    { id: 'assistant', icon: MessageSquare, label: 'AI Yordamchi' },
    { id: 'profile', icon: User, label: 'Profil' },
  ];

  return (
    <div className="w-64 h-screen bg-[#0a0c10] border-r border-white/5 flex flex-col p-6 sticky top-0 shrink-0">
      <div className="flex items-center gap-2 mb-10 pl-2">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
          <TrendingUp className="text-white w-5 h-5" />
        </div>
        <h1 className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
          Moliya AI
        </h1>
      </div>

      <div className="flex-1 space-y-2">
        <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold mb-4 pl-3">Asosiy</p>
        {menuItems.map((item) => (
          <MenuItem
            key={item.id}
            {...item}
            active={activeTab === item.id}
            onClick={() => setActiveTab(item.id)}
          />
        ))}
      </div>

      <div className="pt-6 border-t border-white/5 space-y-2">
        <MenuItem
          icon={Settings}
          label="Sozlamalar"
          active={activeTab === 'settings'}
          onClick={() => setActiveTab('settings')}
        />
        <button className="flex items-center gap-3 w-full p-3 rounded-xl text-slate-500 hover:text-red-400 hover:bg-red-500/5 transition-all duration-200 text-sm font-medium">
          <LogOut className="w-5 h-5" />
          <span>Chiqish</span>
        </button>
      </div>

      <div className="mt-6 p-4 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 relative overflow-hidden group">
        <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/20 transition-all duration-500"></div>
        <div className="relative z-10">
          <p className="text-xs text-cyan-300 font-medium mb-1">PRO Reja</p>
          <p className="text-[10px] text-slate-400 mb-3">Cheksiz AI tahlillar va hisobotlar.</p>
          <button className="w-full py-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg text-white text-[10px] font-bold hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] transition-all duration-300">
            YUKALISH
          </button>
        </div>
      </div>
    </div>
  );
}
