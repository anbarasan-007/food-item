import React from 'react';
import { useGame } from '../context/GameContext';
import { motion } from 'motion/react';
import { Trophy } from 'lucide-react';
export const HUD = () => {
    const { level, xp, xpToNextLevel, achievements } = useGame();
    const unlockedCount = achievements.filter(a => a.unlocked).length;
    const totalAchievements = achievements.length;
    return (<motion.div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2 pointer-events-none" initial={{ opacity: 0, x: 100 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1 }}>
      <div className="bg-slate-900/90 backdrop-blur border border-slate-700 p-3 rounded-lg shadow-xl flex items-center gap-4 text-white min-w-[200px] pointer-events-auto">
        <div className="flex flex-col items-center justify-center w-10 h-10 bg-slate-800 rounded-full border-2 border-yellow-500 font-bold text-yellow-500">
          {level}
        </div>
        <div className="flex-1">
           <div className="flex justify-between text-xs font-bold text-slate-400 mb-1">
             <span>Level {level}</span>
             <span>{Math.floor((xp / xpToNextLevel) * 100)}%</span>
           </div>
           <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
             <motion.div className="h-full bg-yellow-500" initial={{ width: 0 }} animate={{ width: `${(xp / xpToNextLevel) * 100}%` }}/>
           </div>
        </div>
      </div>

      <div className="bg-slate-900/90 backdrop-blur border border-slate-700 p-2 px-4 rounded-full shadow-xl flex items-center gap-2 text-white text-xs font-bold pointer-events-auto hover:bg-slate-800 transition-colors cursor-help group relative">
        <Trophy size={14} className="text-yellow-500"/>
        <span>{unlockedCount} / {totalAchievements} Achievements</span>
        
        {/* Tooltip for achievements */}
        <div className="absolute bottom-full right-0 mb-2 w-64 bg-slate-900 border border-slate-700 rounded-lg p-4 shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none group-hover:pointer-events-auto">
          <h4 className="text-sm font-bold text-white mb-2 border-b border-slate-800 pb-2">Achievements</h4>
          <div className="space-y-2">
            {achievements.map(a => (<div key={a.id} className={`flex items-center gap-2 text-xs ${a.unlocked ? 'text-green-400' : 'text-slate-600'}`}>
                <span>{a.unlocked ? '✅' : '🔒'}</span>
                <span className={a.unlocked ? '' : 'line-through decoration-slate-600'}>{a.title}</span>
              </div>))}
          </div>
        </div>
      </div>
    </motion.div>);
};
