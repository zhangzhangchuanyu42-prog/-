import { Tab } from '../types';
import { motion } from 'motion/react';
import { Flame } from 'lucide-react';

const avatarImg = '/src/assets/images/profile_avatar_1783573760923.jpg';

interface NavbarProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  cheerCount: number;
}

export default function Navbar({ activeTab, setActiveTab, cheerCount }: NavbarProps) {
  const tabs = [
    { id: Tab.Home, label: '首页', color: '#ff007f' },
    { id: Tab.About, label: '关于我', color: '#00f0ff' },
    { id: Tab.Hobbies, label: '我的爱好', color: '#ffe600' },
  ];

  return (
    <nav className="fixed top-6 left-0 right-0 z-50 px-4 md:px-0 flex justify-center">
      <div 
        id="nav-pill-container"
        className="w-full max-w-4xl bg-[#0c0d14]/90 border-4 border-black rounded-full px-4 py-3 flex items-center justify-between shadow-[4px_4px_0px_0px_#00f0ff] hover:shadow-[6px_6px_0px_0px_#ff007f] transition-all duration-200 backdrop-blur-md"
      >
        {/* Left Avatar / Logo Section */}
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 10 }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 rounded-full border-2 border-[#00f0ff] overflow-hidden cursor-pointer"
            onClick={() => setActiveTab(Tab.Home)}
          >
            <img 
              src={avatarImg} 
              alt="Avatar" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <span className="hidden sm:inline font-mono font-bold text-xs tracking-wider bg-black text-[#00f0ff] px-2.5 py-0.5 rounded border-2 border-[#00f0ff] transform -rotate-1 shadow-[2px_2px_0px_0px_#ff007f]">
            YUKERY_SYSTEM v1.0
          </span>
        </div>

        {/* Center Navigation Links */}
        <div className="flex items-center gap-1.5 md:gap-3">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`nav-btn-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-4 py-1.5 rounded-full font-display font-bold text-sm transition-all duration-150 border-2 ${
                  isActive 
                    ? 'bg-black text-[#00f0ff] border-[#00f0ff] shadow-[2px_2px_0px_0px_#ff007f]' 
                    : 'bg-transparent text-slate-300 border-transparent hover:border-[#ff007f] hover:text-white hover:bg-slate-900/50'
                }`}
              >
                {tab.label}
                {isActive && (
                  <motion.span 
                    layoutId="activeDot"
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full shadow-[0_0_8px_currentColor]"
                    style={{ backgroundColor: tab.color, color: tab.color }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Right Action / Cheers Section */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 bg-black border-2 border-[#ffe600] text-[#ffe600] px-3 py-1 rounded-full shadow-[2px_2px_0px_0px_#ff007f] neon-glow-yellow">
            <Flame className="w-4 h-4 text-[#ffe600] fill-[#ffe600] animate-pulse" />
            <span className="font-mono text-xs font-bold flex items-center gap-1">
              <span>CRIT_HYPE:</span>
              <motion.span
                key={cheerCount}
                initial={{ scale: 1.5, color: '#ff007f' }}
                animate={{ scale: 1, color: '#ffe600' }}
                transition={{ duration: 0.3 }}
              >
                {cheerCount}
              </motion.span>
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
}
