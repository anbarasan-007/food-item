import React from 'react';
import { motion } from 'motion/react';
import { useGame } from '../context/GameContext';
import { CheckCircle2, Scroll, Briefcase, GraduationCap, Calendar } from 'lucide-react';
const quests = [
    {
        id: 1,
        role: 'Senior Frontend Engineer',
        company: 'TechCorp Industries',
        period: '2021 - Present',
        type: 'Main Quest',
        icon: <Briefcase size={20}/>,
        status: 'In Progress',
        description: 'Leading the frontend architecture migration to React. Mentoring junior developers. Optimizing CI/CD pipelines.',
        rewards: ['Leadership +5', 'React +10', 'System Design +8']
    },
    {
        id: 2,
        role: 'Full Stack Developer',
        company: 'StartUp Inc.',
        period: '2019 - 2021',
        type: 'Side Quest',
        icon: <Briefcase size={20}/>,
        status: 'Completed',
        description: 'Developed and launched 3 major products. Integrated payment gateways and real-time features using WebSockets.',
        rewards: ['Startup Hustle +15', 'Full Stack +10', 'Deployment +5']
    },
    {
        id: 3,
        role: 'Computer Science Degree',
        company: 'University of Tech',
        period: '2015 - 2019',
        type: 'Tutorial',
        icon: <GraduationCap size={20}/>,
        status: 'Completed',
        description: 'Bachelor of Science in Computer Science. Graduated with Honors. Focused on Algorithms and Data Structures.',
        rewards: ['CS Fundamentals +50', 'Algorithm Analysis +20']
    }
];
export const QuestLog = () => {
    const { unlockAchievement } = useGame();
    return (<motion.div className="bg-slate-900 p-6 rounded-xl border-2 border-slate-700 mt-8" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} onViewportEnter={() => unlockAchievement('viewed_quests')}>
      <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-3">
        <span className="text-yellow-500">📜</span> Quest Log
      </h2>

      <div className="space-y-6 relative">
        {/* Timeline Line */}
        <div className="absolute left-6 top-4 bottom-4 w-1 bg-slate-800 rounded-full md:left-8"/>

        {quests.map((quest, index) => (<QuestItem key={quest.id} quest={quest} index={index}/>))}
      </div>
    </motion.div>);
};
const QuestItem = ({ quest, index }) => {
    const isCompleted = quest.status === 'Completed';
    return (<motion.div className="relative pl-16 md:pl-20" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.2 }} viewport={{ once: true }}>
      {/* Icon Node */}
      <div className={`absolute left-2 md:left-4 top-0 w-10 h-10 rounded-full border-4 flex items-center justify-center z-10 bg-slate-900 ${isCompleted ? 'border-green-500 text-green-500' : 'border-yellow-500 text-yellow-500'}`}>
        {isCompleted ? <CheckCircle2 size={18}/> : <Scroll size={18}/>}
      </div>

      <div className="bg-slate-800/50 p-5 rounded-lg border border-slate-700 hover:bg-slate-800 transition-colors group">
        <div className="flex flex-col md:flex-row justify-between md:items-start gap-2 mb-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className={`text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wider ${quest.type === 'Main Quest' ? 'bg-orange-500/20 text-orange-400' :
            quest.type === 'Side Quest' ? 'bg-blue-500/20 text-blue-400' : 'bg-green-500/20 text-green-400'}`}>
                {quest.type}
              </span>
              <span className={`text-xs font-bold ${isCompleted ? 'text-green-500' : 'text-yellow-500'}`}>
                [{quest.status}]
              </span>
            </div>
            <h3 className="text-xl font-bold text-white group-hover:text-yellow-400 transition-colors">{quest.role}</h3>
            <div className="text-slate-400 font-medium flex items-center gap-2">
               {quest.icon} {quest.company}
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-500 font-mono">
            <Calendar size={14}/>
            {quest.period}
          </div>
        </div>
        
        <p className="text-slate-300 mb-4 leading-relaxed">
          {quest.description}
        </p>

        <div className="bg-slate-900/50 p-3 rounded border border-slate-800">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Rewards</div>
          <div className="flex flex-wrap gap-2">
            {quest.rewards.map((reward) => (<span key={reward} className="text-xs font-mono text-yellow-500 bg-yellow-500/10 px-2 py-1 rounded border border-yellow-500/20">
                {reward}
              </span>))}
          </div>
        </div>
      </div>
    </motion.div>);
};
