import React from 'react';
import { motion } from 'motion/react';
import { useGame } from '../context/GameContext';
import { Zap, Database, Globe, Cpu, Layout, Server } from 'lucide-react';
const skills = [
    { name: 'React', level: 90, icon: <Zap className="text-blue-400"/>, type: 'Frontend' },
    { name: 'TypeScript', level: 85, icon: <Cpu className="text-blue-600"/>, type: 'Language' },
    { name: 'Node.js', level: 80, icon: <Server className="text-green-500"/>, type: 'Backend' },
    { name: 'CSS/Tailwind', level: 95, icon: <Layout className="text-cyan-400"/>, type: 'Frontend' },
    { name: 'PostgreSQL', level: 75, icon: <Database className="text-indigo-400"/>, type: 'Database' },
    { name: 'GraphQL', level: 70, icon: <Globe className="text-pink-500"/>, type: 'API' },
];
export const SkillTree = () => {
    const { unlockAchievement } = useGame();
    return (<motion.div className="bg-slate-900 p-6 rounded-xl border-2 border-slate-700 mt-8" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} onViewportEnter={() => unlockAchievement('scrolled_skills')}>
      <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-3">
        <span className="text-yellow-500">⚡</span> Skill Tree
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skills.map((skill, index) => (<SkillBar key={skill.name} skill={skill} index={index}/>))}
      </div>
    </motion.div>);
};
const SkillBar = ({ skill, index }) => {
    return (<div className="group">
      <div className="flex justify-between items-end mb-2">
        <div className="flex items-center gap-2 text-white font-bold">
          {skill.icon}
          <span>{skill.name}</span>
        </div>
        <div className="text-xs text-slate-400 font-mono">{skill.type} • Lvl {skill.level}</div>
      </div>
      <div className="h-4 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
        <motion.div className="h-full bg-gradient-to-r from-cyan-500 to-blue-600 relative overflow-hidden" initial={{ width: 0 }} whileInView={{ width: `${skill.level}%` }} transition={{ duration: 1, delay: index * 0.1, ease: "easeOut" }} viewport={{ once: true }}>
          {/* Shimmer effect */}
          <motion.div className="absolute top-0 bottom-0 left-0 w-full bg-white opacity-20 transform -skew-x-12" initial={{ x: '-100%' }} animate={{ x: '100%' }} transition={{ repeat: Infinity, duration: 2, repeatDelay: 1 }}/>
        </motion.div>
      </div>
    </div>);
};
