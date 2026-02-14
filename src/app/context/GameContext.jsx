import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { toast } from 'sonner';
const GameContext = createContext(undefined);
const INITIAL_ACHIEVEMENTS = [
    { id: 'first_visit', title: 'New Game Start', description: 'Begin your journey through the resume.', icon: '🎮', xpReward: 100, unlocked: false },
    { id: 'scrolled_skills', title: 'Skill Tree explorer', description: 'Investigate the candidate\'s abilities.', icon: '⚡', xpReward: 150, unlocked: false },
    { id: 'viewed_quests', title: 'Quest Log Reader', description: 'Read through past missions (work history).', icon: '📜', xpReward: 200, unlocked: false },
    { id: 'checked_inventory', title: 'Inventory Inspector', description: 'Examine the projects in the inventory.', icon: '🎒', xpReward: 150, unlocked: false },
    { id: 'max_level', title: 'Level Cap Reached', description: 'Explore everything.', icon: '👑', xpReward: 500, unlocked: false },
];
export const GameProvider = ({ children }) => {
    const [xp, setXp] = useState(0);
    const [level, setLevel] = useState(1);
    const [achievements, setAchievements] = useState(INITIAL_ACHIEVEMENTS);
    const xpToNextLevel = level * 1000;
    useEffect(() => {
        // Initial unlock
        const timer = setTimeout(() => {
            unlockAchievement('first_visit');
        }, 1000);
        return () => clearTimeout(timer);
    }, []);
    useEffect(() => {
        if (xp >= xpToNextLevel) {
            setLevel(prev => prev + 1);
            setXp(prev => prev - xpToNextLevel);
            toast.success(`Level Up! You are now level ${level + 1}!`, {
                duration: 5000,
                icon: '🆙'
            });
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 }
            });
        }
    }, [xp, xpToNextLevel, level]);
    const unlockAchievement = (id) => {
        setAchievements(prev => {
            const achievement = prev.find(a => a.id === id);
            if (achievement && !achievement.unlocked) {
                addXp(achievement.xpReward);
                toast.custom((t) => (<div className="bg-slate-900 border-2 border-yellow-500 text-white p-4 rounded-lg shadow-xl flex items-center gap-4 min-w-[300px]">
            <div className="text-3xl">{achievement.icon}</div>
            <div>
              <div className="font-bold text-yellow-400 text-sm uppercase tracking-wider">Achievement Unlocked</div>
              <div className="font-bold text-lg">{achievement.title}</div>
              <div className="text-slate-400 text-sm">{achievement.description}</div>
              <div className="text-xs text-green-400 mt-1">+{achievement.xpReward} XP</div>
            </div>
          </div>), { duration: 4000 });
                confetti({
                    particleCount: 50,
                    spread: 60,
                    origin: { y: 0.8 },
                    colors: ['#FFD700', '#FFA500']
                });
                return prev.map(a => a.id === id ? { ...a, unlocked: true } : a);
            }
            return prev;
        });
    };
    const addXp = (amount) => {
        setXp(prev => prev + amount);
    };
    return (<GameContext.Provider value={{ level, xp, xpToNextLevel, achievements, unlockAchievement, addXp }}>
      {children}
    </GameContext.Provider>);
};
export const useGame = () => {
    const context = useContext(GameContext);
    if (context === undefined) {
        throw new Error('useGame must be used within a GameProvider');
    }
    return context;
};
