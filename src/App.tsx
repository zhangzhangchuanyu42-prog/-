/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Tab } from './types';
import Navbar from './components/Navbar';
import HomeView from './components/HomeView';
import AboutView from './components/AboutView';
import HobbiesView from './components/HobbiesView';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.Home);
  const [cheerCount, setCheerCount] = useState<number>(2583216); // High-fidelity base popularity like in badminton profile

  // Sync cheerCount with localStorage on mount
  useEffect(() => {
    const savedCheers = localStorage.getItem('global_cheer_count');
    if (savedCheers) {
      setCheerCount(Number(savedCheers));
    } else {
      localStorage.setItem('global_cheer_count', String(2583216));
    }
  }, []);

  const triggerCheer = () => {
    const updated = cheerCount + 1;
    setCheerCount(updated);
    localStorage.setItem('global_cheer_count', String(updated));
  };

  return (
    <div id="main-layout" className="min-h-screen relative flex flex-col selection:bg-[#00f0ff] selection:text-black bg-[#0a0b10] text-[#f1f5f9]">
      {/* Cyberpunk HUD grid background with glowing scanlines */}
      <div 
        id="bg-grid-mesh"
        className="absolute inset-0 pointer-events-none opacity-[0.07]" 
        style={{
          backgroundImage: `
            linear-gradient(to right, #00f0ff 1px, transparent 1px),
            linear-gradient(to bottom, #00f0ff 1px, transparent 1px)
          `,
          backgroundSize: '32px 32px'
        }}
      />
      {/* Subtle digital vignette layout overlay */}
      <div className="absolute inset-0 pointer-events-none bg-radial-[circle_at_center,rgba(0,0,0,0)_60%,rgba(10,11,16,0.85)_100%]" />

      {/* Floating Pill Navbar */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        cheerCount={cheerCount} 
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col justify-start relative z-10 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full flex flex-col items-center justify-start"
          >
            {activeTab === Tab.Home && (
              <HomeView 
                setActiveTab={setActiveTab} 
                cheerCount={cheerCount}
                triggerCheer={triggerCheer}
              />
            )}
            {activeTab === Tab.About && (
              <AboutView 
                cheerCount={cheerCount}
                triggerCheer={triggerCheer}
              />
            )}
            {activeTab === Tab.Hobbies && (
              <HobbiesView 
                cheerCount={cheerCount}
                triggerCheer={triggerCheer}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Cyberpunk Neo-Brutalist Footer */}
      <footer className="w-full max-w-5xl mx-auto py-8 px-4 border-t-2 border-[#ff007f]/30 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-slate-400 relative z-20 bg-[#0c0d14]/80 backdrop-blur-md rounded-t-xl mt-12">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#00f0ff] animate-pulse shadow-[0_0_8px_#00f0ff]" />
          <span>Yukery Cyber_Space © 2026</span>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-slate-500">
          <span className="border border-[#00f0ff]/40 px-1 py-0.5 rounded text-[#00f0ff] font-bold">SYSTEM ACTIVE</span>
          <span>React 19 / Tailwind / Framer Motion</span>
        </div>
      </footer>
    </div>
  );
}

