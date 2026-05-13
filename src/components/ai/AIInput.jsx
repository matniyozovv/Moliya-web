import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Mic, Send, Loader2, CheckCircle2, XCircle } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import { parseExpenseAI } from '../../services/geminiService';
import confetti from 'canvas-confetti';

export default function AIInput({ onComplete }) {
  const [text, setText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [status, setStatus] = useState(null); // 'success' | 'error'
  const { dispatch } = useFinance();

  const handleProcess = async () => {
    if (!text.trim()) return;

    setIsProcessing(true);
    setStatus(null);
    
    try {
      const result = await parseExpenseAI(text);
      
      const newExpense = {
        ...result,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
      };

      dispatch({ type: 'ADD_EXPENSE', payload: newExpense });
      
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#22d3ee', '#3b82f6', '#10b981']
      });

      setStatus('success');
      setText('');
      
      setTimeout(() => {
        setStatus(null);
        if (onComplete) onComplete();
      }, 2000);

    } catch (error) {
      console.error(error);
      setStatus('error');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-8 rounded-[2.5rem] bg-[#111318] border border-white/5 shadow-2xl relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent shadow-[0_0_20px_rgba(34,211,238,0.5)]"></div>
      
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20">
          <Sparkles className="w-5 h-5 text-cyan-400" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-100">AI Xarajatlar Tahlilchisi</h2>
          <p className="text-xs text-slate-500">Tabiiy tilda yozing, AI hammasini o'zi bajaradi</p>
        </div>
      </div>

      <div className="relative group">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder='Masalan: "Bugun tushlikka 45 ming so&apos;m sarflandi"'
          className="w-full h-32 bg-white/5 border border-white/10 rounded-2xl p-4 text-slate-200 placeholder:text-slate-600 outline-none focus:border-cyan-500/50 transition-all resize-none"
        />
        
        <div className="absolute bottom-4 right-4 flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-3 rounded-full bg-white/5 text-slate-400 hover:text-cyan-400 border border-white/10 hover:border-cyan-500/30 transition-all"
          >
            <Mic className="w-5 h-5" />
          </motion.button>
          
          <motion.button
            disabled={isProcessing || !text.trim()}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleProcess}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl text-white font-bold disabled:opacity-50 transition-all shadow-lg hover:shadow-cyan-500/20"
          >
            {isProcessing ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : status === 'success' ? (
              <CheckCircle2 className="w-5 h-5" />
            ) : status === 'error' ? (
              <XCircle className="w-5 h-5" />
            ) : (
              <>
                <Send className="w-5 h-5" />
                Saqlash
              </>
            )}
          </motion.button>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        <p className="text-[10px] text-slate-600 font-bold uppercase tracking-widest w-full mb-1">Misollar:</p>
        {["Taksi 12000", "Bozordan 150$", "Kofe uchun 5 ming"].map((example) => (
          <button 
            key={example}
            onClick={() => setText(example)}
            className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-slate-400 hover:text-cyan-300 hover:border-cyan-500/30 transition-all"
          >
            {example}
          </button>
        ))}
      </div>

      <AnimatePresence>
        {isProcessing && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#0a0c10]/60 backdrop-blur-sm flex items-center justify-center rounded-[2.5rem] z-20"
          >
            <div className="text-center">
              <div className="relative mb-4">
                <div className="w-16 h-16 rounded-full border-2 border-cyan-500/30 border-t-cyan-500 animate-spin"></div>
                <Sparkles className="absolute inset-0 m-auto w-6 h-6 text-cyan-400 animate-pulse" />
              </div>
              <p className="text-cyan-400 font-bold tracking-widest text-xs uppercase animate-pulse">AI tahlil qilmoqda...</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
