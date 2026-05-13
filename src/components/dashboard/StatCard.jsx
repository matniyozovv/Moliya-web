import React from 'react';
import { motion } from 'motion/react';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import { formatCurrency } from '../../lib/utils';

export default function StatCard({ label, value, trend, icon: Icon, color }) {
  const colors = {
    cyan: "from-cyan-500/20 to-cyan-500/5 border-cyan-500/20 text-cyan-400 shadow-cyan-500/10",
    violet: "from-violet-500/20 to-violet-500/5 border-violet-500/20 text-violet-400 shadow-violet-500/10",
    green: "from-emerald-500/20 to-emerald-500/5 border-emerald-500/20 text-emerald-400 shadow-emerald-500/10",
    orange: "from-orange-500/20 to-orange-500/5 border-orange-500/20 text-orange-400 shadow-orange-500/10",
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5, scale: 1.02 }}
      className={`bg-gradient-to-br ${colors[color]} border backdrop-blur-xl p-6 rounded-[2rem] relative overflow-hidden group transition-all duration-300 shadow-lg`}
    >
      <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/5 rounded-full blur-3xl group-hover:bg-white/10 transition-all duration-500"></div>
      
      <div className="flex items-start justify-between relative z-10 h-full">
        <div className="flex flex-col justify-between h-full">
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">{label}</p>
            <h3 className="text-2xl font-black text-slate-100 mb-4">{value}</h3>
          </div>
          
          {trend && (
            <div className={`flex items-center gap-1.5 text-xs font-bold p-1 pr-3 rounded-full w-fit ${trend > 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
              <div className={`p-1 rounded-full ${trend > 0 ? 'bg-emerald-500/20' : 'bg-rose-500/20'}`}>
                {trend > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              </div>
              {Math.abs(trend)}% vs o'tgan oy
            </div>
          )}
        </div>

        <div className={`p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md group-hover:scale-110 transition-transform duration-500`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
    </motion.div>
  );
}
