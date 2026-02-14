import React from 'react';
import { motion } from 'motion/react';
import { useGame } from '../context/GameContext';
import { Sword, Map, Mail, Github, Linkedin } from 'lucide-react';
export const HeroProfile = () => {
    const { level, xp, xpToNextLevel } = useGame();
    const xpPercentage = (xp / xpToNextLevel) * 100;
    return (<div className="relative bg-slate-900 text-white p-8 rounded-xl border-4 border-slate-700 shadow-[0_0_20px_rgba(0,0,0,0.5)] overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <Map size={200}/>
      </div>

      <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
        <div className="relative group">
          <div className="w-40 h-40 rounded-full border-4 border-yellow-500 overflow-hidden shadow-[0_0_20px_rgba(234,179,8,0.5)]">
            <img src="https://images.unsplash.com/photo-1656761185428-951b06621492?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnB1bmslMjBnYW1lciUyMGF2YXRhcnxlbnwxfHx8fDE3NzA4MTg3NTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" alt="Profile" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"/>
          </div>
          <div className="absolute -bottom-2 -right-2 bg-yellow-600 text-white w-12 h-12 flex items-center justify-center rounded-full border-4 border-slate-900 font-bold shadow-lg">
            {level}
          </div>
        </div>

        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-wider mb-2 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 drop-shadow-sm">
            Alex Developer
          </h1>
          <p className="text-xl text-cyan-400 font-mono mb-4 flex items-center justify-center md:justify-start gap-2">
            <Sword size={20} className="inline"/> Full Stack Engineer Class
          </p>
          
          <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-6">
             <a href="#" className="flex items-center gap-2 px-4 py-2 bg-slate-800 rounded-lg hover:bg-slate-700 border border-slate-600 transition-colors">
               <Mail size={18} className="text-blue-400"/>
               <span className="text-sm">alex@example.com</span>
             </a>
             <a href="#" className="flex items-center gap-2 px-4 py-2 bg-slate-800 rounded-lg hover:bg-slate-700 border border-slate-600 transition-colors">
               <Github size={18} className="text-purple-400"/>
               <span className="text-sm">github.com/alex</span>
             </a>
             <a href="#" className="flex items-center gap-2 px-4 py-2 bg-slate-800 rounded-lg hover:bg-slate-700 border border-slate-600 transition-colors">
               <Linkedin size={18} className="text-blue-600"/>
               <span className="text-sm">linkedin.com/in/alex</span>
             </a>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-slate-400">
              <span>Current XP</span>
              <span>Next Level</span>
            </div>
            <div className="h-6 bg-slate-800 rounded-full overflow-hidden border border-slate-600 relative">
              <motion.div className="h-full bg-gradient-to-r from-green-500 to-emerald-400" initial={{ width: 0 }} animate={{ width: `${xpPercentage}%` }} transition={{ type: "spring", stiffness: 50, damping: 20 }}/>
              <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white drop-shadow-md">
                {xp} / {xpToNextLevel} XP
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-8 grid grid-cols-3 gap-4 border-t border-slate-700 pt-6">
         <StatBox label="STR" value={85} sub="Coding"/>
         <StatBox label="INT" value={92} sub="Problem Solving"/>
         <StatBox label="DEX" value={78} sub="Design"/>
      </div>
    </div>);
};
const StatBox = ({ label, value, sub }) => (<div className="bg-slate-800/50 p-3 rounded-lg border border-slate-700 text-center hover:bg-slate-800 transition-colors">
    <div className="text-xs text-slate-500 font-bold mb-1">{sub}</div>
    <div className="text-2xl font-black text-white">{label}</div>
    <div className="text-sm font-mono text-yellow-500">{value}</div>
  </div>);
