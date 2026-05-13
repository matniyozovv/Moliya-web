import React from 'react';
import { Search, Bell, Moon, Sun, Plus } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { motion } from 'motion/react';

export default function Navbar({ onAddClick }) {
  const { state } = useFinance();

  return (
    <nav className="h-20 border-b border-white/5 bg-[#0a0c10]/80 backdrop-blur-xl px-8 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative w-96 group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
          <input 
            type="text" 
            placeholder="Xarajatlarni qidirish..." 
            className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm text-slate-200 outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onAddClick}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl text-white text-sm font-bold shadow-[0_0_20px_rgba(34,211,238,0.2)] hover:shadow-[0_0_25px_rgba(34,211,238,0.4)] transition-all"
        >
          <Plus className="w-4 h-4" />
          Yangi Xarajat
        </motion.button>

        <div className="flex items-center gap-3 pr-6 border-r border-white/10">
          <motion.button 
            whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
            className="p-2.5 rounded-xl text-slate-400 hover:text-slate-200 transition-colors"
          >
            <Bell className="w-5 h-5" />
          </motion.button>
          <motion.button 
            whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
            className="p-2.5 rounded-xl text-slate-400 hover:text-slate-200 transition-colors"
          >
            <Moon className="w-5 h-5" />
          </motion.button>
        </div>

        <div className="flex items-center gap-3 pl-2 cursor-pointer group">
          <div className="text-right">
            <p className="text-sm font-bold text-slate-200 group-hover:text-cyan-400 transition-colors">{state.user.name}</p>
            <p className="text-[10px] text-slate-500 font-medium">Oddiy Foydalanuvchi</p>
          </div>
          <div className="w-10 h-10 rounded-xl overflow-hidden border border-white/10 group-hover:border-cyan-500/50 transition-all">
            <img src={state.user.avatar} alt="Profile" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </nav>
  );
}
