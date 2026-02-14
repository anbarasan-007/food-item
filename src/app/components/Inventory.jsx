import React from 'react';
import { motion } from 'motion/react';
import { useGame } from '../context/GameContext';
import { ExternalLink, Github } from 'lucide-react';
const projects = [
    {
        id: 1,
        name: 'E-Commerce Platform',
        rarity: 'Legendary',
        image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80',
        tags: ['React', 'Node.js', 'Stripe'],
        stats: { performance: 98, accessibility: 100, seo: 95 },
        link: '#',
        repo: '#'
    },
    {
        id: 2,
        name: 'Task Management App',
        rarity: 'Epic',
        image: 'https://images.unsplash.com/photo-1540350394557-8d14678e7f91?w=800&q=80',
        tags: ['TypeScript', 'Firebase', 'DnD'],
        stats: { efficiency: '+25%', collaboration: '+50%' },
        link: '#',
        repo: '#'
    },
    {
        id: 3,
        name: 'Weather Dashboard',
        rarity: 'Rare',
        image: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?w=800&q=80',
        tags: ['API', 'Charts', 'Tailwind'],
        stats: { accuracy: '100%', speed: '200ms' },
        link: '#',
        repo: '#'
    }
];
export const Inventory = () => {
    const { unlockAchievement } = useGame();
    return (<motion.div className="bg-slate-900 p-6 rounded-xl border-2 border-slate-700 mt-8" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} onViewportEnter={() => unlockAchievement('checked_inventory')}>
      <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-3">
        <span className="text-yellow-500">🎒</span> Inventory (Projects)
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((project, index) => (<InventoryItem key={project.id} project={project} index={index}/>))}
      </div>
    </motion.div>);
};
const InventoryItem = ({ project, index }) => {
    const rarityColor = project.rarity === 'Legendary' ? 'text-orange-500 border-orange-500 shadow-orange-500/20' :
        project.rarity === 'Epic' ? 'text-purple-500 border-purple-500 shadow-purple-500/20' :
            'text-blue-400 border-blue-400 shadow-blue-400/20';
    return (<motion.div className={`relative bg-slate-800 rounded-xl overflow-hidden border-2 group hover:-translate-y-2 transition-transform duration-300 ${rarityColor.split(' ')[1]}`} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: index * 0.1 }} viewport={{ once: true }}>
      <div className="h-40 overflow-hidden relative">
        <img src={project.image} alt={project.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"/>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-80"/>
        <div className={`absolute top-2 right-2 px-2 py-1 rounded bg-slate-900/80 backdrop-blur-sm text-xs font-bold uppercase tracking-wider border ${rarityColor}`}>
          {project.rarity}
        </div>
      </div>

      <div className="p-4">
        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-yellow-400 transition-colors flex items-center gap-2">
          {project.name}
        </h3>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag) => (<span key={tag} className="text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded hover:bg-slate-600 transition-colors">
              {tag}
            </span>))}
        </div>

        <div className="bg-slate-900/50 p-2 rounded mb-4 space-y-1">
          {Object.entries(project.stats).map(([key, value]) => (<div key={key} className="flex justify-between text-xs">
              <span className="text-slate-500 uppercase">{key}</span>
              <span className="text-green-400 font-mono">{value}</span>
            </div>))}
        </div>

        <div className="flex gap-2">
          <a href={project.link} className="flex-1 bg-blue-600 hover:bg-blue-500 text-white text-sm py-2 rounded font-bold flex items-center justify-center gap-2 transition-colors">
            <ExternalLink size={16}/> Demo
          </a>
          <a href={project.repo} className="flex-1 bg-slate-700 hover:bg-slate-600 text-white text-sm py-2 rounded font-bold flex items-center justify-center gap-2 transition-colors">
            <Github size={16}/> Code
          </a>
        </div>
      </div>
    </motion.div>);
};
